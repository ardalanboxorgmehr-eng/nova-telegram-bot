// Nova Beauty Clinic Telegram bot (@NovaBeautyClinicBot) on a Cloudflare Worker.
//
// Secrets (set in Cloudflare, never in this file):
//   BOT_TOKEN       token from BotFather
//   WEBHOOK_SECRET  any long random string you make up
//   ADMIN_ID        your own Telegram user id (send /whoami to the bot to see it)
// Vars (wrangler.toml): CHANNEL, SITE_URL, SITE_URL_FA (optional), CHANNEL_URL
// KV binding: STATE

import { GUIDES as BUILTIN_GUIDES, SERIES as BUILTIN_SERIES } from "./guides.js";
import { T, CHOOSE_LANG, BOT_INFO } from "./texts.js";

const DAY = 86400;

// Guides live in guides.json in the GitHub repo (env.GUIDES_URL), so a new post's guide
// goes live without touching Cloudflare. Cached for 5 minutes; the built-in copy is the fallback.
let GUIDES = BUILTIN_GUIDES, SERIES = BUILTIN_SERIES, loadedAt = 0;
async function loadGuides(env) {
  if (!env.GUIDES_URL || Date.now() - loadedAt < 300000) return;
  loadedAt = Date.now();
  try {
    const r = await fetch(env.GUIDES_URL, { cf: { cacheTtl: 300 } });
    if (!r.ok) throw new Error("status " + r.status);
    const j = await r.json();
    if (j && j.guides && j.series) { GUIDES = j.guides; SERIES = j.series; }
  } catch (e) {
    console.log("guides fetch failed, using last copy", e && e.message);
  }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    if (url.pathname === "/tg" && req.method === "POST") {
      if (req.headers.get("X-Telegram-Bot-Api-Secret-Token") !== env.WEBHOOK_SECRET) {
        return new Response("forbidden", { status: 403 });
      }
      const update = await req.json();
      try {
        await loadGuides(env);
        await handle(update, env);
      } catch (e) {
        console.log("update failed", e && e.stack);
      }
      return new Response("ok");
    }

    if (url.pathname === "/setup") {
      if (url.searchParams.get("key") !== env.WEBHOOK_SECRET) {
        return new Response("forbidden", { status: 403 });
      }
      return Response.json(await setup(env, url.origin));
    }

    return new Response("Nova Beauty Clinic bot");
  },
};

// ---------- Telegram API ----------

async function tg(env, method, body) {
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const j = await r.json();
  if (!j.ok) console.log(method, "failed", j.description);
  return j;
}

const send = (env, chat_id, text, keyboard) =>
  tg(env, "sendMessage", {
    chat_id,
    text,
    disable_web_page_preview: true,
    ...(keyboard ? { reply_markup: { inline_keyboard: keyboard } } : {}),
  });

// ---------- setup (run once by opening /setup?key=...) ----------

async function setup(env, origin) {
  const out = {};
  out.webhook = await tg(env, "setWebhook", {
    url: `${origin}/tg`,
    secret_token: env.WEBHOOK_SECRET,
    allowed_updates: ["message", "callback_query"],
    drop_pending_updates: true,
  });
  for (const lang of ["fa", "en"]) {
    const info = BOT_INFO[lang];
    const language_code = lang === "en" ? undefined : lang;
    const commands = info.commands.map(([command, description]) => ({ command, description }));
    out[`commands_${lang}`] = await tg(env, "setMyCommands", { commands, language_code });
    out[`short_${lang}`] = await tg(env, "setMyShortDescription", {
      short_description: info.short,
      language_code,
    });
    out[`desc_${lang}`] = await tg(env, "setMyDescription", {
      description: info.long,
      language_code,
    });
  }
  return out;
}

// ---------- language ----------

async function getLang(env, user) {
  const saved = await env.STATE.get(`lang:${user.id}`);
  if (saved) return saved;
  return null;
}

const setLang = (env, userId, lang) => env.STATE.put(`lang:${userId}`, lang);

// ---------- keyboards ----------

// The website comes first on every message. Farsi readers go to the Farsi site if it is set.
const siteFor = (env, lang) => (lang === "fa" && env.SITE_URL_FA) || env.SITE_URL;

function siteRow(env, lang) {
  const url = siteFor(env, lang);
  return url ? [[{ text: T[lang].btnSite, url }]] : [];
}

function channelRow(env, t) {
  return env.CHANNEL_URL ? [[{ text: t.btnChannel, url: env.CHANNEL_URL }]] : [];
}

// People never see series names. The menu shows only the newest few guides by title;
// everything else is found by typing the word they commented under the post.
const NEWEST = 5;

function menuKeyboard(env, lang) {
  const t = T[lang];
  const rows = [...siteRow(env, lang)];
  const keys = Object.keys(GUIDES).filter((k) => GUIDES[k][lang]).slice(-NEWEST).reverse();
  for (const key of keys) rows.push([{ text: GUIDES[key][lang].title, callback_data: `g:${key}` }]);
  rows.push(...channelRow(env, t));
  rows.push([{ text: t.btnOther, callback_data: `l:${lang === "fa" ? "en" : "fa"}` }]);
  return rows;
}

function langKeyboard(next) {
  return [[
    { text: "فارسی", callback_data: `l:fa${next ? ":" + next : ""}` },
    { text: "English", callback_data: `l:en${next ? ":" + next : ""}` },
  ]];
}

// ---------- what the bot sends ----------

async function sendMenu(env, chatId, lang, lead) {
  const t = T[lang];
  const kb = menuKeyboard(env, lang);
  const hasGuides = kb.some((r) => r[0].callback_data && r[0].callback_data.startsWith("g:"));
  await send(env, chatId, `${lead ? lead + "\n\n" : ""}${hasGuides ? t.menu : t.empty}`, kb);
}

// The first thing anyone sees without a link: "what did you comment?"
async function sendAsk(env, chatId, lang, lead) {
  const t = T[lang];
  const rows = [...siteRow(env, lang), ...channelRow(env, t),
    [{ text: t.btnMenu, callback_data: "m" }],
    [{ text: t.btnOther, callback_data: `l:${lang === "fa" ? "en" : "fa"}` }]];
  await send(env, chatId, lead || t.welcome, rows);
}

// ---------- the comment word ----------
// Same word in, same guide out, however it is typed: Arabic or Persian ye and kaf,
// half-spaces, vowel marks, tatweel, punctuation, emoji, English case.
export function norm(s) {
  return String(s || "")
    .replace(/[\u064A\u0649]/g, "\u06CC").replace(/\u0643/g, "\u06A9")
    .replace(/[\u0623\u0625\u0622]/g, "\u0627").replace(/\u0629/g, "\u0647")
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
    .replace(/[\u200C\u200D\u200E\u200F]/g, " ")
    .replace(/[^\p{L}\p{N} ]+/gu, " ")
    .toLowerCase().replace(/\s+/g, " ").trim();
}

// Finds the guide whose comment word the person typed. Whole words only, so "بو"
// never matches "خوب". Returns { key, lang } or null.
export function findByWord(text) {
  const said = norm(text);
  if (!said) return null;
  const padded = ` ${said} `;
  for (const [key, g] of Object.entries(GUIDES)) {
    for (const lang of ["fa", "en"]) {
      for (const w of (g[lang] && g[lang].keywords) || []) {
        const k = norm(w);
        if (k && padded.includes(` ${k} `)) return { key, lang };
      }
    }
  }
  return null;
}

async function sendGuide(env, chatId, lang, key) {
  const t = T[lang];
  const g = GUIDES[key] && GUIDES[key][lang];
  if (!g) return sendAsk(env, chatId, lang, t.notFound);
  // Always a website button: the guide's own page when it is live, the site until then.
  const page = g.site || siteFor(env, lang);
  const rows = page ? [[{ text: t.btnFull, url: page }]] : [];
  rows.push(...channelRow(env, t));
  rows.push([{ text: t.btnMenu, callback_data: "m" }]);
  await send(env, chatId, `${g.text}\n\n${t.after}`, rows);
}

// "/start boo" is Farsi, "/start boo_en" is English
function parsePayload(payload) {
  if (!payload) return {};
  const m = payload.match(/^([A-Za-z0-9]+)(?:_(fa|en))?$/);
  if (!m) return {};
  return { key: m[1], lang: m[2] || "fa" };
}

// ---------- updates ----------

async function handle(update, env) {
  if (update.callback_query) return onCallback(update.callback_query, env);
  const msg = update.message;
  if (!msg || msg.chat.type !== "private" || !msg.from) return;

  const isAdmin = String(msg.from.id) === String(env.ADMIN_ID);
  const text = msg.text || "";

  if (text === "/whoami") {
    return send(env, msg.chat.id, `Your Telegram id: ${msg.from.id}`);
  }

  if (text.startsWith("/start")) {
    const { key, lang } = parsePayload(text.split(" ")[1]);
    if (key) {
      await setLang(env, msg.from.id, lang);
      return sendGuide(env, msg.chat.id, lang, key);
    }
    const saved = (await getLang(env, msg.from)) || "fa";
    return sendAsk(env, msg.chat.id, saved);
  }

  if (text === "/menu") {
    const lang = (await getLang(env, msg.from)) || "fa";
    return sendMenu(env, msg.chat.id, lang);
  }

  if (text === "/lang") {
    return send(env, msg.chat.id, CHOOSE_LANG, langKeyboard());
  }

  if (isAdmin) return onAdminMessage(msg, env);

  // The word they commented under the post gets its guide straight away.
  const hit = findByWord(text);
  if (hit) {
    await setLang(env, msg.from.id, hit.lang);
    return sendGuide(env, msg.chat.id, hit.lang, hit.key);
  }
  // One or two words that match nothing: most likely a mistyped comment word, not a question.
  const words = norm(text).split(" ").filter(Boolean).length;
  if (text && words > 0 && words <= 2) {
    const lang = (await getLang(env, msg.from)) || "fa";
    return sendAsk(env, msg.chat.id, lang, T[lang].notFound);
  }
  return onQuestion(msg, env);
}

// Someone writes to the bot: copy it to Ehsan, remember who it came from.
async function onQuestion(msg, env) {
  const u = msg.from;
  const name = [u.first_name, u.last_name].filter(Boolean).join(" ");
  const handle = u.username ? ` @${u.username}` : "";
  const head = await send(env, env.ADMIN_ID, `❓ ${name}${handle} (id ${u.id})\nReply to the next message to answer.`);
  const copy = await tg(env, "copyMessage", {
    chat_id: env.ADMIN_ID,
    from_chat_id: msg.chat.id,
    message_id: msg.message_id,
  });
  for (const r of [head, copy]) {
    if (r.ok) {
      await env.STATE.put(`q:${r.result.message_id}`, String(msg.chat.id), { expirationTtl: 30 * DAY });
    }
  }
  const lang = (await getLang(env, u)) || (u.language_code === "fa" ? "fa" : "en");
  await send(env, msg.chat.id, T[lang].received, siteRow(env, lang));
}

// Ehsan writes to the bot: a reply answers a question; anything else is offered for the channel.
async function onAdminMessage(msg, env) {
  const replyTo = msg.reply_to_message && msg.reply_to_message.message_id;
  if (replyTo) {
    const userChat = await env.STATE.get(`q:${replyTo}`);
    if (userChat) {
      const r = await tg(env, "copyMessage", {
        chat_id: userChat,
        from_chat_id: msg.chat.id,
        message_id: msg.message_id,
      });
      return send(env, msg.chat.id, r.ok ? "Sent to them ✅" : `Not sent: ${r.description}`);
    }
  }
  await env.STATE.put(`p:${msg.message_id}`, "1", { expirationTtl: 2 * DAY });
  return tg(env, "sendMessage", {
    chat_id: msg.chat.id,
    reply_to_message_id: msg.message_id,
    text: `Post this to ${env.CHANNEL}?`,
    reply_markup: {
      inline_keyboard: [[
        { text: "✅ Post", callback_data: `p:${msg.message_id}` },
        { text: "✖️ Cancel", callback_data: `x:${msg.message_id}` },
      ]],
    },
  });
}

async function onCallback(cq, env) {
  const data = cq.data || "";
  const chatId = cq.message && cq.message.chat.id;
  await tg(env, "answerCallbackQuery", { callback_query_id: cq.id });
  if (!chatId) return;

  if (data === "m") {
    const lang = (await getLang(env, cq.from)) || "fa";
    return sendMenu(env, chatId, lang);
  }

  if (data.startsWith("g:")) {
    const lang = (await getLang(env, cq.from)) || "fa";
    return sendGuide(env, chatId, lang, data.slice(2));
  }

  if (data.startsWith("l:")) {
    const [, lang, next] = data.split(":");
    if (lang !== "fa" && lang !== "en") return;
    await setLang(env, cq.from.id, lang);
    if (next) return sendGuide(env, chatId, lang, next);
    return sendAsk(env, chatId, lang, `${T[lang].langSet}\n\n${T[lang].welcome}`);
  }

  // Channel posting: only Ehsan, only after he presses Post.
  const isAdmin = String(cq.from.id) === String(env.ADMIN_ID);
  if (!isAdmin) return;

  if (data.startsWith("p:") || data.startsWith("x:")) {
    const id = data.slice(2);
    const pending = await env.STATE.get(`p:${id}`);
    const edit = (text) =>
      tg(env, "editMessageText", { chat_id: chatId, message_id: cq.message.message_id, text });
    if (!pending) return edit("Already handled or expired.");
    await env.STATE.delete(`p:${id}`);
    if (data.startsWith("x:")) return edit("Cancelled. Nothing posted.");
    const r = await tg(env, "copyMessage", {
      chat_id: env.CHANNEL,
      from_chat_id: chatId,
      message_id: Number(id),
      // every channel post carries the website button
      ...(siteFor(env, "fa") ? { reply_markup: { inline_keyboard: siteRow(env, "fa") } } : {}),
    });
    return edit(r.ok ? `Posted to ${env.CHANNEL} ✅` : `Not posted: ${r.description}`);
  }
}
