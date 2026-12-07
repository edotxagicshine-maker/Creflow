(function(){
"use strict";
const D={
captions:{
fun:["Plot twist: {t} just got way easier 😎🔥\nSave this for later and send it to a friend!",
"Nobody talks about {t} like this 👀\nDrop a 🔥 if you agree!",
"POV: you finally figured out {t} ✨\nFollow for more!",
"Me explaining {t} to everyone who'll listen 😂\nTag someone who needs this.",
"{T} but make it fun 🎬💥\nWhich part was your fave? Comment below!",
"Stop scrolling, {t} tips incoming 🚀\nLike + save so you don't lose it."],
pro:["Three lessons I learned about {t}, and how they changed my results.\nSave this post for later.",
"{T}: what works, what doesn't, and what to do next.\nFollow for weekly insights.",
"The simplest way to improve at {t} starts with one habit.\nWhat's yours? Share below.",
"A practical breakdown of {t} for beginners.\nBookmark it and apply it today.",
"Consistency beats talent in {t}. Here's the proof.\nAgree? Let me know in the comments.",
"If you're serious about {t}, start here.\nShare this with your team."],
emo:["{T} changed me more than I expected 🤍\nThis one is from the heart.",
"I almost quit {t}. I'm so glad I didn't ✨\nIf you needed this today, it's for you.",
"Every big journey in {t} starts small 🌱\nKeep going. You're closer than you think.",
"This is why I love {t} 💫\nTell me your story in the comments.",
"Remember why you started {t} 🤍\nSend this to someone who needs a reminder.",
"Slow progress in {t} is still progress 🌅\nBe proud of how far you've come."]},
titles:["How to Master {t} in 7 Days (Beginner Friendly)","{T}: 5 Mistakes You're Probably Making","I Tried {t} for 30 Days. Here's What Happened","The Truth About {t} Nobody Tells You","{T} Explained in 60 Seconds","Stop Doing {t} Wrong! Do This Instead","Complete {t} Guide for Beginners ({Y})","7 {t} Secrets the Pros Use","{T}: Zero to Hero Step by Step","Why Your {t} Isn't Working (And How to Fix It)"],
hooks:["Stop scrolling if you care about {t}.","Nobody is talking about this {t} trick.","I wasted a year on {t} before learning this.","Here's what 99% of people get wrong about {t}.","You're doing {t} wrong, and it's costing you.","In the next 30 seconds, your {t} changes forever.","Want better {t}? Do this first.","The one {t} tip I wish I knew earlier.","This {t} hack feels illegal to know.","Before you try {t}, watch this.","Beginners, this is the fastest way to learn {t}.","I'll show you {t} in a way school never did."],
ideas:["Beginner mistakes in {t} and how to fix them","A day in my life working on {t}","Before vs after: my {t} progress","Myth vs fact: {t} edition","3 free tools that make {t} easier","Reacting to viewer questions about {t}","My {t} setup tour on a ₹0 budget","30-day {t} challenge with daily updates","Top 5 {t} trends right now","Quick tutorial: {t} in under 60 seconds","What I'd do if I restarted {t} from zero","Rating popular {t} advice: good or bad?"]};
const $=s=>document.querySelector(s);
let tab="captions";
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const fill=(s,t)=>s.replace(/\{T\}/g,cap(t)).replace(/\{t\}/g,t).replace(/\{Y\}/g,new Date().getFullYear());
function tags(t){const w=t.toLowerCase().replace(/[^a-z0-9\u0900-\u097f\s]/g,"").split(/\s+/).filter(Boolean);
const base=[w.join("")].concat(w.length>1?w:[]).filter(x=>x.length>1).map(x=>"#"+x);
return base.concat(["#reels","#viral","#trending","#creator"]).slice(0,6).join(" ");}
function toast(){const e=$("#toast");e.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("show"),1400);}
async function copy(text,btn){
try{await navigator.clipboard.writeText(text);}catch(_){
const ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");}catch(e){}ta.remove();}
btn.textContent="Copied";btn.classList.add("ok");toast();
setTimeout(()=>{btn.textContent="Copy";btn.classList.remove("ok");},1400);}
function render(list){
const out=$("#out");out.innerHTML="";
list.forEach((txt,i)=>{
const d=document.createElement("div");d.className="res";d.style.animationDelay=i*70+"ms";
const p=document.createElement("p");p.textContent=txt;
const b=document.createElement("button");b.className="cp";b.type="button";b.textContent="Copy";
b.addEventListener("click",()=>copy(txt,b));
d.append(p,b);out.appendChild(d);});}
function generate(){
const inp=$("#topic");const t=inp.value.trim().replace(/\s+/g," ");
if(!t){inp.focus();$("#out").innerHTML='<p class="empty">Type a topic first, like "video editing".</p>';return;}
let src=tab==="captions"?D.captions[$("#tone").value]:D[tab];
let res=shuffle(src).slice(0,5).map(s=>fill(s,t));
if(tab==="captions")res=res.map(r=>r+"\n\n"+tags(t));
render(res);}
$("#tabs").addEventListener("click",e=>{
const b=e.target.closest(".tab");if(!b)return;
document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on",x===b));
tab=b.dataset.tab;
$("#toneWrap").style.display=tab==="captions"?"grid":"none";
if($("#topic").value.trim())generate();else $("#out").innerHTML='<p class="empty">Enter a topic and tap Generate.</p>';});
$("#go").addEventListener("click",generate);
$("#topic").addEventListener("keydown",e=>{if(e.key==="Enter")generate();});
$("#toneWrap").style.display="grid";$("#toneWrap").style.gap="8px";
})();
