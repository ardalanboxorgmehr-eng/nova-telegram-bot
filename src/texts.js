// Words the bot says to people, in Farsi and English.
export const T = {
  fa: {
    welcome:
      "سلام! اینجا ربات کلینیک نوا توی لندنه. از منوی زیر راهنمای هر موضوع رو بگیر، یا سؤالت رو همین‌جا بنویس تا خودمون جوابت رو بدیم.",
    menu: "راهنماها 👇\nاینجا خلاصه‌ی هر راهنما رو می‌گیری. نسخه‌ی کامل و به‌روز همیشه توی سایت کلینیکه.",
    empty: "هنوز راهنمایی اینجا نیست.",
    notFound: "این راهنما رو پیدا نکردم. از منوی زیر انتخاب کن 👇",
    after: "این خلاصه‌ست. کامل‌ترین و به‌روزترین نسخه همیشه توی سایت کلینیکه 👇\nسؤالی هم داشتی همین‌جا بنویس، خودمون جواب می‌دیم.",
    received:
      "پیامت رسید ✅ جوابش رو همین‌جا برات می‌فرستیم. اگه برای درمان اومدی کلینیک، معمولاً همون روزِ مشاوره می‌شه درمان رو هم انجام داد.\n\nتا جواب بدیم، یه سر به سایت کلینیک بزن 👇",
    btnFull: "🌐 برنامه‌ی کامل توی سایت",
    btnMenu: "📚 همه‌ی راهنماها",
    btnSite: "🌐 سایت کلینیک",
    btnChannel: "📢 کانال تلگرام",
    btnOther: "🌍 English",
    langSet: "زبان: فارسی ✅",
  },
  en: {
    welcome:
      "Hi! This is the Nova Beauty Clinic bot in London. Pick a guide from the menu below, or type your question here and we'll answer it ourselves.",
    menu: "Guides 👇\nHere you get the short version of each guide. The full, up-to-date version is always on the clinic website.",
    empty: "No guides here yet.",
    notFound: "I couldn't find that guide. Pick one from the menu below 👇",
    after: "This is the short version. The full, up-to-date guide is always on the clinic website 👇\nGot a question? Type it here and we'll answer it ourselves.",
    received:
      "Got your message ✅ We'll reply here. If you come in for a treatment, it can usually be done the same day as your consultation.\n\nWhile you wait, have a look at the clinic website 👇",
    btnFull: "🌐 Full plan on our website",
    btnMenu: "📚 All guides",
    btnSite: "🌐 Clinic website",
    btnChannel: "📢 Telegram channel",
    btnOther: "🌍 فارسی",
    langSet: "Language: English ✅",
  },
};

export const CHOOSE_LANG = "زبان رو انتخاب کن 👇\nChoose your language 👇";

export const BOT_INFO = {
  fa: {
    short: "راهنمای کامل پست‌های کلینیک نوا، لندن",
    long:
      "راهنمای کامل هر پست کلینیک نوا رو اینجا بگیر. سؤالت رو هم بنویس، خودمون جواب می‌دیم.",
    commands: [
      ["menu", "همه‌ی راهنماها"],
      ["lang", "تغییر زبان"],
    ],
  },
  en: {
    short: "Full guides for Nova Beauty Clinic posts, London",
    long:
      "Get the full guide for every Nova Beauty Clinic post here. Type a question and we'll answer it ourselves.",
    commands: [
      ["menu", "All guides"],
      ["lang", "Change language"],
    ],
  },
};
