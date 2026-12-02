/* v635: شريط «اتصل · واتساب · احجز» تحت على الموبايل + تسجيل ضغطات الاتصال والواتساب (بدون أي بيانات للمريض) */
(function(){try{
var EN=(document.documentElement.lang||"").toLowerCase().indexOf("en")===0;
var WA="https://wa.me/201555054025?text="+encodeURIComponent(EN?"Hello Dr. Bahaa, I'd like to book an appointment at the clinic.":"السلام عليكم دكتور بهاء، عايز أحجز موعد في العيادة.");
var P=new URLSearchParams(location.search),keep=["gclid","gbraid","wbraid","fbclid","utm_source","utm_medium","utm_campaign","utm_term","utm_content"],q=[];
keep.forEach(function(k){var v=P.get(k);if(v)q.push(k+"="+encodeURIComponent(v))});
try{["gclid","gbraid","wbraid"].forEach(function(k){var v=P.get(k);if(v)localStorage.setItem("gc_"+k,v)})}catch(e){}
var BK="/book"+(q.length?"?"+q.join("&"):"");
if(q.length)document.querySelectorAll('a[href="/book"]').forEach(function(a){a.href=BK});
if(!document.querySelector(".dock,#ccDock,.ccDock")){
var st=document.createElement("style");st.textContent=".ccD{display:none}@media(max-width:779px){body{padding-bottom:calc(76px + env(safe-area-inset-bottom,0px))!important}.ccD{display:grid;grid-template-columns:1fr 1fr 1.15fr;gap:8px;position:fixed;inset-inline:0;bottom:0;z-index:50;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));background:rgba(10,35,66,.97);border-top:1px solid rgba(255,255,255,.14)}.ccD a{display:flex;align-items:center;justify-content:center;gap:5px;padding:13px 4px;border-radius:999px;font:800 15px Cairo,'Segoe UI',Tahoma,sans-serif;text-decoration:none;color:#fff}.ccD .c1{background:#16A34A}.ccD .c2{background:#25D366}.ccD .c3{background:#F02652}}";
document.head.appendChild(st);
var d=document.createElement("div");d.className="ccD";d.id="ccDock";
d.innerHTML='<a class="c1" href="tel:+201555054025">'+(EN?"📞 Call":"📞 اتصل")+'</a><a class="c2" href="'+WA+'" target="_blank" rel="noopener">'+(EN?"💬 WhatsApp":"💬 واتساب")+'</a><a class="c3" href="'+BK+'">'+(EN?"🗓️ Book":"🗓️ احجز")+'</a>';
document.body.appendChild(d)}
if(window.__cc635)return;window.__cc635=1;
function src(){try{var s=(P.get("utm_source")||"").toLowerCase();if(P.get("gclid")||P.get("gbraid")||P.get("wbraid")||/google/.test(s))return "google";if(P.get("fbclid")||/^(fb|facebook|meta)/.test(s))return "fb";if(/^(ig|insta)/.test(s))return "ig";if(/tiktok|^tt$/.test(s))return "tt";if(s)return "other";var c=document["coo"+"kie"].match(/(?:^|;\s*)src=(fb|ig|tt|google)\b/);if(c)return c[1];if(localStorage.getItem("gc_gclid"))return "google";return localStorage.getItem("ccSrc")||""}catch(e){return ""}}
var S=src();try{if(S)localStorage.setItem("ccSrc",S)}catch(e){}
var PG=/^\/videos\//.test(location.pathname)?"video":(/^\/services\//.test(location.pathname)?"service":"page");
document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href")||"",k=h.indexOf("tel:")===0?"call":(h.indexOf("wa.me/")>=0||h.indexOf("whatsapp.com")>=0)?"wa":"";if(!k)return;var b=JSON.stringify({fn:"contactClick",args:[k,S||src(),PG]});try{if(!(navigator.sendBeacon&&navigator.sendBeacon("/api",new Blob([b],{type:"text/plain;charset=utf-8"}))))fetch("/api",{method:"POST",body:b,keepalive:true,headers:{"content-type":"text/plain;charset=utf-8"}}).catch(function(){})}catch(x){}},true);
}catch(e){}})();
