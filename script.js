/* توکن ربات هرگز داخل این فایل قرار نمی‌گیرد. */
const API_ENDPOINT = "/api/lead";
const form=document.getElementById("leadForm"), phoneInput=document.getElementById("phone"), statusEl=document.getElementById("status"), submitBtn=document.getElementById("submitBtn"), giftBox=document.getElementById("giftBox"), giftLink=document.getElementById("giftLink");
function normalizePhone(v){v=v.replace(/[^\d+]/g,"");if(v.startsWith("+98"))v="0"+v.slice(3);else if(v.startsWith("98")&&v.length>=12)v="0"+v.slice(2);return v}
function validPhone(v){return /^09\d{9}$/.test(v)}
function status(msg,type="info"){statusEl.textContent=msg;statusEl.style.color=type==="error"?"#ff9f9f":type==="success"?"#78ffc9":"#79dcff"}
form.addEventListener("submit",async e=>{e.preventDefault();const phone=normalizePhone(phoneInput.value);if(!validPhone(phone)){status("لطفاً یک شماره موبایل معتبر وارد کنید.","error");phoneInput.focus();return}submitBtn.disabled=true;submitBtn.classList.add("loading");status("در حال ثبت شماره…");try{const r=await fetch(API_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({phone})});const d=await r.json().catch(()=>({}));if(!r.ok||!d.ok)throw new Error(d.error||"failed");status("شماره با موفقیت ثبت شد؛ هدیه شما آماده است.","success");if(d.trainingUrl){giftLink.href=d.trainingUrl;giftBox.hidden=false}else status("شماره ثبت شد؛ لینک هدیه هنوز تنظیم نشده است.","success")}catch(err){console.error(err);status("ثبت شماره انجام نشد؛ لطفاً دوباره تلاش کنید.","error")}finally{submitBtn.disabled=false;submitBtn.classList.remove("loading")}});
phoneInput.addEventListener("input",()=>phoneInput.value=phoneInput.value.replace(/[^\d+]/g,""));

const owl=document.getElementById("owl");let timer;
const rand=(a,b)=>Math.random()*(b-a)+a;
function fly(){clearTimeout(timer);const w=innerWidth,h=innerHeight,x=rand(5,Math.max(6,w-205)),y=rand(4,Math.max(5,h-225)),d=rand(4200,7800),r=rand(-9,9);owl.style.transition=`transform ${d}ms cubic-bezier(.22,.75,.18,1)`;owl.style.transform=`translate3d(${x}px,${y}px,0) rotate(${r}deg)`;timer=setTimeout(fly,d+120)}
addEventListener("resize",fly);owl.style.transform="translate3d(7vw,9vh,0) rotate(-4deg)";setTimeout(fly,900);
