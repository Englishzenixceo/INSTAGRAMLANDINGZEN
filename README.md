# لندینگ امن + Telegram

## فایل‌های GitHub Pages
این سه فایل را در ریشه Repository بگذار:
- index.html
- style.css
- script.js

## Backend امن
`worker.js` برای Cloudflare Worker است. توکن ربات را هرگز داخل GitHub نگذار.

در Cloudflare Worker این Secretها را بساز:
- TELEGRAM_BOT_TOKEN = توکن BotFather
- TELEGRAM_CHAT_ID = Chat ID ادمین
- TRAINING_URL = لینک آموزش

با Wrangler:
```bash
wrangler secret put TELEGRAM_BOT_TOKEN
wrangler secret put TELEGRAM_CHAT_ID
wrangler secret put TRAINING_URL
```

## اتصال
اگر Worker آدرس جدا دارد، در script.js مقدار API_ENDPOINT را از:
```js
const API_ENDPOINT = "/api/lead";
```
به این تغییر بده:
```js
const API_ENDPOINT = "https://YOUR-WORKER.workers.dev/api/lead";
```

اگر CORS خطا داد، دامنه GitHub Pages خودت را به جای `*` در worker.js قرار بده.

## نکته مهم Telegram
ربات تلگرام نمی‌تواند فقط با داشتن یک شماره موبایل دلخواه به آن شماره پیام خصوصی بدهد.
برای ارسال لینک به «همان کاربر»، کاربر باید ابتدا با ربات تعامل کند تا chat_id او مشخص شود.
نسخه فعلی شماره را برای چت مدیری که در TELEGRAM_CHAT_ID گذاشته‌ای ارسال می‌کند و پس از موفقیت، یک کادر «🎁 لینک اینه: دریافت هدیه» داخل خود لندینگ نمایش می‌دهد.
