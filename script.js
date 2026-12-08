(function(){
"use strict";
const D={
captions:{
en:{fun:["Plot twist: {t} just got way easier 😎🔥\nSave this and send it to a friend!","POV: you finally figured out {t} ✨\nFollow for more!","Me explaining {t} to anyone who'll listen 😂\nTag someone who needs this.","Stop scrolling, {t} tips incoming 🚀\nLike + save so you don't lose it."],
pro:["3 lessons I learned about {t}, and how they changed my results.\nSave this for later.","{T}: what works, what doesn't, and what to do next.\nFollow for weekly tips.","A practical breakdown of {t} for beginners.\nBookmark it and try it today.","Consistency beats talent in {t}.\nAgree? Tell me in the comments."],
emo:["{T} changed me more than I expected 🤍\nThis one is from the heart.","I almost quit {t}. So glad I didn't ✨\nIf you needed this today, it's for you.","Every big journey in {t} starts small 🌱\nKeep going, you're closer than you think.","Remember why you started {t} 🤍\nSend this to someone who needs it."]},
hg:{fun:["Yaar, {t} ka yeh trick pehle pata hota toh 😎🔥\nSave kar lo, kaam aayega!","POV: Finally {t} samajh aa gaya ✨\nAisi aur videos ke liye follow karo!","Mere dost jab {t} pe gyaan lete hain 😂\nUs dost ko tag karo!","Scroll mat karo, {t} ke tips aa gaye 🚀\nLike aur save zaroor karna!"],
pro:["{t} ke baare mein 3 baatein jo maine seekhi.\nBaad ke liye save kar lo.","{T}: kya kaam karta hai aur kya nahi.\nRoz ke tips ke liye follow karo.","Beginners ke liye {t} ki simple guide.\nSave karo aur aaj hi try karo.","{t} mein talent se zyada consistency kaam aati hai.\nAap kya sochte ho? Comment karo."],
emo:["{T} ne mujhe bahut kuch sikhaya 🤍\nYeh dil se banaya hai.","Maine {t} chhodne ka soch liya tha. Shukr hai nahi chhoda ✨\nAgar aaj yeh sunna tha, toh yeh aapke liye hai.","Har badi shuruaat {t} mein chhoti hoti hai 🌱\nLage raho, manzil door nahi.","Yaad karo {t} kyun shuru kiya tha 🤍\nYeh us insaan ko bhejo jise zaroorat hai."]},
hi:{fun:["{t} का यह तरीका पहले पता होता तो 😎🔥\nसेव कर लो, काम आएगा!","जब आखिर में {t} समझ आ गया ✨\nऐसे और वीडियो के लिए फॉलो करें!","जब मैं सबको {t} समझाता हूँ 😂\nउस दोस्त को टैग करें!","स्क्रॉल मत करो, {t} के टिप्स आ गए 🚀\nलाइक और सेव ज़रूर करें!"],
pro:["{t} के बारे में 3 बातें जो मैंने सीखीं।\nबाद के लिए सेव कर लें।","{T}: क्या काम करता है और क्या नहीं।\nरोज़ाना टिप्स के लिए फॉलो करें।","शुरुआत करने वालों के लिए {t} की आसान गाइड।\nसेव करें और आज ही आज़माएँ।","{t} में प्रतिभा से ज़्यादा निरंतरता काम आती है।\nआप क्या सोचते हैं? कमेंट करें।"],
emo:["{T} ने मुझे बहुत कुछ सिखाया 🤍\nयह दिल से बनाया है।","मैंने {t} छोड़ने का सोच लिया था। अच्छा हुआ नहीं छोड़ा ✨\nअगर आज यह सुनना था, तो यह आपके लिए है।","हर बड़ी शुरुआत {t} में छोटी होती है 🌱\nलगे रहिए, मंज़िल दूर नहीं।","याद कीजिए आपने {t} क्यों शुरू किया था 🤍\nयह उसे भेजें जिसे ज़रूरत है।"]}},
hooks:{
en:["Stop scrolling if you care about {t}.","Nobody is talking about this {t} trick.","I wasted a year on {t} before learning this.","99% of people get {t} wrong. Are you one of them?","In 30 seconds your {t} changes forever.","The one {t} tip I wish I knew earlier.","Before you try {t}, watch this.","Here is the fastest way to learn {t}."],
hg:["Agar {t} mein interest hai toh scroll mat karna.","{t} ka yeh trick koi nahi batata.","Maine {t} mein ek saal waste kiya, phir yeh pata chala.","99% log {t} galat karte hain. Kya aap bhi?","Sirf 30 second mein {t} badal jayega.","Kaash {t} ka yeh tip pehle pata hota.","{t} try karne se pehle yeh dekh lo.","{t} seekhne ka sabse tez tarika yeh hai."],
hi:["अगर {t} में रुचि है तो स्क्रॉल मत कीजिए।","{t} की यह ट्रिक कोई नहीं बताता।","मैंने {t} में एक साल बर्बाद किया, फिर यह पता चला।","99% लोग {t} गलत करते हैं। क्या आप भी?","सिर्फ़ 30 सेकंड में {t} बदल जाएगा।","काश {t} की यह बात पहले पता होती।","{t} आज़माने से पहले यह देख लीजिए।","{t} सीखने का सबसे तेज़ तरीका यह है।"]},
titles:{
en:["How to Master {t} in 7 Days","{T}: 5 Mistakes You're Making","I Tried {t} for 30 Days","The Truth About {t}","{T} Explained in 60 Seconds","Complete {t} Guide for Beginners ({Y})"],
hg:["{t} 7 Din Mein Kaise Seekhein","{T}: 5 Galtiyan Jo Aap Kar Rahe Ho","Maine 30 Din {t} Try Kiya","{t} Ka Sach Jo Koi Nahi Batata","{T} 60 Second Mein Samjho","{t} Beginners Guide ({Y})"],
hi:["{t} 7 दिनों में कैसे सीखें","{T}: 5 गलतियाँ जो आप कर रहे हैं","मैंने 30 दिन {t} आज़माया","{t} की सच्चाई","{T} सिर्फ़ 60 सेकंड में","शुरुआत करने वालों के लिए {t} गाइड ({Y})"]},
ideas:{
en:["Beginner mistakes in {t} and how to fix them","A day in my life working on {t}","Before vs after: my {t} progress","Myth vs fact: {t} edition","3 free tools that make {t} easier","Answering viewer questions about {t}"],
hg:["{t} mein beginners ki common galtiyan","Mera ek din {t} ke saath","Pehle vs ab: mera {t} progress","Myth vs fact: {t} ka sach","3 free tools jo {t} aasaan banate hain","{t} pe viewers ke sawaalon ke jawab"],
hi:["{t} में शुरुआती लोगों की आम गलतियाँ","मेरा एक दिन {t} के साथ","पहले बनाम अब: मेरा {t} सफ़र","मिथक बनाम सच: {t}","3 मुफ़्त टूल जो {t} आसान बनाते हैं","{t} पर दर्शकों के सवालों के जवाब"]}};
const TAGS={en:"#reels #viral #trending #creator",hg:"#reelsindia #viralreels #trendingindia #creatorsofindia",hi:"#reelsindia #viralreels #hindi #creatorsofindia"};
const $=s=>document.querySelector(s);
const KEY="creatorflow_v2";
let tab="captions",lang="en",favs=[],lastTopic="";
function load(){try{const s=JSON.parse(localStorage.getItem(KEY)||"{}");favs=Array.isArray(s.favs)?s.favs:[];if(["en","hg","hi"].includes(s.lang))lang=s.lang;lastTopic=s.topic||"";}catch(e){favs=[];}}
function save(){try{localStorage.setItem(KEY,JSON.stringify({favs:favs,lang:lang,topic:$("#topic").value}));}catch(e){toast("Storage unavailable");}}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const fill=(s,t)=>s.replace(/\{T\}/g,cap(t)).replace(/\{t\}/g,t).replace(/\{Y\}/g,new Date().getFullYear());
function hashtags(t){const w=t.toLowerCase().replace(/[^a-z0-9\u0900-\u097f\s]/g,"").split(/\s+/).filter(Boolean);
const own=[w.join("")].concat(w.length>1?w:[]).filter(x=>x.length>1).slice(0,3).map(x=>"#"+x);
return own.concat(TAGS[lang].split(" ")).join(" ");}
let tt;function toast(m){const e=$("#toast");e.textContent=m||"Copied";e.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("show"),1400);}
async function copy(text,btn){
try{await navigator.clipboard.writeText(text);}catch(_){
const ta=document.createElement("textarea");ta.value=text;ta.style.cssText="position:fixed;opacity:0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");}catch(e){}ta.remove();}
btn.textContent="Copied";btn.classList.add("ok");toast();
setTimeout(()=>{btn.textContent="Copy";btn.classList.remove("ok");},1300);}
const isFav=t=>favs.some(f=>f.text===t);
function card(text,i){
const d=document.createElement("div");d.className="res";d.style.animationDelay=i*60+"ms";
const p=document.createElement("p");p.textContent=text;
const row=document.createElement("div");row.className="row";
const n=document.createElement("small");n.textContent=text.length+" characters";
const sv=document.createElement("button");sv.type="button";sv.className="btn sv";
const upd=()=>{const f=isFav(text);sv.textContent=f?"★ Saved":"☆ Save";sv.classList.toggle("on",f);};upd();
sv.addEventListener("click",()=>{
if(isFav(text))favs=favs.filter(f=>f.text!==text);else favs.unshift({text:text,type:tab==="saved"?"saved":tab});
save();count();if(tab==="saved")showSaved();else upd();});
const cp=document.createElement("button");cp.type="button";cp.className="btn cp";cp.textContent="Copy";
cp.addEventListener("click",()=>copy(text,cp));
row.append(n,sv,cp);d.append(p,row);return d;}
function render(list,msg){
const out=$("#out");out.textContent="";
if(!list.length){const e=document.createElement("p");e.className="empty";e.textContent=msg;out.appendChild(e);return;}
list.forEach((t,i)=>out.appendChild(card(t,i)));}
function count(){$("#count").textContent=favs.length;}
function showSaved(){render(favs.map(f=>f.text),"Nothing saved yet. Tap Save on any result and it will appear here.");}
function generate(){
const inp=$("#topic"),t=inp.value.trim().replace(/\s+/g," ");
if(!t){inp.focus();render([],'Type your reel topic first, for example "video editing".');return;}
const src=tab==="captions"?D.captions[lang][$("#tone").value]:D[tab][lang];
let res=shuffle(src).slice(0,tab==="captions"?4:5).map(s=>fill(s,t));
if(tab==="captions")res=res.map(r=>r+"\n\n"+hashtags(t));
save();render(res);}
function setTab(t){
tab=t;document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("on",b.dataset.tab===t));
$("#panel").hidden=t==="saved";$("#toneWrap").hidden=t!=="captions";
if(t==="saved")showSaved();else if($("#topic").value.trim())generate();else render([],"Enter a topic and tap Generate. Tap again for fresh options.");}
function setLang(l){
lang=l;document.querySelectorAll(".lang").forEach(b=>b.classList.toggle("on",b.dataset.l===l));
document.documentElement.lang=l==="hi"?"hi":"en";save();
if(tab!=="saved"&&$("#topic").value.trim())generate();}
$("#tabs").addEventListener("click",e=>{const b=e.target.closest(".tab");if(b)setTab(b.dataset.tab);});
$("#langs").addEventListener("click",e=>{const b=e.target.closest(".lang");if(b)setLang(b.dataset.l);});
$("#go").addEventListener("click",generate);
$("#topic").addEventListener("keydown",e=>{if(e.key==="Enter")generate();});
load();$("#topic").value=lastTopic;count();setLang(lang);setTab("captions");
})();

/* Landing-page extras: menu, quick topics, feature shortcuts */
(function(){
"use strict";
const $=s=>document.querySelector(s);
const nav=$("#links"),m=$("#menu"),h=$("#hdr");
m.addEventListener("click",()=>{const o=nav.classList.toggle("open");m.setAttribute("aria-expanded",String(o));});
nav.addEventListener("click",e=>{if(e.target.closest("a")){nav.classList.remove("open");m.setAttribute("aria-expanded","false");}});
$("#chips").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;$("#topic").value=b.dataset.t;$("#go").click();});
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>{
const t=document.querySelector('.tab[data-tab="'+b.dataset.go+'"]');if(t)t.click();
$("#studio").scrollIntoView({behavior:"smooth"});}));
const onS=()=>h.classList.toggle("sc",window.scrollY>10);
window.addEventListener("scroll",onS,{passive:true});onS();
$("#yr").textContent=new Date().getFullYear();
})();
