"use strict";
/* ===== Mesa dos Eternos — motor do jogo (v3: palco único) ===== */

const SAVE="mesa-dos-eternos-v3";
const $=s=>document.querySelector(s);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let S,L=null,PN=false,ANIM=false;

/* ================= SOM (sintetizado com WebAudio, sem arquivos) ================= */
const Snd=(()=>{
 let ctx=null,sg=null,mg=null,sfx=true,mus=true,timer=null,scn=0,idx=0,cnt=0;
 try{const p=JSON.parse(localStorage.getItem("mesa-snd")||"{}");if(p.sfx===false)sfx=false;if(p.mus===false)mus=false}catch(e){}
 const AC=typeof AudioContext!=="undefined"?AudioContext:(typeof webkitAudioContext!=="undefined"?webkitAudioContext:null);
 const SCN={0:{r:110,s:[0,3,5,7,10],t:1000},1:{r:146.83,s:[0,2,3,7,9],t:900},2:{r:130.81,s:[0,2,4,7,9],t:850},3:{r:164.81,s:[0,3,5,7,8],t:1100},4:{r:196,s:[0,2,4,6,7,9],t:800},mal:{r:98,s:[0,1,3,6,7],t:1300}};
 function persist(){try{localStorage.setItem("mesa-snd",JSON.stringify({sfx,mus}))}catch(e){}}
 function ensure(){
  if(!AC)return null;
  if(!ctx){try{ctx=new AC();sg=ctx.createGain();sg.gain.value=.5;sg.connect(ctx.destination);mg=ctx.createGain();mg.gain.value=.3;mg.connect(ctx.destination)}catch(e){ctx=null;return null}}
  if(ctx.state==="suspended")try{ctx.resume()}catch(e){}
  return ctx}
 function tone(f,d,type,v,t0,to,dest){
  const c=ctx,o=c.createOscillator(),g=c.createGain(),t=c.currentTime+(t0||0);
  o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v||.2,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);g.connect(dest||sg);o.start(t);o.stop(t+d+.05)}
 function noise(d,v,t0,fq){
  const c=ctx,n=Math.max(1,Math.floor(c.sampleRate*d)),b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);
  for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);
  const s=c.createBufferSource();s.buffer=b;const f=c.createBiquadFilter();f.type="lowpass";f.frequency.value=fq||800;
  const g=c.createGain();g.gain.value=v||.2;s.connect(f);f.connect(g);g.connect(sg);s.start(c.currentTime+(t0||0))}
 const SF={
  click:()=>tone(540,.06,"triangle",.12),
  alert:()=>{tone(880,.18,"sine",.18);tone(1175,.28,"sine",.16,.12)},
  pick:()=>tone(330,.14,"triangle",.18,0,440),
  good:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.22,"triangle",.16,i*.09)),
  bad:()=>[392,330,262].forEach((f,i)=>tone(f,.3,"sawtooth",.1,i*.14)),
  build:()=>{noise(.25,.35,0,500);tone(120,.25,"sine",.3,0,50);tone(1047,.2,"triangle",.1,.2)},
  rebel:()=>{tone(90,.9,"sawtooth",.12,0,60);tone(95,.9,"square",.05,.05,64);noise(.5,.15,0,300)},
  era:()=>[262,330,392,523,659].forEach((f,i)=>tone(f,.4,"triangle",.14,i*.12)),
  win:()=>[392,494,587,784,988,1175].forEach((f,i)=>tone(f,.5,"triangle",.14,i*.14)),
  lose:()=>[392,349,311,262,196].forEach((f,i)=>tone(f,.6,"sawtooth",.09,i*.22))};
 function play(n){if(!sfx||!ensure())return;try{SF[n]()}catch(e){}}
 function step(){
  timer=null;if(!mus||!ctx)return;
  try{
   const sc=SCN[scn]||SCN[0];
   idx=clamp(idx+Math.floor(Math.random()*3)-1,0,sc.s.length-1);
   const oct=Math.random()<.3?4:2;
   tone(sc.r*oct*Math.pow(2,sc.s[idx]/12),1.8,"triangle",.07,0,null,mg);
   if(cnt++%4===0){tone(sc.r,3.6,"sine",.09,0,null,mg);tone(sc.r*1.5,3.6,"sine",.05,0,null,mg)}
  }catch(e){}
  timer=setTimeout(step,(SCN[scn]||SCN[0]).t*(.8+Math.random()*.7))}
 function startMusic(){if(mus&&ctx&&!timer)step()}
 function stopMusic(){if(timer){clearTimeout(timer);timer=null}}
 return{
  play,
  unlock(){if(ensure())startMusic()},
  scene(k){if(SCN[k]!==undefined)scn=k},
  get sfx(){return sfx},get mus(){return mus},
  toggleSfx(){sfx=!sfx;persist();if(sfx)play("click")},
  toggleMus(){mus=!mus;persist();if(mus){if(ensure())startMusic()}else stopMusic()},
  pause(p){if(!ctx)return;try{p?ctx.suspend():ctx.resume()}catch(e){}}}})();
if(typeof document.addEventListener==="function"){
 document.addEventListener("pointerdown",()=>Snd.unlock());
 document.addEventListener("click",e=>{const t=e.target&&e.target.closest?e.target.closest(".btn,.ic,.ask-card,.av.ask"):null;if(t)Snd.play("click")});
 document.addEventListener("visibilitychange",()=>Snd.pause(document.hidden));
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&PN)closePanel()})}
function tgSfx(){Snd.toggleSfx();render()}
function tgMus(){Snd.toggleMus();render()}

/* ================= mapa hexagonal: 19 casas, abertas em espiral a partir da aldeia ================= */
const SZ=30,H=[];
for(let q=-2;q<=2;q++)for(let r=-2;r<=2;r++)if(Math.abs(q+r)<=2){const x=200+SZ*Math.sqrt(3)*(q+r/2),y=160+SZ*1.5*r;H.push({x,y,d:Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r)),a:Math.atan2(y-160,x-200)})}
H.sort((a,b)=>a.d-b.d||a.a-b.a);
"pfpapfmpfapfpmfapfm".split("").forEach((t,i)=>H[i].ter=t);
const PTS=[0,1,2,3,4,5].map(k=>{const a=Math.PI/180*(60*k-30);return(SZ*Math.cos(a)).toFixed(1)+","+(SZ*Math.sin(a)).toFixed(1)}).join(" ");

/* ================= estado ================= */
const rep=ev=>ev.by||ev.c[0].e;
const evByT=t=>S.q.find(x=>x.t===t);
const selEv=()=>S.sel?evByT(S.sel):null;
function fresh(){
 S={v:3,era:0,food:5,pop:5,land:3,mood:{gust:6,big:6,jean:6,angelo:6,danilo:6,daniel:6},
  used:{},fl:{},pend:{},diary:[],bld:{},best:null,worst:null,ph:"intro",
  fi:{for:0,raz:0,amb:0,eng:0},hist:[],seen:{},out:{},left:[],q:[],shown:[],sel:null,done:0,tot:0,force:false,mal:null,res:null,neg:[]};
 setupEra();return S}
function buildQueue(){
 const base=EV.filter(x=>x.era===S.era);
 const pool=ACASOS.filter(a=>S.era>=a.ea[0]&&S.era<=a.ea[1]&&!S.seen[a.t]);
 if(pool.length){const a=pool[Math.floor(Math.random()*pool.length)];S.seen[a.t]=1;
  base.splice(1+Math.floor(Math.random()*Math.max(1,base.length-1)),0,Object.assign({ac:true,era:S.era},a))}
 return base}
function setupEra(){S.q=buildQueue();S.tot=S.q.length;S.done=0;S.shown=[];S.sel=null;S.force=false}
function save(){try{
 if(S.ph==="over"){localStorage.removeItem(SAVE);return}
 if(["intro","mesa","fala","end","mal","fin"].includes(S.ph))localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){}}
function load(){try{const j=localStorage.getItem(SAVE);if(!j)return null;const s=JSON.parse(j);if(!(s&&s.v===3&&s.q&&s.fi))return null;s.out=s.out||{};s.left=s.left||[];return s}catch(e){return null}}
function init(){S=load()||fresh();L=null;PN=false;render()}
function restart(){try{localStorage.removeItem(SAVE)}catch(e){}fresh();L=null;PN=false;render()}
function openPanel(){PN=true;render()}
function closePanel(){PN=false;render()}

/* ================= filosofia ================= */
const okReq=r=>S.fi[r.ax]*r.s>=r.min;
function dom(){let b=null;AX.forEach(a=>{const v=S.fi[a.k];if(!b||Math.abs(v)>Math.abs(b.v))b={a,v}});return{key:b.a.k+(b.v>=0?"+":"-"),a:b.a,v:b.v}}
function philName(){
 const arr=AX.map(a=>({a,v:S.fi[a.k]})).sort((x,y)=>Math.abs(y.v)-Math.abs(x.v));
 if(Math.abs(arr[0].v)<2)return"Sociedade ainda sem rumo";
 const adj=o=>o.v>0?o.a.adjP:o.a.adjN;
 return"Sociedade "+adj(arr[0])+(Math.abs(arr[1].v)>=3?" e "+adj(arr[1]):"")}
function credo(){const d=dom();return Math.abs(d.v)<2?"“Ainda não sabemos quem somos.”":(d.v>0?d.a.credoP:d.a.credoN)}
function rumo(){
 const d={};S.hist.slice(-4).forEach(p=>{for(const k in p)d[k]=(d[k]||0)+p[k]});
 const arr=AX.map(a=>({a,v:d[a.k]||0})).filter(x=>x.v).sort((x,y)=>Math.abs(y.v)-Math.abs(x.v));
 return{arr,txt:arr.length?"Rumo atual: cada vez mais "+arr.slice(0,2).map(o=>o.v>0?o.a.lp:o.a.ln).join(" e ")+".":"Rumo atual: ainda sem padrão. Suas escolhas não formam uma linha clara."}}

/* ================= saída definitiva ================= */
/* Eterno com humor 0 abandona a mesa para sempre: sem crise, sem segunda chance. */
function sweep(){
 if(S.era<1)return[];
 const gone=Object.keys(S.mood).filter(k=>S.mood[k]<=0&&!S.out[k]);
 gone.forEach(k=>{S.out[k]=true;S.mood[k]=0});
 return gone}

/* ================= rodadas ================= */
function fillShown(){
 const av=k=>!S.out[k];
 const sh=S.shown.filter(t=>{const e=evByT(t);return e&&av(rep(e))});
 const used=new Set(sh.map(t=>rep(evByT(t))));
 const cand=S.q.filter(e=>!sh.includes(e.t)&&av(rep(e)));
 while(sh.length<3&&cand.length){
  const i=Math.floor(Math.random()*cand.length),e=cand.splice(i,1)[0];
  if(used.has(rep(e)))continue;used.add(rep(e));sh.push(e.t)}
 S.shown=sh}
function startRound(){
 L=null;
 S.left=[];S.force=false;S.sel=null;
 fillShown();
 if(!S.shown.length){endEra();return}
 S.ph="mesa";Snd.play("alert");render()}
function hear(i){const t=S.shown[i];if(!t||S.ph!=="mesa")return;S.sel=t;S.ph="fala";Snd.play("pick");render()}
function back(){if(S.force||S.ph!=="fala")return;S.sel=null;S.ph="mesa";render()}

function eff(c){
 let f=c.f,m=c.m||{},late=false;
 if(c.alt&&S.fl[c.alt.k]){f=c.alt.f;m=c.alt.m||m;late=true}
 return{f,m,late}}
function pick(i){
 const ev=selEv(),c=ev&&ev.c[i];
 if(!c||S.ph!=="fala")return;
 if(c.req&&!okReq(c.req))return;
 if(!c.all&&S.out[c.e])return;
 let f=c.f,m=c.m||{},w=c.w,late=false;
 if(c.alt&&S.fl[c.alt.k]){f=c.alt.f;m=c.alt.m||m;w=c.alt.w;late=true;delete S.pend[c.alt.k]}
 m=Object.fromEntries(Object.entries(m).filter(([k])=>!S.out[k]));
 const b0=[S.food,S.pop,S.land];
 S.food=Math.max(0,S.food+f[0]);S.pop=Math.max(0,S.pop+f[1]);S.land=clamp(S.land+f[2],1,19);
 let starve=false;if(S.food===0){S.pop=Math.max(0,S.pop-1);starve=true}
 const dl=[S.food-b0[0],S.pop-b0[1],S.land-b0[2]];
 const md={};for(const k in m){const o=S.mood[k];S.mood[k]=clamp(o+m[k],0,10);md[k]=S.mood[k]-o}
 const p=c.p||{};for(const k in p)S.fi[k]=clamp(S.fi[k]+p[k],-10,10);
 S.hist.push(p);if(S.hist.length>12)S.hist.shift();
 S.used[rep(ev)]=1;if(!c.all)S.used[c.e]=1;
 if(c.fl){S.fl[c.fl]=1;S.pend[c.fl]=c.pend}
 for(const k in S.bld)if(+k>=S.land)delete S.bld[k];
 let bh=0;if(c.b){const free=H.findIndex((h,j)=>j>0&&j<S.land&&!S.bld[j]&&h.ter!=="a");if(free>0){S.bld[free]=c.b;bh=free}}
 const nh=[],lh=[];for(let j=b0[2];j<S.land;j++)nh.push(j);for(let j=S.land;j<b0[2];j++)lh.push(j);
 dl.forEach((v,k)=>{
  if(v>0&&(!S.best||v>S.best.v))S.best={v,t:"+"+v+" "+R[k][0]+" "+R[k][1]+" (“"+c.l+"”)"};
  if(v<0&&(!S.worst||-v>S.worst.v))S.worst={v:-v,t:v+" "+R[k][0]+" "+R[k][1]+" (“"+c.l+"”)"}});
 const warn=Object.keys(S.mood).filter(k=>S.mood[k]<=2&&S.mood[k]>0);
 const reb=sweep();
 const net=dl[0]+dl[1]+dl[2]-(starve?1:0);
 const rk=rep(ev),rx=md[rk]>0?"😊":md[rk]<0?"😠":"😐";
 L={c,w,late,dl,md,starve,nh,lh,bh,warn,reb,ev,p,net,rx,rk};
 S.q=S.q.filter(x=>x!==ev);S.shown=S.shown.filter(t=>t!==ev.t);S.sel=null;if(!ev.cr)S.done++;
 S.diary.push(ev.t+": "+c.l+" → "+dl.map((v,k)=>v?(v>0?"+":"")+v+" "+R[k][0]:"").filter(Boolean).join(" ")+(late?" ⏳":""));
 S.ph=S.pop<=0?"over":"rcpt";
 if(c.b)Snd.play("build");
 Snd.play(S.ph==="over"?"lose":(net>=0&&!starve?"good":"bad"));
 if(reb.length)Snd.play("rebel");
 render()}
function next(){
 L=null;
 startRound()}
function endEra(){
 const neg=Object.keys(E).filter(k=>!S.used[k]);
 neg.filter(k=>!S.out[k]).forEach(k=>S.mood[k]=clamp(S.mood[k]-1,0,10));S.neg=neg.filter(k=>!S.out[k]);S.left=sweep();S.ph="end";S.shown=[];S.sel=null;render()}
function ans(i){
 const a=ERAS[S.era].q.a[i];
 for(const k in a[1])if(!S.out[k])S.mood[k]=clamp(S.mood[k]+a[1][k],0,10);
 for(const k in a[2])S.fi[k]=clamp(S.fi[k]+a[2][k],-10,10);
 S.hist.push(a[2]);if(S.hist.length>12)S.hist.shift();
 S.used={};S.best=null;S.worst=null;L=null;S.left=sweep().concat(S.left);
 if(S.era+1<ERAS.length){S.era++;setupEra();S.ph="intro";Snd.play("era")}
 else{S.mal=dom().key;S.ph="mal";Snd.play("rebel")}
 render()}
function malOk(c){return S[RES[c.r]]>=c.min&&S.mood[c.e]>=3}
function finale(i){const c=MAL[S.mal].c[i];S.res={ok:malOk(c),i};S.ph="fin";Snd.play(S.res.ok?"win":"lose");render()}
function share(btn){
 const M=MAL[S.mal],txt="Mesa dos Eternos: "+philName()+" "+credo()+"\nGrande Mal: "+M.n+" — "+(S.res&&S.res.ok?"sobrevivemos! 🌅":"caímos. 🕳️")+"\n🍞 "+S.food+" 👥 "+S.pop+" 🗺️ "+S.land+"/19";
 const done=()=>{btn.textContent="Copiado!"};
 try{navigator.clipboard.writeText(txt).then(done,()=>prompt("Copie:",txt))}catch(e){prompt("Copie:",txt)}}

/* ================= visão ================= */
function hexes(){
 let s='<svg class="map" viewBox="0 0 400 320" role="img" aria-label="Mapa da ilha">';
 H.forEach((h,i)=>{const open=i<S.land;let cl="hx "+(open?"t-"+h.ter:"lk");if(ANIM&&L.nh.includes(i))cl+=" nw";if(ANIM&&L.lh.includes(i))cl+=" ls";
  s+='<g transform="translate('+h.x.toFixed(1)+","+h.y.toFixed(1)+')"><polygon class="'+cl+'" points="'+PTS+'"/>';
  if(open){const tr={f:"🌲",m:"⛰️",a:"💧"}[h.ter];if(i===0)s+='<text class="bd">🏕️</text>';else{if(tr)s+='<text class="tr" y="-14">'+tr+"</text>";if(S.bld[i])s+='<text class="bd'+(ANIM&&L.bh===i?" bnew":"")+'" y="4">'+S.bld[i]+"</text>"}}else s+='<text class="tr" style="opacity:.3">?</text>';
  s+="</g>"});
 if(ANIM){let n=0;L.dl.forEach((v,k)=>{if(!v)return;const hi=k===0?(L.bh||0):k===2?(L.nh[0]!==undefined?L.nh[0]:(L.lh[0]!==undefined?L.lh[0]:0)):0,h=H[hi];
  s+='<text class="fl '+(v>0?"g":"b")+'" x="'+h.x.toFixed(1)+'" y="'+(h.y+8-n*15).toFixed(1)+'" text-anchor="middle" style="animation-delay:'+(n*.3)+'s">'+(v>0?"+":"")+v+" "+R[k][0]+"</text>";n++})}
 return s+"</svg>"}
function fxHtml(){
 const l=L,good=l.net>=0&&!l.starve&&!l.reb.length;
 const icon=l.c.vx||l.c.b||(l.starve?"🥀":(l.dl[0]>0?"🍞":l.dl[1]>0?"🧑":l.dl[2]>0?"🌿":good?"✨":"💥"));
 let h='<div class="fx" aria-hidden="true"><div class="flash '+(good?"g":"b")+'"></div><div class="cut"><b>'+icon+"</b><span>"+l.c.l+"</span></div>";
 const em=[["🍞","🥀"],["🧑","😢"],["🌿","🍂"]],rnd=(a,b)=>a+Math.random()*(b-a);
 const part=(e,up)=>'<span class="pt" style="--dx:'+rnd(-130,130).toFixed(0)+"px;--dy:"+(up?rnd(-150,-50):rnd(40,120)).toFixed(0)+"px;--r:"+rnd(-60,60).toFixed(0)+"deg;animation-delay:"+rnd(0,.5).toFixed(2)+'s">'+e+"</span>";
 l.dl.forEach((v,k)=>{if(!v)return;for(let j=0;j<Math.min(7,Math.abs(v)*2+2);j++)h+=part(em[k][v>0?0:1],v>0)});
 if(l.c.b)for(let j=0;j<6;j++)h+=part(j%2?"✨":"🔨",true);
 if(l.reb.length||l.starve)for(let j=0;j<5;j++)h+=part("🔥",true);
 return h+"</div>"}
function visorBody(){
 const r=rumo(),d=dom();
 let h='<p class="vn">'+philName()+'</p><p class="vc">'+credo()+'</p><p class="mut vr">'+r.txt+"</p>";
 h+='<div class="axs">'+AX.map(a=>{const v=S.fi[a.k],t=(r.arr.find(o=>o.a===a)||{v:0}).v,w=Math.abs(v)*5,left=v<0?50-w:50;
  return'<div class="ax"><span class="al'+(v<0?" on":"")+'">'+a.ni+" "+a.neg+'</span><div class="trk" role="img" aria-label="'+a.neg+" a "+a.pos+": "+v+'"><i class="fill" style="left:'+left+"%;width:"+w+"%;background:"+a.c+'"></i><b class="mid"></b></div><span class="ar'+(v>0?" on":"")+'">'+a.pos+" "+a.pi+'</span><span class="tn" aria-hidden="true">'+(t>0?"▶":t<0?"◀":"")+"</span></div>"}).join("")+"</div>";
 if(S.era>=3&&MAL[d.key])h+='<p class="mut vs">🌑 Sombra à espreita: <b>'+MAL[d.key].ic+" "+MAL[d.key].n+"</b></p>";
 return h}
function panelHtml(){
 let h='<div class="modal" onclick="if(event.target===this)closePanel()"><div class="sheet" role="dialog" aria-label="Filosofia da sociedade"><div class="vh"><h2>🧭 Filosofia</h2><button class="btn s mini" onclick="closePanel()">Fechar</button></div>'+visorBody();
 const pend=Object.values(S.pend);
 if(pend.length)h+='<h3 class="sh">⏳ Consequências pendentes</h3>'+pend.map(t=>'<p class="mut">'+t+"</p>").join("");
 if(S.diary.length)h+='<h3 class="sh">📖 Diário das decisões ('+S.diary.length+')</h3><ul>'+S.diary.map(d=>"<li>"+d+"</li>").join("")+"</ul>";
 return h+'<p><button class="btn s mini" onclick="if(confirm(\'Recomeçar do zero?\'))restart()">Reiniciar partida</button></p></div></div>'}
function cast(){
 const sel=S.ph==="fala"&&selEv()?rep(selEv()):null;
 return'<div class="cast">'+Object.keys(E).map(k=>{
  const v=S.mood[k],rebel=!!S.out[k],idx=S.shown.findIndex(t=>{const e=evByT(t);return e&&rep(e)===k});
  const ask=idx>=0&&S.ph==="mesa",talk=sel===k||((S.ph==="rcpt"||S.ph==="over")&&L&&L.rk===k);
  const badge=ask?'<i class="bang">❗</i>':(S.ph==="rcpt"&&L&&L.rk===k?'<i class="bang r">'+L.rx+"</i>":"");
  const inner=badge+'<span class="em">'+(rebel?"🚪":E[k].i)+'</span><span class="nm">'+(rebel?"Saiu":E[k].n)+"</span>"+(S.era>0&&!rebel?'<span class="mb'+(v<=2?" lo":"")+'"><i style="width:'+v*10+"%;background:"+E[k].c+'"></i></span>':"");
  const cls="av"+(ask?" ask":"")+(talk?" sp":"")+(rebel?" rb":"");
  return ask?'<button class="'+cls+'" style="--c:'+E[k].c+'" onclick="hear('+idx+')" aria-label="Ouvir '+E[k].n+'">'+inner+"</button>":'<div class="'+cls+'" style="--c:'+E[k].c+'">'+inner+"</div>"}).join("")+"</div>"}
function pc(v){return'<span class="'+(v>0?"up":"dn")+'">'+(v>0?"+":"−")+Math.abs(v)}
function sub(c){
 const x=eff(c),p=[];
 x.f.forEach((v,k)=>{if(v)p.push(pc(v)+" "+R[k][0]+"</span>")});
 if(c.b)p.push('<span class="up">+1 🏗️ obra</span>');
 if(S.era>0)Object.keys(x.m).forEach(k=>{const v=x.m[k];if(v&&!S.out[k])p.push(pc(v)+" "+E[k].i+" "+E[k].n+"</span>")});
 if(c.fl)p.push('<span class="fu">⏳ rende no futuro</span>');
 if(x.late)p.push('<span class="fu">⏳ efeito do passado</span>');
 return p.length?p.join(" · "):"sem efeito imediato"}
function chip(v,t,cls){return'<span class="chip '+(cls||(v>0?"g":"b"))+'">'+(v>0?"+":"")+v+" "+t+"</span>"}

function render(){
 const er=ERAS[S.era];
 ANIM=(S.ph==="rcpt"||S.ph==="over")&&!!L&&!L.fxDone;
 Snd.scene(S.ph==="mal"||S.ph==="fin"?"mal":S.era);
 const bump=k=>ANIM&&L.dl[k]?(L.dl[k]>0?" up":" dn"):"";
 let h='<div class="top"><h1>Mesa dos Eternos</h1><div class="tools"><button class="ic'+(Snd.sfx?"":" off")+'" onclick="tgSfx()" aria-label="Efeitos sonoros" aria-pressed="'+Snd.sfx+'">🔊</button><button class="ic'+(Snd.mus?"":" off")+'" onclick="tgMus()" aria-label="Música" aria-pressed="'+Snd.mus+'">🎵</button><button class="ic" onclick="openPanel()" aria-label="Filosofia e diário">🧭</button></div></div>';
 h+='<div class="res"><span class="pill'+bump(0)+'">🍞 '+S.food+'</span><span class="pill'+bump(1)+'">👥 '+S.pop+'</span><span class="pill'+bump(2)+'">🗺️ '+S.land+"/19</span></div>";
 h+='<div class="era">'+er.ic+" Era "+(S.era+1)+" de "+ERAS.length+": "+er.n+" · "+philName()+"</div>";
 const done=S.ph==="intro"?0:(S.ph==="end"||S.ph==="mal"||S.ph==="fin")?S.tot:S.done;
 h+='<div class="dots" aria-label="Progresso da era">'+Array.from({length:S.tot},(_,i)=>'<i class="'+(i<done?"on":"")+'"></i>').join("")+"</div>";
 h+='<div class="stage'+(ANIM&&!(L.net>=0&&!L.starve)?" shake":"")+'">'+hexes()+(ANIM?fxHtml():"")+"</div>";
 if(ANIM)L.fxDone=true;
 h+=cast();

 if(S.ph==="intro")h+='<div class="panel"><h2>'+er.ic+" Era "+(S.era+1)+": "+er.n+"</h2><p>"+er.d+'</p><p class="why">'+er.nova+'</p>'+(S.left.length?'<p class="why" style="border-color:var(--b)">🚪 <b>'+S.left.map(k=>E[k].n).join(", ")+"</b> abandonou a mesa para sempre.</p>":"")+'<button class="btn" onclick="startRound()">Começar a era</button></div>';

 if(S.ph==="mesa")h+='<div class="panel"><h2>Quem você escuta?</h2><p class="mut">Os eternos com ❗ querem falar com você. Escute um e decida por ele.</p><div class="asks">'+S.shown.map((t,i)=>{const e=evByT(t),k=rep(e);return'<button class="ask-card" style="--c:'+E[k].c+'" onclick="hear('+i+')"><span class="em">'+E[k].i+'</span><span><b>'+E[k].n+"</b><small>"+e.t+"</small></span></button>"}).join("")+"</div></div>";

 if(S.ph==="fala"){const ev=selEv(),k=rep(ev);
  h+='<div class="panel talk" style="--c:'+E[k].c+'"><div class="who"><span class="bigav">'+E[k].i+"</span><div><small>"+(ev.ac?"🎲 Acaso · ":"")+ev.t+"</small><b>"+E[k].n+" "+E[k].v+'</b></div></div><p class="say">“'+ev.say+'”</p></div><div class="choices">'+ev.c.map((c,i)=>{
   if(c.x&&!okReq(c.req))return"";
   const self=!c.all&&c.e===k,dis=!c.all&&!!S.out[c.e];
   const tag=(c.x?"🔓 ":"")+(c.all?"🌍 Para a sociedade":self?"✨ Para "+E[c.e].n+" (ele mesmo)":"👤 Para "+E[c.e].n+" (outro eterno)");
   const col=c.all?"var(--g)":E[c.e].c;
   return'<button class="ch'+(c.x?" sec":"")+'" style="--c:'+col+'" onclick="pick('+i+')"'+(dis?" disabled":"")+'><span class="tg">'+tag+"</span><b>"+c.l+'</b><small class="sub">'+(dis?"Já deixou a mesa: indisponível":sub(c))+"</small></button>"}).join("")+"</div>"+
   (S.force?"":'<button class="btn s mini" onclick="back()">← Ouvir outro eterno</button>')}

 if(S.ph==="rcpt"||S.ph==="over"){const l=L;
  const phChips=Object.keys(l.p).filter(k=>l.p[k]).map(k=>{const a=AX.find(x=>x.k===k),v=l.p[k];return'<span class="chip n">🧭 '+Math.abs(v)+" "+(v>0?a.pi+" "+a.pos:a.ni+" "+a.neg)+"</span>"}).join("");
  h+='<div class="panel"><h2>O que mudou</h2><p><b>'+l.rx+" "+E[l.rk].n+":</b> "+l.c.l+'</p><div class="chips">'+l.dl.map((v,k)=>v?chip(v,R[k][0]+" "+R[k][1]):"").join("")+(l.c.b?'<span class="chip g">+1 🏗️ obra</span>':"")+(l.starve?'<span class="chip b">🍞 Fome: -1 gente</span>':"")+
   (S.era>0?Object.keys(l.md).filter(k=>l.md[k]).map(k=>chip(l.md[k],E[k].i+" "+E[k].n+" (humor)")).join(""):"")+phChips+"</div>"+
   '<p class="why'+(l.late?" late":"")+'">'+l.w+"</p>"+
   (S.era>0&&l.warn.length?'<p class="mut">⚠️ Insatisfeitos: '+l.warn.map(k=>E[k].n).join(", ")+"</p>":"")+
   (l.reb.length?'<p class="why" style="border-color:var(--b)">🚪 <b>'+l.reb.map(k=>E[k].n).join(", ")+"</b> perdeu a paciência e abandonou a mesa para sempre. Suas cartas e sua voz não voltam.</p>":"")+
   (S.ph==="over"?'<p class="why" style="border-color:var(--b)"><b>A sociedade desapareceu.</b></p><button class="btn" onclick="restart()">Recomeçar</button>':'<button class="btn" onclick="next()">Continuar</button>')+"</div>"}

 if(S.ph==="end"){
  h+='<div class="panel"><h2>Fim da era: '+er.n+"</h2><p>Melhor ganho: <b>"+(S.best?S.best.t:"nenhum")+"</b><br>Maior perda: <b>"+(S.worst?S.worst.t:"nenhuma")+"</b></p>"+
   '<p class="mut">Rumo da sociedade: <b>'+philName()+"</b></p>"+
   (S.left.length?'<p class="why" style="border-color:var(--b)">🚪 <b>'+S.left.map(k=>E[k].n).join(", ")+"</b> abandonou a mesa para sempre.</p>":"")+(S.neg.length?'<p class="mut">Pouco ouvidos nesta era (-1 humor): '+S.neg.map(k=>E[k].n).join(", ")+"</p>":'<p class="mut">Todos os eternos foram ouvidos.</p>')+
   '<p class="why">'+er.q.t+"</p>"+er.q.a.map((a,i)=>'<button class="btn s" onclick="ans('+i+')">'+a[0]+"</button>").join("")+"</div>"}

 if(S.ph==="mal"){const M=MAL[S.mal];
  h+='<div class="panel mal"><h2>'+M.ic+" O Grande Mal: "+M.n+'</h2><p class="mut">Nascido da filosofia da sua sociedade: <b>'+philName()+"</b>.</p><p>"+M.d+"</p><p>Quem enfrenta isso?</p></div>"+
   '<div class="choices">'+M.c.map((c,i)=>{const okR=S[RES[c.r]]>=c.min,okM=S.mood[c.e]>=3;
    return'<button class="ch" style="--c:'+E[c.e].c+'" onclick="finale('+i+')"><span class="tg">'+E[c.e].i+" "+E[c.e].n+'</span><b>'+c.l+'</b><small class="sub rq"><span class="'+(okR?"ok":"ko")+'">'+(okR?"✓":"✗")+" "+R[c.r][0]+" "+S[RES[c.r]]+"/"+c.min+'</span><br><span class="'+(okM?"ok":"ko")+'">'+(okM?"✓":"✗")+" humor de "+E[c.e].n+" "+S.mood[c.e]+"/3</span></small></button>"}).join("")+"</div>"}

 if(S.ph==="fin"){const M=MAL[S.mal],c=M.c[S.res.i],ok=S.res.ok;
  h+='<div class="panel '+(ok?"win":"lose")+'"><h2>'+(ok?"🌅 A sociedade sobreviveu":"🕳️ A sociedade caiu")+"</h2><p class=\"why"+(ok?" late":"")+'">'+(ok?c.ok:M.ko)+"</p>"+
   "<p>Você foi uma <b>"+philName().replace("Sociedade ","sociedade ")+"</b> "+credo()+"</p><p class=\"mut\">Terminou com 🍞 "+S.food+", 👥 "+S.pop+" e 🗺️ "+S.land+"/19, diante de "+M.n+".</p>"+
   '<button class="btn" onclick="restart()">Jogar de novo</button> <button class="btn s mini" onclick="share(this)">Copiar resultado</button></div>'}

 if(PN)h+=panelHtml();
 $("#app").innerHTML=h;save()}
init();
