// Words the bot says to people, in Farsi and English.
export const T = {
  fa: {
    welcome:
      "سلام 🌸 به ربات کلینیک نوا خوش اومدی.\n\nزیر پست چی کامنت کردی؟ همون کلمه رو اینجا بنویس تا برنامه‌ش رو برات بفرستیم 👇\n\nسؤال داری؟ کامل بنویس، خودمون جواب می‌دیم.",
    menu: "تازه‌ترین برنامه‌ها 👇\nبرای بقیه، همون کلمه‌ای که زیر پست کامنت کردی رو اینجا بنویس.",
    empty: "زیر پست چی کامنت کردی؟ همون کلمه رو اینجا بنویس 👇",
    notFound: "این کلمه رو پیدا نکردم 🤔\nهمون کلمه‌ای که زیر پست کامنت کردی رو بنویس. اگه سؤال داری، کامل‌تر بنویس تا خودمون جواب بدیم.",
    after: "این خلاصه‌ست. برنامه‌ی کامل درمانی و همه‌ی جزئیات توی سایت کلینیکه 👇\nسؤالی داشتی همین‌جا بنویس، خودمون جواب می‌دیم.",
    received:
      "پیامت رسید ✅ جوابش رو همین‌جا برات می‌فرستیم. اگه برای درمان اومدی کلینیک، معمولاً همون روزِ مشاوره می‌شه درمان رو هم انجام داد.\n\nتا جواب بدیم، یه سر به سایت کلینیک بزن 👇",
    btnFull: "🌐 برنامه‌ی کامل درمانی",
    btnMenu: "🆕 تازه‌ترین برنامه‌ها",
    btnSite: "🌐 سایت کلینیک",
    btnChannel: "📢 کانال تلگرام",
    btnOther: "🌍 English",
    langSet: "زبان: فارسی ✅",
  },
  en: {
    welcome:
      "Hi 🌸 Welcome to the Nova Beauty Clinic bot.\n\nWhat word did you comment under the post? Type it here and we'll send you its plan 👇\n\nGot a question? Write it in full and we'll answer it ourselves.",
    menu: "Newest plans 👇\nFor anything else, type the word you commented under the post.",
    empty: "What word did you comment under the post? Type it here 👇",
    notFound: "I couldn't find that word 🤔\nType the word you commented under the post. If it's a question, write it in full and we'll answer it ourselves.",
    after: "This is the short version. The full, up-to-date guide is always on the clinic website 👇\nGot a question? Type it here and we'll answer it ourselves.",
    received:
      "Got your message ✅ We'll reply here. If you come in for a treatment, it can usually be done the same day as your consultation.\n\nWhile you wait, have a look at the clinic website 👇",
    btnFull: "🌐 Full treatment plan",
    btnMenu: "🆕 Newest plans",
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
      ["menu", "تازه‌ترین برنامه‌ها"],
      ["lang", "تغییر زبان"],
    ],
  },
  en: {
    short: "Full guides for Nova Beauty Clinic posts, London",
    long:
      "Get the full guide for every Nova Beauty Clinic post here. Type a question and we'll answer it ourselves.",
    commands: [
      ["menu", "Newest plans"],
      ["lang", "Change language"],
    ],
  },
};
