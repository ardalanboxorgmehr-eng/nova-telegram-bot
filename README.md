# Nova Beauty Clinic Telegram bot (@NovaBeautyClinicBot)

One bot for every kind of Nova post (SAYARE and the ones to come). Farsi and English.

Rule: the website always holds the full, up-to-date information. The bot sends the short version and says so, and every message has a website button first. Channel posts get one too.

What it does:
1. Sends a guide from a link: t.me/NovaBeautyClinicBot?start=boo (Farsi) or ?start=boo_en (English)
2. Anyone who opens the bot without a link is asked what word they commented under the post. They type it and get that post's plan. The word is matched whole (so بو never matches خوب), with Arabic ye/kaf, half-spaces, marks and emoji ignored. One or two words that match nothing get a "type the word you commented" reply; longer messages go to you as a question. Series names (SAYARE, CLAY, NILA, REACT) are never shown to people; /menu shows only the 5 newest plans by title
3. Posts to the channel @novacliniclondon only after you press Post
4. Passes people's questions to you. Reply to their message in the bot and your answer goes back to them

Runs free on a Cloudflare Worker. Nothing to pay.

## Adding a guide (no Cloudflare needed)
Edit guides.json in this repo: add one entry under "guides" with a new key (letters and numbers only), its series (sayare, react, nila or clay, internal only), and fa/en {title, keywords, site, text}. keywords = the comment word from the post (plus any common spelling), the same word as the Blotato automation. Push to main. The bot picks it up within 5 minutes from
https://raw.githubusercontent.com/ardalanboxorgmehr-eng/nova-telegram-bot/main/guides.json
Chapar does this automatically for every @novabeautyclinic.london post (STEP 3D).

## Files
- guides.json: the live guides the bot reads
- dist/worker-paste.js: the whole bot in one file, for pasting into Cloudflare
- src/guides.js: built-in fallback copy of the guides, used only if guides.json cannot be read
- src/texts.js: every word the bot says, Farsi and English
- src/worker.js: the bot itself
- test/run.mjs: offline test (node test/run.mjs)

## Set it up (once, about 10 minutes, on the Mac)

1. Make a free account at dash.cloudflare.com
2. Storage & Databases > KV > Create a namespace called NOVA_BOT
3. Workers & Pages > Create > Start with Hello World. Name it nova-telegram-bot and Deploy
4. Edit code, delete everything, paste all of dist/worker-paste.js, Deploy
5. Settings > Bindings > Add > KV namespace. Variable name STATE, namespace NOVA_BOT
6. Settings > Variables and Secrets, add these:
   - BOT_TOKEN (Secret): the token from your Passwords app
   - WEBHOOK_SECRET (Secret): make up a long random string, e.g. 40 letters and numbers
   - CHANNEL (Text): @novacliniclondon
   - CHANNEL_URL (Text): https://t.me/novacliniclondon
   - SITE_URL (Text): https://novabeautyclinic.com
   - SITE_URL_FA (Text, optional): the Farsi part of the site, e.g. https://novabeautyclinic.com/fa/ once it exists
7. In Safari open: https://nova-telegram-bot.YOUR-NAME.workers.dev/setup?key=YOUR_WEBHOOK_SECRET
   It should show "ok":true lines. This connects the bot to Telegram
8. In Telegram send /whoami to @NovaBeautyClinicBot. It answers with your id
9. Back in Variables and Secrets add ADMIN_ID (Secret) with that number. Done

## Test it
- Open t.me/NovaBeautyClinicBot?start=boo: the Farsi breath plan should arrive
- From another account send the bot a question: it should arrive in your chat with the bot
- Send the bot any message from your account: it asks "Post this to @novacliniclondon?"

## Add a guide later
Copy a block in src/guides.js, give it a new key, rebuild dist/worker-paste.js
(npx esbuild src/worker.js --bundle --format=esm --outfile=dist/worker-paste.js) and paste again.
When a full-guide page goes live on the website, put its address in "site" and a Full plan button appears.

## Instagram DM buttons (Blotato)
- EP01 بو: https://t.me/NovaBeautyClinicBot?start=boo
- EP02 انرژی: https://t.me/NovaBeautyClinicBot?start=energy
- CLAY-01 فیلر: https://t.me/NovaBeautyClinicBot?start=filler
- NILA Mirror 01 سرسیاه: https://t.me/NovaBeautyClinicBot?start=blackheads
- REACT acne scars اسکار: https://t.me/NovaBeautyClinicBot?start=scars

## Comment words, from 4 Dec 2026 (Ehsan)
Every new post gets ONE short, simple word that is not inside other common words (Instagram matches "contains", so بو also catches خوب). Never the same word twice. The two first posts keep بو and انرژی.
