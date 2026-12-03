// Every guide the bot can send. To add one: copy a block, give it a new key
// (letters, numbers, _ only), and point its Instagram DM button at
// t.me/NovaBeautyClinicBot?start=<key>  (Farsi)  or  ?start=<key>_en  (English).
// "site" is the full-guide page on the website; leave it "" until the page is live
// and the button is simply left out.

export const SERIES = {
  react: { fa: "ری‌اکت", en: "REACT" },
  nila: { fa: "نیلا", en: "NILA" },
  clay: { fa: "کِلِی", en: "CLAY" },
  sayare: { fa: "سیاره", en: "SAYARE" },
};

export const GUIDES = {
  boo: {
    series: "sayare",
    fa: {
      title: "بوی بد دهن",
      keywords: ["بو", "بوی دهن", "بوی دهان", "مسواک"],
      site: "https://www.novabeautyclinic.com/post/bad-breath-halitosis-guide-fa",
      text: `سلام! اینم برنامه‌ی بوی خوب دهن 👇

۱. صبح و شب دو دقیقه مسواک بزن، با خمیردندون فلورایددار. بعدش فقط تف کن، آب نکش
۲. هر شب نخ دندون یا مسواک بین‌دندونی
۳. هر صبح زبونت رو با زبون‌پاک‌کن تمیز کن
۴. آب زیاد بخور و آدامس بی‌قند بجو تا دهنت خشک نشه
۵. دندون مصنوعی داری؟ هر شب درش بیار و بشورش
۶. سیگار بوی دهن رو چند برابر می‌کنه
۷. چکاپ دندون‌پزشکی رو عقب ننداز

اگه لثه‌ت خون میاد، دندونت سوراخ شده یا با همه‌ی اینا بو نمی‌ره، حتماً برو پیش دندون‌پزشک یا پزشک عمومی.`,
    },
    en: {
      title: "Bad breath",
      keywords: ["breath"],
      site: "https://www.novabeautyclinic.com/post/bad-breath-halitosis-guide-fa",
      text: `Here's your fresh breath plan 👇

1. Brush for two minutes morning and night with a fluoride toothpaste. Spit afterwards, don't rinse
2. Floss or use interdental brushes every night
3. Clean your tongue with a tongue scraper every morning
4. Drink plenty of water and chew sugar-free gum so your mouth doesn't dry out
5. Wear dentures? Take them out every night and clean them
6. Smoking makes breath smell much worse
7. Don't put off your dental check-up

If your gums bleed, a tooth has a hole, or the smell stays after all this, see a dentist or your GP.`,
    },
  },

  energy: {
    series: "sayare",
    fa: {
      title: "خستگی همیشگی",
      keywords: ["انرژی", "خستگی"],
      site: "https://www.novabeautyclinic.com/post/chronic-tiredness-guide-fa",
      text: `اینم برنامه‌ی انرژی 👇

۱. هر شب سر یه ساعت بخواب، ۷ تا ۹ ساعت. یه ساعت قبل خواب گوشی کنار
۲. صبحونه با پروتئین و فیبر، نه شیرینی
۳. قهوه فقط تا ظهر، آب کل روز
۴. هر روز ۱۰ دقیقه بیرون زیر نور روز، با کمی پیاده‌روی
۵. غذای آهن‌دار: عدس، اسفناج، گوشت قرمز
۶. خروپف بلند یا قطع شدن نفس توی خواب؟ برو پیش پزشک عمومی
۷. چند هفته‌ست خسته‌ای؟ آزمایش خون: آهن، تیروئید، B12، ویتامین D، قند

اگه دو هفته‌ست بیشتر روزها دلت گرفته، با پزشکت حرف بزن. تو تنها نیستی.`,
    },
    en: {
      title: "Always tired",
      keywords: ["energy", "tired"],
      site: "https://www.novabeautyclinic.com/post/chronic-tiredness-guide-fa",
      text: `Here's your energy plan 👇

1. Go to sleep at the same time every night, 7 to 9 hours. Phone away an hour before bed
2. Breakfast with protein and fibre, not sweets
3. Coffee only until midday, water all day
4. 10 minutes outside in daylight every day, with a short walk
5. Iron-rich food: lentils, spinach, red meat
6. Loud snoring or pauses in your breathing at night? See your GP
7. Tired for several weeks? Ask for a blood test: iron, thyroid, B12, vitamin D, sugar

If you've felt low most days for two weeks, talk to your GP. You're not alone.`,
    },
  },
};
