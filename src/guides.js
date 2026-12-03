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
  filler: {
    series: "clay",
    fa: {
      title: "فیلر زیاد",
      keywords: ["فیلر"],
      site: "https://www.novabeautyclinic.com/post/overfilled-face-filler-guide-fa",
      text: `اینم برنامه‌ی فیلر درست 👇

۱. هدف «خودت، سرحال‌تر»ه، نه یه آدم دیگه. یه عکس قدیمیت رو برای مقایسه نگه دار
۲. تزریق‌کننده باید پزشک یا پرستار دارای مجوز تجویز باشه و هیالورونیداز توی کلینیکش داشته باشه
۳. اسم دقیق فیلر و شماره‌ی سری ساختش رو بپرس و برچسبش رو بگیر
۴. بار اول کم شروع کن؛ برای لب معمولاً نیم تا یه سی‌سی
۵. دو هفته صبر کن تا ورم بخوابه، بعد درباره‌ی اضافه کردن تصمیم بگیر
۶. فیلر ممکنه سال‌ها بمونه؛ قبل از هر تزریق دوباره، معاینه شو
۷. زیادی شده؟ فیلر هیالورونیک اسید با هیالورونیداز حل می‌شه، پیش یه پزشک باتجربه

درد شدید، سفید یا کبود شدن پوست، یا هر تغییری توی دیدت بعد از تزریق اورژانسه. همون لحظه به تزریق‌کننده خبر بده یا برو اورژانس.`,
    },
    en: {
      title: "Too much filler",
      keywords: ["filler"],
      site: "https://www.novabeautyclinic.com/post/overfilled-face-filler-guide-fa",
      text: `Here's your filler plan 👇

1. The goal is you on a good day, not someone else. Keep an old photo to compare
2. Your injector should be a prescribing doctor or nurse with hyaluronidase in the clinic
3. Ask for the exact filler name and batch number, and keep the sticker
4. Start small the first time; for lips usually half to one ml
5. Wait two weeks for the swelling to settle before deciding on more
6. Filler can last years; get checked before every top-up
7. Too much? Hyaluronic acid filler can be dissolved with hyaluronidase by an experienced clinician

Severe pain, skin going white or dusky, or any change in your vision after filler is an emergency. Tell your injector straight away or go to A&E.`,
    },
  },
  blackheads: {
    series: "nila",
    fa: {
      title: "سرسیاه",
      keywords: ["سرسیاه", "سر سیاه"],
      site: "https://www.novabeautyclinic.com/post/blackheads-guide-fa",
      text: `اینم برنامه‌ی سرسیاه 👇

۱. فشار نده و نوار بینی نزن؛ رد قرمز و قهوه‌ای می‌ذاره
۲. شب‌ها شوینده‌ی سالیسیلیک اسید ۲ درصد، یه دقیقه روی پوست بمونه بعد بشور
۳. بعدش رتینول به اندازه‌ی یه نخود، اولش هفته‌ای ۲ تا ۳ شب
۴. یه مرطوب‌کننده‌ی سبک و غیرمنفذبند
۵. صبح‌ها ضدآفتاب SPF ۳۰ یا بیشتر، حتی وقتی هوا ابریه
۶. ۸ تا ۱۲ هفته صبر کن؛ پوست تقریباً ماهی یه بار نو می‌شه
۷. زودتر می‌خوای؟ Hydrafacial یا لایه‌برداری کمک می‌کنه، ولی روتین خونه رو ول نکن

باردار هستی، قصدش رو داری یا شیر می‌دی؟ رتینول رو کنار بذار. با ۳ ماه روتین درست بهتر نشدی؟ وقت معاینه و درمان نسخه‌ایه.`,
    },
    en: {
      title: "Blackheads",
      keywords: ["blackheads", "blackhead"],
      site: "https://www.novabeautyclinic.com/post/blackheads-guide-fa",
      text: `Here's your blackheads plan 👇

1. Don't squeeze and skip nose strips; they leave red and brown marks
2. At night, a 2% salicylic acid cleanser, left on for a minute before rinsing
3. Then a pea-sized amount of retinol, 2 to 3 nights a week to start
4. A light, non-comedogenic moisturiser
5. In the morning, SPF 30 or higher, even when it's cloudy
6. Give it 8 to 12 weeks; skin renews about once a month
7. Want faster results? A Hydrafacial or a peel helps, but keep the home routine

Pregnant, trying or breastfeeding? Leave retinol out. Not better after 3 months of a good routine? Time for an assessment and prescription options.`,
    },
  },
  scars: {
    series: "react",
    fa: {
      title: "جای جوش",
      keywords: ["اسکار", "جای جوش"],
      site: "https://www.novabeautyclinic.com/post/acne-scars-guide-fa",
      text: `اینم برنامه‌ی جای جوش 👇

۱. تا جوش فعال داری، اول اون درمان بشه؛ وگرنه جای جدید درست می‌شه
۲. رد قرمز یا قهوه‌ای صاف، جای جوش نیست؛ با ضدآفتاب و زمان کم‌رنگ می‌شه
۳. آیس‌پیک، یعنی سوراخ ریز و عمیق: TCA CROSS یا پانچ
۴. باکس‌کار، یعنی گودی با لبه‌ی تیز: لیزر فرکشنال CO2
۵. رولینگ، یعنی موج‌دار و کشیده از زیر: سابسیژن
۶. پوست ما ایرانی‌ها زودتر لک می‌گیره؛ قبل از لیزر آماده‌سازی، بعدش ضدآفتاب هر روز
۷. معمولاً ۳ تا ۶ جلسه با فاصله‌ی حدود یه ماه؛ نتیجه‌ی اصلی چند ماه بعد معلوم می‌شه

جای جوش پاک نمی‌شه، صاف‌تر می‌شه. جای جوش برجسته درمانش فرق داره و باید معاینه بشه.`,
    },
    en: {
      title: "Acne scars",
      keywords: ["scar", "scars"],
      site: "https://www.novabeautyclinic.com/post/acne-scars-guide-fa",
      text: `Here's your acne scars plan 👇

1. While you still have active acne, treat that first, or new scars form
2. Flat red or brown marks are not scars; sunscreen and time fade them
3. Ice pick, small deep holes: TCA CROSS or punch
4. Boxcar, dips with sharp edges: fractional CO2 laser
5. Rolling, wavy and tethered from below: subcision
6. Olive and darker skin marks more easily; prepare the skin before laser, sunscreen every day after
7. Usually 3 to 6 sessions about a month apart; the main result shows months later

Scars don't vanish, they get smoother. Raised scars are treated differently and need an assessment.`,
    },
  },
};
