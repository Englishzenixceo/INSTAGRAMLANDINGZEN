/*
  Telegram configuration:
  1) Put your bot token in TELEGRAM_BOT_TOKEN.
  2) Put the destination chat ID in TELEGRAM_CHAT_ID.
  3) Put the training URL in TRAINING_URL.

  IMPORTANT:
  A bot token should NOT be exposed in frontend JavaScript on a public GitHub Pages site.
  For production, send the phone to your own backend/serverless function, and keep the token there.
  The placeholders below are intentionally empty as requested.
*/
const TELEGRAM_BOT_TOKEN = "8681797956:AAE5UgJw_zhhb-PEHlFS3lzKUWxVqDVIBGo";
const TELEGRAM_CHAT_ID = "541619215";
const TRAINING_URL = "https://uploadkon.ir/uploads/427417_2633-جمله-برای-شروع-مکالمه.pdf";

const form = document.getElementById("leadForm");
const phoneInput = document.getElementById("phone");
const statusEl = document.getElementById("status");
const submitBtn = document.getElementById("submitBtn");

function normalizePhone(value) {
  const digits = value.replace(/[^\d+]/g, "");
  if (digits.startsWith("+98")) return "0" + digits.slice(3);
  if (digits.startsWith("98") && digits.length >= 12) return "0" + digits.slice(2);
  return digits;
}

function isValidIranMobile(phone) {
  return /^09\d{9}$/.test(phone);
}

function setStatus(message, type = "info") {
  statusEl.textContent = message;
  statusEl.style.color =
    type === "error" ? "#ff9c9c" :
    type === "success" ? "#7dffca" : "#79dcff";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const phone = normalizePhone(phoneInput.value);

  if (!isValidIranMobile(phone)) {
    setStatus("لطفاً یک شماره موبایل معتبر وارد کنید.", "error");
    phoneInput.focus();
    return;
  }

  submitBtn.disabled = true;
  setStatus("در حال ثبت شماره…");

  /*
    Recommended production flow:
    fetch("/api/lead", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ phone })
    })
  */

  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    setStatus("اتصال ربات هنوز تنظیم نشده است. توکن و Chat ID را در بخش امن سرور قرار دهید.", "error");
    submitBtn.disabled = false;
    return;
  }

  try {
    const text = `📥 لید جدید از لندینگ پیج\n📱 شماره: ${phone}`;

    const response = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text
        })
      }
    );

    if (!response.ok) throw new Error("Telegram request failed");

    setStatus("شماره با موفقیت ثبت شد. در حال انتقال به آموزش…", "success");

    if (TRAINING_URL) {
      setTimeout(() => {
        window.location.href = TRAINING_URL;
      }, 500);
    } else {
      setStatus("شماره ثبت شد؛ لینک آموزش هنوز در کد تنظیم نشده است.", "success");
    }
  } catch (error) {
    console.error(error);
    setStatus("ثبت شماره انجام نشد. لطفاً دوباره تلاش کنید.", "error");
  } finally {
    submitBtn.disabled = false;
  }
});

phoneInput.addEventListener("input", () => {
  phoneInput.value = phoneInput.value.replace(/[^\d+]/g, "");
});
