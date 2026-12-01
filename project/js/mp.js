/* Iron Front 3D — local WiFi co-op (long-poll relay, no dependencies) */
(function(){
'use strict';
if(window.IFMP)return;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
const qp=new URLSearchParams(location.search);
const COLORS=[0x2f8fd6,0xd65a3a,0x3aa66a,0xc9a227,0x8a5ad6,0x2fb9b0,0xd04a8a,0x5a7ad6];
const AUTO=qp.get('mp')=='1';
let base=qp.get('srv')||(location.protocol=='http:'?location.origin:'');
let room=qp.get('room')||'ironfront';
let name=qp.get('name')||localStorage.getItem('if_mp_name')||'لاعب';
let id=null,seq=0,on=false,connecting=false,seq0=0;
const peers=new Map();
const team=new Map();   /* v52: LAN teammates (like a PUBG squad of 4) */
let pollCtl=null,lastSend=0,state0={t:0};
const enc=encodeURIComponent, sleep=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- panel ---------- */
const ui=document.createElement('div');ui.id='mpui';
ui.innerHTML='<div class="box">'+
 '<h3>📶 لعب محلي مع الأصدقاء</h3>'+
 '<p>شغّل الخادم المرفق على كمبيوتر واحد متصل بنفس الويفي: <b style="direction:ltr;display:inline-block">node server/local.js</b> — سيظهر عنوان مثل <b>http://192.168.1.5:8080</b>. افتح هذا العنوان على هاتفك وعلى هواتف أصدقائك.</p>'+
 '<label>عنوان الخادم (LAN)</label><input id="mpsrv" type="text" placeholder="http://192.168.1.5:8080" value="'+esc(base)+'">'+
 '<label>غرفة / فريق</label><input id="mproom" type="text" value="'+esc(room)+'">'+
 '<label>اسمك</label><input id="mpname" type="text" value="'+esc(name)+'">'+
 '<div class="st" id="mpst">غير متصل</div>'+
 '<div class="mppl" id="mppl"><div class="mpp none">لا أحد متصل بعد</div></div>'+
 '<div class="row"><button class="b g" id="mpgo">اتصال</button><button class="b d" id="mpx">إغلاق</button></div>'+
 '<div class="lnk" id="mplink" style="display:none"></div>'+
 '<div class="row"><button class="b" id="mpcopy" style="display:none">📋 نسخ عنوان الانضمام</button></div>'+
 '<p style="font-size:11.5px;opacity:.75">ملاحظة: النسخة المنشورة على الإنترنت (https) لا تستطيع الاتصال بخادم محلي غير مشفّر — استخدم النسخة التي يقدّمها الخادم المحلي نفسه على الشبكة.</p>'+
 '</div>';
document.body.appendChild(ui);
function st(t,err){const e=$('mpst');if(e){e.textContent=t;e.className='st'+(err?' err':'')}}
function renderPeers(){
 const el=$('mppl');if(!el)return;let h='',i=0;
 for(const p of peers.values()){i++;const t=team.has(p.id);
  h+='<div class="mpp"><span>'+esc(p.name)+(t?' <em>✔</em>':'')+'</span><button data-id="'+esc(p.id)+'" data-n="'+esc(p.name)+'" class="'+(t?'on':'')+'">'+(t?'في فريقك':'➕ أضف للفريق')+'</button></div>'}
 el.innerHTML=h||'<div class="mpp none">لا أحد متصل بعد</div>';
 el.querySelectorAll('button[data-id]').forEach(b=>{b.onclick=()=>{
  if(team.has(b.dataset.id))team.delete(b.dataset.id);
  else{team.set(b.dataset.id,b.dataset.n);send({t:'team',name});st('✔ '+(b.dataset.n||'')+' في فريقك — '+(team.size+1)+'/4')}
  renderPeers()}})}
function fillLink(){const l=$('mplink'),c=$('mpcopy');if(!base){l.style.display=c.style.display='none';return}
 const u=base.replace(/\/+$/,'')+'/?mp=1&room='+enc(room)+'&name='+enc(name);
 l.style.display=c.style.display='block';l.textContent='🔗 '+u;l.dataset.u=u}
function open(){fillLink();ui.classList.add('on')}
function close(){ui.classList.remove('on')}
$('mpx').onclick=close;
$('mpcopy').onclick=()=>{const u=$('mplink').dataset.u||'';try{navigator.clipboard.writeText(u);st('تم نسخ العنوان ✔')}catch(e){st('انسخ العنوان يدوياً',1)}};
$('mpgo').onclick=()=>{if(on)disconnect();else connect()};

/* ---------- networking ---------- */
async function connect(){
 if(on||connecting)return;connecting=true;
 base=($('mpsrv').value||'').trim().replace(/\/+$/,'');
 room=($('mproom').value||'ironfront').trim()||'ironfront';
 name=($('mpname').value||'لاعب').trim()||'لاعب';
 if(!/^https?:\/\//.test(base)){st('أدخل عنوان الخادم كاملاً (http://...)',1);connecting=false;return}
 localStorage.setItem('if_mp_name',name);fillLink();
 st('جارٍ الاتصال…');
 try{
  const r=await fetch(base+'/mp/join?room='+enc(room)+'&name='+enc(name),{cache:'no-store'});
  if(!r.ok)throw new Error('HTTP '+r.status);
  const j=await r.json();
  id=j.id;seq=0;seq0=0;on=true;connecting=false;peers.clear();
  for(const p of j.players||[])ensurePeer(p);
  $('mpgo').textContent='قطع الاتصال';$('mpgo').className='b d';
  st('متصل ✔ — الغرفة: '+room+' · شارك عنوان الانضمام مع أصدقائك');
  pollLoop();
 }catch(e){connecting=false;st('تعذر الاتصال — تأكد أن الخادم يعمل وأن هاتفك على نفس الويفي',1);console.warn('mp connect',e)}
}
function disconnect(){
 on=false;if(pollCtl)try{pollCtl.abort()}catch(e){}
 if(id&&base)fetch(base+'/mp/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({room,id,msg:{t:'bye'}}),keepalive:true}).catch(()=>{});
 id=null;seq=0;for(const [k,p] of peers)removePeer(k,p);peers.clear();
 $('mpgo').textContent='اتصال';$('mpgo').className='b g';st('غير متصل');
}
async function pollLoop(){
 while(on){
  pollCtl=typeof AbortController!='undefined'?new AbortController():null;
  try{
   const r=await fetch(base+'/mp/poll?room='+enc(room)+'&id='+enc(id)+'&since='+seq,{cache:'no-store',signal:pollCtl&&pollCtl.signal});
   if(!r.ok)throw new Error('HTTP '+r.status);
   const j=await r.json();
   if(typeof j.seq=='number')seq=j.seq;
   for(const m of j.msgs||[])handle(m);
  }catch(e){if(!on)break;await sleep(700)}
 }
}
function send(msg){
 if(!on||!id||!base)return;
 fetch(base+'/mp/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({room,id,msg})}).catch(()=>{});
}
function handle(m){
 if(!m||m.id===id)return;const msg=m.msg||{};
 if(msg.t=='hi'){ensurePeer({id:m.id,name:msg.name,color:msg.color});renderPeers()}
 else if(msg.t=='team'){team.set(m.id,msg.name||'لاعب');renderPeers();st('🤝 '+(msg.name||'لاعب')+' أضافك إلى فريقه')}
 else if(msg.t=='bye'){const p=peers.get(m.id);if(p)removePeer(m.id,p);team.delete(m.id);renderPeers()}
 else if(msg.t=='st'){const p=ensurePeer({id:m.id,name:msg.name,color:msg.color});if(!p)return;
  p.tx=+msg.x||0;p.ty=+msg.y||0;p.tz=+msg.z||0;p.tyaw=+msg.yaw||0;p.pr=!!msg.pr;p.cr=!!msg.cr;p.pl=msg.pl!==0;p.last=performance.now();
  if(p.av){p.av.visible=p.pl}}
 else if(msg.t=='sh'){const p=peers.get(m.id);if(p){const I=window.__IF;if(I&&I.snd){try{I.snd('eshot',.85,undefined,{x:p.tx,z:p.tz})}catch(e){}}}}
}
function ensurePeer(o){
 if(!o||!o.id)return peers.get(o&&o.id);
 let p=peers.get(o.id);
 if(!p){p={id:o.id,name:o.name||'لاعب',color:o.color,av:null,tx:0,ty:0,tz:0,tyaw:0,x:0,y:0,z:0,yaw:0,pr:false,cr:false,pl:true,last:performance.now()};peers.set(o.id,p);makeAv(p)}
 else{if(o.name)p.name=o.name;if(o.color!=null)p.color=o.color}
 return p;
}
function makeAv(p){
 const I=window.__IF;if(!I||!I.SC||!I.human)return;
 try{
  const av=I.human(p.color||0x2f8fd6,0,0x111111,0,false);av.visible=false;I.SC.add(av);p.av=av;
  const cv=document.createElement('canvas');cv.width=256;cv.height=64;const x=cv.getContext('2d');
  x.fillStyle='rgba(0,0,0,.55)';x.beginPath();x.roundRect?x.roundRect(4,8,248,44,10):x.rect(4,8,248,44);x.fill();
  x.font='bold 30px Tahoma,Arial';x.fillStyle='#9fe8ff';x.textAlign='center';x.textBaseline='middle';x.fillText(p.name,128,32);
  const t=new THREE.CanvasTexture(cv);t.minFilter=THREE.LinearFilter;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));
  sp.scale.set(2.6,.65,1);sp.position.y=2.45;av.add(sp);p.tag=sp;
 }catch(e){console.warn('mp avatar',e)}
}
function removePeer(kid,p){if(p.av){try{window.__IF.SC.remove(p.av)}catch(e){}}peers.delete(kid)}

/* ---------- per-frame ---------- */
function tick(dt){
 const I=window.__IF;if(!I)return;
 const P=I.P;
 for(const p of peers.values()){
  if(!p.av)makeAv(p);
  if(!p.av)continue;
  const now=performance.now();
  if(now-p.last>12000){p.av.visible=false;continue}
  const k=Math.min(1,dt*8);
  const px=p.x+(p.tx-p.x)*k,pz=p.z+(p.tz-p.z)*k;
  p.y+=(p.ty-p.y)*Math.min(1,dt*10);
  let dy=p.tyaw-p.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));p.yaw+=dy*Math.min(1,dt*9);
  const moved=Math.hypot(px-p.x,pz-p.z);p.x=px;p.z=pz;
  p.av.position.set(p.x,p.y+(p.pr?.12:0),p.z);
  p.av.rotation.y=p.yaw+Math.PI;
  p.av.rotation.x+=((p.pr?Math.PI*.49:0)-p.av.rotation.x)*Math.min(1,dt*9);
  if(p.tag)p.tag.rotation.y=-(p.av.rotation.y);
  try{I.anim(p.av,Math.min(9,moved/Math.max(dt,.001)),dt)}catch(e){}
  if(p.pr){}else if(p.cr){const u=p.av.userData;if(u&&u.lL){u.lL.rotation.x=-.9;u.lR.rotation.x=-.8;u.kL.rotation.x=1.45;u.kR.rotation.x=1.35;u.rt.position.y=-.33}}
  p.av.visible=p.pl;
 }
 if(!on||!id||I.ST!='play')return;
 const now=performance.now();
 if(now-lastSend<110)return;lastSend=now;
 send({t:'st',x:+P.x.toFixed(2),z:+P.z.toFixed(2),y:+(P.y||0).toFixed(2),yaw:+P.yaw.toFixed(3),pr:P.prone?1:0,cr:P.crouch?1:0,pl:1,name,color:COLORS[0],hp:Math.round(P.hp)});
}
window.__NET={tick,shot:(pl)=>send({t:'sh',pl:pl?1:0})};
window.IFMP={open,close,connect,disconnect,get on(){return on},get peers(){return peers.size},get team(){return team.size},renderPeers};
addEventListener('beforeunload',()=>{if(on&&id)send({t:'bye'})});
if(AUTO&&location.protocol=='http:'){
 const go=()=>{const I=window.__IF;if(!I){setTimeout(go,600);return}open();if(base)connect()};setTimeout(go,1200);
}
})();
