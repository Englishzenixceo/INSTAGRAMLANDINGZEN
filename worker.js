/**
 * Cloudflare Worker
 * Secrets:
 * TELEGRAM_BOT_TOKEN
 * TELEGRAM_CHAT_ID
 * TRAINING_URL
 */
const CORS={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"Content-Type","Access-Control-Allow-Methods":"POST, OPTIONS"};
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(request.method==="OPTIONS")return new Response(null,{status:204,headers:CORS});
 if(url.pathname==="/health")return json({ok:true});
 if(url.pathname!=="/api/lead")return json({ok:false,error:"Not found"},404);
 if(request.method!=="POST")return json({ok:false,error:"Method not allowed"},405);
 try{
  const body=await request.json();let phone=String(body.phone||"").replace(/[^\d+]/g,"");
  if(phone.startsWith("+98"))phone="0"+phone.slice(3);else if(phone.startsWith("98")&&phone.length>=12)phone="0"+phone.slice(2);
  if(!/^09\d{9}$/.test(phone))return json({ok:false,error:"Invalid phone"},400);
  if(!env.TELEGRAM_BOT_TOKEN||!env.TELEGRAM_CHAT_ID)return json({ok:false,error:"Server not configured"},500);
  const text=`📥 لید جدید از لندینگ پیج\n\n📱 شماره: ${phone}\n🕒 ${new Date().toISOString()}`;
  const tg=await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({chat_id:env.TELEGRAM_CHAT_ID,text})});
  if(!tg.ok){console.error(await tg.text());return json({ok:false,error:"Telegram delivery failed"},502)}
  return json({ok:true,trainingUrl:env.TRAINING_URL||""});
 }catch(e){console.error(e);return json({ok:false,error:"Bad request"},400)}
}};
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8",...CORS}})}
