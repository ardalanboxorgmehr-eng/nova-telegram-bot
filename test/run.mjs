// Offline test: fake Telegram and fake KV, run the main flows, print what the bot would send.
import worker from "../src/worker.js";
const calls = [];
const kv = new Map();
globalThis.fetch = async (url, opt) => {
  if (url.startsWith("https://raw.")) return { ok: true, json: async () => ({ series: { sayare: { fa: "سیاره", en: "SAYARE" } },
    guides: { testkey: { series: "sayare", fa: { title: "تست", keywords: ["کلید"], site: "https://novabeautyclinic.com/fa/test", text: "متن تست" } } } }) };
  const method = url.split("/").pop(); const body = JSON.parse(opt.body);
  calls.push([method, body]);
  return { json: async () => ({ ok: true, result: { message_id: 1000 + calls.length } }) };
};
const env = { BOT_TOKEN: "x", WEBHOOK_SECRET: "s", ADMIN_ID: "1", CHANNEL: "@novacliniclondon",
  CHANNEL_URL: "https://t.me/novacliniclondon", SITE_URL: "https://novabeautyclinic.com",
  STATE: { get: async k => kv.get(k) ?? null, put: async (k, v) => kv.set(k, v), delete: async k => kv.delete(k) } };
const post = (u) => worker.fetch(new Request("https://bot.test/tg", { method: "POST",
  headers: { "X-Telegram-Bot-Api-Secret-Token": "s" }, body: JSON.stringify(u) }), env);
const user = { id: 42, first_name: "Test", language_code: "en" };
const admin = { id: 1, first_name: "Admin" };
const m = (from, text, extra = {}) => ({ message: { message_id: 7, chat: { id: from.id, type: "private" }, from, text, ...extra } });
const cb = (from, data) => ({ callback_query: { id: "c", from, data, message: { message_id: 9, chat: { id: from.id } } } });
const step = async (label, u) => { calls.length = 0; await post(u);
  console.log("\n## " + label); for (const [meth, b] of calls) if (meth !== "answerCallbackQuery")
    console.log(meth, "->", b.chat_id, JSON.stringify(b.text ?? "").slice(0, 70), b.reply_markup ? JSON.stringify(b.reply_markup).slice(0, 160) : ""); };
await step("start boo (fa)", m(user, "/start boo"));
await step("start energy_en", m(user, "/start energy_en"));
await step("start bad key", m(user, "/start nope"));
await step("menu", m(user, "/menu"));
await step("guide button", cb(user, "g:boo"));
await step("start no key (asks for the word)", m({ id: 43, first_name: "New" }, "/start"));
await step("typed comment word بو", m(user, "بو"));
await step("typed with Arabic ye/kaf + emoji انرژي 🙏", m(user, "انرژي 🙏"));
await step("typed in a sentence: کامنت کردم انرژی", m(user, "کامنت کردم انرژی"));
await step("خوب must NOT match بو", m(user, "خوب"));
await step("typed English energy", m(user, "Energy"));
await step("question", m(user, "how much is filler?"));
await step("admin reply", m(admin, "£250", { reply_to_message: { message_id: 1002 } }));
await step("admin post offer", m(admin, "New episode tonight"));
await step("non-admin tries post", cb(user, "p:7"));
await step("admin presses post", cb(admin, "p:7"));
await step("press again", cb(admin, "p:7"));
const bad = await worker.fetch(new Request("https://bot.test/tg", { method: "POST", body: "{}" }), env);
console.log("\n## no secret ->", bad.status);
const st = await worker.fetch(new Request("https://bot.test/setup?key=s"), env);
console.log("## setup ->", Object.keys(await st.json()).join(","));

env.GUIDES_URL = "https://raw.githubusercontent.com/x/y/main/guides.json";
await step("remote guide testkey", m(user, "/start testkey"));
await step("remote word کلید", m(user, "کلید"));
