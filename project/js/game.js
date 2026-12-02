window.__boot=function(){try{(function(){'use strict';
const $=i=>document.getElementById(i),LS='ironfront3d_v3';
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const D={coins:150,xp:0,lvl:1,ow:[0,1],osk:[0],ogs:[0],sk:0,gs:0,lang:'ar',q:2,mv:.8,sv:.8,ui:1,lay:{},daily:'',wheelT:0,streak:0,stage:1,sel:1,map:0,dif:1,skill:1,kills:0,hs:0,ach:{},wm:0,tm:0,gen:0,up:{hp:0,dm:0,sp:0,st:0,rl:0,ar:0},ab:1,ld:[0,1],srv:'',rq:3,zm:1,stars:{},dc:null,pid:0,cp:0,f30:0,pname:''};
let S=Object.assign({},D);try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
if(S.lv!==4){S.lay={};S.lv=4}
S.up=Object.assign({hp:0,dm:0,sp:0,st:0,rl:0,ar:0},S.up||{});
if(S.hq!==1){S.hq=1;S.q=2;if(S.tm>2)S.tm=1}
if(S.wm>2)S.wm=0;
if(S.map>2)S.map=0;
if(S.abv!==7){S.abv=7;if(S.ab!=0)S.ab=1}
if(!Array.isArray(S.ld))S.ld=[0,1];
if(S.v10!==1){S.v10=1;S.rq=3}
if(S.v12!==1){S.v12=1;S.zm=1}
S.stars=S.stars||{};if(S.cp===undefined)S.cp=0;
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}};
try{if(!S.perfSet){S.perfSet=1;const _dm=navigator.deviceMemory||8,_cc=navigator.hardwareConcurrency||4;if(_dm<=4&&_cc<=6&&S.q>1){S.q=1;localStorage.setItem(LS,JSON.stringify(S))}}}catch(e){}
const TX=[['start','ابدأ باتل رويال','START BATTLE ROYALE'],['cont','متابعة','Continue'],['chars','الشخصيات','Characters'],['arsenal','الأسلحة','Arsenal'],['shop','المتجر','Shop'],['set','الإعدادات','Settings'],['daily','مكافأة يومية','Daily reward'],['back','رجوع','Back'],['play','العب','Play'],['stage','المرحلة','Stage'],['maps','اختر الخريطة','Choose map'],['quality','الجودة','Quality'],['low','منخفضة','Low'],['med','متوسطة','Medium'],['high','عالية','High'],['mus','الموسيقى','Music'],['sfx','المؤثرات','Effects'],['diff','الصعوبة','Difficulty'],['easy','سهل','Easy'],['normal','عادي','Normal'],['hard','صعب','Hard'],['wx','الطقس','Weather'],['auto','تلقائي','Auto'],['clear','صافٍ','Clear'],['rain','مطر','Rain'],['fog','ضباب','Fog'],['ui','حجم الأزرار','Button size'],['edit','تعديل الأزرار','Edit buttons'],['resume','استئناف','Resume'],['quit','خروج','Quit'],['travel','الانتقال السريع','Fast travel'],['win','انتصار!','Victory!'],['lose','هزيمة','Defeated'],['replay','إعادة','Replay'],['next','التالي','Next'],['menu','القائمة','Menu'],['lvl','مستوى','Level'],['owned','مملوك','Owned'],['equip','تجهيز','Equip'],['equipped','مُجهّز','Equipped'],['tw','الأسلحة','Weapons'],['to','الأزياء','Outfits'],['tg','مظاهر الأسلحة','Gun skins'],['noc','عملات غير كافية','Not enough coins'],['noammo','لا ذخيرة','No ammo'],['nothing','لا شيء','Nothing'],['allydown','سقط حليف!','Ally down!'],['o_kill','اقضِ على الأعداء','Eliminate enemies'],['o_int','اجمع الوثائق (✋)','Collect intel (✋)'],['o_surv','اصمد','Survive'],['o_boss','اقضِ على القائد','Kill the commander'],['reset','مسح التقدم','Reset progress'],['zc','المدينة','City'],['zb','القاعدة العسكرية','Military base'],['zf','الغابة','Forest'],['zd','الصحراء','Desert'],['zr','الجسر','Bridge'],['dcl','تمت المطالبة','Already claimed'],['rw','المكافأة','Reward'],['unl','فتح جديد!','Unlocked!'],['wheel','عجلة الحظ','Lucky Wheel'],['spin','أدر العجلة','Spin'],['wnext','المحاولة القادمة','Next spin in'],['won','ربحت','You won'],['dup','مكرر','Duplicate'],['fpsl','FPS','FPS'],['apk','📲 تثبيت اللعبة على الهاتف','📲 Install the game'],['tod','وقت اليوم','Time of day'],['dayt','نهار','Day'],['sunset','غروب','Sunset'],['night','ليل','Night'],['rconf','اضغط مرة أخرى للتأكيد','Tap again to confirm'],['pname','اسم اللاعب','Player name'],['wk','أسبوعي','Weekly']];
const L={ar:{},en:{}};TX.forEach(x=>{L.ar[x[0]]=x[1];L.en[x[0]]=x[2]});
/* OPT-v32: labels for the optional 30 fps render cap */
[['fcap','معدل الإطارات','Frame rate'],['f60','60 إطار','60 FPS'],['f30','30 إطار · حرارة أقل','30 FPS · cooler']].forEach(x=>{L.ar[x[0]]=x[1];L.en[x[0]]=x[2]});
[['gen','الجنس','Gender'],['male','ذكر','Male'],['female','أنثى','Female'],['upg','تطوير','Upgrades'],['u_hp','الصحة','Health'],['u_dm','الضرر','Damage'],['u_sp','السرعة','Speed'],['u_st','التحمل','Stamina'],['u_rl','التلقيم','Reload'],['u_ar','الدرع','Armor'],['maxlv','أقصى مستوى','MAX'],['para','اضغط ⤒ لفتح المظلة','Press ⤒ to open chute'],['ab','التصويب عند الزوم','Zoom aim'],['abo','إيقاف','Off'],['abl','مساعد','Assist'],['abk','قفل تلقائي','Lock-on'],['car','🚗 اقترب واضغط زر الركوب','🚗 Press the wheel button to drive'],['carx','🚗 اضغط زر الركوب للنزول','🚗 Press the wheel button to exit'],['swim','🏊 سباحة','🏊 Swimming'],['res','الموارد','Resources'],['resdl','تحميل / تحقق من الموارد','Download / verify resources'],['srv','رابط خادم الموارد (اختياري)','Resource server URL (optional)'],['zs','الشاطئ','Beach'],['zv','الوادي','Valley'],['zk','قرية الغرب','West village'],['zz','قرية الشرق','East village'],['drop','📦 إمداد جوي قادم! تتبّع الدخان الأحمر','📦 Air drop incoming! Follow the red smoke'],['dead','💀 سقطت! مظلة جديدة','💀 Down! New parachute'],['spd','كم/س','km/h'],['rnone','لا توجد حزمة موارد بعد — اضغط تحميل','No resource pack yet — press download'],['rfail','تعذر الاتصال — أدخل رابط الخادم الصحيح','Cannot reach server — enter a valid URL'],['map','🗺 الخريطة','🗺 Map'],['zw','⏱ المنطقة {k} تبدأ بعد {t}','⏱ Zone {k} starts in {t}'],['zwarn','⚠ المنطقة {k} تنغلق بعد {t}','⚠ Zone {k} closing in {t}'],['zshr','🔵 المنطقة {k} تنغلق · {t}','🔵 Zone {k} closing · {t}'],['zfin','🏁 المنطقة الأخيرة','🏁 Final zone'],['zouttx','خارج المنطقة الآمنة! اركض نحو المركز','OUTSIDE THE SAFE ZONE! Run to the center'],['zban1','⚠ المنطقة {k} ستنغلق قريبًا!','⚠ ZONE {k} CLOSING SOON!'],['zban2','🔵 المنطقة تنغلق الآن!','🔵 THE ZONE IS CLOSING!'],
 ['allv','كل المراحل ›','All levels ›'],['ware','مستودع','Warehouse'],['wareh','⚔ قتال المستودع — أنت ضد 10','⚔ Warehouse brawl — you vs 10'],['boat','⛵ اقترب من القارب واضغط للإبحار','⛵ Press the wheel button to sail'],['boatx','⛵ اضغط للنزول من القارب','⛵ Press to leave the boat'],['o_clear','اقضِ على بقية الأعداء','Eliminate the remaining enemies'],['horse','🐎 اقترب واضغط لركوب الحصان','🐎 Press the wheel button to ride'],['bike','🚲 اقترب من الدراجة واضغط للركوب','🚲 Press the wheel button to ride the bike'],['bikex','🚲 اضغط للنزول من الدراجة','🚲 Press to leave the bike'],['horsex','🐎 زر ⤒ للقفز — اضغط للنزول','🐎 ⤒ to jump — press to dismount'],['zh','هضبة','Plateau'],['zcv','كهف','Cave'],['zn','قرية الشمال','North village'],['ze','قرية الشرق الأقصى','Far east village'],['chal','التحديات','Challenges'],['claim','استلام','Claim'],['royale','باتل رويال','Battle Royale'],['brlock','الملكي يفتح عند المرحلة 4','Royale unlocks at level 4'],['tapstart','اضغط للبدء — ملء الشاشة','TAP TO START — FULL SCREEN'],['o_br','آخر ناجٍ — تبقّى','Last survivor — left'],['left','عدو','left'],
 ['ty_kill','اقضِ على الأعداء','Eliminate enemies'],['ty_intel','اجمع الوثائق','Collect intel'],['ty_surv','اصمد','Survive'],['ty_br','آخر ناجٍ (ملكي)','Last survivor'],['ty_boss','اقتل القائد','Kill the boss'],
 ['rs_time','الوقت','Time'],['rs_k','إقصاءات','Eliminations'],['rs_zk','سقطوا بالمنطقة','Zone kills'],['rs_hs','تصويبات رأس','Headshots'],['rs_acc','الدقة','Accuracy'],['rs_zone','أقصى منطقة','Zone reached'],['rs_coin','عملات','Coins'],
 ['zm','طريقة الزوم','Zoom mode'],['zmh','ضغط مستمر','Hold'],['zmt','تبديل','Toggle'],['rq','دقة الرسم','Render resolution'],['disc','تم اكتشاف','Explored'],['slh','اختر السلاح الرئيسي ① والثانوي ② ثم بدّل بينهما أثناء اللعب','Pick primary ① and secondary ② — swap in-game'],['para','اضغط زر 🪂 لفتح المظلة','Press the 🪂 button to open the chute'],['paro','فُتحت المظلة','Parachute open'],['opn','فتح المظلة','OPEN CHUTE'],['fsl','⛶ شاشة كاملة','⛶ Full screen'],['dzone','لا يمكن طلب إمداد خارج المنطقة الآمنة','Air-drops can only be called inside the safe zone'],['dno','لا يمكن الطلب الآن','Cannot call now'],['dnb','لا توجد إشارات إمداد','No signal flares'],['dbusy','إمداد جوي في الطريق بالفعل','A supply drop is already inbound'],['dcall','📻 تم طلب إمداد جوي — ابتعد وانتظر الطائرة','📻 Air-drop requested — plane inbound']].forEach(x=>{L.ar[x[0]]=x[1];L.en[x[0]]=x[2]});
const t=k=>L[S.lang][k]||k,nm=o=>o.n[S.lang=='ar'?0:1];
function tr(){document.documentElement.lang=S.lang;document.documentElement.dir=S.lang=='ar'?'rtl':'ltr';document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i))}

const W=[{n:['بندقية هجومية','Assault Rifle'],d:16,r:.11,m:30,a:1,p:0,sp:.02,s:1,zm:3},{n:['مسدس','Pistol'],d:24,r:.28,m:12,a:0,p:0,sp:.01,s:1,zm:2},{n:['بندقية صيد','Shotgun'],d:11,r:.8,m:6,a:0,p:400,sp:.07,s:8,zm:2},{n:['قناصة','Sniper'],d:95,r:1.2,m:5,a:0,p:600,sp:0,s:1,z:26,zm:8},{n:['بلازما','Plasma'],d:30,r:.16,m:40,a:1,p:1000,sp:.015,s:1,pl:1,zm:6}];
W.push({n:['رشاش خفيف','LMG'],d:13,r:.085,m:60,a:1,p:850,sp:.035,s:1,zm:3},{n:['بندقية تكتيكية','Tactical'],d:27,r:.19,m:24,a:0,p:950,sp:.012,s:1,zm:3},{n:['مسدس ثقيل','Heavy Pistol'],d:38,r:.34,m:8,a:0,p:700,sp:.008,s:1,zm:2},{n:['قناصة دقيقة','Precision Sniper'],d:125,r:1.45,m:4,a:0,p:1450,sp:0,s:1,z:30,zm:8},{n:['قاذف طاقة','Energy Launcher'],d:48,r:.65,m:8,a:0,p:1800,sp:.02,s:1,pl:1,zm:6});
/* v52: every player lands with a knife only - guns, vests and helmets must be found in the map */
W.push({n:['سكين 🗡️','Knife 🗡️'],d:74,r:.55,m:1,a:0,p:0,sp:0,s:1,zm:2,melee:1});
const SK=[{n:['مستكشف','Explorer'],c:0x4f8a5a,p:0,g:0,ch:0},{n:['راعي البقر','Rancher'],c:0xb94649,p:150,g:0,ch:1},{n:['ضابط','Officer'],c:0x26307a,p:200,g:0,ch:2},{n:['عميل','Agent'],c:0x25252e,p:400,g:0,ch:3},{n:['البطل','Hero'],c:0xc93a45,p:600,g:0,ch:4},{n:['قرصان','Pirate'],c:0x3a45b8,p:1500,g:0,ch:5},
 {n:['الكشّافة','Scout'],c:0x3fae8a,p:0,g:1,ch:6},{n:['اللاعب','Gamer'],c:0x2f9a6a,p:350,g:0,ch:7},{n:['المصارع','Brawler'],c:0xc97d56,p:450,g:0,ch:8},{n:['كونوئيتشي','Kunoichi'],c:0x1aa88e,p:700,g:1,ch:9},{n:['الحارسة','Ranger'],c:0x9468d8,p:500,g:1,ch:10},{n:['البروفيسور','Professor'],c:0xaec4f6,p:550,g:0,ch:11},
 {n:['النينجا','Ninja'],c:0x2f3040,p:900,g:2,ch:12},{n:['زيد','Zed'],c:0x2f9a6a,p:400,g:2,ch:13},{n:['الأورك','Orc'],c:0x1aa890,p:1100,g:2,ch:14},{n:['الروبوت بولت','Robot Bolt'],c:0x8a8eb4,p:1300,g:2,ch:15},{n:['الروبوت ألفا','Robot Alpha'],c:0x9a5ae0,p:800,g:2,ch:16},{n:['دمية الاختبار','Crash Dummy'],c:0xf3b02a,p:300,g:2,ch:17}];
SK.forEach((s,i)=>{if(!s.p&&!S.osk.includes(i))S.osk.push(i)});
const GS=[{n:['افتراضي','Default'],c:0x2b2b2b,p:0},{n:['ذهبي','Gold'],c:0xd4af37,p:300},{n:['نيون','Neon'],c:0x00e5ff,p:450},{n:['تمويه','Camo'],c:0x556b2f,p:250},{n:['دموي','Blood'],c:0xc1121f,p:500}];
const MP=[{n:['مدينة الحديد','Iron City'],g:0x557f3c,sky:0x8fb4e8,fg:.008},{n:['كثبان حمراء','Red Dunes'],g:0xc9a15f,sky:0xe8c58f,fg:.007},{n:['الوادي الأخضر','Green Valley'],g:0x3e6b36,sky:0x8dc6e8,fg:.013}];
MP.push({n:['مستودع القتال','Combat Warehouse'],g:0x4a4b52,sky:0x1a1f28,fg:.02});
/* v20: warehouse arena (lobby mode 1 vs 10) */
let WARE=0;const WARE_SPAWNS=[[-52,-52],[-26,-56],[0,-58],[26,-56],[52,-52],[-40,-30],[-14,-34],[14,-34],[40,-30],[0,-20]];
const ZN=[['zc',0,30],['zb',-120,-90],['zf',130,-110],['zd',-130,60],['zr',0,140],['zs',0,514],['zv',232,-60],['zk',-300,-250],['zz',325,225],['zh',-520,-205],['zcv',-602,-110],['zn',-60,-470],['ze',535,-120]];

// ✅ البوتات بألوان حمراء زاهية
const ET={
 g:{c:0xcc2222,hp:60,acc:.28,ad:12,r:.55,sp:3.2,rg:50,dm:7},       // Grunt - bright red
 s:{c:0xdd3333,hp:90,acc:.38,ad:16,r:.4,sp:3.8,rg:60,dm:9},         // Fighter - brighter red
 h:{c:0xaa1111,hp:220,acc:.4,ad:10,r:.35,sp:2.4,rg:50,dm:11,sc:1.25}, // Heavy - dark red
 k:{c:0xee4444,hp:70,acc:.6,ad:38,r:1.5,sp:2.6,rg:95,dm:30},        // Sniper - vivid red
 r:{c:0xff3300,hp:45,acc:.7,ad:3,r:.9,sp:6.2,rg:14,dm:9},           // Rocker - orange-red
 m:{c:0xbb2222,hp:70,acc:.25,ad:20,r:.9,sp:3.4,rg:40,dm:5},         // Medic - red
 b:{c:0xaa0011,hp:80,acc:.3,ad:20,r:1.2,sp:3,rg:40,dm:6},           // Bomber - crimson
 x:{c:0xdd2222,hp:150,acc:.4,ad:10,r:.5,sp:2.6,rg:45,dm:8,dr:.45},  // Armored - red
 j:{c:0x990000,hp:420,acc:.4,ad:14,r:.12,sp:1.8,rg:55,dm:5,sc:1.45,dr:.6}, // Boss - dark red
 // ✅ الحلفاء محتفظون بألوانهم المميزة
 a:{c:0x2d5a9a,hp:120,acc:.45,ad:14,r:.4,sp:4,rg:60,dm:10},         // Ally - blue
 ah:{c:0x2d6a9a,hp:300,acc:.4,ad:12,r:.2,sp:2.8,rg:50,dm:6,sc:1.3}, // Ally heavy - blue
 am:{c:0x2d9a6a,hp:110,acc:.35,ad:14,r:.6,sp:4,rg:45,dm:7},         // Ally medic - green
 as:{c:0x2d3a9a,hp:90,acc:.7,ad:30,r:1.4,sp:3.2,rg:90,dm:30},       // Ally sniper - navy
 // Civilian
 n:{c:0xd8d0b8,hp:40,acc:0,ad:0,r:9,sp:1.4,rg:0,dm:0}
};
const NPCL=[['الوضع خطير!','Dangerous here!'],['رأيت دورية قرب القاعدة.','Saw a patrol near the base.'],['شكراً لحمايتك!','Thanks for protecting us!']];
const ACH=[['k1','الدم الأول','First blood',()=>S.kills>=1,50],['k50','50 قتيلاً','50 kills',()=>S.kills>=50,150],['hs10','10 تصويبات رأس','10 headshots',()=>S.hs>=10,120],['st5','المرحلة 5','Stage 5',()=>S.stage>=5,200],['lv5','المستوى 5','Level 5',()=>S.lvl>=5,150]];

let AC,mg,sg,mus,ag,NB,mi=0;const SCL=[220,261.6,329.6,392,329.6,261.6,196,246.9];
function ainit(){if(AC){AC.state=='suspended'&&AC.resume();return}try{AC=new(window.AudioContext||window.webkitAudioContext)();mg=AC.createGain();const cp_=AC.createDynamicsCompressor();cp_.threshold.value=-16;cp_.knee.value=20;cp_.ratio.value=5;cp_.attack.value=.003;cp_.release.value=.22;mg.connect(cp_);cp_.connect(AC.destination);sg=AC.createGain();LPF=AC.createBiquadFilter();LPF.type='lowpass';LPF.frequency.value=20000;LPF.Q.value=.6;sg.connect(LPF);LPF.connect(mg);mus=AC.createGain();mus.connect(mg);REV=mkRev();
 const b=AC.createBuffer(1,AC.sampleRate,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;NB=b;
 const a=AC.createBufferSource();a.buffer=b;a.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=450;ag=AC.createGain();ag.gain.value=0;a.connect(f);f.connect(ag);ag.connect(sg);a.start();vol();setInterval(music,480);RES.audio()}catch(e){AC=null}}
function vol(){if(!AC)return;sg.gain.value=S.sv;mus.gain.value=S.mv*.22}
function tone(f,d,ty,v,to,out){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.type=ty||'sine';o.frequency.value=f;if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(out||sg);o.start();o.stop(n+d)}
function nz(d,v,fq){if(!AC)return;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),n=AC.currentTime;s.buffer=NB;f.type='lowpass';f.frequency.value=fq;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);s.connect(f);f.connect(g);g.connect(sg);s.start();s.stop(n+d)}
function music(){if(!AC||state=='splash'||MUSA||RES.man)return;const n=SCL[mi%8]*(mi%16<8?1:.75);tone(n,.45,'triangle',.5,0,mus);if(mi%4==0)tone(n/4,.9,'sine',.7,0,mus);mi++}
/* ===== v4: sample-based audio + resource packs ===== */
function snd0(k,v){if(!AC)return;v=v===undefined?1:v;
 if(k=='shot'){nz(.09,.45*v,2800);tone(140,.1,'square',.18*v,45)}else if(k=='pl'){tone(1100,.14,'sawtooth',.18,180);tone(300,.1,'sine',.15,80)}
 else if(k=='boom'){nz(.8,1,500);tone(70,.7,'sine',.7,18)}else if(k=='hit'){tone(1300,.05,'sine',.2)}else if(k=='hurt'){tone(160,.18,'sawtooth',.3,70)}
 else if(k=='rl'){tone(260,.05,'square',.12);setTimeout(()=>tone(520,.06,'square',.12),500);setTimeout(()=>tone(380,.05,'square',.1),1100)}
 else if(k=='pk'){tone(700,.08,'triangle',.2);setTimeout(()=>tone(1000,.1,'triangle',.2),80)}else if(k=='vc'){tone(rnd(180,260),.18,'square',.05,rnd(110,150))}else if(k=='clk'){tone(500,.04,'square',.1)}else if(k=='step'){nz(.07,.16*v,rnd(500,900));tone(rnd(70,95),.06,'sine',.1*v,50)}
 else if(k=='crash'){nz(.5,.9*v,1800);tone(120,.4,'sawtooth',.4*v,40)}else if(k=='horn'){tone(440,.5,'square',.2);tone(554,.5,'square',.16)}
 else if(k=='splash'){nz(.5,.5*v,1400)}else if(k=='streak'){tone(440,.3,'sawtooth',.2,880);tone(660,.4,'triangle',.2,1320)}else if(k=='airdrop'){tone(700,.5,'sine',.25,1000);setTimeout(()=>tone(700,.5,'sine',.25,1000),600)}
 else if(k=='door'){tone(130,.3,'sawtooth',.15,80)}else if(k=='heart'){tone(60,.18,'sine',.5,40);setTimeout(()=>tone(55,.16,'sine',.4,38),270)}}
const BUF={},SMAP={pl:['shot_plasma'],boom:['explosion1','explosion2'],hit:['hit'],hurt:['hurt'],rl:['reload'],pk:['pickup'],clk:['click'],crash:['crash'],horn:['horn'],splash:['splash1','splash2'],swim:['swim'],streak:['streak'],door:['door'],heart:['heartbeat'],swap:['swap'],whiz:['whiz1','whiz2','whiz3'],ric:['ric1','ric2','ric3'],flesh:['flesh1','flesh2'],radio:['radio'],flare:['flare'],chute:['chute'],vc:['vc1','vc2','vc3'],grunt:['grunt1','grunt2'],zone:['zone'],rush:['rush'],headshot:['headshot'],dirhit:['dirhit'],tick:['tick'],tickhi:['tickhi'],breath:['breath'],strike:['strike'],squad:['squad'],casing:['casing1','casing2','casing3'],win:['win'],lose:['lose'],star:['star']},RVB={shot:.2,eshot:.38,boom:.5,pl:.22,crash:.22,ric:.26,splash:.16,vc:.16,grunt:.12,step:.02,rl:.06,casing:.04};
let REV=null;
function mkRev(){const sr=AC.sampleRate,len=sr*1.9|0,b=AC.createBuffer(2,len,sr);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<len;i++){l+=(Math.random()*2-1-l)*.32;d[i]=l*Math.pow(1-i/len,3.4)*(i<240?i/240:1)}}
 const cv=AC.createConvolver();cv.buffer=b;const g=AC.createGain();g.gain.value=.28;cv.connect(g);g.connect(mg);return cv}
/* 3-D positional playback: distance attenuation, air absorption (low-pass), speed-of-sound delay, stereo pan, reverb send */
function play(n,vol,rate,pos,rv){const b=BUF[n];if(!b||!AC)return false;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.playbackRate.value=rate||1;let out=g,t0=0;
 if(pos){const dx=pos.x-P.x,dz=pos.z-P.z,d=Math.hypot(dx,dz)||.01,rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw),pan=clamp((dx*rx+dz*rz)/d,-1,1)*Math.min(1,d/5);
  vol*=1/(1+d/17);t0=Math.min(.7,d/340);const lf=AC.createBiquadFilter();lf.type='lowpass';lf.frequency.value=clamp(18000/(1+d/20),850,18000);g.connect(lf);out=lf;
  if(AC.createStereoPanner){const pn=AC.createStereoPanner();pn.pan.value=pan;lf.connect(pn);out=pn}}
 g.gain.value=vol;out.connect(sg);if(REV&&rv){const sd=AC.createGain();sd.gain.value=rv*(pos?1.1:.8);out.connect(sd);sd.connect(REV)}
 s.connect(g);s.start(AC.currentTime+t0);return true}
function roadAt(x,z){return Math.abs(x)<6.5||Math.abs(x-160)<6.5||Math.abs(x+160)<6.5||Math.abs(z)<6.5||Math.abs(z+160)<6.5}
/* v52: a different report for every weapon in the game */
const GUNS=[{n:['shot_rifle1','shot_rifle2','shot_rifle3','shot_rifle4'],r:1,v:.9},{n:['shot_pistol1','shot_pistol2'],r:1.02,v:.85},{n:['shot_shotgun'],r:1,v:1.05},{n:['shot_sniper'],r:1,v:1},{n:['shot_plasma'],r:1,v:.95},{n:['shot_rifle3'],r:.9,v:.95},{n:['shot_rifle2'],r:1.06,v:.9},{n:['shot_pistol2'],r:.86,v:.9},{n:['shot_sniper'],r:.87,v:1.05},{n:['shot_plasma'],r:.72,v:1},{n:[],r:1,v:0}];
function snd(k,v,wi,pos){if(!AC||k=='neigh'||k=='hoof')return;v=v===undefined?1:v;let n_=null,vol=v,rate=1;
 if(k=='shot'||k=='eshot'||k=='pl')DUCK=Math.max(DUCK,k=='eshot'?.12:.22);else if(k=='boom')DUCK=Math.max(DUCK,.6);else if(k=='crash')DUCK=Math.max(DUCK,.3);
 if(k=='shot'){const g=GUNS[clamp(wi|0,0,GUNS.length-1)];n_=g.n.length?pick(g.n):null;rate=g.r*rnd(.975,1.025);vol=g.v*v;if(!n_){snd0('shot',v*(1+(wi||0)*.03));return}}
 else if(k=='combo'){n_='combo'+clamp(wi||1,1,4);vol=.8*v}
 else if(k=='eshot'){n_='shot_enemy';rate=rnd(.92,1.1);vol=1.35*v}
 else if(k=='step'){const sx=pos?pos.x:P.x,sz=pos?pos.z:P.z;n_=inWater(sx,sz)?'splash2':roadAt(sx,sz)?pick(['step_conc1','step_conc2','step_conc3']):pick(['step_grass1','step_grass2','step_grass3']);vol=.36*v;rate=rnd(.94,1.07);if(pos&&Math.hypot(pos.x-P.x,pos.z-P.z)>34)return}
 else if(SMAP[k]){n_=pick(SMAP[k]);rate=(k=='boom'||k=='splash')?rnd(.93,1.05):k=='vc'||k=='grunt'?rnd(.92,1.1):1}
 if(n_&&BUF[n_]){play(n_,vol,rate,pos,RVB[k]||0);return}
 snd0(k=='eshot'?'shot':k,v)}
function startLoop(n,vol,rate){const b=BUF[n];if(!b||!AC)return null;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.loop=true;s.playbackRate.value=rate||1;g.gain.value=0;g.gain.setTargetAtTime(vol,AC.currentTime,.2);s.connect(g);g.connect(sg);s.start();return{s,g}}
function stopLoop(o){if(!o)return;try{o.g.gain.setTargetAtTime(0,AC.currentTime,.1);o.s.stop(AC.currentTime+.6)}catch(e){}}
let ENG=null,ENGO=null;
function engOn(){if(!AC||ENG||ENGO)return;ENG=startLoop('engine',.55,.7);if(!ENG){const o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o.frequency.value=40;f.type='lowpass';f.frequency.value=380;g.gain.value=.16;o.connect(f);f.connect(g);g.connect(sg);o.start();ENGO={o,f,g}}}
function engSet(r){if(!AC)return;if(ENG){ENG.s.playbackRate.setTargetAtTime(.6+r*1.7,AC.currentTime,.08);ENG.g.gain.setTargetAtTime(.4+r*.45,AC.currentTime,.1)}else if(ENGO){ENGO.o.frequency.setTargetAtTime(38+r*120,AC.currentTime,.08);ENGO.f.frequency.setTargetAtTime(300+r*900,AC.currentTime,.1)}}
function engOff(){if(!AC)return;if(ENG){stopLoop(ENG);ENG=null}if(ENGO){try{ENGO.g.gain.setTargetAtTime(0,AC.currentTime,.1);ENGO.o.stop(AC.currentTime+.5)}catch(e){}ENGO=null}}
const AMB={};let ambT=0;
function ambUpd(dt){if(!AC)return;ambT-=dt;if(ambT>0)return;ambT=.35;
 for(const k of['ocean','wind','rain'])if(!AMB[k]&&BUF[k])AMB[k]=startLoop(k,0,1);
 const pl=state=='play',wx=T.wx,set=(k,v)=>{if(AMB[k])AMB[k].g.gain.setTargetAtTime(pl?v*(1-.85*UG):0,AC.currentTime,.4)};
 /* v53: the ocean / river loop is removed completely - no water ambience at all */
 set('rain',wx==1?.5:0);
 set('wind',P.para?(P.open?.28:.85):.04+(wx==2?.1:0)+(P.veh?Math.min(.35,Math.abs(P.veh.sp)/70):0))}
let MUSA=null;
function musSel(){}
const use4k=()=>(S.rq|0)>=3&&typeof R!=='undefined'&&R&&R.capabilities.maxTextureSize>=4096&&(!isT||(navigator.deviceMemory||4)>=8);
const RES={man:null,img:{},url:{},tex:{},_mu:{},busy:0,base:'pack/'};
RES.get=async function(p){
 try{if(window.caches){const c=await caches.open('ironfront-res-v6'),m=await c.match(p);if(m)return await m.arrayBuffer()}}catch(e){}
 try{const r=await fetch(RES.base+p);if(r.ok)return await r.arrayBuffer()}catch(e){}
 return null};
RES.srvBase=function(){try{if(S.srv){let u=S.srv.trim();if(!/^https?:/.test(u))u='https://'+u;return u.replace(/\/*$/,'/')}const o=window.parent!==window?window.parent.location.origin:location.origin;if(/^https?:/.test(o)&&!/appassets\.local|ironfront\.local/.test(o))return o+'/'}catch(e){}return''};
RES.init=async function(){
 try{const b=await RES.get('manifest.json');if(!b)return;RES.man=JSON.parse(new TextDecoder().decode(b))}catch(e){return}
 const ld=$('ld');let n=0;const ks=Object.keys(RES.man.tex);
 await Promise.all(ks.map(async k=>{try{const b=await RES.get(RES.man.tex[k]);if(!b)return;const url=URL.createObjectURL(new Blob([b]));RES.tex[k]=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url});n++;if(ld)ld.textContent='HD '+n+'/'+ks.length}catch(e){}}));
 if(RES.man.tex4&&use4k()){await Promise.all(Object.keys(RES.man.tex4).map(async k=>{try{const b=await RES.get(RES.man.tex4[k]);if(!b)return;const url=URL.createObjectURL(new Blob([b]));RES.tex[k]=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url});RES.t4=(RES.t4||0)+1}catch(e){}}))}
 {const im=RES.man.img||{};await Promise.all(Object.keys(im).map(async k=>{try{const b=await RES.get(im[k]);if(!b)return;const url=URL.createObjectURL(new Blob([b],{type:/\.jpg$/.test(im[k])?'image/jpeg':/\.webp$/.test(im[k])?'image/webp':'image/png'}));RES.url[k]=url;RES.img[k]=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=url})}catch(e){}}))}
 for(const k in HDT)delete HDT[k];for(const k in mats)delete mats[k];delete TEX.f0;delete TEX.f1;try{applySky()}catch(e){}};
RES.audio=async function(){const m=RES.man;if(!m||RES._a||!AC)return;RES._a=1;
 const order=Object.keys(m.sfx).sort((a,b)=>(/shot|hit|step|explosion/.test(a)?0:1)-(/shot|hit|step|explosion/.test(b)?0:1));
 for(const k of order){try{const b=await RES.get(m.sfx[k]);if(!b)continue;BUF[k]=await new Promise((ok,no)=>AC.decodeAudioData(b.slice(0),ok,no))}catch(e){}}};
RES.music=async function(n){const m=RES.man;if(!m||!m.music[n])return null;if(RES._mu[n])return RES._mu[n];const b=await RES.get(m.music[n]);if(!b)return null;const ext=m.music[n].split('.').pop();return RES._mu[n]=URL.createObjectURL(new Blob([b],{type:ext=='ogg'?'audio/ogg':'audio/wav'}))};
RES.download=async function(){
 if(RES.busy)return;RES.busy=1;const log=$('rst'),bar=$('rbar'),ar=S.lang=='ar';
 try{let man=RES.man;
  if(!man){const sv=RES.srvBase();if(sv){try{const r=await fetch(sv+'pack/manifest.json');if(r.ok){man=await r.json();RES.man=man}}catch(e){}}}
  if(!man){log.textContent=t('rfail');RES.busy=0;return}
  const all=[].concat(Object.values(man.tex),Object.values(man.tex4||{}),Object.values(man.img||{}),Object.values(man.sfx),Object.values(man.music));let done=0,miss=0,dl=0,emb=0;
  const c=window.caches?await caches.open('ironfront-res-v6'):null;
  for(const p of all){let have=false;
   try{if(c&&await c.match(p))have=true}catch(e){}
   if(!have){try{const r=await fetch(RES.base+p,{method:'HEAD'});if(r.ok){have=true;emb++}}catch(e){}}
   if(!have){const sv=RES.srvBase();if(sv){try{const r=await fetch(sv+'pack/'+p);if(r.ok){const b=await r.arrayBuffer();if(c)await c.put(p,new Response(b));dl+=b.byteLength;have=true}}catch(e){}}}
   if(!have)miss++;done++;bar.style.width=(done/all.length*100)+'%';log.textContent=done+'/'+all.length+'  ·  '+(dl/1048576).toFixed(1)+' MB'}
  log.textContent=(miss?'⚠ '+miss+' '+(ar?'ملف ناقص':'missing')+' · ':'✔ ')+(ar?'جاهز ':'ready ')+(all.length-miss)+'/'+all.length+' ('+(ar?'مضمّن ':'bundled ')+emb+')';
  if(!Object.keys(RES.tex).length||dl>0){await RES.init();if(AC){RES._a=0;RES.audio()}if(state=='menu'||state=='splash')buildWorld(S.map)}
 }catch(e){log.textContent=t('rfail')}
 RES.busy=0};

/* aircraft engine drone with doppler + distance + pan (air-drop plane) */
function propOn(){const b=BUF.prop;if(!b||!AC)return null;const s=AC.createBufferSource(),g=AC.createGain(),pn=AC.createStereoPanner?AC.createStereoPanner():null;s.buffer=b;s.loop=true;g.gain.value=0;s.connect(g);if(pn){g.connect(pn);pn.connect(sg)}else g.connect(sg);s.start();return{s,g,pn}}
function propSet(o,x,y,z,vx,vz){if(!o||!AC)return;const dx=x-P.x,dz=z-P.z,dh=Math.hypot(dx,dz)||1,d=Math.hypot(dh,y-P.y-1.6),vr=(dx*vx+dz*vz)/dh,rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw);
 o.g.gain.setTargetAtTime(clamp(1.3/(1+d/70),0,1)*.85,AC.currentTime,.1);o.s.playbackRate.setTargetAtTime(clamp(340/(340+vr),.8,1.25),AC.currentTime,.12);if(o.pn)o.pn.pan.setTargetAtTime(clamp((dx*rx+dz*rz)/dh,-1,1)*Math.min(1,dh/60),AC.currentTime,.1)}
function propOff(o){if(!o||!AC)return;try{o.g.gain.setTargetAtTime(0,AC.currentTime,.12);o.s.stop(AC.currentTime+.8)}catch(e){}}


const V=THREE.Vector3,GB=new THREE.BoxGeometry(1,1,1),GC=new THREE.CylinderGeometry(.5,.5,1,14),GK=new THREE.ConeGeometry(1,1,14),GD=new THREE.DodecahedronGeometry(1),CY=new THREE.CylinderGeometry(.5,.5,1,18),CT=new THREE.CylinderGeometry(.5,.42,1,20),SPH=new THREE.SphereGeometry(.5,22,14),HEL=new THREE.SphereGeometry(.5,22,10,0,Math.PI*2,0,Math.PI/2);
const mats={},mbs={},TEX={};
function noiseTex(){if(TEX.n)return TEX.n;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#e6e6e6';x.fillRect(0,0,128,128);for(let i=0;i<2600;i++){const v=Math.random();x.fillStyle=v<.5?'rgba(0,0,0,'+(v*.16)+')':'rgba(255,255,255,'+((v-.5)*.3)+')';x.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*2,1+Math.random()*2)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return TEX.n=t}
const M=c=>mats[c]||(mats[c]=S.q==2?new THREE.MeshStandardMaterial({color:c,roughness:.82,metalness:.06,map:noiseTex(),bumpMap:noiseTex(),bumpScale:.6}):S.q==1?new THREE.MeshLambertMaterial({color:c,map:noiseTex()}):new THREE.MeshLambertMaterial({color:c})),
MM=c=>S.q==2?(mats['m'+c]||(mats['m'+c]=new THREE.MeshStandardMaterial({color:c,roughness:.4,metalness:.7}))):M(c),
MB=c=>mbs[c]||(mbs[c]=new THREE.MeshBasicMaterial({color:c}));
function ptex(tk,c){c=Number.isFinite(c)?c:0x777777;const key=tk+c;if(TEX[key])return TEX[key];const N=S.q==2?512:256,u=N/256,cv=document.createElement('canvas');cv.width=cv.height=N;const x=cv.getContext('2d');x.fillStyle='#'+c.toString(16).padStart(6,'0');x.fillRect(0,0,N,N);
 if(tk=='ground'){for(let i=0;i<46;i++){const r=(14+Math.random()*50)*u;x.fillStyle=Math.random()<.5?'rgba(0,0,0,'+(.04+Math.random()*.06)+')':'rgba(255,255,255,'+(.03+Math.random()*.05)+')';x.beginPath();x.ellipse(Math.random()*N,Math.random()*N,r,r*(.5+Math.random()*.5),Math.random()*3,0,7);x.fill()}}
 for(let i=0;i<(S.q==2?20000:6000);i++){const v=Math.random();x.fillStyle=v<.5?'rgba(0,0,0,'+v*.22+')':'rgba(255,255,255,'+(v-.5)*.2+')';x.fillRect(Math.random()*N,Math.random()*N,(1+Math.random()*2)*u*.7,(1+Math.random()*2)*u*.7)}
 if(tk=='ground'&&S.q>0){for(let i=0;i<220;i++){x.fillStyle='rgba(0,0,0,.18)';const s=(1+Math.random()*2.2)*u;x.beginPath();x.arc(Math.random()*N,Math.random()*N,s,0,7);x.fill();x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.arc(Math.random()*N-s*.3,Math.random()*N-s*.3,s*.5,0,7);x.fill()}}
 if(tk=='road'){x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1.2*u;for(let i=0;i<14;i++){x.beginPath();let px=Math.random()*N,py=Math.random()*N;x.moveTo(px,py);for(let k=0;k<5;k++){px+=(Math.random()-.5)*34*u;py+=(Math.random()-.2)*28*u;x.lineTo(px,py)}x.stroke()}
  x.fillStyle='rgba(0,0,0,.14)';for(const rx of[N*.32,N*.42,N*.58,N*.68])x.fillRect(rx,0,6*u,N);
  x.fillStyle='#e8e4d0';for(let k=0;k<4;k++)x.fillRect(125*u,k*N/4+2*u,6*u,N/4-N/8);x.fillRect(8*u,0,4*u,N);x.fillRect(244*u,0,4*u,N)}
 if(tk=='water'){x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=1.4*u;for(let i=0;i<60;i++){x.beginPath();const y=Math.random()*N,px=Math.random()*N;x.moveTo(px,y);x.quadraticCurveTo(px+20*u,y-6*u,px+50*u,y);x.stroke()}}
 const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=S.q==2?Math.min(16,R.capabilities.getMaxAnisotropy()):8;return TEX[key]=t}
function hdKey(tk,c){if(!S.q||!RES.tex.ground)return null;return tk=='road'?'road':tk=='water'?'water':tk=='ground'?(c==0xc9a15f||c==0xe6d3a0?'sand':c==0x6b6a58?'rock':'ground'):null}
const HDT={};
function hdt(k){if(HDT[k])return HDT[k];const img=RES.tex[k];if(!img)return null;const t_=new THREE.Texture(img);t_.wrapS=t_.wrapT=THREE.RepeatWrapping;t_.anisotropy=Math.min(16,R.capabilities.getMaxAnisotropy());t_.needsUpdate=true;if(k=='water'||k=='water_n')WTS.push(t_);return HDT[k]=t_}
function gmat(tk,c,rx,ry){if(!S.q)return M(c);
 const hk=hdKey(tk,c);
   if(hk){const key='hd'+hk+c;if(mats[key])return mats[key];const w=tk=='water',o={color:tk=='road'?new THREE.Color(0xbfb3a0):w?new THREE.Color(0x6fa6d6):new THREE.Color(c).multiplyScalar(1.3),map:hdt(hk)};let m_;
  /* v40: asphalt is tinted warm grey so a road can never read as a blue water strip; water stays deep blue */
  if(S.q==2){const nt=hdt(hk+'_n');if(nt){o.normalMap=nt;o.normalScale=new THREE.Vector2(w?.4:.9,w?.4:.9)}m_=new THREE.MeshStandardMaterial(Object.assign(o,{roughness:w?.12:(tk=='road'?.99:.93),metalness:w?.25:0,transparent:w,opacity:w?.9:1}))}
  else m_=new THREE.MeshLambertMaterial(Object.assign(o,{transparent:w,opacity:w?.9:1}));
  if(!w)GM.push(m_);return mats[key]=m_}
 const tt=ptex(tk,c).clone();tt.needsUpdate=true;tt.repeat.set(rx,ry);const w=tk=='water';if(w){WTS.push(tt);if(WTS.length>24)WTS.shift()}const o={color:w?0xbfd8ff:0xffffff,map:tt};const m=S.q==2?new THREE.MeshStandardMaterial(Object.assign(o,{roughness:w?.15:.92,metalness:w?.3:0,bumpMap:w?null:tt,bumpScale:1.4})):new THREE.MeshLambertMaterial(o);if(!w)GM.push(m);return m}
function facade(k){const key='f'+k;if(TEX[key])return TEX[key];
 const N=S.q==2?1024:S.q==1?512:256,u=N/256,cv=document.createElement('canvas'),em=document.createElement('canvas'),nc=document.createElement('canvas');cv.width=cv.height=nc.width=nc.height=N;em.width=em.height=4;
 const x=cv.getContext('2d'),e=em.getContext('2d'),nx=nc.getContext('2d'),bs=S.q>0?RES.tex[k?'brick':'concrete']:null,nb=S.q==2?RES.tex[k?'brick_n':'concrete_n']:null;
 if(bs){if(k)x.filter='brightness(1.3) saturate(.9)';x.drawImage(bs,0,0,N,N);x.filter='none'}
 else if(k){x.fillStyle='#a8573e';x.fillRect(0,0,N,N);for(let r=0;r<16;r++){const off=r%2?16*u:0;for(let q=-16;q<256;q+=32){const sh=Math.random()*30|0;x.fillStyle='rgb('+(150+sh)+','+(78+(sh>>1))+','+(58+(sh>>1))+')';x.fillRect((q+1)*u+off,(r*16+1)*u,30*u,14*u)}}}
 else{x.fillStyle='#d6d6d6';x.fillRect(0,0,N,N);for(let i=0;i<3000;i++){x.fillStyle='rgba(0,0,0,'+Math.random()*.1+')';x.fillRect(Math.random()*N,Math.random()*N,2*u,2*u)}}
 if(nb)nx.drawImage(nb,0,0,N,N);
 e.fillStyle='#000';e.fillRect(0,0,4,4);
 const t=new THREE.CanvasTexture(cv),te=new THREE.CanvasTexture(em);t.wrapS=t.wrapT=te.wrapS=te.wrapT=THREE.RepeatWrapping;t.anisotropy=S.q==2?8:4;
 let n=null;if(nb){n=new THREE.CanvasTexture(nc);n.wrapS=n.wrapT=THREE.RepeatWrapping;n.anisotropy=8}
 return TEX[key]={t,te,n}}
function camoTex(c){const key='c'+c;if(TEX[key])return TEX[key];const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d'),r=(c>>16)&255,g=(c>>8)&255,b=c&255,sh=f=>{const k=f<0?1+f:1,ad=f>0?255*f:0;return 'rgb('+Math.min(255,r*k+ad|0)+','+Math.min(255,g*k+ad|0)+','+Math.min(255,b*k+ad|0)+')'};
 x.fillStyle=sh(0);x.fillRect(0,0,128,128);for(const f of[-.3,.18,-.5]){x.fillStyle=sh(f);for(let i=0;i<14;i++){x.beginPath();x.ellipse(Math.random()*128,Math.random()*128,6+Math.random()*16,4+Math.random()*10,Math.random()*3,0,7);x.fill()}}
 for(let i=0;i<900;i++){x.fillStyle=Math.random()<.5?'rgba(0,0,0,.12)':'rgba(255,255,255,.07)';x.fillRect(Math.random()*128,Math.random()*128,2,2)}
 const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;return TEX[key]=t}
function faceTex(){if(TEX.face)return TEX.face;const cv=document.createElement('canvas');cv.width=128;cv.height=64;const x=cv.getContext('2d'),g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'#d9a47c');g.addColorStop(1,'#c58d66');x.fillStyle=g;x.fillRect(0,0,128,64);
 x.fillStyle='#fff';x.beginPath();x.ellipse(24,28,4,2.5,0,0,7);x.ellipse(40,28,4,2.5,0,0,7);x.fill();x.fillStyle='#2a1a10';x.beginPath();x.arc(24,28,1.8,0,7);x.arc(40,28,1.8,0,7);x.fill();
 x.strokeStyle='#3a2412';x.lineWidth=1.6;x.beginPath();x.moveTo(19,23);x.lineTo(28,22);x.moveTo(36,22);x.lineTo(45,23);x.stroke();
 return TEX.face=new THREE.CanvasTexture(cv)}
const CM=c=>S.q==0?M(c):(mats['c'+c]||(mats['c'+c]=S.q==2?new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9,metalness:0,map:camoTex(c),bumpMap:noiseTex(),bumpScale:.5}):new THREE.MeshLambertMaterial({color:0xffffff,map:camoTex(c)}))),
FCM=()=>S.q==0?M(0xe0b48f):(mats.face||(mats.face=S.q==2?new THREE.MeshStandardMaterial({color:0xffffff,roughness:.7,metalness:0,map:faceTex()}):new THREE.MeshLambertMaterial({color:0xffffff,map:faceTex()})));

let R,sc,cam,sun,hemi,world,stars,rain,gunG,flash,state='splash',edit=false,tps=false,NIGHT=0,isT='ontouchstart' in window||navigator.maxTouchPoints>0;
/* MOBILE-ONLY BUILD: touch UI always on, keyboard/mouse gameplay disabled, phones always get the touch layout */
const MOB=1;isT=true;
let APTD=[],APT=[],CO=[],ES=[],PK=[],BR=[],FX=[],TR=[],TOWERS=[],HOUSES=[],HIDES=[],DB=[],MI={},T={wt:60,wx:0,tod:.45},clock,hudT=0,kick=0,flT=0,orb=0,bob=0,tm=0,prevScr='menu',ti=0;
let dome,SKY,muz,WT,LAMP,HALO,FAC=[],GM=[],DEC=[],DI=0,wet=0,MOVECARS=[],GR=[],PGR=[],BD=[];
const MAX_COORD=1200,CZ=800;

function rgc(sz,stops){const c=document.createElement('canvas');c.width=c.height=sz;const x=c.getContext('2d'),g=x.createRadialGradient(sz/2,sz/2,0,sz/2,sz/2,sz/2);stops.forEach(s=>g.addColorStop(s[0],s[1]));x.fillStyle=g;x.fillRect(0,0,sz,sz);return c}
const FXT=[rgc(64,[[0,'rgba(255,250,210,1)'],[.25,'rgba(255,190,70,.95)'],[.6,'rgba(230,90,20,.45)'],[1,'rgba(120,20,0,0)']]),
 rgc(64,[[0,'rgba(130,130,130,.8)'],[.5,'rgba(95,95,95,.42)'],[1,'rgba(60,60,60,0)']]),
 rgc(64,[[0,'rgba(200,22,12,.95)'],[.5,'rgba(140,10,5,.6)'],[1,'rgba(90,0,0,0)']]),
 rgc(64,[[0,'rgba(220,255,255,1)'],[.3,'rgba(90,220,255,.8)'],[1,'rgba(40,150,255,0)']])].map(c=>new THREE.CanvasTexture(c));
const FXS=[3,3.4,1.8,3],FXG=[1.4,2.6,.8,.6],FXA=[1,0,0,1];
const PERFINFO={gpu:'',soft:false,qT:0,shT:0,dg:0,n:0,upd:0,ai:0,aiN:0,veh:0,env:0,ncol:0,nft:0};  /* v32: dg=0 stops all diagnostic collection */
let shake=0,BL=null,FL=null,HL=null,RS=1,chT=0,ZMS=false;const gv={sh:0,a:0,n:0},pr=()=>{const lg=Math.max(innerWidth,innerHeight)||800,d=Math.min(Math.max(devicePixelRatio||1,1),1.15),cap=[1500,1700,2100,2560][S.rq|0];return Math.max(.5,Math.min(cap/lg,d*[.9,1,1.1][S.q],1.1))*(PERFINFO.soft?.8:1)*RS};
const hs=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};
const ROOFG=new THREE.ConeGeometry(.7071,1,4);ROOFG.rotateY(Math.PI/4);
const GI=new THREE.IcosahedronGeometry(1,1),MTG=[],MTM={};
function mflash(){if(TEX.mf)return TEX.mf;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
 let g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,230,1)');g.addColorStop(.18,'rgba(255,210,110,.95)');g.addColorStop(.5,'rgba(255,140,40,.35)');g.addColorStop(1,'rgba(255,80,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
 x.translate(64,64);x.fillStyle='rgba(255,230,160,.9)';for(let i=0;i<6;i++){x.rotate(Math.PI/3);x.beginPath();x.moveTo(0,-3);x.lineTo(60,0);x.lineTo(0,3);x.closePath();x.fill()}
 return TEX.mf=new THREE.CanvasTexture(c)}

const P={sl:[0,1],bc:1,swT:0,asn:0,x:0,y:0,z:0,vy:0,yaw:0,pitch:0,hp:100,mh:100,lives:3,inv:0,veh:null,para:0,open:0,sw:0,hbT:0,ar:0,st:100,wl:[0],wi:0,am:{},rl:0,cdn:0,mesh:null,g:true,spd:0,rec:0,grenades:3,molo:0,grenadeCD:0,smoke:2,smokeCD:0,climbTo:null,vest:0,helm:0,bag:1,nHold:0,meds:0,wj:0};
const I={mx:0,mz:0,fire:0,aim:0,jump:0,run:0,crouch:0,prone:0},K={};

function initGL(){
 R=new THREE.WebGLRenderer({canvas:$('c'),antialias:!isT,powerPreference:'high-performance',stencil:false});R.info.autoReset=false;  /* OPT-v32: count every pass of the frame (shadows + PP), not just the last R.render */
 /* v30: read the GPU once. SwiftShader / llvmpipe (a CPU rasteriser, e.g. inside a VM) cannot run the lit PBR path
    at a playable rate, so the game selects the unlit low tier up front instead of stuttering. Real phones keep S.q. */
 try{const _gl=R.getContext(),_dbg=_gl.getExtension('WEBGL_debug_renderer_info');PERFINFO.gpu=String((_dbg&&_gl.getParameter(_dbg.UNMASKED_RENDERER_WEBGL))||'');PERFINFO.soft=/swiftshader|software|llvmpipe|basic render driver/i.test(PERFINFO.gpu);if(PERFINFO.soft){S.q=0;console.warn('[perf] software renderer -> low tier:',PERFINFO.gpu)}}catch(_){}
 sc=new THREE.Scene();cam=new THREE.PerspectiveCamera(75,1,.1,260);cam.rotation.order='YXZ';sc.add(cam);
 hemi=new THREE.HemisphereLight(0xffffff,0x445566,.75);sc.add(hemi);sun=new THREE.DirectionalLight(0xfff2d0,1.15);sc.add(sun,sun.target);
 const sh=sun.shadow.camera;sh.left=sh.bottom=-70;sh.right=sh.top=70;sh.near=1;sh.far=280;sun.shadow.bias=-.0004;sun.shadow.normalBias=.04;R.shadowMap.autoUpdate=false;   /* v30: shadow maps refresh at 10 Hz (big phone saving) */
 world=new THREE.Group();sc.add(world);
 const sp=[];for(let i=0;i<400;i++)sp.push(new V(rnd(-1,1),rnd(.1,1),rnd(-1,1)).normalize().multiplyScalar(220));
 stars=new THREE.Points(new THREE.BufferGeometry().setFromPoints(sp),new THREE.PointsMaterial({color:0xffffff,size:2.4,sizeAttenuation:false,fog:false,transparent:true}));stars.frustumCulled=false;stars.material.opacity=0;sc.add(stars);
 SKY={top:{value:new THREE.Color()},hor:{value:new THREE.Color()},sunDir:{value:new V(0,1,0)},sunCol:{value:new THREE.Color(1,.88,.65)},sunI:{value:1},cov:{value:.4},tm:{value:0},skyMap:{value:null},useMap:{value:0},tint:{value:new THREE.Color(1,1,1)}};
 dome=new THREE.Mesh(new THREE.SphereGeometry(120,32,20),new THREE.ShaderMaterial({uniforms:SKY,side:THREE.BackSide,depthWrite:false,depthTest:false,vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform vec3 top,hor,sunDir,sunCol,tint;uniform float sunI,cov,tm,useMap;uniform sampler2D skyMap;varying vec3 vP;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec3 d=normalize(vP);float y=max(d.y,0.);vec3 c=mix(hor,top,pow(y,.5));float s=max(dot(d,sunDir),0.);c+=sunCol*(pow(s,900.)*4.+pow(s,6.)*.18+pow(s,2.)*.07)*sunI;float mo=max(dot(d,-sunDir),0.);c+=vec3(.75,.82,1.)*(pow(mo,2500.)*3.+pow(mo,40.)*.09)*(1.-sunI)*step(0.,d.y);
if(cov>.01&&d.y>.02){vec2 uv=d.xz/(d.y+.25)*2.+vec2(tm*.01,0.);float f=n(uv)*.55+n(uv*2.1)*.3+n(uv*4.3)*.15;float cl=smoothstep(1.-cov,1.-cov+.25,f);c=mix(c,mix(vec3(1.),hor*.6,.35)*(.1+.9*sunI),cl*.8*smoothstep(.02,.2,d.y));}
if(useMap>.5){float el=asin(clamp(d.y,0.,1.))/1.5708;vec2 uv=vec2(atan(d.x,d.z)/6.2832+.5+tm*.0016,pow(el,.92));vec3 cc=texture2D(skyMap,uv).rgb*tint;cc+=sunCol*(pow(s,900.)*4.+pow(s,6.)*.14+pow(s,2.)*.06)*sunI;cc=mix(cc,hor,smoothstep(.16,0.,el)*.92);c=d.y<0.?mix(cc,hor,clamp(-d.y*6.,0.,1.)):cc;}
gl_FragColor=vec4(c,1.);}`}));dome.renderOrder=-10;dome.frustumCulled=false;sc.add(dome);
 const rp=[];for(let i=0;i<500;i++){const x=rnd(-25,25),y=rnd(0,25),z=rnd(-25,25);rp.push(new V(x,y,z),new V(x,y-.9,z))}
 rain=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(rp),new THREE.LineBasicMaterial({color:0xaac4ff,transparent:true,opacity:.5}));rain.visible=false;rain.frustumCulled=false;sc.add(rain);
 for(let i=0;i<150;i++){const ms=FXT.map((t_,k)=>new THREE.SpriteMaterial({map:t_,transparent:true,depthWrite:false,blending:FXA[k]?THREE.AdditiveBlending:THREE.NormalBlending}));const m=new THREE.Sprite(ms[0]);m.visible=false;sc.add(m);FX.push({m,ms,v:new V(),l:0,l0:1,s0:1,ci:0,g:0})}
 const TL=new THREE.MeshBasicMaterial({color:0xffe9a8,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
 for(let i=0;i<28;i++){const l=new THREE.Mesh(GB,TL);l.visible=false;l.frustumCulled=false;sc.add(l);TR.push({l,t:0})}
 BL=new THREE.PointLight(0xff9a40,0,45,2);sc.add(BL);HL=new THREE.PointLight(0xffe6b8,0,26,1.5);cam.add(HL);
 gunG=new THREE.Group();gunG.position.set(.2,-.2,-.4);cam.add(gunG);muz=new THREE.PointLight(0xffa040,0,14,2);muz.position.set(0,0,-1.2);cam.add(muz);
 LAMP=new THREE.MeshBasicMaterial({color:0x888888});
 const hc=document.createElement('canvas');hc.width=hc.height=64;const hx_=hc.getContext('2d'),hg=hx_.createRadialGradient(32,32,0,32,32,32);hg.addColorStop(0,'rgba(255,230,170,1)');hg.addColorStop(.4,'rgba(255,200,120,.35)');hg.addColorStop(1,'rgba(255,200,120,0)');hx_.fillStyle=hg;hx_.fillRect(0,0,64,64);HALO=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(hc),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0});
 clock=new THREE.Clock();applyQ();resize();addEventListener('resize',resize)
}
function applyQ(){RS=1;gv.sh=0;setPR();R.shadowMap.enabled=S.q>0;R.shadowMap.type=S.q==2?THREE.PCFSoftShadowMap:THREE.PCFShadowMap;sun.castShadow=S.q>0;const z=S.q==2?512:256;sun.shadow.mapSize.set(z,z);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}cam.far=[900,1400,1900][S.q];cam.updateProjectionMatrix();for(const k in mats)delete mats[k];FAC.length=0;GM.length=0;document.body.classList.toggle('hq',S.q==2);Object.values(mbs).forEach(m=>m.needsUpdate=true);R.toneMapping=S.q>0?THREE.ACESFilmicToneMapping:THREE.NoToneMapping;R.toneMappingExposure=1.32;{const shc=sun.shadow.camera,sz_=40;shc.left=shc.bottom=-sz_;shc.right=shc.top=sz_;shc.updateProjectionMatrix()}makeEnv();resize()}
/* v41: forced landscape. Inside a portrait preview frame (e.g. the in-app Browser panel) the page can rotate
   itself 90° and fill the viewport, so the game is playable landscape without a native fullscreen grant. */
const LND=()=>document.documentElement.classList.contains('land');
const VW=()=>LND()?innerHeight:innerWidth,VH=()=>LND()?innerWidth:innerHeight;
const pxs=e=>LND()?e.clientY:e.clientX,pys=e=>LND()?(innerWidth-e.clientX):e.clientY;
function land(on){const want=on===undefined?!LND():!!on;document.documentElement.classList.toggle('land',want);setTimeout(()=>{try{resize();applyLay()}catch(_){}},40);try{toast(want?'↻ وضع أفقي':'↕ وضع عمودي')}catch(_){}}
function resize(){if(LND()&&innerWidth>innerHeight)document.documentElement.classList.remove('land');R.setSize(VW(),VH(),false);ppSize();cam.aspect=VW()/VH();cam.updateProjectionMatrix()}
function fx(p,n,ci,sp,sz,l,gr){let k=0;for(const f of FX){if(f.l<=0){f.l=f.l0=l||.6;f.g=gr===undefined?9:gr;f.ci=ci;f.m.material=f.ms[ci];f.m.material.opacity=1;f.m.material.rotation=rnd(0,6.28);f.m.visible=true;f.m.position.copy(p);f.s0=(sz||.15)*FXS[ci]*rnd(.8,1.2);f.m.scale.setScalar(f.s0);f.v.set(rnd(-1,1),rnd(.2,1.2),rnd(-1,1)).multiplyScalar(sp||4);if(++k>=n)break}}}
function bl(p){if(!BL)return;BL.position.set(p.x,p.y+1.5,p.z);BL.intensity=S.q>0?9:0;const d=Math.hypot(P.x-p.x,P.z-p.z);shake=Math.max(shake,clamp(1-d/45,0,1)*1.2)}
function tracer(a,b){const q=TR[ti++%TR.length],l=q.l,len=a.distanceTo(b);if(len<.3)return;l.position.copy(a).lerp(b,.5);l.lookAt(b);const w=Math.min(.09,.018+len*.0006);l.scale.set(w,w,len);l.visible=true;q.t=.08}

function bx(x,y,z,w,h,d,c,solid,tex){if(solid===undefined)solid=true;const m=new THREE.Mesh(GB,M(c));m.scale.set(w,h,d);m.position.set(x,y+h/2,z);if(S.q>0&&solid){m.castShadow=m.receiveShadow=true}world.add(m);if(solid)CO.push({x,z,w,d,h:y+h});return m}
function shp(g,x,y,z,sx,sy,sz,c){const m=new THREE.Mesh(g,M(c));m.scale.set(sx,sy,sz);m.position.set(x,y,z);if(S.q>0)m.castShadow=true;world.add(m);return m}
function plane(x,z,w,d,c,y,tk,rx,ry,rot){const gnd=tk=='ground'&&w>1200&&d>1200,big=tk=='ground'&&w>200&&(S.q>0||gnd),sg=gnd?Math.round(w/(S.q>=2?13:20)):(big?(S.q>=2?96:64):1)   /* v30: coarser ground grid = far fewer triangles, same silhouette */,hk=tk&&hdKey(tk,c),geo=new THREE.PlaneGeometry(w,d,sg,sg);if(gnd&&HOLES.length)holeCut(geo,w,d,sg,x,z);
 if(hk){const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*rx,uv.getY(i)*ry)}
 if(big){const p=geo.attributes.position,E0=w/2-120;for(let i=0;i<p.count;i++){const px=p.getX(i),py=p.getY(i),e=Math.max(Math.abs(px),Math.abs(py));if(e>E0){const k=Math.min(1,(e-E0)/60);p.setZ(i,k*k*(4+7*(Math.sin(px*.09)*Math.cos(py*.07)*.5+.5)))}}geo.computeVertexNormals()}
 const g=new THREE.Mesh(geo,tk?gmat(tk,c,rx,ry):M(c));g.rotation.set(-Math.PI/2,0,rot||0);g.position.set(x,y||0,z);g.receiveShadow=S.q>0;world.add(g)}

function mtnA(x,z,w,h){if(S2D.ok&&S2D.inst('mountains',null,x,z,h,-2,rnd(-.04,.04)))return;mtn(x,z,w,h)}
function mtn(x,z,w,h){const g=new THREE.ConeGeometry(1,1,22,10),p=g.attributes.position,col=new Float32Array(p.count*3),rc=new THREE.Color([0x6a7384,0x9a6a48,0x5e7060][S.map]),sn=new THREE.Color(0xf2f6ff),sd=new THREE.Color(0xc9a070),tmp=new THREE.Color();
 for(let k=0;k<p.count;k++){const px=p.getX(k),py=p.getY(k),pz=p.getZ(k),yy=py+.5,j=hs(px*9+py,pz*9+py*5)-.5,f=yy<.99?1:0;
  p.setX(k,px*(1+j*.35*f));p.setZ(k,pz*(1+j*.35*f));p.setY(k,py+j*.16*f*(1-yy));
  tmp.copy(rc).multiplyScalar(.7+hs(px*5+yy,pz*5)*.45);
  if(S.map==1){if(yy>.7)tmp.lerp(sd,.45)}else if(yy>.68-j*.25)tmp.lerp(sn,clamp((yy-.66)*7,0,1));
  col[k*3]=tmp.r;col[k*3+1]=tmp.g;col[k*3+2]=tmp.b}
 g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();MTG.push(g);
 const mk=S.q+'_'+S.map,mt=MTM[mk]||(MTM[mk]=S.q==2?new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:0,flatShading:true}):new THREE.MeshLambertMaterial({vertexColors:true}));
 const m=new THREE.Mesh(g,mt);m.scale.set(w,h,w*rnd(.8,1.2));m.position.set(x,h/2-2,z);m.rotation.y=rnd(0,6.28);world.add(m)}
function props(){
 const c1=[0x8a6a3e,0x7a5a32,0x96744a],pr=(r1,r2)=>rpos(rnd(-60,60),rnd(-60,60),r1,r2);
 for(let i=0;i<150;i++){const p=rpos(0,0,12,MAX_COORD-20),n=1+(Math.random()*3|0);for(let k=0;k<n;k++){const s=rnd(1.1,1.5);bx(p.x+(k%2)*1.5,0,p.z+(k>>1)*1.4,s,s,s,pick(c1));if(k==2)bx(p.x+.75,1.4,p.z+.4,1.2,1.2,1.2,pick(c1))}}
 for(let i=0;i<90;i++){const p=rpos(0,0,12,MAX_COORD-20),al=Math.random()<.5;bx(p.x,0,p.z,al?3.4:.9,.55,al?.9:3.4,0xb5a37a);bx(p.x,.55,p.z,al?2.8:.8,.5,al?.8:2.8,0xa8966c)}
 for(let i=0;i<70;i++){const p=rpos(0,0,12,MAX_COORD-20);bx(p.x,0,p.z,2.2,.95,.6,0xb9b9b3)}
 for(let z=-MAX_COORD+20;z<=CZ-40;z+=22){for(const sx of[-5.7,5.7])if(Math.random()<.5)shp(GK,sx,.3,z+rnd(-3,3),.36,.62,.36,0xff6a1a)}
 for(let i=0;i<110;i++){const p=rpos(0,0,8,MAX_COORD-20);shp(GC,p.x,.4,p.z,.34,.8,.34,0xc62828);shp(SPH,p.x,.85,p.z,.4,.3,.4,0xc62828)}
 for(let i=0;i<90;i++){const p=rpos(0,0,8,MAX_COORD-20);bx(p.x,0,p.z,1.6,.5,.5,0x6a4a2a,false);bx(p.x,.5,p.z-.2,1.6,.45,.12,0x6a4a2a,false)}
 for(let i=0;i<0;i++){const p=rpos(0,0,25,560),cv=document.createElement('canvas');cv.width=256;cv.height=128;const x=cv.getContext('2d'),g=x.createLinearGradient(0,0,256,128);g.addColorStop(0,['#ff9f1c','#2ec4b6','#e63946'][i%3]);g.addColorStop(1,'#1b1b2f');x.fillStyle=g;x.fillRect(0,0,256,128);x.strokeStyle='#fff';x.lineWidth=5;x.strokeRect(5,5,246,118);x.fillStyle='#fff';x.font='bold 34px Tahoma,Arial';x.textAlign='center';x.fillText(['IRON FRONT','STAY ALERT','OPEN 24/7'][i%3],128,60);x.font='20px Tahoma,Arial';x.fillText(['★ ★ ★','▶▶▶','CITY MARKET'][i%3],128,98);
  const tx=new THREE.CanvasTexture(cv),bm=new THREE.Mesh(GB,[M(0x333333),M(0x333333),M(0x333333),M(0x333333),new THREE.MeshBasicMaterial({map:tx,fog:true}),M(0x333333)]);bm.scale.set(7,3.4,.3);bm.position.set(p.x,6.2,p.z);bm.rotation.y=rnd(0,6.28);world.add(bm);bx(p.x-2.2,0,p.z,.3,4.6,.3,0x444444,false);bx(p.x+2.2,0,p.z,.3,4.6,.3,0x444444,false);CO.push({x:p.x,z:p.z,w:5,d:.6,h:3})}
}

function car(x,z,al){const partStart=world.children.length,c=pick([0xb33a3a,0x3a5fb3,0xd8d8d8,0x2a2a2a,0xc9a227]);
 bx(x,.35,z,al?1.9:4.3,.7,al?4.3:1.9,c);bx(x,1.05,z,al?1.6:2.2,.55,al?2.2:1.6,0x1d2a38,false);
 if(S.q>0)for(const a of[-1,1])for(const b of[-1,1]){const wm=new THREE.Mesh(GC,M(0x111111));wm.scale.set(.7,.3,.7);if(al){wm.rotation.z=Math.PI/2;wm.position.set(x+a*.95,.35,z+b*1.4)}else{wm.rotation.x=Math.PI/2;wm.position.set(x+b*1.4,.35,z+a*.95)}world.add(wm)}
 MOVECARS.push({x,z,ox:x,oz:z,axis:al?'z':'x',dir:Math.random()<.5?1:-1,speed:rnd(0.5,1.2),range:rnd(8,16),phase:rnd(0,6.28),parts:world.children.slice(partStart).map(m=>({m,x:m.position.x,z:m.position.z}))})}

/* ===== v8: two-storey houses - interior staircase, real window openings on both floors (shoot through them),
   flat roof with parapet. All static pieces are merged into one mesh per material (few draw calls). ===== */
const BH_TILE=4;let BAT=null,BATx=0,BATz=0;
const HGL=()=>mats.hgl||(mats.hgl=S.q==2?new THREE.MeshStandardMaterial({color:0xcfe6f7,roughness:.04,metalness:.2,transparent:true,opacity:.2,depthWrite:false}):new THREE.MeshLambertMaterial({color:0xcfe6f7,transparent:true,opacity:.2,depthWrite:false}));
function bBox(mat,cx,cy,cz,sx,sy,sz){
 let b=BAT.get(mat);if(!b){b={p:[],n:[],u:[],i:[],o:0};BAT.set(mat,b)}
 const pa=GB.attributes.position,na=GB.attributes.normal,ia=GB.index,tt=1/BH_TILE;
 for(let k=0;k<pa.count;k++){
  const nx=na.getX(k),ny=na.getY(k),nz=na.getZ(k),wx=cx+pa.getX(k)*sx,wy=cy+pa.getY(k)*sy,wz=cz+pa.getZ(k)*sz;
  b.p.push(wx-BATx,wy,wz-BATz);b.n.push(nx,ny,nz);
  if(Math.abs(nx)>.5)b.u.push(wz*tt,wy*tt);else if(Math.abs(ny)>.5)b.u.push(wx*tt,wz*tt);else b.u.push(wx*tt,wy*tt)}
 for(let k=0;k<ia.count;k++)b.i.push(ia.getX(k)+b.o);
 b.o+=pa.count}
function bFlush(){
 for(const [mat,b] of BAT){const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2));g.setIndex(b.i);
  const m=new THREE.Mesh(g,mat);m.position.set(BATx,0,BATz);
  if(mat.transparent)m.renderOrder=2;else m.castShadow=m.receiveShadow=S.q>0;
  world.add(m)}
 BAT=null}
function bld(x,z,w,d,h){
 const k=Math.random()<.4?1:0,c=k?pick([0xe8c8b8,0xd8a898,0xf0d8c8]):pick([0xb8bcc4,0xc9c1b4,0xa8a29a,0xbfc6cc]);
 const F=facade(k),key='fw'+c+k;let wm=mats[key];
 if(!wm){const o={color:c,map:F.t,emissive:0xffffff,emissiveMap:F.te,emissiveIntensity:0};wm=mats[key]=S.q==2?new THREE.MeshStandardMaterial(Object.assign(o,{roughness:.75,metalness:.08,bumpMap:F.n?null:F.t,bumpScale:1.2,normalMap:F.n||null,normalScale:new THREE.Vector2(1,1)})):new THREE.MeshLambertMaterial(o);FAC.push(wm)}
 if(VSTYLE)wm=mats.vwall||(mats.vwall=S.q==2?new THREE.MeshStandardMaterial({color:0xf2f2f6,roughness:.78,metalness:.02}):new THREE.MeshLambertMaterial({color:0xf2f2f6}));
 const doorMat=M(pick([0x65452f,0x795337,0x8a6040])),floorM=M(pick([0x77736b,0x9a8c78,0x887c6c])),slabM=mats.slabIn||(mats.slabIn=S.q==2?new THREE.MeshStandardMaterial({color:0xd2cbbd,roughness:.9,emissive:0x4a453d}):new THREE.MeshLambertMaterial({color:0xd2cbbd,emissive:0x4a453d})),roofM=VSTYLE?M(0x3fb067):M(pick([0x6b4f43,0x56606a,0x7a6a58,0x4f5a50])),frameM=M(0xe9e6df),stairM=M(0xa09482),parM=M(0x7d776d),trim=M(0x5b4535),glass=HGL();
 const rw=w-.5,rd=d-.5,th=.28,dw=1.55,dh=2.35,front=z+rd/2,back=z-rd/2,
  FL2=3.47,H2=3.25,TOP=FL2+H2,SL0=3.25,X0=x-rw/2+th/2,X1=x+rw/2-th/2,Z0=back+th/2,Z1=front-th/2,hx0=x-rw/2-th/2,hx1=x+rw/2+th/2;
 BAT=new Map();BATx=x;BATz=z;
 const box=(mat,x0,x1,y0,y1,z0,z1,solid,tag)=>{const sx=x1-x0,sy=y1-y0,sz=z1-z0;if(sx<.004||sy<.004||sz<.004)return;
  bBox(mat,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,sx,sy,sz);
  if(solid)CO.push(Object.assign({x:(x0+x1)/2,z:(z0+z1)/2,w:sx,d:sz,h:y1,b:y0>.01?y0:undefined},tag||null))};
 const part=(ww,hh_,dd,xx,yy,zz,mat,solid=true)=>box(mat,xx-ww/2,xx+ww/2,yy,yy+hh_,zz-dd/2,zz+dd/2,solid);
 /* wall run with openings: ops[{c,w,y1,y2,door}] (y1 = sill height, y2 = top, relative to y0) */
 const wall=(ax,fix,c0,c1,y0,y1,ops)=>{
  const a=fix-th/2,b=fix+th/2,seg=(l,r,ya,yb,tag)=>{if(r-l<.01||yb-ya<.01)return;if(ax=='x')box(wm,l,r,ya,yb,a,b,true,tag);else box(wm,a,b,ya,yb,l,r,true,tag)};
  const fr=(l,r,ya,yb,ez)=>{if(ax=='x')box(frameM,l,r,ya,yb,a-ez,b+ez,false);else box(frameM,a-ez,b+ez,ya,yb,l,r,false)};
  ops.sort((p,q)=>p.c-q.c);let cur=c0;
  for(const o of ops){const lo=o.c-o.w/2,hi=o.c+o.w/2;
   seg(cur,lo,y0,y1);/* v38: the sill under a window is a low step you can climb over (in/out through windows) */
   if(o.y1>.01)seg(lo,hi,y0,y0+o.y1,o.door?null:{sill:1});seg(lo,hi,y0+o.y2,y1);cur=hi;
   if(!o.door){const ys=y0+o.y1,yt=y0+o.y2;
    fr(lo,lo+.08,ys,yt,.03);fr(hi-.08,hi,ys,yt,.03);fr(lo,hi,yt-.08,yt,.03);fr(lo-.07,hi+.07,ys-.07,ys+.03,.12);
    fr((lo+hi)/2-.025,(lo+hi)/2+.025,ys,yt,.01);
    if(ax=='x'){box(glass,lo+.08,hi-.08,ys+.03,yt-.08,fix-.015,fix+.015,false);
     /* v36: a ground-floor window is solid for the player - you can no longer climb/jump out of the house */
     if(y0<.01)CO.push({x:(lo+hi)/2,z:fix,w:hi-lo-.16,d:th,h:yt-.08,win:1})}
    else{box(glass,fix-.015,fix+.015,ys+.03,yt-.08,lo+.08,hi-.08,false);
     if(y0<.01)CO.push({x:fix,z:(lo+hi)/2,w:th,d:hi-lo-.16,h:yt-.08,win:1})}}}
  seg(cur,c1,y0,y1)};
 const W1=(c,y1_,y2_)=>({c,w:1.5,y1:y1_===undefined?1:y1_,y2:y2_===undefined?2.2:y2_});
 /* ground floor */
 box(floorM,X0,X1,0,.06,Z0,Z1,false);
 wall('x',front,X0,X1,0,FL2,[{c:x,w:dw,y1:0,y2:dh,door:1},W1(x-rw*.3),W1(x+rw*.3)]);
 wall('x',back,X0,X1,0,FL2,[W1(x-rw*.28),W1(x+rw*.28)]);
 wall('z',x-rw/2,back-th/2,front+th/2,0,FL2,[W1(z+rd*.2),W1(z-rd*.1)]);
 wall('z',x+rw/2,back-th/2,front+th/2,0,FL2,[W1(z+rd*.2),W1(z-rd*.1)]);
 /* staircase (12 steps, 0.29 m rise) against the back wall, rising towards -x, opening cut in the first-floor slab */
 const NS=12,rise=FL2/NS,run=.5,sw=1.5,xb=X1-1.2,xh0=xb-NS*run,zh1=Z0+2;
 for(let i=0;i<NS;i++){const xa=xb-(i+1)*run;bBox(stairM,xa+run/2,(i+1)*rise/2,Z0+sw/2,run,(i+1)*rise,sw);CO.push({x:xa+run/2,z:Z0+sw/2,w:run,d:sw,h:(i+1)*rise,st:1})}
 box(slabM,X0,xh0,SL0,FL2,Z0,Z1,true);box(slabM,xh0,xb,SL0,FL2,zh1,Z1,true);
 box(parM,xh0,xb,FL2,FL2+1.0,zh1,zh1+.12,true);              /* rail around the stairwell */
 /* upper floor */
 box(floorM,X0,X1,FL2,FL2+.03,Z0,Z1,false);
 wall('x',front,X0,X1,FL2,TOP,[W1(x-rw*.3),W1(x),W1(x+rw*.3)]);
 wall('x',back,X0,X1,FL2,TOP,[W1(x-rw*.28),W1(x+rw*.28)]);
 wall('z',x-rw/2,back-th/2,front+th/2,FL2,TOP,[W1(z+rd*.18),W1(z-rd*.12)]);
 wall('z',x+rw/2,back-th/2,front+th/2,FL2,TOP,[W1(z+rd*.18),W1(z-rd*.12)]);
 /* flat roof + parapet + rooftop unit */
 box(roofM,hx0,hx1,TOP,TOP+.22,back-th/2,front+th/2,true);
 {const py=TOP+.22,ph=.65,pt=.22;box(parM,hx0,hx1,py,py+ph,back-th/2,back-th/2+pt,true);box(parM,hx0,hx1,py,py+ph,front+th/2-pt,front+th/2,true);box(parM,hx0,hx0+pt,py,py+ph,back-th/2,front+th/2,true);box(parM,hx1-pt,hx1,py,py+ph,back-th/2,front+th/2,true);
  part(1.3,.8,1.1,x+rw*.22,py,z-rd*.22,M(0x9aa3aa));part(.6,.5,.6,x-rw*.25,py,z+rd*.2,M(0x7a5a3a),false)}

 /* furniture = sprites (see furnish()) + invisible collision boxes */
 {const fb=(ww,hh,dd,xx,yy,zz)=>CO.push({x:xx,z:zz,w:ww,d:dd,h:yy+hh});
  fb(2.25,.54,.95,x-rw*.23,.06,z-rd*.22);fb(.9,.88,.55,x+rw*.25,.06,z-rd*.22);fb(1.15,.92,.62,x+rw*.2,.06,z+rd*.18);fb(.48,.54,.48,x+rw*.2,.06,z+rd*.18+.8);
  fb(1.6,.7,.7,x+rw*.12,FL2,z+rd*.32);fb(1.0,.9,1.0,x-rw*.3,FL2,z+rd*.12);fb(.8,.5,.8,x+rw*.3,FL2,z-rd*.08);fb(1.5,.74,.8,x-rw*.28,FL2,z+rd*.3);
  furnish(x,z,rw,rd,FL2)}
 const doorCol=(()=>{const pivot=new THREE.Group();pivot.position.set(x-dw/2,0,front-.17);world.add(pivot);
  const dm=AST.ok?aProp('houses_doors_0'+(1+(Math.abs((x*7+z*13)|0)%10)),dh):null;let panel;
  if(dm){const din=AST.info(dm.userData.asset),dl=Math.max(.01,din.mx[0]-din.mn[0]),dsw=(dw-.06)/dl,dsy=dh/din.h;dm.scale.set(dsw,dsy,Math.min(dsw,dsy)*.8);dm.position.set((dw-.06)/2,-din.mn[1]*dsy,0);panel=dm}
  else{panel=new THREE.Mesh(GB,doorMat);panel.scale.set(dw-.06,dh,.13);panel.position.set((dw-.06)/2,dh/2,0)}panel.castShadow=true;pivot.add(panel);
  const knob=new THREE.Mesh(SPH,MM(0xc5a45d));knob.scale.set(.07,.07,.07);knob.position.set(dw-.22,1.08,.09);pivot.add(knob);
  const dc={x,z:front-.17,w:dw-.05,d:.22,h:dh};CO.push(dc);HOUSES.push({x,z,front,pivot,doorCol:dc,open:false,inside:{x,z},rw,rd,X0,X1,Z0,Z1,FL2});return dc})();
 bFlush();
 /* v21: much less loot indoors - three basic items on the ground floor only, no crate weapons */
 addPK('h',x-.9,z-.35);if(Math.random()<.55)addPK('m',x+.85,z-.35);
 if(Math.random()<.5)addPK('w',x+.1,z+rd*.26,pick([0,1,2]));
 if(Math.random()<.45)addPK(pick(['v1','v2','e1','e2','g','s']),x-.65,z+rd*.3,undefined,FL2);
 /* bots can hide at the front window and fire out of it */
 HIDES.push({x:x-rw*.3,z:z+rd*.30,y:0,house:HOUSES[HOUSES.length-1],door:{x,z:front+1.3}});
}
/* ===== v22: tall electricity pylons with a ladder up to a maintenance platform ===== */
function buildTower(x,z,id){
 const H=40+(id%5)*5,ST=0x8d979f,ST2=0x6f7a83,DK=0x3b4045,N=7;
 for(const sx of[-1,1])for(const sz of[-1,1])for(let k=0;k<N;k++){
  const w0=2.5-1.95*(k/N),w1=2.5-1.95*((k+1)/N),y0=k*H/N,y1=(k+1)*H/N;
  bx(x+sx*(w0+w1)/2,y0,z+sz*(w0+w1)/2,.19,y1-y0,.19,ST,false)}
 for(let k=1;k<=N;k++){const y=k*H/N,w=2.5-1.95*(k/N);
  bx(x,y,z+w,w*2+.15,.13,.13,ST2,false);bx(x,y,z-w,w*2+.15,.13,.13,ST2,false);
  bx(x+w,y,z,.13,.13,w*2,ST2,false);bx(x-w,y,z,.13,.13,w*2,ST2,false);
  if(k<N){const yb=(k-1)*H/N+.35;bx(x,yb,z-w,.09,.09,w*2,ST2,false);bx(x,yb,z+w,.09,.09,w*2,ST2,false)}}   /* v40: removed the two stray bracket plates that stuck out of every pylon level */
 for(const s of[-1,1]){bx(x,H-1.4,z+s*2.6,7.2,.3,.3,ST2,false);bx(x,H-1.4,z+s*2.6+0.01,1.2,.22,.24,ST2,false);
  for(const a of[-2.9,0,2.9])bx(x+a,H-2.25,z+s*2.6,.16,1.5,.16,DK,false)}
 const lx=x+1.95;
 bx(lx,0,z,.11,H+.5,.11,0xb9c2c8,false);bx(lx+.5,0,z,.11,H+.5,.11,0xb9c2c8,false);
 for(let y=.5;y<H+.4;y+=.55)bx(lx+.25,y,z,.5,.07,.1,0xc9d1d7,false);
 bx(x,H,z,3.6,.22,3.6,0x5d656c,false);
 for(const s of[-1,1]){bx(x,H+.55,z+s*1.7,3.6,.95,.1,ST2,false);bx(x+s*1.7,H+.55,z,.1,.95,3.6,ST2,false)}
 CO.push({x,z,w:3.1,d:3.1,h:H,tower:true});
 TOWERS.push({x,z,h:H,lx,id});
}
function pylonWires(){const pts=[],used=new Set();
 for(let i=0;i<TOWERS.length;i++){const a=TOWERS[i];
  const near_=TOWERS.map((b,j)=>({b,j,d:Math.hypot(b.x-a.x,b.z-a.z)})).filter(o=>o.j!==i&&o.d<320).sort((p,q)=>p.d-q.d).slice(0,2);
  for(const n_ of near_){const key=Math.min(i,n_.j)+'-'+Math.max(i,n_.j);if(used.has(key))continue;used.add(key);const b=n_.b;
   for(const off of[-2.6,2.6]){const sx=a.x,sy=a.h-1.4,sz=a.z+off,bx2=b.x,by=b.h-1.4,bz=b.z+off,N2=9;
    for(let k=0;k<N2;k++){const t0=k/N2,t1=(k+1)/N2,s0=Math.sin(Math.PI*t0)*7,s1=Math.sin(Math.PI*t1)*7;
     pts.push(new V(sx+(bx2-sx)*t0,sy+(by-sy)*t0-s0,sz+(bz-sz)*t0),new V(sx+(bx2-sx)*t1,sy+(by-sy)*t1-s1,sz+(bz-sz)*t1))}}}}
 if(!pts.length)return;const g=new THREE.BufferGeometry().setFromPoints(pts);const m=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x2b3034}));m.userData.nochunk=1;m.frustumCulled=false;world.add(m)}
function lamp(x,z){shp(GC,x,3,z,.15,6,.15,0x444444);const hd=new THREE.Mesh(GB,LAMP);hd.scale.set(.6,.18,.35);hd.position.set(x,6.1,z);world.add(hd);}
function grass(cx,cz,r,n,c){if(!n||!S2D.ok)return;const k=Math.max(1,Math.min(26,n/28|0));for(let i=0;i<k;i++){const a=rnd(0,6.283),q=Math.sqrt(Math.random())*r,n2=1+((Math.random()*10)|0),g_=S2D.decal('grass_ground_'+(n2<10?'0'+n2:''+n2),cx+Math.cos(a)*q,cz+Math.sin(a)*q,rnd(.9,2.0),rnd(0,6.28));if(g_)world.add(g_)}}
function barrel(x,z){const m=shp(GC,x,.6,z,.9,1.2,.9,0xb02a1a);m.userData.dyn=1;const c={x,z,w:.9,d:.9,h:1.2};CO.push(c);BR.push({x,z,m,hp:30,br:1,c})}
function base(cx,cz){const wc=0x8b8b86;bx(cx,0,cz-14,28,3,1,wc);bx(cx-14,0,cz,1,3,28,wc);bx(cx+14,0,cz,1,3,28,wc);bx(cx-9,0,cz+14,10,3,1,wc);bx(cx+9,0,cz+14,10,3,1,wc);
 bx(cx-6,0,cz-7,10,3.5,5,0x5a6b4a);bx(cx+6,0,cz-7,10,3.5,5,0x5a6b4a);bx(cx+10,0,cz+8,4,9,4,0x6e6e66);bx(cx+10,9,cz+8,6,.4,6,0x4a4a44,false);
 bx(cx-6,0,cz+5,5.5,1.5,3,0x4d5a3a);bx(cx-6.4,1.5,cz+5,2.4,.9,2.2,0x44502f);bx(cx-9.6,1.8,cz+5,4,.3,.3,0x333333,false);
 bx(cx+2,0,cz+11,3,.9,.8,0xb5a37a);bx(cx-3,0,cz+11,3,.9,.8,0xb5a37a);bx(cx,0,cz,1.5,1.5,1.5,0x6b4f2a);
 for(let i=0;i<5;i++)barrel(cx+rnd(-10,10),cz+rnd(-2,5))}

/* ===== v4: vast map (840x840) - spatial grid, water, bridges, boundary walls, chunk culling ===== */
let GRD=null,GRDn=-1,WR=[],NW=[],CHM=null,VEH=[],AD=null,ADT=45,DQ=null,BRDG=[],BLAD=[];
/* v31: burning wrecks, black smoke puffs, thrown molotovs and ground fires */
const WRECK=[],WSMK=[],WSM_M=[],MOLP=[],FIRES=[];
const EMPTYA=[],CHR=[150,200,260],WTS=[];
function gridBuild(){GRD=new Map();GRDn=CO.length;for(let i=0;i<CO.length;i++){const c=CO[i],x0=Math.floor((c.x-c.w/2-2)/24),x1=Math.floor((c.x+c.w/2+2)/24),z0=Math.floor((c.z-c.d/2-2)/24),z1=Math.floor((c.z+c.d/2+2)/24);for(let gx=x0;gx<=x1;gx++)for(let gz=z0;gz<=z1;gz++){const k=gx*4096+gz;let a=GRD.get(k);if(!a){a=[];GRD.set(k,a)}a.push(c)}}}
function near(x,z){if(!GRD||GRDn!==CO.length)gridBuild();return GRD.get(Math.floor(x/24)*4096+Math.floor(z/24))||EMPTYA}
function inWater(x,z,m){m=m||0;for(let i=0;i<WR.length;i++){const r=WR[i];if(x>r.x0-m&&x<r.x1+m&&z>r.z0-m&&z<r.z1+m){for(let j=0;j<NW.length;j++){const q=NW[j];if(x>q.x0&&x<q.x1&&z>q.z0&&z<q.z1)return false}return true}}return false}
const ROADX=[0,160,-160,320,-320,480,-480,800,-800,1040,-1040],ROADZ=[0,-160,-320,320,-480,-800,640,-1040];
function onRoad(x,z,m){m=m||7;for(let i=0;i<ROADX.length;i++)if(Math.abs(x-ROADX[i])<m)return true;for(let i=0;i<ROADZ.length;i++)if(Math.abs(z-ROADZ[i])<m)return true;return false}
function free(x,z){if(onRoad(x,z)||inWater(x,z))return false;for(const c of near(x,z))if(Math.abs(x-c.x)<c.w/2+.9&&Math.abs(z-c.z)<c.d/2+.9)return false;return true}
function inWaterBoat(x,z,m){m=m||0;for(let i=0;i<WR.length;i++){const r=WR[i];if(x>r.x0-m&&x<r.x1+m&&z>r.z0-m&&z<r.z1+m)return true}return false}
function treeClear(x,z){if(onRoad(x,z)||inWater(x,z,6)||z>CZ-40)return false;for(const c of CO){if(c.b!==undefined&&c.b<-1)continue;const pad=(c.tree?3.2:2.2);if(Math.abs(x-c.x)<c.w/2+pad&&Math.abs(z-c.z)<c.d/2+pad)return false}return true}
function stripeTex(key,c1,c2,band){if(TEX[key])return TEX[key];const cv=document.createElement('canvas');cv.width=256;cv.height=128;const x=cv.getContext('2d');x.fillStyle='#8f9195';x.fillRect(0,0,256,128);for(let i=0;i<1800;i++){x.fillStyle='rgba(0,0,0,'+Math.random()*.1+')';x.fillRect(Math.random()*256,Math.random()*128,2,2)}
 const y0=band?0:36,hh=band?30:56;x.save();x.beginPath();x.rect(0,y0,256,hh);x.clip();x.fillStyle=c1;x.fillRect(0,y0,256,hh);x.fillStyle=c2;for(let i=-4;i<12;i++){x.beginPath();x.moveTo(i*32,y0);x.lineTo(i*32+16,y0);x.lineTo(i*32+16-hh,y0+hh);x.lineTo(i*32-hh,y0+hh);x.closePath();x.fill()}x.restore();
 x.fillStyle='rgba(0,0,0,.4)';x.fillRect(0,y0+hh,256,3);x.fillRect(0,0,3,128);
 const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return TEX[key]=t}
function wallMat(rep){const tx=stripeTex('wall','#f0b800','#18181c',true).clone();tx.needsUpdate=true;tx.repeat.set(rep,1);return S.q==2?new THREE.MeshStandardMaterial({map:tx,roughness:.88}):new THREE.MeshLambertMaterial({map:tx})}
function boundary(){const B=MAX_COORD,H=5.5,len=B*2+2;
 const mk=(x,z,w,d)=>{const mm=new THREE.Mesh(GB,wallMat(Math.max(w,d)/9));mm.scale.set(w,H,d);mm.position.set(x,H/2,z);if(S.q>0)mm.receiveShadow=true;world.add(mm);CO.push({x,z,w:w+2,d:d+2,h:9})};
 mk(0,-B,len,1.4);mk(0,B,len,1.4);mk(-B,0,1.4,len);mk(B,0,1.4,len);
 const pos=[];for(let t=-B;t<=B;t+=30){pos.push([t,-B],[t,B],[-B,t],[B,t])}
 const im=new THREE.InstancedMesh(GB,M(0x2a2d31),pos.length),im2=new THREE.InstancedMesh(SPH,MB(0xff3030),pos.length),d=new THREE.Object3D();
 pos.forEach((p,i)=>{d.position.set(p[0],H+1.2,p[1]);d.scale.set(.5,2.4,.5);d.updateMatrix();im.setMatrixAt(i,d.matrix);d.position.y=H+2.6;d.scale.set(.7,.7,.7);d.updateMatrix();im2.setMatrixAt(i,d.matrix)});
 im.frustumCulled=im2.frustumCulled=false;world.add(im,im2)}
function jb(x,z,w,d){const tx=stripeTex('jb','#d62828','#f4f4f4',false);const mt=mats.jbm||(mats.jbm=S.q==2?new THREE.MeshStandardMaterial({map:tx,roughness:.85}):new THREE.MeshLambertMaterial({map:tx}));
 const mm=new THREE.Mesh(GB,mt);mm.scale.set(w,1.15,d);mm.position.set(x,.575,z);if(S.q>0)mm.castShadow=mm.receiveShadow=true;world.add(mm);CO.push({x,z,w,d,h:1.15})}
function roadblock(x,z,ns){const a=ns?[[-2.7,0],[2.7,6]]:[[0,-2.7],[6,2.7]];for(const q of a)jb(x+q[0],z+q[1],ns?3.4:.9,ns?.9:3.4);
 bx(x+(ns?-4.4:2),0,z+(ns?-3.5:-4.4),1.7,.6,.6,0xb5a37a);bx(x+(ns?4.4:-2),0,z+(ns?9.5:4.4),1.7,.6,.6,0xb5a37a);
 for(let i=0;i<3;i++)shp(GK,x+(ns?-1+i*1.1:3),.32,z+(ns?3:-1+i*1.1),.34,.64,.34,0xff6a1a)}
function clearTrees(){for(let i=CO.length-1;i>=0;i--){const t=CO[i];if(!t.tree)continue;for(const c of CO){if(c.tree||c===t||c.h<2.5||c.rk)continue;if(Math.abs(t.x-c.x)<c.w/2+1.6&&Math.abs(t.z-c.z)<c.d/2+1.6){for(const m of t.ms||[])world.remove(m);if(AST.ok&&AST.hideAt)AST.hideAt(t.x,t.z);CO.splice(i,1);break}}}}
function chunkInit(){clearTrees();mergeStatic();CHM=[];const mp=new Map();for(const o of world.children){if(o.isInstancedMesh||o.isLine||(o.userData&&o.userData.nochunk))continue;const s=o.scale;if(o.isMesh&&(Math.max(s.x,s.y,s.z)>45||(o.geometry&&o.geometry.type=='PlaneGeometry')))continue;
  const kx=Math.floor(o.position.x/50),kz=Math.floor(o.position.z/50),k=kx*4096+kz;let c=mp.get(k);if(!c){c={x:kx*50+25,z:kz*50+25,o:[],v:true};mp.set(k,c);CHM.push(c)}c.o.push(o)}}
function chunkUpd(){if(!CHM)return;const cx=cam.position.x,cz=cam.position.z,R=(CHR[S.q]+36)*(SAFE>=1?1.5:1),ok=isFinite(cx)&&isFinite(cz);for(const c of CHM){const v=!ok||Math.hypot(c.x-cx,c.z-cz)<R;if(v!==c.v){c.v=v;for(const o of c.o)o.visible=v}}}

/* ---------- the world (v11: 1280 x 1280 m) ---------- */
let GSP=[];
function siteOK(x,z){return x>-MAX_COORD+30&&x<MAX_COORD-30&&z>-MAX_COORD+30&&z<CZ-50&&!inWater(x,z,10)&&!onRoad(x,z,12)&&free(x,z)&&!FEAT.some(f=>Math.hypot(x-f.x,z-f.z)<f.r*.5)}
function makeSites(){const a=[],g=[-1040,-880,-720,-560,-420,-280,-140,0,140,280,420,560,720,880,1040];
 for(const x0 of g)for(const z0 of g){for(let k=0;k<10;k++){const x=x0+rnd(-60,60),z=z0+rnd(-60,60);if(siteOK(x,z)){a.push([x,z]);break}}}
 const fx=[[-120,-90],[130,-110],[-130,60],[60,-90],[-70,-100],[110,-30],[-110,10],[200,-120],[-200,-110],[160,70],[-160,80],[-250,-250],[300,-250],[-280,220],[180,230]];
 for(const f of fx)if(siteOK(f[0],f[1]))a.push(f);
 for(const c of CAVES)for(const s of[-1,1]){const x=c[0]+s*66,z=c[1];if(siteOK(x,z))a.push([x,z])}
 for(const m of MESAS){const x=m[0],z=m[1]+m[3]/2+16;if(siteOK(x,z))a.push([x,z])}
 return a}
/* ===== v20: warehouse combat arena - 1 vs 10, enclosed yard with racks, crates and loot ===== */
/* ===== v52: garden houses, fun park, beach umbrellas ===== */
function gardenHouse(x,z){
 const w=rnd(8,10),d=rnd(8,10);bld(x,z,w,d,rnd(5,7));
 const gw=24,gd=17,gz=z+d/2+gd/2+3;
 plane(x,gz,gw-2,gd-2,0x4f8a3a,.03,'ground',4,3);
 for(let i=-gw/2;i<=gw/2;i+=3)if(Math.abs(i)>2.2){bx(x+i,0,gz-gd/2,.22,1,.22,0x6b4a28,true);bx(x+i,0,gz+gd/2,.22,1,.22,0x6b4a28,true)}
 for(let i=-gd/2+2.8;i<gd/2;i+=2.8){bx(x-gw/2,0,gz+i,.22,1,.22,0x6b4a28,true);bx(x+gw/2,0,gz+i,.22,1,.22,0x6b4a28,true)}
 bx(x,0.62,gz-gd/2,gw,.09,.07,0xa8865a,false);bx(x,0.62,gz+gd/2,gw,.09,.07,0xa8865a,false);
 bx(x-gw/2,0.62,gz,.07,.09,gd,0xa8865a,false);bx(x+gw/2,0.62,gz,.07,.09,gd,0xa8865a,false);
 /* a small wooden shack in the garden corner */
 {const sx=x-gw/2+4,sz=gz-gd/2+4;bx(sx,0,sz,3.4,2.4,3,0x8a6a44,true);const rf=new THREE.Mesh(ROOFG,M(0x6b4a28));rf.scale.set(5.2,1.7,4.8);rf.position.set(sx,2.9,sz);rf.castShadow=S.q>0;world.add(rf)}
 for(let i=0;i<9;i++){const fx_=x+rnd(-gw/2+3,gw/2-3),fz_=gz+rnd(-gd/2+2.5,gd/2-2.5);shp(GC,fx_,.32,fz_,.09,.5,.09,0x2f7a2a);shp(SPH,fx_,.66,fz_,.2,.18,.2,pick([0xe8d24a,0xd94f6a,0xf0f0f0,0xc46be0]))}
 bx(x,0,gz+gd/2-4,2.8,.4,.65,0x7a5a34,true);bx(x,0.4,gz+gd/2-4,2.8,.35,.5,0x8a6a3e,false);
 addPK('h',x+2,gz,undefined,0);addPK('m',x-2,gz-1,undefined,0);
 FEAT.push({x,z:gz,r:Math.max(gw,gd)/2+5})}
function plotHouses(){const SITES=[[-200,60],[210,60],[-250,-140],[250,-90],[-130,300],[60,285],[-380,-60],[340,-60],[-90,182],[92,-182]];let n=0;
 for(const s of SITES){if(inWater(s[0],s[1],24)||onRoad(s[0],s[1],34)||BRDG.some(b=>Math.hypot(s[0]-b.x,s[1]-b.z)<44))continue;   /* v53: gardens sit well away from roads and bridges */if(FEAT.some(f=>Math.hypot(s[0]-f.x,s[1]-f.z)<f.r+16))continue;gardenHouse(s[0],s[1]);n++}return n}
function funPark(cx,cz){
 plane(cx,cz,150,124,0x5a6470,.03,'ground',20,16);
 for(let i=-72;i<=72;i+=8){bx(cx+i,0,cz-58,.3,1.5,.3,0x2f6fb8,true);bx(cx+i,0,cz+58,.3,1.5,.3,0x2f6fb8,true)}
 for(let i=-50;i<=50;i+=8){bx(cx-72,0,cz+i,.3,1.5,.3,0xd23b3b,true);bx(cx+72,0,cz+i,.3,1.5,.3,0xd23b3b,true)}
 const wy=cz-22,WR=19,WH=24;
 for(const s of[-1,1])bx(cx+s*8.5,0,wy,.55,WH,.55,0xb9c2c8,true);
 {const hub=new THREE.Mesh(GC,M(0xd23b3b));hub.scale.set(1.2,1.6,1.2);hub.rotation.z=Math.PI/2;hub.position.set(cx,WH,wy);hub.castShadow=S.q>0;world.add(hub)}
 for(let i=0;i<16;i++){const a=i/16*6.283,sx=Math.cos(a)*WR,sy=Math.sin(a)*WR;
  const sp=new THREE.Mesh(GB,M(0xd9dde2));sp.scale.set(.14,WR,.14);sp.position.set(cx+sx/2,WH+sy/2,wy);sp.rotation.z=-a;world.add(sp);
  const gond=new THREE.Mesh(GB,M(pick([0xe04a3a,0x2f80ed,0xf2b705,0x2fb96a,0x9a4fe0])));gond.scale.set(2.2,1.6,2.2);gond.position.set(cx+sx,WH+sy-1.1,wy);gond.castShadow=S.q>0;world.add(gond)}
 const kx=cx+34,kz=cz+26;
 bx(kx,0,kz,18,.5,18,0x8a6a3e,true);
 {const roof=new THREE.Mesh(new THREE.ConeGeometry(11,5,12),M(0xd23b3b));roof.position.set(kx,6.2,kz);roof.castShadow=S.q>0;world.add(roof);
  const rf2=new THREE.Mesh(new THREE.ConeGeometry(8.4,3.6,12),M(0xf2d43b));rf2.position.set(kx,7.6,kz);world.add(rf2)}
 for(let i=0;i<8;i++){const a=i/8*6.283,px=kx+Math.cos(a)*6,pz=kz+Math.sin(a)*6;bx(px,0,pz,.18,4.2,.18,0xf0e6d2,false);
  const h_=new THREE.Mesh(GB,M(pick([0xf0e6d2,0xe8c8a0,0x9a3b3b])));h_.scale.set(.5,1.1,1.6);h_.position.set(px,2.2,pz);world.add(h_)}
 const B=[[cx-40,cz+30,0x2f80ed],[cx-18,cz+40,0xf2b705],[cx+2,cz+34,0x2fb96a],[cx-44,cz-2,0xd23b3b]];
 for(const b of B){bx(b[0],0,b[1],6,2.2,5,0xe8e2d4,true);
  const tw=new THREE.Mesh(new THREE.ConeGeometry(4.6,3.6,8),M(b[2]));tw.position.set(b[0],4,b[1]);tw.rotation.y=Math.PI/8;tw.castShadow=S.q>0;world.add(tw);
  const sign=new THREE.Mesh(GB,MB(b[2]));sign.scale.set(3.2,.8,.06);sign.position.set(b[0],2.6,b[1]-2.55);world.add(sign)}
 addPK('h',cx-6,cz+20,undefined,0);addPK('a',cx+16,cz+2,undefined,0);addPK('w',cx+22,cz-6,3,0);
 FEAT.push({x:cx,z:cz,r:86})}
function beachDecor(qs){
 const cols=[[0xe23b3b,0xf5f0e6],[0x2f80ed,0xf5f0e6],[0xf2b705,0xe23b3b],[0x2fb96a,0xf5f0e6]],n=S.q>0?14:8;
 for(let i=0;i<n;i++){const x=-MAX_COORD+90+i*((MAX_COORD*2-180)/(n-1)),z=CZ-22+rnd(-4,4);
  if(Math.abs(x)<10||inWater(x,z,2))continue;const c=cols[i%cols.length];
  shp(GC,x,1.3,z,.1,2.6,.1,0xd8d8d0);
  const top=new THREE.Mesh(new THREE.ConeGeometry(2.6,1.1,10),M(c[0]));top.position.set(x,2.8,z);top.castShadow=S.q>0;world.add(top);
  const rim=new THREE.Mesh(new THREE.CylinderGeometry(2.62,2.62,.16,10),M(c[1]));rim.position.set(x,2.28,z);world.add(rim);
  bx(x+3.2,0,z,2.2,.28,.9,0xf2ead8,true);bx(x-3.2,0,z,2.2,.28,.9,0xf2ead8,true)}}
function buildWarehouse(){
 ZO.on=0;if(ZO.wall)ZO.wall.visible=false;if(ZO.ring)ZO.ring.visible=false;
 sc.background=new THREE.Color(0x1a1f28);sc.fog=null;
 const B=74,H=13;
 plane(0,0,B*2+80,B*2+80,0x4a4b52,.02,'road',22,22);
 plane(0,0,B*2+18,B*2+18,0x55565e,.04,'ground',30,30);
 bx(0,0,-B,B*2+2,H,2,0x6c7078);bx(0,0,B,B*2+2,H,2,0x6c7078);bx(-B,0,0,2,H,B*2+2,0x6c7078);bx(B,0,0,2,H,B*2+2,0x6c7078);
 for(let z=-B;z<=B;z+=24)bx(0,H,z,B*2,.6,1.2,0x8a8f99,false);
 for(let x=-B;x<=B;x+=24)bx(x,H+1.4,0,1.2,.5,B*2,0x8a8f99,false);
 const lit=MB(0xfff3c8);
 for(let x=-48;x<=48;x+=24)for(let z=-36;z<=36;z+=36){const l=new THREE.Mesh(GB,lit);l.scale.set(5,.18,1.4);l.position.set(x,H-1.6,z);l.userData.nochunk=1;world.add(l)}
 for(let x=-56;x<=56;x+=28)for(let z=-56;z<=56;z+=28)bx(x,0,z,1.5,H,1.5,0x585b63);
 const racks=[[-46,-46,-46,44],[46,-46,46,44],[-46,-14,46,-14],[-46,18,46,18],[-46,46,46,46]];
 for(const r of racks)for(let i=0;i<9;i++){const t=i/8,x=r[0]+(r[2]-r[0])*t,z=r[1]+(r[3]-r[1])*t;
  bx(x,0,z,3.4,1.7,3.4,0x5a4a34);bx(x,1.7,z,2.7,1.5,2.7,0x6a5a40)}
 const CR=[[-20,-40,4,2.4,5],[-16,-38,3,1.6,3],[18,-44,5,2.2,4],[24,-30,3.4,3.2,3.4],[-30,8,6,1.8,3],[30,10,4,2.6,4],[-8,26,7,1.6,3],[10,32,4,3.4,4],[0,4,5,2,5],[-34,36,4,2,4],[34,38,5,3,3],[-6,-6,3,2,3],[-30,-6,4,2.6,4],[30,-4,4,1.8,3]];
 for(const c of CR)bx(c[0],0,c[1],c[2],c[3],c[4],pick([0x6a5438,0x7a6444,0x4e4436,0x63523a]));
 for(const p of[[-58,58],[58,58],[-58,-58],[58,-58],[-24,0],[24,0],[0,-12],[0,44],[-44,30],[44,30]]) addPK(pick(['h','m','a','w','h','a','v1','e1','v2','e2']),p[0],p[1]);
 VEH.push(mkBike(-8,54,0),mkBike(8,54,0),mkBike(-16,44,Math.PI),mkBike(16,44,Math.PI));
 GSP=[];mkAmbPlanes();chunkInit();chunkUpd()}
/* ===== v20: bicycles (rideable, fast accel, no engine sound) ===== */
const BT={max:24,acc:3.6,turn:3.4,hp:120,dm:1.1,ram:8,R:.75,tf:2.2};
const TOR=new THREE.TorusGeometry(.36,.055,8,16);
function mkBike(x,z,yaw){
 const g=new THREE.Group(),b=new THREE.Group(),wh=[];g.add(b);g.userData.nochunk=true;g.userData.dyn=1;
 {const frame=pick([0x1f6feb,0xd62b2b,0x14161a,0xe8b400,0x22b573,0x8a3fd1,0xe0642a,0x00a3a3,0xd94f8a,0x9ab02a]),rub=M(0x14161a),fm=MM(frame),chr=MM(0xbfc6ce);
 const wg=px=>{const w=new THREE.Group();w.position.set(0,.38,px);const sp=new THREE.Group();w.add(sp);const t=new THREE.Mesh(TOR,rub);t.rotation.y=Math.PI/2;sp.add(t);
  const hub=new THREE.Mesh(CY,chr);hub.scale.set(.09,.06,.09);hub.rotation.z=Math.PI/2;sp.add(hub);
  for(let i=0;i<4;i++){const sk=new THREE.Mesh(GB,chr);sk.scale.set(.02,.7,.02);sk.rotation.x=i*Math.PI/4;sp.add(sk)}
  b.add(w);wh.push({sp,wg:w,front:px<0,r:.4})};
 wg(-.62);wg(.62);
 const tb=(sx,sy,sz,px,py,pz,rx)=>{const m=new THREE.Mesh(GB,fm);m.scale.set(sx,sy,sz);m.position.set(px,py,pz);if(rx)m.rotation.x=rx;b.add(m);return m};
 tb(.07,.72,.07,0,.62,-.36,.5);tb(.07,.7,.07,0,.66,.16,-.55);tb(.06,.5,.06,0,.5,.02,0);tb(.05,.06,1.05,0,.86,-.12,Math.PI/2);
 tb(.48,.06,.06,0,1.04,-.6,0);tb(.12,.08,.44,0,.96,.28,0);
 }
b.position.y=.02;g.position.set(x,0,z);g.rotation.y=yaw;world.add(g);
 return{ty:'bike',m:g,b,wh,x,z,yaw,sp:0,hp:BT.hp,mhp:BT.hp,T:BT,st:0,psp:0,pt:0,occ:false,fxT:0}}
function bikes(){let n=0;
 VEH.push(mkBike(7,27,0),mkBike(-7,24,Math.PI),mkBike(9,42,0),mkBike(-9,46,Math.PI));n=4;
 for(let g=0;g<600&&n<60;g++){const rx=pick(ROADX),z=rnd(-MAX_COORD+20,CZ-40),sd=Math.random()<.5?-1:1,x=rx+sd*rnd(7.2,9.8);if(!sprOK(x,z,1.5,true))continue;VEH.push(mkBike(x,z,sd>0?0:Math.PI));n++}
 for(let g=0;g<420&&n<90;g++){const rz=pick(ROADZ),x=rnd(-MAX_COORD+20,MAX_COORD-20),sd=Math.random()<.5?-1:1,z=rz+sd*rnd(7.2,9.8);if(!sprOK(x,z,1.5,true))continue;VEH.push(mkBike(x,z,Math.PI/2));n++}}
/* ===== v20: extra aircraft circling the map ===== */
let AMBP=[];
function mkAmbPlanes(){AMBP=[]}
function ambAir(dt){}
function buildWorld(mi_){
 closeBox();world.clear();EMAT=null;MTG.forEach(g=>g.dispose());MTG.length=0;CO=[];PK=[];BR=[];APTD=[];APT=[];ES=[];TOWERS=[];HOUSES=[];HIDES=[];DB=[];MOVECARS=[];GR=[];PGR=[];BD=[];VEH=[];WR=[];NW=[];BRDG.length=0;BLAD.length=0;GRD=null;CHM=null;WRECK.length=0;WSMK.length=0;MOLP.length=0;FIRES.length=0;FEAT=[];sprReset();if(DQ&&DQ.po)propOff(DQ.po);DQ=null;AD=null;ADT=rnd(55,80);if(mi_>=3){buildWarehouse();return}   /* v61: the first auto drop is spread into the match, not handed out in the opening seconds */
 const m=MP[mi_],B=MAX_COORD,SZ=B*2+300,qs=[.75,1.15,1.7][S.q], bp=[.34,.5,.64][S.q],FORS=[[-310,-120,40,34],[320,100,36,28],[-80,-320,40,30],[200,-300,34,26],[-250,160,36,26],[-480,-60,50,38],[450,-20,50,38],[-340,-520,50,34],[330,-500,45,32],[-30,-380,40,30],[100,380,45,32],[-400,160,40,30],[400,-190,40,28],[-760,-640,60,42],[780,-520,64,44],[-900,160,60,46],[900,320,58,40],[-620,540,56,38],[620,-900,58,40],[1040,-700,56,36],[-1040,700,54,36]];
 sc.background=new THREE.Color(m.sky);sc.fog=null;
 caveHoles();
 plane(0,0,SZ,SZ,m.g,0,'ground',SZ/5,SZ/5);
 plane(-130,60,72,72,0xc9a15f,.02,'ground',14,14);
 plane(130,-110,96,96,0x3e6b36,.02,'ground',19,19);
 plane(-570,-10,150,260,0xc9a15f,.02,'ground',30,52);
 plane(520,-190,130,150,0xc9a15f,.02,'ground',26,30);
 for(let i=5;i<FORS.length;i++){const f=FORS[i],s=f[2]*2+24;plane(f[0],f[1],s,s,0x3e6b36,.02,'ground',s/5,s/5)}
 plane(0,CZ-28,B*2+200,52,0xe6d3a0,.02,'ground',(B*2+200)/5,10);
 plane(270,-270,70,800,0x6b6a58,.02,'ground',14,160);
 const rd=(x,z,len,ns,y)=>plane(x,z,10,len,0x2b2b30,y,'road',1,len/8,ns?0:Math.PI/2),RL=B+CZ-30,RC=(CZ-30-B)/2;
 /* v40: road surface sits ABOVE the water planes (0.05) so a river can never cover the asphalt */
 for(let i=0;i<ROADX.length;i++)rd(ROADX[i],RC,RL,1,.07+(i%5)*.0016);
 for(let i=0;i<ROADZ.length;i++)rd(0,ROADZ[i],B*2,0,.072+(i%5)*.0016);
 plane(6.6,RC,3,RL,0x8f8f8a,.04,'ground',2,RL/5);plane(-6.6,RC,3,RL,0x8f8f8a,.04,'ground',2,RL/5);
 /* water: rivers, sea, valley stream, west river */
 const wp=(x,z,w,d,y,r)=>{plane(x,z,w,d,0x2f6fa8,y,'water',w/10,d/10);WR.push(r)};
 wp(0,120,B*2+300,14,.05,{x0:-B-150,x1:B+150,z0:113,z1:127});
 wp(0,-440,B*2+300,14,.0505,{x0:-B-150,x1:B+150,z0:-447,z1:-433});
 wp(0,CZ+120,SZ,240,.051,{x0:-B-150,x1:B+150,z0:CZ,z1:B+150});
 wp(270,RC,22,RL,.052,{x0:259,x1:281,z0:-B-150,z1:127});
 wp(-420,RC,22,RL,.0525,{x0:-431,x1:-409,z0:-B-150,z1:127});
 /* v34: bridges are raised 2.6 m on piers so boats sail underneath without hitting the deck; the road
    climbs a visible ramp on both banks (groundH/vehGround follow the same profile). */
 const bridge=(x,z,ns)=>{BRDG.push({x,z,ns});
  /* v35: deck raised to 4.6 m on piers - a boat (mast 3.9 m, camera 3.5 m) passes underneath;
     approach ramps are real tilted slabs (17 m, ~15 deg) so cars climb smoothly instead of stairs.
     v36: the bridge is an EARTH bridge now - packed-dirt deck and ramps with timber rails and posts,
     the grey concrete slab / grey railings / grey piers are gone. */
  const BH=4.6,RL=17,RA=Math.atan(BH/RL),SL=Math.hypot(BH,RL),RM=earthMat();
  const dirtBox=(xx,yy,zz,sx,sy,sz)=>{const m=new THREE.Mesh(GB,RM);m.position.set(xx,yy,zz);m.scale.set(sx,sy,sz);m.userData.nochunk=1;m.receiveShadow=true;world.add(m);return m};
  /* v42: the timber rails are real walls at deck level - the old visual-only rails let the player walk
     through them before the deck-edge guard stopped him.  The collider starts at the deck (b) so it never
     blocks the road / river passing under the bridge. */
  const rail=(xx,yy,zz,sx,sy,sz)=>{const m=bx(xx,yy,zz,sx,sy,sz,0x6b4a28,true);const c=CO[CO.length-1];if(c)c.b=yy;return m};
  const ramp=(xx,zz,sg,axis)=>{const m=new THREE.Mesh(GB,RM);m.position.set(xx,BH/2,zz);m.userData.nochunk=1;
   if(axis=='z'){m.scale.set(10.6,.26,SL);m.rotation.x=sg*RA}else{m.scale.set(SL,.26,10.6);m.rotation.z=-sg*RA}
   m.receiveShadow=true;world.add(m)};
  /* v36: timber hand-beam that follows the slope instead of the old floating grey planks */
  const railRamp=(xx,zz,sg,axis)=>{const m=new THREE.Mesh(GB,M(0x6b4a28));m.position.set(xx,BH/2+.34,zz);m.userData.nochunk=1;
   if(axis=='z'){m.scale.set(.32,.22,SL);m.rotation.x=sg*RA}else{m.scale.set(SL,.22,.32);m.rotation.z=-sg*RA}
   m.receiveShadow=true;world.add(m)};
  if(ns){
   dirtBox(x,BH+.11,z,10.6,.22,15);rail(x-5.3,BH,z,.5,.95,15);rail(x+5.3,BH,z,.5,.95,15);
   for(const sg of[-1,1]){const zc=z+sg*(7.5+Math.cos(RA)*SL/2);ramp(x,zc,sg,'z');
    railRamp(x-5.12,zc,sg,'z');railRamp(x+5.12,zc,sg,'z')}
   for(const sg of[-1,1]){bx(x-4.9,0,z+sg*6.9,.5,BH,.5,0x5a4028,false);bx(x+4.9,0,z+sg*6.9,.5,BH,.5,0x5a4028,false)}
   for(let q=CO.length-4;q<CO.length;q++)if(CO[q])CO[q].br=1;   /* v53: piers never block a swimmer under the deck */
   NW.push({x0:x-6,x1:x+6,z0:z-8,z1:z+8})}
  else{
   dirtBox(x,BH+.11,z,36,.22,10.6);rail(x,BH,z-5.3,36,.95,.5);rail(x,BH,z+5.3,36,.95,.5);
   for(const sg of[-1,1]){const xc=x+sg*(18+Math.cos(RA)*SL/2);ramp(xc,z,sg,'x');
    railRamp(xc,z-5.12,sg,'x');railRamp(xc,z+5.12,sg,'x')}
   for(const sg of[-1,1]){bx(x+sg*17.4,0,z-4.9,.5,BH,.5,0x5a4028,false);bx(x+sg*17.4,0,z+4.9,.5,BH,.5,0x5a4028,false)}
   for(let q=CO.length-4;q<CO.length;q++)if(CO[q])CO[q].br=1;   /* v53: piers never block a swimmer under the deck */
   NW.push({x0:x-19,x1:x+19,z0:z-6,z1:z+6})}
  /* v38: climbable steel ladder at the deck edge - you can get down without the 4.6 m fall */
  /* the ladder hangs just OUTSIDE the deck edge, so the ground under it is 0 m (not the deck) and the climb down is smooth */
  const lx0=ns?x+6.4:x+12, lz0=ns?z+6.0:z+6.4;
  if(ns){bx(lx0,0,lz0-.42,.12,BH+.5,.12,0x9aa3aa,false);bx(lx0,0,lz0+.42,.12,BH+.5,.12,0x9aa3aa,false);
   for(let yy=.45;yy<BH;yy+=.45)bx(lx0,yy,lz0,.1,.07,.92,0xb9c2c8,false)}
  else{bx(lx0-.42,0,lz0,.12,BH+.5,.12,0x9aa3aa,false);bx(lx0+.42,0,lz0,.12,BH+.5,.12,0x9aa3aa,false);
   for(let yy=.45;yy<BH;yy+=.45)bx(lx0,yy,lz0,.92,.07,.1,0xb9c2c8,false)}
  /* v42: remember where the top of the ladder actually lands (a point ON the deck) - climbing a bridge
     ladder used to run the tower-roof code and teleport the player to the nearest pylon. */
  BLAD.push({x:lx0,z:lz0,dx:ns?x+4.2:x+12,dz:ns?z+6.0:z+4.2});
};   /* v33: deck was 0x77777d (light grey slab across the road) - now asphalt-dark like the road.
      NOTE: this deck was never cyan; the blue strip is the river water plane (gmat water, 0x9cc4ee). */
 for(const rx of ROADX){bridge(rx,120,1);bridge(rx,-440,1)}
 for(const rz of ROADZ){bridge(270,rz,0);bridge(-420,rz,0)}
 bx(60,0,CZ+17,6,.24,52,0x7a5a3a,false);NW.push({x0:56.5,x1:63.5,z0:CZ-10,z1:CZ+45});for(let z=CZ-8;z<=CZ+42;z+=7)for(const sx of[57.2,62.8])bx(sx,0,z,.28,1.1,.28,0x5a3f26,false);
 boundary();
 /* plateaus + underground caves first, so everything else keeps away from them */
 /* v51: never build a plateau over a road - shift it until its body, staircase and boulder ring are clear */
 for(const q of MESAS){const f=mesaFit(q[0],q[1],q[2],q[3]);if(!f)continue;q[0]=f[0];q[1]=f[1];mesa(q[0],q[1],q[2],q[3],q[4],q[5])}
 for(const q of CAVES)cave(q[0],q[1]);
 const rcol=()=>pick([0x7a6a58,0x8a7a66,0x6a5e50,0x9a8a74]),skipZ=z=>Math.abs(z)<26||Math.abs(z+160)<26||Math.abs(z+320)<26||Math.abs(z+440)<26;
 for(const sx of[247,293])for(let z=-B+14;z<104;z+=13){if(skipZ(z))continue;const s=rnd(7,12),h_=s*rnd(1,1.9);shp(GD,sx+rnd(0,3)*(sx<270?-1:1),h_*.42,z+rnd(-3,3),s,h_,s*1.2,rcol());CO.push({x:sx,z,w:s*1.95,d:s*2.35,h:h_*.8})}
 for(const sx of[-443,-397])for(let z=-B+14;z<104;z+=17){if(skipZ(z))continue;const s=rnd(5,9),h_=s*rnd(.8,1.4);shp(GD,sx+rnd(0,2)*(sx<-420?-1:1),h_*.42,z+rnd(-3,3),s,h_,s*1.2,rcol());CO.push({x:sx,z,w:s*1.95,d:s*2.35,h:h_*.8})}
 /* city (old core) */
 const fe=(x,z,r)=>FEAT.some(f=>Math.hypot(x-f.x,z-f.z)<f.r+(r||0));
 const nogo=(x,z)=>onRoad(x,z,17)||(z>98&&z<150)||z>286||x>228||Math.hypot(x+120,z+90)<32||Math.hypot(x-130,z+110)<50||Math.hypot(x+130,z-60)<40||(Math.abs(x)<36&&Math.abs(z-30)<38)||fe(x,z);
 for(let gx=-7;gx<=6;gx++)for(let gz=-9;gz<=8;gz++){const x=gx*34+rnd(-3,3),z=gz*34+rnd(-3,3);if(nogo(x,z)||Math.random()>bp)continue;bld(x,z,rnd(9,13),rnd(9,13),rnd(6,10))}
 bld(50,50,10,10,7);bld(-50,50,10,10,7);bld(50,-50,10,10,7);bld(-50,-50,10,10,7);
 const VIL=[[-330,-290],[-300,230],[330,-300],[335,230],[-70,-350],[100,-340],[-540,-30],[535,-150],[-250,450],[110,470],[-60,-500],[200,-500],[-540,-500],[560,-380],[-380,300],[400,240],[-230,340],[480,430],[-60,330],[250,330],[-800,-220],[-760,460],[840,-180],[900,540],[-580,-940],[580,-900],[-980,-720],[980,-640],[420,640],[-320,620],[1040,140],[-1040,340]];
   for(const v of VIL)for(const o of[[-14,-12],[14,-12],[-14,12],[14,12],[0,26]]){const x=v[0]+o[0],z=v[1]+o[1];if(Math.random()<.78&&!inWater(x,z,10)&&!onRoad(x,z,9)&&!fe(x,z))bld(x,z,rnd(8,11),rnd(8,11),rnd(5,7))}
 plotHouses();
 for(const s of[-1,1])for(const u of[-1,1]){bx(s*12,0,u*12,3,1.1,.8,0x9a9a9a);bx(s*18,0,u*7,1,1.1,3.5,0x9a9a9a)}
 for(const q of[[0,-90,1],[0,-250,1],[0,240,1],[160,-80,1],[-160,-180,1],[-160,210,1],[120,0,0],[-200,0,0],[90,-160,0],[-300,-160,0],[-110,0,0],[330,0,0],[320,-100,1],[-320,60,1],[320,300,1],[-320,-250,1],[0,-520,1],[160,-380,1],[-160,420,1],[120,-320,0],[-200,-320,0],[300,320,0],[-120,320,0],[0,440,1],[320,-520,1],[-320,-520,1]])roadblock(q[0],q[1],q[2]);
 if(S.q>0){for(let z=-B+40;z<=CZ-50;z+=56)for(const sx of[-7,7])if(!inWater(sx,z,3))lamp(sx,z);for(let x=-B+40;x<=B-40;x+=56)if(Math.abs(x)>10)for(const sz of[-7,7])if(!inWater(x,sz,3))lamp(x,sz);
  const gn=[0,700,2300][S.q];grass(130,-110,34,gn,0x4f8a3a);grass(-130,60,28,gn/3|0,0x9a8a4a);for(const f of[[-310,-120],[320,100],[-80,-320],[200,-300],[-250,160],[-480,-60],[450,-20],[-340,-520],[330,-500],[100,380],[-400,160]])grass(f[0],f[1],36,gn*.6|0,0x4a8636);for(let i=0;i<14;i++)grass(rnd(-560,560),rnd(-560,480),24,gn*.3|0,0x58903c);
  for(let i=0;i<20;i++)grass(rnd(-450,450),rnd(-330,300),rnd(9,21),Math.max(140,gn*.17|0),pick([0x4f8a3a,0x5a9440,0x467f34,0x629a44]));
  for(let i=0;i<16;i++)grass(rnd(-560,560),rnd(-560,480),rnd(12,26),Math.max(160,gn*.2|0),pick([0x4a8636,0x58903c]));
  for(let i=0;i<30;i++)grass(rnd(-B+30,B-30),rnd(-B+30,CZ-60),rnd(14,30),Math.max(130,gn*.16|0),pick([0x4a8636,0x58903c,0x5a9440,0x467f34]))}
 base(-120,-90);props();funPark(620,240);buildHills(FORS);
 for(let i=0;i<Math.round(110*qs);i++)tree(130+rnd(-44,44),-110+rnd(-44,44));
 for(const f of FORS)for(let i=0;i<Math.round(f[3]*qs);i++)tree(f[0]+rnd(-f[2],f[2]),f[1]+rnd(-f[2],f[2]));
 for(let i=0;i<Math.round(560*qs);i++){const x=rnd(-B+10,B-10),z=rnd(-B+10,CZ-45);if(Math.abs(x)>12&&Math.abs(z)>12&&!(x<-90&&x>-150&&z<-70&&z>-110))tree(x,z)}
 for(const rx of ROADX)for(let z=-B+15;z<=CZ-45;z+=30)for(const sx of[-11.5,11.5])if(Math.random()<.55)tree(rx+sx+rnd(-.8,.8),z+rnd(-4,4));
 for(const rz of ROADZ)for(let x=-B+15;x<=B-15;x+=34)for(const sz of[-11.5,11.5])if(Math.random()<.5)tree(x+rnd(-4,4),rz+sz+rnd(-.8,.8));
 for(let i=0;i<Math.round(34*qs);i++)tree(rnd(-40,40),30+rnd(-30,30));
 for(let i=0;i<Math.round(36*qs);i++){const x=rnd(-B+30,B-30);if(Math.abs(x)>9)palm(x,rnd(CZ-32,CZ-6))}
 beachDecor(qs);
 for(let i=0;i<12;i++){const rx=-130+rnd(-26,26),rz=60+rnd(-26,26);if(!onRoad(rx,rz,13))rock(rx,rz,rnd(1.5,3.2))}
 for(let i=0;i<140;i++){const x=rnd(-B+10,B-10),z=rnd(-B+10,CZ-45);if(!inWater(x,z,6)&&!onRoad(x,z,14)&&!fe(x,z))rock(x,z,rnd(1.5,3.2))}
 for(let i=0;i<64;i++){const a=i/64*6.283+rnd(-.03,.03),r=rnd(B+60,B+100);mtnA(Math.cos(a)*r,Math.sin(a)*r,rnd(50,80),rnd(40,80))}
 for(let i=0;i<36;i++){const a=i/36*6.283+rnd(-.06,.06),r=rnd(B+150,B+200);mtnA(Math.cos(a)*r,Math.sin(a)*r,rnd(90,140),rnd(80,130))}
 for(let i=0;i<24;i++)barrel(rnd(-90,90),rnd(-90,90));
   const TP=[[90,30],[-90,30],[90,-50],[-90,-50],[0,100],[-250,-250],[300,-250],[-280,220],[180,230],[-470,-330],[480,-130],[-300,380],[250,-380],[-300,-560],[530,420],[-20,-300],[420,-260],[-420,-420],[300,250],[-180,180],[600,100],[-600,-60],[80,-220],[-380,40],[-760,-360],[760,-180],[-820,420],[820,300],[-160,-820],[160,-760],[620,560],[-620,540],[1000,-160],[-1000,120],[420,-900],[-360,-980]];
 for(let i=0;i<TP.length;i++){
  let tx=TP[i][0],tz=TP[i][1];
  /* v33: pylons must never stand on asphalt - move any on-road tower to the nearest clear shoulder */
  if(onRoad(tx,tz,13)){
   for(const o of[[16,0],[-16,0],[0,16],[0,-16],[22,0],[-22,0],[0,22],[0,-22],[17,17],[-17,17],[17,-17],[-17,-17],[30,0],[-30,0],[0,30],[0,-30]]){
    const x=tx+o[0],z=tz+o[1];if(!onRoad(x,z,13)&&!inWater(x,z,10)){tx=x;tz=z;break}}
  }
  buildTower(tx,tz,i);
 }
 pylonWires();
 /* v22: loot only inside buildings, caves and along the roads / trails - nothing scattered in open fields */
 for(let i=0;i<7;i++){const bx_=pick(ROADX)+rnd(-10,10),bz_=rnd(-500,380);if(!inWater(bx_,bz_,3)&&!onRoad(bx_,bz_,1))addPK('bp',bx_,bz_)}
 for(const rx of ROADX)for(let z=-B+50;z<CZ-70;z+=88){if(Math.random()<.6){const x=rx+(Math.random()<.5?-8.8:8.8);if(!inWater(x,z,3))addPK(pick(['h','m','m','a','w','s','g','v1','v2','e1','e2']),x,z)}}
 for(const rz of ROADZ)for(let x=-B+50;x<B-50;x+=88){if(Math.random()<.55){const z=rz+(Math.random()<.5?-8.8:8.8);if(!inWater(x,z,3))addPK(pick(['h','m','m','a','w','s','g','v1','v2','e1','e2']),x,z)}}
 /* v36: extra field loot so a 10-30 slot backpack can actually be filled */
 for(let i=0;i<30;i++){const x=rnd(-B+30,B-30),z=rnd(-B+30,CZ-70);if(inWater(x,z,4)||onRoad(x,z,1)||!sprOK(x,z,1.2,true))continue;
  const ty=pick(['m','m','h','a','g','s','f','v1','v2','e1','e2','w']);addPK(ty,x,z,ty=='w'?pick([0,1,2]):undefined)}
 /* v52: exactly ten “call the drop” red signal pistols scattered over the island */
 for(let i=0;i<2;i++){const a=i/2*6.283+.35,p=rpos(Math.cos(a)*500,Math.sin(a)*430,0,150);addPK('ds',p.x,p.z)}
 for(const q of[['jeep',7,26,.3],['sedan',-6,60,0],['buggy',9,-45,Math.PI],['jeep',4,-130,0],['sedan',-4,200,Math.PI],['buggy',4,-250,0],['jeep',-4,270,0],['sedan',100,4,Math.PI/2],['buggy',-120,-5,Math.PI/2],['jeep',200,-4,Math.PI/2],['sedan',-250,5,Math.PI/2],['buggy',164,-100,0],['jeep',-156,80,0],['sedan',156,-250,0],['buggy',-160,-200,Math.PI],['jeep',330,4,Math.PI/2],['buggy',-330,-4,Math.PI/2],['sedan',60,-156,Math.PI/2],
  ['jeep',324,-50,0],['sedan',-316,100,0],['buggy',316,-300,Math.PI],['jeep',-324,-250,0],['sedan',4,-520,0],['buggy',-164,-480,0],['jeep',164,-420,Math.PI],['sedan',100,-324,Math.PI/2],['buggy',-250,324,Math.PI/2],['jeep',200,316,Math.PI/2],['sedan',-400,-4,Math.PI/2],['buggy',420,4,Math.PI/2],['jeep',4,400,0],['sedan',-164,300,Math.PI],['jeep',-500,4,Math.PI/2],['buggy',540,-4,Math.PI/2],['jeep',-760,-4,Math.PI/2],['sedan',800,4,Math.PI/2],['buggy',-900,-320,0],['jeep',900,260,Math.PI],['sedan',-4,-900,0],['buggy',4,-760,Math.PI],['jeep',-4,700,0],['sedan',1040,4,Math.PI/2],['buggy',-1040,200,Math.PI/2]].map(q=>{const p=parkOff(q[1],q[2]);return [q[0],p[0],p[1],q[3]]}))VEH.push(mkVeh(q[0],q[1],q[2],q[3]));

 decorate(qs);assetsDecor();sprFlush();flushScenery();roadClear();
 {const HS=[[-30,-40],[40,-110],[-70,130]];for(const f of FORS)HS.push([f[0],f[1]]);for(const q of[[-540,-30],[535,-150],[-250,450],[110,470],[-60,-500],[200,-500],[560,-380],[-380,300]])HS.push(q);
  for(const s of HS){const n=1+(Math.random()<.15?1:0);for(let k=0;k<n;k++){const p=rpos(s[0],s[1],6,32);if(Math.abs(p.x)<MAX_COORD-10&&p.z<CZ-60)VEH.push(mkHorse(p.x,p.z,rnd(0,6.28)))}}}
 GSP=makeSites();mkAmbPlanes();
 S2D.flush(world);chunkInit();chunkUpd();loadDisc(mi_);
}
/* ===== v11: vast map extras - plateaus (mesas) with long staircases, underground caves with stair entrances, ground-plane holes ===== */
const CAVES=[[-540,-110],[520,-270],[-460,380],[450,380],[-100,-580],[390,-580],[220,440],[-240,-60],[240,60],[-80,-390],[400,60],[560,260],[-900,-460],[900,-780],[-860,600],[880,660]];
/* v51: the plateaus are moved clear of every road (the old 480/-500, 520/170, -820/-800 and -500/660
   plateaus sat on the asphalt and blocked whole stretches of road); mesaFit() keeps this true. */
const MESAS=[[-548,-250,64,48,11,0],[430,-560,56,56,9,1],[-400,230,50,70,12,2],[560,130,70,50,10,3],[-240,-530,60,44,8,0],[410,-380,48,40,7,2],[-400,440,56,40,9,1],[360,400,50,50,8,0],[-570,60,44,44,10,2],[580,-60,50,40,9,3],[80,-520,60,44,8,0],[-110,420,50,44,8,1],[-740,-980,58,46,10,0],[860,-375,54,48,9,1],[-900,280,56,50,11,2],[900,80,52,44,8,3],[-560,700,54,42,9,0],[540,600,56,46,8,2]];
let HOLES=[],CVS=[],FEAT=[],UG=0,UGe=-1;var HILLS=[];
function caveHoles(){HOLES=[];CVS=[];for(const c of CAVES){HOLES.push({x0:c[0]-50,x1:c[0]+50,z0:c[1]-20,z1:c[1]+20});CVS.push({x0:c[0]-50,x1:c[0]+50,z0:c[1]-20,z1:c[1]+20,fy:-6})}}
/* remove the ground-plane cells that lie inside a cave footprint (cells are 10 m, caves are aligned to the grid so edges are exact) */
function holeCut(geo,w,d,sg,cx,cz){const idx=geo.index.array,nv=(sg+1)*(sg+1),out=nv>65535?new Uint32Array(idx.length):new Uint16Array(idx.length),cw=w/sg,ch=d/sg;let n=0;
 for(let iy=0;iy<sg;iy++){const zc=cz-d/2+(iy+.5)*ch;for(let ix=0;ix<sg;ix++){const xc=cx-w/2+(ix+.5)*cw;let cut=false;
  for(let k=0;k<HOLES.length;k++){const h=HOLES[k];if(xc>h.x0&&xc<h.x1&&zc>h.z0&&zc<h.z1){cut=true;break}}
  if(cut)continue;const k=(iy*sg+ix)*6;for(let q=0;q<6;q++)out[n++]=idx[k+q]}}
 geo.setIndex(new THREE.BufferAttribute(out.slice(0,n),1))}
function cvFloor(x,z){for(let i=0;i<CVS.length;i++){const c=CVS[i];if(x>c.x0&&x<c.x1&&z>c.z0&&z<c.z1)return c.fy}return 0}
/* soft hills: cosmetic domes that are also real walkable / drivable ground */
function hillH(x,z){let h=0;for(let i=0;i<HILLS.length;i++){const q=HILLS[i],dx=x-q.x,dz=z-q.z;if(dx>q.r||dx<-q.r||dz>q.r||dz<-q.r)continue;const d2=dx*dx+dz*dz;if(d2<q.r*q.r){const t=1-d2/(q.r*q.r);h+=q.h*t*t}}return h}
function bridgeH(x,z){for(let i=0;i<BRDG.length;i++){const b=BRDG[i],hl=b.ns?7.5:18,RL=17;
  if(b.ns){if(Math.abs(x-b.x)>5.9||Math.abs(z-b.z)>hl+RL)continue;const d=Math.abs(z-b.z);return d<=hl?4.6:4.6*Math.max(0,(hl+RL-d)/RL)}
  if(Math.abs(z-b.z)>5.9||Math.abs(x-b.x)>hl+RL)continue;const d=Math.abs(x-b.x);return d<=hl?4.6:4.6*Math.max(0,(hl+RL-d)/RL)}
 return 0}
/* v52: cave stair ramps are real standable ground - bots no longer sink into the steps */
function stairH(x,z){for(let i=0;i<CAVES.length;i++){const c=CAVES[i],dx=Math.abs(x-c[0]);if(dx<30||dx>52||Math.abs(z-c[1])>10)continue;return -6*clamp((52-dx)/22,0,1)}return -99}
/* v61: walkable mesa profile now matches the sloped rock mesh exactly - an elliptical cone. The old rectangular
   quadratic pad made bikes and players float at the corners and sink along the long sides of a plateau. */
function mesaH(x,z){let h=0;for(let i=0;i<MESAS.length;i++){const q=MESAS[i],hw=Math.max(1,q[2]/2),hd=Math.max(1,q[3]/2);const u=Math.hypot((x-q[0])/hw,(z-q[1])/hd);if(u<=1.55){const t=u<=1?0:(u-1)/.55;h=Math.max(h,q[4]*(1-t))}}return h}
function groundH(x,z,y){const c=cvFloor(x,z);if(c<0)return Math.max(c,stairH(x,z));const g=Math.max(c,hillH(x,z),mesaH(x,z)),b=bridgeH(x,z);
 /* v38: when you are clearly BELOW a raised deck (swimming, or walking under the bridge) the deck is not your
    floor - it used to snap you up onto the deck the moment you stepped under it. */
 /* v42: the old 1.15 m clearance let the player stand INSIDE the low part of a bridge ramp - the ramp slab
    reached chest height while groundH still returned the terrain below it.  Only ignore the deck when the
    whole body (head + margin) clears its underside. */
 if(b>0&&y!==undefined&&y<b-1.95)return g;
 return Math.max(g,b)}
/* vehicles use the cave staircase as a smooth ramp instead of a 6 m drop */
function vehGround(x,z,cy){
 const c=cvFloor(x,z);if(c>=0)return Math.max(c,hillH(x,z),mesaH(x,z),bridgeH(x,z));   /* v59: plateaus are drivable ground too */
 for(let i=0;i<CVS.length;i++){const q=CVS[i];if(x>q.x0&&x<q.x1&&z>q.z0&&z<q.z1){const cx=(q.x0+q.x1)/2,cz=(q.z0+q.z1)/2,ax=Math.abs(x-cx);
   if(ax>30&&Math.abs(z-cz)<10)return q.fy*clamp((50-ax)/20,0,1);
   return (cy!==undefined&&cy<-1)?q.fy:0}}
 return bridgeH(x,z)}
function buildHills(FORS){
 HILLS=[];const B=MAX_COORD;
 for(let i=0;i<170&&HILLS.length<26;i++){
  const x=rnd(-B+160,B-160),z=rnd(-B+160,CZ-180),r=rnd(24,48),h=rnd(1.8,4.4);
  if(Math.hypot(x,z)<175||Math.hypot(x+120,z+90)<110)continue;
  if(inWater(x,z,r+18)||onRoad(x,z,r+12))continue;
  if(FEAT.some(f=>Math.hypot(x-f.x,z-f.z)<f.r+r+6))continue;
  if(FORS.some(f=>Math.hypot(x-f[0],z-f[1])<f[2]+r+10))continue;
  let blk=false;for(const c of CO){if(c.h>1.2&&Math.abs(x-c.x)<c.w/2+r*.72+6&&Math.abs(z-c.z)<c.d/2+r*.72+6){blk=true;break}}
  if(blk)continue;
  HILLS.push({x:x,z:z,r:r,h:h});FEAT.push({x:x,z:z,r:r+10})}
 if(!HILLS.length)return;
 const seg=10,pos=[],idx=[];let base=0;
 for(const q of HILLS){const n=seg+1;
  for(let iz=0;iz<n;iz++)for(let ix=0;ix<n;ix++){const u=ix/seg*2-1,v=iz/seg*2-1,rr=Math.min(1,Math.hypot(u,v));pos.push(q.x+u*q.r,q.h*(1-rr*rr),q.z+v*q.r)}
  for(let iz=0;iz<seg;iz++)for(let ix=0;ix<seg;ix++){const a=base+iz*n+ix,b=a+1,c=a+n,d=c+1;idx.push(a,c,b,b,c,d)}
  base+=n*n}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
 const col=new THREE.Color(MP[S.map].g).multiplyScalar(1.05);
 const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:col}));m.receiveShadow=S.q>0;m.userData.nochunk=1;m.position.y=.02;world.add(m)}
/* v36: packed-earth material for the earth bridge (deck + ramps) - dirt texture, no grey concrete */
let EMAT=null;
function earthMat(){if(EMAT)return EMAT;
 let tex=(S.q>0&&RES.tex.ground)?hdt('ground'):null;
 if(tex){tex=tex.clone();tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(3,3);tex.needsUpdate=true}
 const o={color:0x9a7446,map:tex||null};
 EMAT=S.q==2?new THREE.MeshStandardMaterial(Object.assign({},o,{roughness:.97,metalness:0})):new THREE.MeshLambertMaterial(o);
 return EMAT}
function rockMat(tint){const key='rk'+tint+'_'+S.q+(RES.tex.rock?'h':'n');if(mats[key])return mats[key];
 const tx=S.q>0&&RES.tex.rock?hdt('rock'):null,nm=S.q==2&&RES.tex.rock_n?hdt('rock_n'):null;let m;
 if(S.q==2)m=new THREE.MeshStandardMaterial({color:tint,roughness:.95,metalness:0,map:tx||noiseTex(),normalMap:nm||null,normalScale:new THREE.Vector2(1.1,1.1)});
 else if(S.q==1)m=new THREE.MeshLambertMaterial({color:tint,map:tx||noiseTex()});else m=M(tint);
 return mats[key]=m}
function capMat(){const key='cap'+S.q+(RES.tex.ground?'h':'n');if(mats[key])return mats[key];const c=MP[S.map].g;
 const tx=S.q>0&&RES.tex.ground?hdt('ground'):null,k=new THREE.Color(c).multiplyScalar(1.3);let m;
 if(S.q==2)m=new THREE.MeshStandardMaterial({color:k,roughness:.95,metalness:0,map:tx||noiseTex()});else if(S.q==1)m=new THREE.MeshLambertMaterial({color:k,map:tx||noiseTex()});else m=M(c);
 return mats[key]=m}
const cob=(x0,x1,z0,z1,h,b,f)=>CO.push(Object.assign({x:(x0+x1)/2,z:(z0+z1)/2,w:x1-x0,d:z1-z0,h,b},f||{}));
const vbx=(mat,x0,x1,y0,y1,z0,z1)=>bBox(mat,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0);
/* ---------- plateau (mesa): cliff body, grass cap, long staircase up one side, cover + loot on top ---------- */
/* v54: every plateau is green - a mossy grass slope and a grass cap, whatever the map */
function mesaGrass(){const key='mesag'+S.q;if(mats[key])return mats[key];let m;
 if(S.q==2)m=new THREE.MeshStandardMaterial({color:0x6ea447,roughness:.95,metalness:0,map:noiseTex()});
 else if(S.q==1)m=new THREE.MeshLambertMaterial({color:0x6ea447,map:noiseTex()});else m=M(0x6ea447);
 return mats[key]=m}
function mesa(cx,cz,w,d,H,side){
 const rk=mesaGrass(),cap=mesaGrass(),stone=rockMat(0x6d9a4e);
 BAT=new Map();BATx=cx;BATz=cz;
 /* v52: a real mesa - a continuous rock slope that grows out of the ground, no staircase and no floating box */
 const R0=Math.max(w,d)/2,seg=S.q>=2?22:16;
 {const geo=new THREE.CylinderGeometry(R0*.99,R0*1.55,H,seg,4,false),pp=geo.attributes.position;
  for(let i=0;i<pp.count;i++){const px=pp.getX(i),py=pp.getY(i),pz=pp.getZ(i),j=hs(px*1.7+py*3.1,pz*1.9)-.5;if(py<H/2-.01){pp.setX(i,px*(1+j*.10));pp.setZ(i,pz*(1+j*.10));pp.setY(i,py+j*.55)}}
  geo.scale(1,1,d/w||1);geo.computeVertexNormals();
  const rock=new THREE.Mesh(geo,rk);rock.position.set(cx,H/2-.12,cz);rock.receiveShadow=S.q>0;rock.castShadow=S.q>0;rock.userData.nochunk=1;world.add(rock)}
 {const cap0=new THREE.Mesh(new THREE.CylinderGeometry(R0*.995,R0*.995,.34,seg),cap);cap0.position.set(cx,H-.16,cz);cap0.scale.z=d/w||1;cap0.receiveShadow=S.q>0;cap0.userData.nochunk=1;world.add(cap0)}
 bFlush();
 /* boulders along the foot of the slope */
 for(let k=0;k<26;k++){const a=k/26*6.283,s=rnd(1.6,3.4),px=cx+Math.cos(a)*(w/2+rnd(3,9)),pz=cz+Math.sin(a)*(d/2+rnd(3,9));
  if(!inWater(px,pz,2)&&!onRoad(px,pz,18))rock(px,pz,s)}
 /* cover on the top: crates / low walls */
 const cols=[0x6a5a3a,0x5a4a32,0x7a6a48];
 for(let k=0;k<7;k++){const px=cx+rnd(-w/2+5,w/2-5),pz=cz+rnd(-d/2+5,d/2-5);bx(px,H,pz,rnd(1.4,2.6),rnd(1,1.7),rnd(1.4,2.6),pick(cols))}
 bx(cx,H,cz-d/2+2,w*.45,1.1,.6,0x77705f);
 const gh=(x,z)=>Math.max(0,mesaH(x,z)-.04);
 addPK('w',cx-3,cz+2,pick([0,1,2]),gh(cx-3,cz+2));addPK('m',cx+3,cz+1,undefined,gh(cx+3,cz+1));addPK('a',cx,cz-4,undefined,gh(cx,cz-4));addPK('h',cx-6,cz-2,undefined,gh(cx-6,cz-2));
 FEAT.push({x:cx,z:cz,r:Math.max(w,d)/2+14});
 /* flag so the plateau is visible from far away */
 bx(cx+w/2-3,H,cz-d/2+3,.25,5.5,.25,0xdddddd,false);bx(cx+w/2-2.2,H+4.1,cz-d/2+3,1.6,.9,.08,0xd62828,false)}
/* ---------- underground cave: two stair entrances, roofed maze hall with loot ---------- */
function cave(cx,cz){
 const rk=rockMat(0x8a8178),rkd=rockMat(0x6a635b),gr=capMat(),stair=rockMat(0xa39a8c),lampM=MB(0xffd98a),F=-6,CB=-1.6,X=a=>cx+a,Z=a=>cz+a;
 BAT=new Map();BATx=cx;BATz=cz;
 vbx(rkd,X(-52),X(52),-8,F,Z(-20),Z(20));                                  /* floor */
 vbx(rk,X(-30),X(30),CB,-.2,Z(-20),Z(20));vbx(gr,X(-30),X(30),-.2,0,Z(-20),Z(20));cob(X(-30),X(30),Z(-20),Z(20),0,CB,{cs:1});   /* roof = real ground */
 for(const s of[-1,1])for(const t of[-1,1]){const x0=s<0?X(-50):X(30),x1=s<0?X(-30):X(50),z0=t<0?Z(-20):Z(10),z1=t<0?Z(-10):Z(20);
  vbx(rk,x0,x1,-8,-.2,z0,z1);vbx(gr,x0,x1,-.2,0,z0,z1);cob(x0,x1,z0,z1,0,-7)}
 for(const t of[-1,1]){const z0=t<0?Z(-21.6):Z(20),z1=t<0?Z(-20):Z(21.6);vbx(rk,X(-31.6),X(31.6),-8,CB,z0,z1);cob(X(-31.6),X(31.6),z0,z1,CB,-7,{cs:1})}
 for(const s of[-1,1]){   /* stairs: 12 steps x 1.6 m, 0.5 m rise, full 20 m width */
  for(let i=0;i<12;i++){const top=-(i+1)*.5,x0=s<0?X(-50+i*1.6):X(50-(i+1)*1.6),x1=x0+1.6;vbx(stair,x0,x1,-8,top,Z(-10),Z(10));cob(x0,x1,Z(-10),Z(10),top,-7,{st:1,cs:1})}
  }   /* cave stairs are open for the player, bots and vehicles */
 const wl=(x0,x1,z0,z1)=>{vbx(rk,X(x0),X(x1),-8,CB,Z(z0),Z(z1));cob(X(x0),X(x1),Z(z0),Z(z1),CB,-7,{cs:1})};
 wl(-9,9,-4,4);wl(-17,-15.4,-20,-9);wl(15.4,17,-20,-9);wl(-23,-21.4,9,20);wl(21.4,23,9,20);
 for(const px of[-26,26])for(const pz of[-13,13])wl(px-.8,px+.8,pz-.8,pz+.8);
 const lamp_=(x,z)=>vbx(lampM,X(x-.3),X(x+.3),-3.7,-3.1,Z(z-.3),Z(z+.3));
 lamp_(-20,-19.6);lamp_(20,-19.6);lamp_(-20,19.6);lamp_(20,19.6);lamp_(0,-4.4);lamp_(0,4.4);lamp_(-29.4,0);lamp_(29.4,0);
 const crate=(x,z,s)=>{vbx(M(0x6a4a2a),X(x-s/2),X(x+s/2),F,F+s,Z(z-s/2),Z(z+s/2));cob(X(x-s/2),X(x+s/2),Z(z-s/2),Z(z+s/2),F+s,-7,{cs:1})};
 crate(-12,-12,1.4);crate(-10.4,-12,1.4);crate(12,12,1.4);crate(12,-14,1.6);crate(-12,14,1.6);crate(0,-14,1.2);crate(0,14,1.2);
 bFlush();
 for(const s of[-1,1]){   /* mine-entrance frame + lanterns (visual) */
  const ex=s<0?cx-52:cx+52;bx(ex,0,cz-10.8,.7,4.2,.7,0x5a3f26,false);bx(ex,0,cz+10.8,.7,4.2,.7,0x5a3f26,false);bx(ex,4.2,cz,.8,.6,22.4,0x4a3320,false);
  const lm=new THREE.Mesh(GB,MB(0xffc860));lm.scale.set(.5,.7,.5);lm.position.set(ex,3.6,cz-10.8+(s<0?0:0));world.add(lm);const l2=lm.clone();l2.position.z=cz+10.8;world.add(l2)}
 for(const k of[[-26,-17],[26,17],[-5,17],[6,-17],[-27,8],[28,-8]]){const q=shp(GK,X(k[0]),F+.8,Z(k[1]),.9,1.7,.9,0x6a635b);q.castShadow=false}
 for(const k of[[-4,-13],[10,16],[-14,-5],[16,-6],[-18,12],[24,3]]){const s=rnd(.8,1.5);shp(GD,X(k[0]),F+s*.3,Z(k[1]),s,s*.6,s,0x5e5851)}
 /* v21: only four basic supplies inside a cave (no rare weapons) */
 addPK('h',X(-6),Z(15),undefined,F);addPK('m',X(6),Z(-15),undefined,F);addPK('a',X(24),Z(-15),undefined,F);addPK('g',X(0),Z(0)+6.5,undefined,F);
 /* bots hide just inside the entrance where the roof ends - they can still shoot up the stairs */
 HIDES.push({x:X(-29),z:Z(5),y:F,cave:1,ent:{x:X(-56),z:Z(5)}},{x:X(29),z:Z(-5),y:F,cave:1,ent:{x:X(56),z:Z(-5)}});
 FEAT.push({x:cx,z:cz,r:62})}
/* ---------- underground darkness: headlamp + dimmed daylight / reflections ---------- */
function ugUpd(dt){const t_=(P.y<-1.2&&!P.para)?1:0;UG+=(t_-UG)*Math.min(1,dt*3.5);if(HL)HL.intensity=UG*1.8;
 if(Math.abs(UG-UGe)>.04){UGe=UG;for(const k in mats){const m=mats[k];if(m&&m.isMeshStandardMaterial)m.envMapIntensity=1-.9*UG}}}
/* ---------- doors open by themselves when you walk up to them (and close behind you) ---------- */
function doorsUpd(dt){if(P.para||!HOUSES.length)return;const py=Math.abs(P.y);
 for(let i=0;i<HOUSES.length;i++){const h=HOUSES[i],dx=P.x-h.x,dz=P.z-(h.front-.17);
  if((!h.botUse||tm>h.botUse)&&dx*dx+dz*dz<3600){for(const e_ of ES){if(e_.t=='e'&&!e_.dead&&Math.hypot(e_.x-h.x,e_.z-(h.front-.17))<3.5){h.botUse=tm+.4;break}}}
  if(h.botUse&&tm<h.botUse){if(!h.open){h.open=true;h.doorCol.off=1}h.cur=(h.cur||0)+(Math.PI/2-(h.cur||0))*Math.min(1,dt*8);h.pivot.rotation.y=h.cur;continue}
  if(dx>9||dx<-9||dz>9||dz<-9){if(h.open){h.open=false;h.doorCol.off=0}if(h.cur&&Math.abs(h.cur)>.001){h.cur+=(0-h.cur)*Math.min(1,dt*9);if(Math.abs(h.cur)<.004)h.cur=0;h.pivot.rotation.y=h.cur}continue}
  const d=Math.hypot(dx,dz);
  if(!h.open&&tm>(h.lock||0)&&d<3.4&&py<2.6){h.open=true;h.dir=P.z>=h.front-.17?1:-1;h.doorCol.off=1;if(!h.snd||tm-h.snd>.8){h.snd=tm;snd('door',.7,undefined,{x:h.x,z:h.front})}}
  else if(h.open&&tm>(h.lock||0)&&(d>5.4||py>3.2)){h.open=false;h.doorCol.off=0;if(d<22)snd('door',.45,undefined,{x:h.x,z:h.front})}
  const tgt=h.open?(h.dir||1)*Math.PI/2:0;h.cur=(h.cur||0)+(tgt-(h.cur||0))*Math.min(1,dt*(h.open?8:6));if(Math.abs(tgt-h.cur)<.004)h.cur=tgt;h.pivot.rotation.y=h.cur}
 for(const a of APTD){const d=Math.hypot(P.x-a.x,P.z-a.z),want=(d<4.6&&Math.abs(P.y)<3.4)||tm<(a.botUse||0);if(want!==a.open){a.open=want;a.col.off=want?1:0}
  const at=a.open?1.45:0;a.cur=(a.cur||0)+(at-(a.cur||0))*Math.min(1,dt*9);a.pivotL.rotation.y=a.cur;a.pivotR.rotation.y=-a.cur}}
/* ===== v4: drivable vehicles ===== */
const VT={jeep:{c:0x4d5a3a,max:21,acc:1.35,turn:1.9,hp:340},sedan:{c:0xb33a3a,max:26,acc:1.6,turn:2.1,hp:270},buggy:{c:0xd1a824,max:28,acc:2.0,turn:2.45,hp:210}};
const GLS=()=>mats.glass||(mats.glass=S.q==2?new THREE.MeshStandardMaterial({color:0x1d2c3b,roughness:.08,metalness:.85,transparent:true,opacity:.8}):new THREE.MeshLambertMaterial({color:0x2a3d52,transparent:true,opacity:.8}));
function mkVeh(ty,x,z,yaw,col){
 const T_=VT[ty],g=new THREE.Group(),b=new THREE.Group(),wh=[];g.add(b);g.userData.nochunk=true;
 /* v29: every car gets its own paint, so a parking lot is never monochrome */
 const c=col||(ty=='sedan'?pick([0xb33a3a,0x3a5fb3,0xe0e0e0,0x24262a,0xc9a227,0x2f8f5a,0x7a3fa0,0xd77b2b,0x1f8a8a,0x8a1f3a,0x6b7f2a,0x3b3f8f])
  :ty=='buggy'?pick([0xd1a824,0xe0642a,0x3c9ad6,0x8fce4a,0xd94f8a,0x6b4fd6,0xe8d24a,0x2a9a6a])
  :pick([0x4d5a3a,0x6b6f4a,0x8f8a72,0x3f5a72,0x7a3f34,0x2f4a3f,0xc9b383,0x555b62,0x8a6a2f,0x4a5f8a]));
 const a=(geo,sx,sy,sz,px,py,pz,mt,rx,rz)=>{const m=new THREE.Mesh(geo,mt);m.scale.set(sx,sy,sz);m.position.set(px,py,pz);if(rx)m.rotation.x=rx;if(rz)m.rotation.z=rz;b.add(m);if(S.q>0)m.castShadow=true;return m};
 const body=S.q==2?new THREE.MeshPhysicalMaterial({color:c,roughness:.3,metalness:.55,clearcoat:1,clearcoatRoughness:.05}):MM(c),dark=M(0x16181b),glass=GLS(),lt=MB(0xfff0b0),tl=MB(0xff2a2a),chr=MM(0xb8bcc2);
 const wheel=(px,py,pz,r,wd,front)=>{const wg=new THREE.Group();wg.position.set(px,py,pz);const sp=new THREE.Group();wg.add(sp);
  const t1=new THREE.Mesh(CY,dark);t1.scale.set(r*2,wd,r*2);t1.rotation.z=Math.PI/2;sp.add(t1);
  const hb=new THREE.Mesh(CY,chr);hb.scale.set(r*1.1,wd*1.05,r*1.1);hb.rotation.z=Math.PI/2;sp.add(hb);
  const sk=new THREE.Mesh(GB,dark);sk.scale.set(wd*1.1,r*1.55,.1);sp.add(sk);
  if(S.q>0)t1.castShadow=true;g.add(wg);wh.push({sp,wg,front,r})};
 if(ty=='jeep'){
  a(GB,2.0,.62,4.3,0,.85,0,body);a(GB,1.9,.42,1.55,0,1.3,-1.4,body);
  a(GB,1.9,.78,2.0,0,1.65,.55,body);a(GB,1.94,.5,1.8,0,1.78,.55,glass);a(GB,2.0,.1,2.1,0,2.1,.55,body);
  a(GB,2.1,.26,.3,0,.62,-2.22,dark);a(GB,2.1,.26,.3,0,.62,2.22,dark);a(GB,1.3,.38,.06,0,1.1,-2.17,dark);
  a(CY,.95,.3,.95,0,1.28,2.38,dark,Math.PI/2);a(GB,.1,.1,1.3,.85,1.62,-1.4,dark);
  for(const s of[-1,1]){a(GB,.34,.24,.1,s*.72,1.18,-2.18,lt);a(GB,.3,.2,.08,s*.78,1.15,2.18,tl)}
  wheel(-1.05,.6,-1.45,.6,.44,1);wheel(1.05,.6,-1.45,.6,.44,1);wheel(-1.05,.6,1.4,.6,.44,0);wheel(1.05,.6,1.4,.6,.44,0)}
 else if(ty=='sedan'){
  a(GB,1.9,.55,4.5,0,.75,0,body);a(GB,1.85,.16,1.5,0,1.1,-1.55,body);a(GB,1.85,.2,.95,0,1.1,1.8,body);
  a(GB,1.66,.62,2.3,0,1.32,.15,body);a(GB,1.7,.46,2.1,0,1.36,.15,glass);a(GB,1.7,.08,2.0,0,1.68,.15,body);
  a(GB,1.95,.22,.3,0,.6,-2.28,dark);a(GB,1.95,.22,.3,0,.6,2.28,dark);a(GB,1.2,.2,.05,0,.9,-2.27,dark);
  for(const s of[-1,1]){a(GB,.4,.18,.1,s*.7,.98,-2.26,lt);a(GB,.4,.16,.1,s*.7,.98,2.26,tl)}
  wheel(-.98,.48,-1.5,.48,.32,1);wheel(.98,.48,-1.5,.48,.32,1);wheel(-.98,.48,1.5,.48,.32,0);wheel(.98,.48,1.5,.48,.32,0);}
 else{
  a(GB,1.7,.28,3.3,0,.72,0,body);a(GB,1.4,.22,1.1,0,.95,-1.3,body);a(GB,1.2,.7,.95,0,1.12,1.25,dark);a(GB,.9,.12,.9,0,1.5,1.3,chr);
  for(const s of[-1,1]){a(GB,.52,.55,.52,s*.4,1.05,.1,dark);a(GB,.5,.5,.1,s*.4,1.35,.38,dark);a(GB,.08,1.3,.08,s*.85,1.42,-.25,chr);a(GB,.08,1.3,.08,s*.85,1.42,1.0,chr);a(GB,.08,.08,1.3,s*.85,2.05,.38,chr);a(GB,.34,.22,.1,s*.55,1.05,-1.82,lt);a(GB,.26,.2,.08,s*.55,1.0,2.0,tl)}
  a(GB,1.7,.08,.08,0,2.05,-.25,chr);a(GB,1.7,.08,.08,0,2.05,1.0,chr);
  wheel(-1.0,.66,-1.2,.66,.5,1);wheel(1.0,.66,-1.2,.66,.5,1);wheel(-1.0,.66,1.3,.66,.5,0);wheel(1.0,.66,1.3,.66,.5,0)}
 b.position.y=.10;   /* v30: lifted chassis so the tyres read clearly above the road */
 g.position.set(x,0,z);g.rotation.y=yaw;world.add(g);
 return{ty,m:g,b,wh,x,z,yaw,sp:0,hp:T_.hp,mhp:T_.hp,T:T_,st:0,psp:0,pt:0,occ:false,fxT:0};
}
function nearBotVeh(e){let best=null,bd=26;for(const v of VEH){if(v.hp<=0||v.sunk||v.occ||v.bot||v===P.veh||v.ty=='horse')continue;const d=Math.hypot(v.x-e.x,v.z-e.z)-((v.T&&v.T.boat)?2:0);if(d<bd){bd=d;best=v}}return best}
function botExit(e){const v=e.veh;if(!v)return;e.veh=null;if(e.m)e.m.visible=true;if(v.dv)v.dv.visible=false;if(v.bot===e){v.bot=null;v.lastBot=e}   /* v59: keep the driver on record so an explosion still leaves his loot box */v.occ=false;v.sp*=.25;e.x=v.x+Math.cos(v.yaw)*3;e.z=v.z-Math.sin(v.yaw)*3;e.y=v.y||0;e.tg=null;e.vtgt=null;collide(e,.5,e.y);}
/* v58: the roof of a parked/moving car is standable ground (for the jump-climb) */
function vehFloor(x,z,y){let h=0;for(const v of VEH){if(v.hp<=0||v.sunk)continue;const hw=((v.T&&v.T.R)||1.4)+.3,hl=2.35;if(Math.abs(x-v.x)<hw&&Math.abs(z-v.z)<hl){const top=(v.y||0)+1.25;if(y>top-.8)h=Math.max(h,top)}}return h}
function nearVeh(){if(P.veh||P.para)return null;let b=null,bd=4.8;for(const v of VEH){if(v.hp<=0||v.sunk)continue;const bt=v.T&&v.T.boat;if(P.sw&&!bt)continue;const d=Math.hypot(v.x-P.x,v.z-P.z)-(bt?2.4:0);if(d<bd){bd=d;b=v}}return b}
function enterVeh(v){P.veh=v;v.occ=true;I.mx=I.mz=0;I.aim=0;I.crouch=I.prone=0;syncStance();P.yaw=v.yaw;P.pitch=-.05;P.x=v.x;P.z=v.z;P.y=v.y||0;P.sw=0;if(v.ty=='horse'){mkRider(v);toast(t('horsex'))}else if(v.T.boat){snd('splash',.6);engOn();toast(t('boatx'))}else if(v.ty=='bike'){snd('door');toast(t('bikex'))}else{snd('door');engOn();toast(t('carx'))}hud()}
function exitVeh(quiet){const v=P.veh;if(!v)return;const rx=Math.cos(v.yaw),rz=-Math.sin(v.yaw);let ok=false;
 for(const s of[1,-1,2.2,-2.2]){const x=v.x+rx*s*2.7,z=v.z+rz*s*2.7;if(!inWater(x,z)){P.x=x;P.z=z;ok=true;break}}
 if(!ok){P.x=v.x;P.z=v.z}{const hy=(v.T&&v.T.boat)?0:(v.y||0);collide(P,.4,hy);P.y=hy;P.vy=0}v.occ=false;P.veh=null;engOff();if(v.ty=='horse')dropRider(v);if(!quiet)snd(v.ty=='horse'?'hoof':'door',.8);hud()}
function vehSink(v){if(v.sunk)return;v.sunk=1;
 fx(new V(v.x,.45,v.z),30,3,6.5,.4,1.1);fx(new V(v.x,.3,v.z),16,1,3.4,.5,1,-.5);fx(new V(v.x,.2,v.z),10,2,2.2,.6,.8);
 snd('splash',1);
 if(P.veh===v){exitVeh(true);P.para=0;P.open=0;P.pfy=undefined;P.vy=0;P.g=true;P.sw=1;P.y=-1.15;P.fy0=-1.15;toast(S.lang=='ar'?'🌊 غرقت المركبة — اسبح إلى الشاطئ':'🌊 Vehicle sank — swim to shore')}
 for(const e of ES)if(e.veh===v){botExit(e);e.sw=1;e.y=-1.15}
 v.hp=0;v.occ=false;v.sp=0;let t=0;const iv=setInterval(()=>{t++;v.m.position.y-=.26;v.m.rotation.z+=.035;if(t>18){clearInterval(iv);world.remove(v.m);v.m.visible=false}},90)}
function vehBlow(v){if(v.sunk)return;const _caller=v.bot||v.lastBot;dcAdd('veh',1);if(v.ty=='horse'){const p=new V(v.x,1.2,v.z);fx(p,12,2,3,.18,.6);fx(p,6,1,2,.5,.8,-.5);snd('neigh',.9,undefined,{x:v.x,z:v.z});if(P.veh===v)exitVeh(true);dropRider(v);world.remove(v.m);const i=VEH.indexOf(v);if(i>=0)VEH.splice(i,1);return}
 const p=new V(v.x,(v.y||0)+1,v.z);const src_=P.veh===v?P:(v.bot&&!v.bot.dead?v.bot:null);fx(p,30,0,9,.32,.9);fx(p,16,1,6,.3,1.3);fx(p,10,1,2.4,.9,2.8,-1.6);bl(p);snd('boom',1,undefined,{x:v.x,z:v.z});
 if(v.bot&&!v.bot.dead){const _b=v.bot;_b.noBox=1;if(_b.m)_b.m.visible=true;dmgE(_b,9999,false,null,'car')}
 for(const e of ES){if(e.dead)continue;const d=Math.hypot(e.x-v.x,e.z-v.z);if(d<9)dmgE(e,170*(1-d/9),false,src_)}
 if(v.bot)botExit(v.bot);
 if(P.veh===v){exitVeh(true);hurt(160,null,'car')}else{const d=Math.hypot(P.x-v.x,P.z-v.z);if(d<9)hurt(d<3.5?180:140*(1-d/9),p,'car')}
 /* v31: the real model stays in the world and burns - no black box, no box collider */
 const i=VEH.indexOf(v);if(i>=0)VEH.splice(i,1);
 for(const o of VEH)if(o!==v&&o.hp>0){const dv=Math.hypot(o.x-v.x,o.z-v.z);if(dv<8)setTimeout(()=>vehDmg(o,120*(1-dv/8)),140)}
 if(v.T.boat){vehSink(v);return}
 /* v58: a bot-driven car leaves a loot box behind when it explodes */
 if(_caller)dropBox({x:v.x+rnd(-1.2,1.2),z:v.z+rnd(-1.2,1.2),y:v.y||0,t:'e',name:_caller.name});
 wreckAdd(v)}
function vehCollideAll(){
 const act=[];
 for(const v of VEH)if(v.hp>0&&(Math.abs(v.sp||0)>.45||v.occ||v.traf))act.push(v);
 for(const a of act){
  const ar=(a.T&&a.T.R)||1.3;
  for(const b of VEH){if(b===a||b.hp<=0)continue;
   const br=(b.T&&b.T.R)||1.3,rr=ar+br;
   let dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);
   if(d>=rr)continue;
   if(d<1e-3){d=.01;dx=.01;dz=0}
   const nx=dx/d,nz=dz/d,ov=rr-d;
   const aw=(Math.abs(a.sp||0)>.45||a.occ)?1:.3, bw=(Math.abs(b.sp||0)>.45||b.occ)?1:.3,tw=aw+bw;
   a.x-=nx*ov*(bw/tw);a.z-=nz*ov*(bw/tw);
   b.x+=nx*ov*(aw/tw);b.z+=nz*ov*(aw/tw);
   a.m.position.set(a.x,a.y||0,a.z);b.m.position.set(b.x,b.y||0,b.z);
   if(a.occ){P.x=a.x;P.z=a.z}if(b.occ){P.x=b.x;P.z=b.z}
   const rel=Math.abs(a.sp||0)+Math.abs(b.sp||0);
   if(rel>7&&tm>(a.ct||0)){a.ct=tm+.35;b.ct=b.ct||0;
    const hit=Math.min(55,rel*1.3);vehDmg(a,hit);vehDmg(b,hit*.7);
    shake=Math.max(shake,.45);snd('crash',.7,undefined,{x:a.x,z:a.z})}
  }
 }
}
function vehStep(v,ix,iz,dt,drv){
 if(v.sunk)return;
 /* v31: every wheeled vehicle (car, jeep, buggy, bike) sinks in river/sea - none may drive on water */
 if(v.ty!='boat'&&v.ty!='horse'&&inWater(v.x,v.z)&&(Math.abs(v.sp)>.6||v.occ||v.traf||v.bot)){v.sp=0;vehSink(v);return}
 const T_=v.T,sa0=Math.abs(v.sp),hz=v.ty=='horse',bt=!!T_.boat; /* v61: scenery vehicles only draw when they are close enough to read. Every bike is a group of ~18 meshes, so
    keeping all 90 of them alive 220 m away was the single biggest draw-call cost in the frame. */
 if(!drv){const ddx=v.x-P.x,ddz=v.z-P.z,vR=hz?90:(S.q>=2?165:115);v.m.visible=ddx*ddx+ddz*ddz<vR*vR}
 if(!bt&&!hz){const gy=vehGround(v.x,v.z,v.y);v.y=(v.y||0)+(gy-(v.y||0))*(1-Math.exp(-dt*14))}
 /* v61: bikes and cars lean with the ground they are on, so a ride over a plateau slope is smooth instead of
    the chassis staying flat while the wheels climb. Only driven vehicles sample it (no cost for scenery cars). */
 if(!bt&&!hz&&(drv||v.bot)){const fa=Math.max(1.4,(T_.R||1.4)*1.6),fs_=Math.sin(v.yaw),fc_=Math.cos(v.yaw),sy=v.y||0;
  const yF=vehGround(v.x-fs_*fa,v.z-fc_*fa,sy),yB=vehGround(v.x+fs_*fa,v.z+fc_*fa,sy);
  const yR=vehGround(v.x+fc_*fa*.8,v.z-fs_*fa*.8,sy),yL=vehGround(v.x-fc_*fa*.8,v.z+fs_*fa*.8,sy);
  const tp=clamp(-Math.atan2(yF-yB,fa*2),-.5,.5),tr=clamp(Math.atan2(yR-yL,fa*1.6),-.4,.4),gk=Math.min(1,dt*9);
  v.tp=(v.tp||0)+(tp-(v.tp||0))*gk;v.tr=(v.tr||0)+(tr-(v.tr||0))*gk}
 const jreq=drv&&I.jump;if(drv)I.jump=0;
 if(!drv&&v.bot&&!v.bot.dead&&v.bot.veh===v){const b=v.bot;b.vtt=(b.vtt||0)-dt;if(b.vtt<=0){b.vtt=1.8;const roll=Math.random();const mate=roll<.18?(SQ.map(s=>s.e).filter(e=>e&&!e.dead&&!e.down)[0]||null):null;const wantP=roll<.6&&P.hp>0&&!P.para&&!P.veh;const tg=wantP?P:(mate||b.tg||b.sqd||ZO.tg||P);b.vtgt={x:tg.x+rnd(-9,9),z:tg.z+rnd(-9,9)}}const tgt=b.vtgt||{x:ZO.tg.x,z:ZO.tg.z},wY=Math.atan2(-(tgt.x-v.x),-(tgt.z-v.z));let da=wY-v.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));ix=clamp(da*1.45,-1,1);iz=-1;if(v.hp<v.mhp*.3&&Math.random()<dt*1.6){v.lastBot=b;botExit(b);b.al={x:v.x,z:v.z,t:6}}   /* v59: a bot senses the car is about to blow and bails out */else if(Math.hypot(tgt.x-v.x,tgt.z-v.z)<12||v.hp<v.mhp*.22)botExit(b)}
 if(!drv&&!v.bot&&sa0<.03&&v.hp>0){if(hz){if(v.y>.01||v.vy)horseVert(v,dt,false,false);v.m.position.y=v.y;if(v.m.visible)horseIdle(v,dt)}return}
 /* v52: fuel - every car / bike burns petrol while it moves and rolls to a stop at 0 */
 if(!hz&&!bt){if(v.fuel===undefined)v.fuel=100;if(v.fuel<=0){v.fuel=0;if(drv&&!v.femp){v.femp=1;toast(S.lang=='ar'?'⛽ نفد البنزين — المركبة متوقفة':'⛽ Out of fuel — the vehicle is stopped')}}else if((drv||v.bot)&&Math.abs(v.sp)>1){v.fuel=Math.max(0,v.fuel-Math.abs(v.sp)*(drv?.09:.045)*dt)}}
 const th=drv?clamp(-iz,-1,1):v.bot?clamp(-iz,-1,1):0,st=drv?clamp(ix,-1,1):v.bot?clamp(ix,-1,1):0,hb=drv&&(I.jh||K.Space),boost=drv&&I.fire&&P.st>3;
 const max=T_.max*(boost?1.25:1);if(boost)P.st=Math.max(0,P.st-18*dt);
 let tgt=th>.05?th*max:th<-.05?th*max*.32:0;if(!hz&&!bt&&v.fuel<=0)tgt=0;const same=tgt*v.sp>=0;
 v.sp+=(tgt-v.sp)*Math.min(1,dt*(tgt===0?(drv?2.4:1.8):same?T_.acc*.7:T_.acc*2.2));   /* v29: brakes / rolling stop */
 if(hb)v.sp*=Math.max(0,1-dt*3.4);
 const sa=Math.abs(v.sp);
 v.yaw-=st*T_.turn*clamp(sa/(T_.tf||4),0,1)/(1+sa/26)*(hb?1.5:1)*(v.sp>=0?1:-1)*dt;
 const dx=-Math.sin(v.yaw)*v.sp*dt,dz=-Math.cos(v.yaw)*v.sp*dt,o={x:v.x,z:v.z},ox=v.x,oz=v.z;
 if(sa>.01){moveWithCollision(o,dx,dz,T_.R||1.4,(hz&&v.y>.05)?v.y:(bt?undefined:(v.y||0)));
  const wat=bt?!(inWaterBoat(o.x,o.z)&&inWaterBoat(o.x-Math.sin(v.yaw)*(T_.R+1.2),o.z-Math.cos(v.yaw)*(T_.R+1.2))):(hz&&(inWater(o.x,o.z)||inWater(o.x-Math.sin(v.yaw)*2,o.z-Math.cos(v.yaw)*2)));
  if(wat||(hz&&v.y>.05&&cvFloor(o.x,o.z)<0)){o.x=ox;o.z=oz}
  const real=Math.hypot(o.x-ox,o.z-oz),exp=Math.hypot(dx,dz);
  if(bt&&wat){v.sp*=Math.max(0,1-dt*4.5);if(Math.abs(v.sp)<.5)v.sp=0}
  if(!bt&&exp>.008&&real<exp*.55&&sa>3.5){const imp=sa;v.hp-=imp*(wat?.6:(T_.dm||2.3));v.sp*=-.25;shake=Math.max(shake,clamp(imp/22,0,1));if(drv){snd('crash',clamp(imp/18,.3,1));if(imp>13)hurt(imp*.35)}fx(new V(o.x,.9,o.z),5,0,3,.12,.35)}
  v.x=o.x;v.z=o.z;
  if(sa>2.5){const fx_=-Math.sin(v.yaw),fz_=-Math.cos(v.yaw),dr=v.sp>=0?1:-1;
   for(const e of ES){if(e.dead||e.t!='e'||e.veh)continue;
    const ex=e.x-v.x,ez=e.z-v.z,ad=(ex*fx_+ez*fz_)*dr,lat=Math.abs(ex*fz_-ez*fx_);
    if(ad>-.6&&ad<3.1&&lat<1.7&&tm>(e.rt||0)){
     e.rt=tm+.5;const dm=sa*15;dmgE(e,dm,false,drv?P:(v.bot||null),drv?(v.ty=='bike'?'bike':'car'):undefined);
     const kb=clamp(sa*.28,1.5,7);{const q={x:e.x+fx_*dr*kb,z:e.z+fz_*dr*kb};moveWithCollision(q,0,0,.5);if(!inWater(q.x,q.z)){e.x=q.x;e.z=q.z}}
     if(e.m&&e.m.userData)e.m.userData.hit=.4;e.al={x:v.x,z:v.z,t:6};
     v.hp-=3+sa*.18;v.sp*=.9;shake=Math.max(shake,clamp(sa/24,.25,.8));
     fx(new V(e.x,1,e.z),10,2,4,.16,.6);fx(new V(e.x,.6,e.z),4,1,2,.3,.5);
     if(drv){snd('hit');snd('crash',clamp(sa/26,.2,.55))}}}}}
 if(hz)horseVert(v,dt,jreq,drv);
 v.m.position.set(v.x,v.y||0,v.z);v.m.rotation.y=v.yaw;
 if(v.bot&&v.bot.veh===v){v.bot.x=v.x;v.bot.z=v.z;v.bot.y=(v.y||0)+.3;v.bot.face=v.yaw;v.bot.m.position.set(v.x,(v.y||0)+.3,v.z);v.bot.m.rotation.y=v.yaw}
 if(!drv&&Math.abs(v.sp)>.6){const hx_=P.x-v.x,hz_=P.z-v.z,ad=hx_*(-Math.sin(v.yaw))+hz_*(-Math.cos(v.yaw)),lat=Math.abs(hx_*(-Math.cos(v.yaw))-hz_*(Math.sin(v.yaw)));if(ad>-.8&&ad<3.4&&lat<1.5&&tm>(P.hitT||0)){P.hitT=tm+1;const hs_=Math.abs(v.sp);hurt(hs_>6?9999:hs_*7,{x:v.x,z:v.z});shake=Math.max(shake,.7);snd('crash')}}
 v.st+=(st-v.st)*Math.min(1,dt*8);
 for(const w of v.wh){w.sp.rotation.x-=v.sp*dt/w.r;if(w.front)w.wg.rotation.y=-v.st*.5}if(hz)v.hd.rotation.y=-v.st*.35;
 const ac=clamp((v.sp-v.psp)/Math.max(dt,.001)*.0035,-.07,.07);v.psp=v.sp;v.pt+=(ac-v.pt)*Math.min(1,dt*6);
 {const bob=Math.sin(tm*38+v.x)*.012*clamp(sa/18,0,1),rzT=v.st*clamp(sa/24,0,1)*.075;
  v.sus=(v.sus||0)+(bob-(v.sus||0))*Math.min(1,dt*9);v.rz=(v.rz||0)+(rzT-(v.rz||0))*Math.min(1,dt*7);
  v.b.rotation.x=v.pt+(v.tp||0);v.b.rotation.z=-v.rz+(v.tr||0);v.b.position.y=.10+v.sus}
 if(hz)horseAnim(v,sa,dt,drv);
 if(v.spr)sprFlip(v);
 if(bt){v.b.position.y=.04+Math.sin(tm*2.2+v.x*.2)*.07+Math.sin(tm*3.6+v.z*.3)*.03}
 v.fxT-=dt;if(v.fxT<=0){v.fxT=.1;const bx_=v.x+Math.sin(v.yaw)*2.2,bz_=v.z+Math.cos(v.yaw)*2.2;
  if(bt){if(sa>2.5){fx(new V(v.x+Math.sin(v.yaw)*2.2,.15,v.z+Math.cos(v.yaw)*2.2),2,1,1.3,.34,.9,-.1);fx(new V(v.x-Math.sin(v.yaw)*1.4,.2,v.z-Math.cos(v.yaw)*1.4),1,3,1.8,.16,.5,2)}}
  else if(sa>7&&(v.x*v.x>49&&Math.abs(v.z)>7))fx(new V(bx_,.25,bz_),1,1,1.2,.22,.7,-.2);
  if(!hz&&v.hp<v.mhp*.45)fx(new V(v.x-Math.sin(v.yaw)*1.5,1.3,v.z-Math.cos(v.yaw)*1.5),1,1,.8,.35,1,-1.3);
  if(!hz&&v.hp<v.mhp*.18)fx(new V(v.x-Math.sin(v.yaw)*1.5,1.2,v.z-Math.cos(v.yaw)*1.5),1,0,1.2,.25,.5,-1.5)}
 if(drv){P.x=v.x;P.z=v.z;P.y=v.y||0;P.spd=0;engSet(clamp(sa/T_.max,0,1.3));
  let da=v.yaw-P.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));P.yaw+=da*Math.min(1,dt*(sa>3?1.5:.25))}
 if(!bt&&!hz&&!v.sunk&&inWater(v.x,v.z))vehSink(v);
 if(v.hp<=0&&!v.sunk)vehBlow(v)}

/* ===== v12: rideable horses (same driving system as vehicles, leg-animated, visible rider) ===== */
const HT={max:15,acc:2.4,turn:2.5,hp:160,dm:1.1,ram:11,R:.8,tf:1.8,horse:1};
function mkHorse(x,z,yaw){
 const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.userData.nochunk=true;
 const coat=pick([0x6b4423,0x4a2c1a,0x1b1b1f,0xd9d2c4,0x8a5a2b,0xb17a3e,0x5c3a24]),white=Math.random()<.35,whiteM=M(0xe4dfd4);
 const body=M(coat),mane=M(coat===0xd9d2c4?0x9a9488:0x1a1410),hoofM=M(0x1d1712),sad=M(0x5a1c14),pad=M(0x2b2b33),eye=MB(0x080808),stir=MM(0x9a9a9a);
 const a=(geo,sx,sy,sz,px,py,pz,mt,rx,rz,par)=>{const m=new THREE.Mesh(geo,mt);m.scale.set(sx,sy,sz);m.position.set(px,py,pz);if(rx)m.rotation.x=rx;if(rz)m.rotation.z=rz;(par||b).add(m);if(S.q>0)m.castShadow=true;return m};
 /* barrel, chest, hindquarters and withers */
 a(SPH,1.12,1.12,2.16,0,1.44,.02,body);
 a(SPH,1.02,1.2,1.02,0,1.46,-.7,body);
 a(SPH,1.06,1.18,1.1,0,1.48,.78,body);
 a(SPH,.92,.86,1.0,0,1.7,-.42,body);
 a(SPH,.86,.7,.9,0,1.36,.42,body);
 /* arched neck and throat */
 a(CY,.6,1.5,.62,0,2.02,-1.08,body,-.78);
 a(CY,.4,1.15,.4,0,1.9,-1.3,body,-.95);
 /* head with tapered muzzle, ears, eyes, nostrils and forelock */
 const hd=new THREE.Group();hd.position.set(0,2.5,-1.52);b.add(hd);
 a(SPH,.5,.52,.82,0,-.02,-.44,body,0,0,hd);
 a(SPH,.4,.4,.62,0,-.14,-.82,body,0,0,hd);
 a(GB,.3,.24,.56,0,-.3,-.86,body,0,0,hd);
 a(GB,.24,.12,.3,0,-.36,-1.02,eye,0,0,hd);
 for(const s of[-1,1]){
  a(GK,.11,.34,.12,s*.12,.32,-.16,body,0,s*.06,hd);
  a(SPH,.075,.075,.075,s*.215,.06,-.5,eye,0,0,hd);
  a(GB,.07,.14,.1,s*.17,.18,-.24,mane,0,s*.3,hd);
  a(SPH,.05,.045,.05,s*.12,-.3,-1.0,eye,0,0,hd);
 }
 a(GB,.1,.26,.42,0,.24,-.3,mane,-.2,0,hd);
 for(let i=0;i<7;i++){const t=i/6;a(GB,.1,.16+Math.sin(t*3.14)*.12,.34,0,2.28-t*.62,-1.28-t*.22,mane,-.55)}
 /* long tail made of several strands */
 const tail=new THREE.Group();tail.position.set(0,1.94,1.24);b.add(tail);tail.rotation.x=.5;
 for(let i=0;i<5;i++){const q=(i-2)*.05;a(GB,.1,1.05,.09,q,-.52,0,mane,.02,0,tail);a(GB,.15,.5,.14,q,-1.05,.03,mane,.05,0,tail)}
 /* saddle, blanket, stirrups and reins */
 a(GB,.98,.07,1.18,0,2.0,.06,pad);
 a(GB,.8,.12,.74,0,2.07,.02,sad);
 a(GB,.46,.34,.12,0,2.2,.42,sad);
 a(GB,.4,.26,.1,0,2.18,-.32,sad);
 for(const s of[-1,1]){a(GB,.06,.55,.1,s*.52,1.79,.02,sad);a(GI,.12,.1,.2,s*.52,1.52,.02,stir)}
 /* articulated legs: hip, knee, hoof */
 const legs=[];
 for(const q of[[-.34,-.78,0,1],[.34,-.78,.45,1],[-.34,.82,2.2,0],[.34,.82,2.65,0]]){
  const hip=new THREE.Group();hip.position.set(q[0],1.3,q[1]);b.add(hip);
  a(GB,.22,.72,.28,0,-.34,0,body,0,0,hip);
  const knee=new THREE.Group();knee.position.set(0,-.7,0);hip.add(knee);
  a(GB,.14,.62,.17,0,-.3,0,body,0,0,knee);
  a(GB,white?.2:.17,.13,.24,0,-.56,.01,white?whiteM:hoofM,0,0,knee);
  legs.push({hip,knee,off:q[2],front:q[3]});
 }
 g.position.set(x,0,z);g.rotation.y=yaw;world.add(g);
 return{ty:'horse',m:g,b,wh:[],legs,hd,tail,x,z,yaw,sp:0,hp:HT.hp,mhp:HT.hp,T:HT,st:0,psp:0,pt:0,occ:false,fxT:0,gp:Math.random()*6,gn:0,idle:Math.random()*10,rider:null,y:0,vy:0,jt:0}}
function horseAnim(v,sa,dt,drv){
 const amp=clamp(sa/9,0,1)*.9+(sa>.3&&sa<3?.18:0);v.gp+=sa*dt*.95;const gp=v.gp;
 for(const l of v.legs){const ph=gp+l.off,s=Math.sin(ph),c=Math.cos(ph);l.hip.rotation.x=s*amp*(l.front?.8:.7);l.knee.rotation.x=(l.front?-1:1)*Math.max(0,c)*1.1*amp*(l.front?.55:1)+(l.front?0:.15*amp)}
 const n=Math.floor(gp/Math.PI);if(n!==v.gn){v.gn=n;if(drv&&sa>1.3)snd('hoof',clamp(sa/15,.3,.95))}
 v.b.position.y=Math.sin(gp*2)*.07*clamp(sa/10,0,1);
 {const air=clamp((v.y-.08)/.3,0,1)*(v.vy!==0||v.y>.1?1:0);if(air>0){for(const l of v.legs){const tr=l.front?-.85:.75,tk=l.front?-.95:.95;l.hip.rotation.x+=(tr-l.hip.rotation.x)*air;l.knee.rotation.x+=(tk-l.knee.rotation.x)*air}v.b.rotation.x+=-clamp(v.vy*.028,-.22,.22)*air}}
 v.hd.rotation.x=Math.sin(gp*2+1)*.07*clamp(sa/10,0,1)-.05+Math.sin(tm*1.1+v.idle)*.02;v.tail.rotation.x=.55+Math.sin(tm*5+v.idle)*.08+clamp(sa/15,0,1)*.5;v.tail.rotation.z=Math.sin(tm*2.3+v.idle)*.12}
function horseIdle(v,dt){const d=(v.x-P.x)*(v.x-P.x)+(v.z-P.z)*(v.z-P.z);if(d>6400)return;
 v.hd.rotation.x=-.05+Math.sin(tm*.8+v.idle)*.12+Math.max(0,Math.sin(tm*.23+v.idle*2))*.55;v.tail.rotation.x=.55+Math.sin(tm*1.7+v.idle)*.06;v.tail.rotation.z=Math.sin(tm*1.1+v.idle)*.15;v.b.position.y=Math.sin(tm*1.3+v.idle)*.012}
function mkRider(v){const rd=human(SK[S.sk].c,0x222222,GS[S.gs].c,0x4fc3ff,S.gen),u=rd.userData;
 rd.scale.setScalar(.92);rd.position.set(0,1.18,.14);rd.rotation.y=Math.PI;
 u.lL.position.x=-.3;u.lR.position.x=.3;u.lL.rotation.set(-1.18,0,-.22);u.lR.rotation.set(-1.18,0,.22);u.kL.rotation.x=u.kR.rotation.x=1.15;
 u.aL.rotation.x=u.aR.rotation.x=-1.0;u.gn.visible=false;u.bd.rotation.x=.14;u.rt.position.y=0;
 v.b.add(rd);v.rider=rd}
function dropRider(v){if(v.rider){v.b.remove(v.rider);v.rider=null}}

/* ---- horse jump: simple vertical physics; while airborne (or standing on a platform) collisions use the horse's height, so barriers / crates / steps can be cleared ---- */
function hFloor(x,z,y,r){let fl=Math.max(0,hillH(x,z));for(const c of near(x,z)){if(c.off||c.po||c.h<=0)continue;const hx=c.w/2+r-.06,hz=c.d/2+r-.06;
  if(Math.abs(x-c.x)<hx&&Math.abs(z-c.z)<hz){if(c.b!==undefined&&y+1.75<=c.b+.02)continue;if(y>=c.h-(c.st?.65:.35))fl=Math.max(fl,c.h)}}return fl}
function horseVert(v,dt,jump,drv){const R=v.T.R||.8;let fl=hFloor(v.x,v.z,v.y,R);v.jt-=dt;
 if(jump&&v.hp>0&&v.y<=fl+.05&&v.jt<=0){v.vy=8.8;v.y=fl+.06;v.jt=.35;snd('hoof',1);snd('hoof',.7,undefined,{x:v.x,z:v.z});fx(new V(v.x,fl+.15,v.z),6,1,2.4,.22,.55,-.3)}
 const was=v.vy;v.vy-=22*dt;v.y+=v.vy*dt;fl=hFloor(v.x,v.z,v.y,R);
 if(v.y<=fl){if(was<-4.5&&v.y<fl+.4){snd('hoof',.9);fx(new V(v.x,fl+.15,v.z),8,1,2.8,.25,.6,-.3);if(drv)shake=Math.max(shake,.22)}v.y=fl;v.vy=0}}
/* ===== v4: parachute, air-drops, aim lock, lives, kill-streaks, upgrades, UI ===== */
let PCH=null,LKT=null,LKD=0;const KS={n:0,t:0};
function canopyMesh(c1,c2,r,hg){const cv=document.createElement('canvas');cv.width=256;cv.height=32;const x=cv.getContext('2d');for(let i=0;i<8;i++){x.fillStyle=i%2?c1:c2;x.fillRect(i*32,0,32,32)}const t_=new THREE.CanvasTexture(cv);t_.wrapS=THREE.RepeatWrapping;
 const m=new THREE.Mesh(new THREE.SphereGeometry(1,20,8,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({map:t_,side:THREE.DoubleSide}));m.scale.set(r,hg,r);return m}
function mkPCH(){const g=new THREE.Group(),cn=canopyMesh('#e63946','#f7f7f7',3.6,1.7);cn.position.y=3.3;g.add(cn);const pts=[];for(let i=0;i<8;i++){const a=i/8*6.283;pts.push(new V(Math.cos(a)*3.6,3.3,Math.sin(a)*3.6),new V(0,1.35,0))}
 const ln=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xdddddd}));ln.frustumCulled=false;g.add(ln);g.visible=false;sc.add(g);return g}
function startPara(x,z,y){if(!PCH)PCH=mkPCH();P.x=clamp(x,-MAX_COORD+8,MAX_COORD-8);P.z=clamp(z,-MAX_COORD+8,MAX_COORD-8);P.y=y;P.pfy=y;P.man=0;P.vy=0;P.para=1;P.open=0;P.pt=0;P.ot=0;I.openReq=0;P.climbTo=null;P.sw=0;P.pitch=-.85;I.aim=0;I.crouch=I.prone=0;syncStance();PCH.visible=false;toast('🪂 '+t('para'));snd('radio',.45)}
function openChute(){if(!P.para||P.open||!PCH)return;P.open=1;P.ot=0;PCH.visible=true;PCH.scale.setScalar(.2);toast('🪂 '+t('paro'));snd('chute');shake=Math.max(shake,.3)}
/* ===== v22: PUBG-style plane drop - a random straight flight path every match, jump when you want ===== */
let PLANE=null,MKWM=null;const MAPMK={x:0,z:-60};
function mkMarkWorld(){if(MKWM)return MKWM;const g=new THREE.Group();
 const beam=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,70,8,1,true),new THREE.MeshBasicMaterial({color:0xff3b30,transparent:true,opacity:.26,depthWrite:false,side:THREE.DoubleSide}));beam.position.y=35;g.add(beam);
 const spr=new THREE.Sprite(new THREE.SpriteMaterial({map:markTex(),transparent:true,depthWrite:false,depthTest:false}));spr.scale.set(9,9,1);spr.position.y=4;g.add(spr);
 g.userData.nochunk=1;sc.add(g);MKWM=g;return g}
function setMark(x,z){MAPMK.x=clamp(x,-MAX_COORD+8,MAX_COORD-8);MAPMK.z=clamp(z,-MAX_COORD+8,CZ-8);const g=mkMarkWorld();g.position.set(MAPMK.x,0,MAPMK.z);g.visible=true;snd('pk');
 toast('📍 '+(S.lang=='ar'?'علامة على الخريطة':'Marker set')+' · '+Math.round(Math.hypot(MAPMK.x-P.x,MAPMK.z-P.z))+' m')}
function startPlane(){
 const th=rnd(0,6.283),ox=rnd(-300,300),oz=rnd(-320,140);
 if(!PLANE){const m=planeMesh();m.scale.setScalar(2.9);m.userData.nochunk=1;world.add(m);PLANE={m}}
 PLANE.x=ox-Math.cos(th)*(MAX_COORD+70);PLANE.z=oz-Math.sin(th)*(MAX_COORD+70);PLANE.y=340;PLANE.dx=Math.cos(th);PLANE.dz=Math.sin(th);PLANE.sp=84;PLANE.m.visible=true;
 PLANE.m.position.set(PLANE.x,PLANE.y,PLANE.z);PLANE.m.rotation.set(0,Math.atan2(PLANE.dx,PLANE.dz),0);PLANE.m.visible=true;
 Object.assign(P,{fly:1,para:0,open:0,vy:0,pitch:-.30,sw:0,climbTo:null,x:PLANE.x,z:PLANE.z,y:PLANE.y-3});
 I.crouch=I.prone=0;syncStance();if(PCH)PCH.visible=false;if(MKWM)MKWM.visible=true;if(P.mesh)P.mesh.visible=false;engOn();engSet(.85);hud();
 toast(S.lang=='ar'?'✈ اضغط زر القفز للنزول في المكان الذي علّمته':'✈ Press jump to drop at your marker')}
function planeTick(dt){if(!PLANE||P.fly)return;
 PLANE.x+=PLANE.dx*PLANE.sp*dt;PLANE.z+=PLANE.dz*PLANE.sp*dt;PLANE.m.position.set(PLANE.x,PLANE.y,PLANE.z);
 if(Math.hypot(PLANE.x,PLANE.z)>MAX_COORD+900)PLANE.m.visible=false}
function flyUpd(dt){if(!PLANE)return;
 PLANE.x+=PLANE.dx*PLANE.sp*dt;PLANE.z+=PLANE.dz*PLANE.sp*dt;PLANE.m.position.set(PLANE.x,PLANE.y,PLANE.z);PLANE.m.rotation.z=Math.sin(tm*.7)*.03;
 P.x=PLANE.x;P.z=PLANE.z;P.y=PLANE.y-3;P.vy=0;P.spd=0;P.g=true;PLANE.m.visible=true;engSet(.8);
 if(I.jump||K.Space||K.KeyF){I.jump=0;jumpFromPlane();return}
 if(Math.hypot(PLANE.x,PLANE.z)>MAX_COORD+780)jumpFromPlane()}

/* ===== v55: jumping at a house window vaults you through it - in OR out ===== */
function vaultWin(){
 if(P.veh||P.para||P.climbTo!==null||P.sw||P.vault)return false;
 let best=null,bd=1.25;
 for(let i=0;i<CO.length;i++){const c=CO[i];
  if(!c.win||c.off)continue;
  const ex=Math.max(Math.abs(P.x-c.x)-c.w/2,0),ez=Math.max(Math.abs(P.z-c.z)-c.d/2,0);
  if(ex>0.02&&ez>0.02)continue;              /* face a wall side, not a corner */
  const d=Math.hypot(ex,ez);if(d>bd)continue;
  if(P.y<c.h-2.9||P.y>c.h-.5)continue;        /* ground-floor window vs upper-floor window */
  bd=d;best=c}
 if(!best)return false;
 const axX=best.w<best.d,half=axX?best.w/2:best.d/2;
 const sx=axX?(P.x>best.x?-1:1):0,sz=axX?0:(P.z>best.z?-1:1);   /* vault to the far side of the wall */
 P.vault={x:best.x+sx*(half+1.55),z:best.z+sz*(half+1.55),x0:P.x,z0:P.z,t:0,dur:.34};
 P.wj=1.0;P.vy=Math.max(P.vy,2.6);P.g=false;
 snd('door',.45,undefined,{x:P.x,z:P.z});
 return true}
function vaultStep(dt){const v=P.vault;P.winDuck=1.2;v.t+=dt;const k=Math.min(1,v.t/v.dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
 P.x=v.x0+(v.x-v.x0)*e;P.z=v.z0+(v.z-v.z0)*e;P.vy=0;
 const fl=collide(P,.4,P.y);if(P.y<fl)P.y=Math.min(fl,P.y+dt*6);P.g=true;
 if(k>=1){P.vault=null;P.wj=.55;P.y=collide(P,.4,P.y)}}
/* v58: climb low walls / rocks / cars with the jump button when standing next to them */
function climbNear(px,pz,py){px=px===undefined?P.x:px;pz=pz===undefined?P.z:pz;py=py===undefined?P.y:py;let best=null,bd=2.0;
 for(const c of near(px,pz)){if(c.off||c.po||!c.h||c.b!==undefined)continue;const top=c.h;if(top<py+.6||top>py+3.6)continue;
  const dx=Math.max(0,Math.abs(px-c.x)-c.w/2),dz=Math.max(0,Math.abs(pz-c.z)-c.d/2),d=Math.hypot(dx,dz);if(d>1.6)continue;
  if(d<bd){bd=d;best={x:clamp(px,c.x-c.w/2+.3,c.x+c.w/2-.3),z:clamp(pz,c.z-c.d/2+.3,c.z+c.d/2-.3),top:top+.04,w:c.w,d:c.d}}}
 if(!best){let bd2=2.2;for(const v of VEH){if(v===P.veh||v.hp<=0||v.sunk)continue;const d=Math.hypot(v.x-px,v.z-pz);if(d<bd2){const top=(v.y||0)+1.3;if(top>py+.45&&top<py+2.8){bd2=d;best={x:v.x,z:v.z,top,w:3,d:3}}}}}
 return best}
function nearLowOb(x,z,y){let best=null,bd=1.5;for(const c of near(x,z)){if(c.off||c.po||!c.h||c.b!==undefined)continue;const top=c.h;if(top<(y||0)+.4||top>(y||0)+2.7)continue;const dx=Math.max(0,Math.abs(x-c.x)-c.w/2),dz=Math.max(0,Math.abs(z-c.z)-c.d/2),d=Math.hypot(dx,dz);if(d<bd){bd=d;best=c}}return best}
function jumpFromPlane(){if(!P.fly)return;P.fly=0;if(PLANE)PLANE.m.visible=true;engOff();
 const y0=PLANE?PLANE.y-6:300,jx=clamp(P.x,-MAX_COORD+140,MAX_COORD-140),jz=clamp(P.z,-MAX_COORD+140,CZ-140);
 CAMY=null;CYAW=null;CPIT=null;CDIST=0;startPara(jx,jz,y0);P.vy=-8;P.pitch=-.8;P.open=0;snd('chute',.5);
 toast(S.lang=='ar'?'🪂 اسقط حراً ثم افتح المظلة':'🪂 Freefall - open your chute')}
function paraUpd(ix,iz,dt){
 P.pt=(P.pt||0)+dt;
 const gfl=collide(P,.4,P.y),agl=P.y-gfl;
 if(PCH&&!P.open)PCH.visible=false;
 if(!P.open){P.vy=Math.max(P.vy-26*dt,-42);if(P.pt>.4&&(I.jump||I.openReq||K.Space||K.KeyF||(!P.man&&agl<=100)))openChute()}
 else{P.ot+=dt;P.vy+=(-7.5-P.vy)*Math.min(1,dt*2.6)}
 I.jump=0;I.openReq=0;P.spd=0;
 const c=Math.cos(P.yaw),s=Math.sin(P.yaw),vx=c*ix+s*iz,vz=-s*ix+c*iz,hs=P.open?9:(I.run||K.ShiftLeft?20:13);
 P.x=clamp(P.x+vx*hs*dt,-MAX_COORD+4,MAX_COORD-4);P.z=clamp(P.z+vz*hs*dt,-MAX_COORD+4,MAX_COORD-4);
 P.y+=P.vy*dt;const fl=collide(P,.4,P.y);
 if(P.y<=fl+.05){const opened=P.open,fdrop=(P.pfy===undefined?fl:P.pfy)-fl;P.y=fl;P.vy=0;P.para=0;P.open=0;P.g=true;P.fy0=fl;if(PCH){PCH.visible=false;PCH.scale.setScalar(1)};P.pitch=0;fx(new V(P.x,fl+.2,P.z),10,1,3,.3,.8,-.4);snd('step',1);shake=Math.max(shake,.25);if(!opened&&fdrop>8){const fd=(fdrop-8)*10;hurt(fd>=P.hp+P.ar?9999:fd,{x:P.x,z:P.z})}else toast('✔');P.man=0}}
function respawnP(){if(P.veh)exitVeh(true);P.lives--;toast(t('dead')+'  ❤'+P.lives);
 P.hp=P.mh;P.ar=Math.min(P.ar,30);P.inv=4;P.rl=0;P.cdn=0;I.fire=0;
 for(const w of P.wl)P.am[w].res=Math.max(P.am[w].res,W[w].m*2);
 let q=rpos(P.x,P.z,20,60);q=zoneSafe(q);startPara(q.x,q.z,170);hud()}
function aimbot(dt){const el=$('lk');
 if(!I.aim||S.ab!=2||P.veh||P.para){LKT=null;LKD=0;el.style.display='none';return}
 const w=W[cw()],rng=w.z?130:75;cam.updateMatrixWorld();
 const ey=P.y+(I.prone?.48:I.crouch?1.02:1.65);
 if(LKT&&(LKT.dead||ES.indexOf(LKT)<0)){LKT=null;LKD=1}
 if(LKT&&Math.hypot(LKT.x-P.x,LKT.z-P.z)>rng*1.5){LKT=null;LKD=1}
 if(!LKT&&!LKD){const fw=new V();cam.getWorldDirection(fw);let bs=.9,best=null;
  for(const e of ES){if(e.dead||e.t!='e')continue;const dx=e.x-P.x,dz=e.z-P.z,d=Math.hypot(dx,dz);if(d>rng)continue;
   const q=new V(dx,e.y+1.3*e.sc-ey,dz).normalize(),sc_=fw.dot(q)-d*.0004;if(sc_>bs&&los(P.x,P.z,e.x,e.z,P.y+1.6,(e.y||0)+1.2)){bs=sc_;best=e}}
  LKT=best}
 const b=LKT;if(!b){el.style.display='none';return}
 const hy=b.y+(w.z?1.5:1.3)*b.sc,dx=b.x-P.x,dz=b.z-P.z,hd=Math.hypot(dx,dz),sp=new V(b.x,hy,b.z).project(cam);
   if(sp.z<1){el.style.display='block';el.style.left=((sp.x*.5+.5)*VW())+'px';el.style.top=((-sp.y*.5+.5)*VH())+'px'}else el.style.display='none';
 if(!los(P.x,P.z,b.x,b.z,P.y+1.6,(b.y||0)+1.2))return;
 const ty=Math.atan2(-dx,-dz),tp=Math.atan2(hy-ey,hd);let da=ty-P.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));
 const k=Math.min(1,dt*3.2);P.yaw+=da*k;P.pitch+=(tp-P.pitch)*k}
function banner(txt){const b=$('ban');b.textContent=txt;b.classList.remove('go');void b.offsetWidth;b.classList.add('go')}
const KSN=[['','',''],['','',''],['قتل مزدوج!','DOUBLE KILL!'],['قتل ثلاثي!','TRIPLE KILL!'],['مجزرة!','MEGA KILL!'],['هيجان!','RAMPAGE!'],['لا يمكن إيقافه!','UNSTOPPABLE!']];
function ksAdd(hd){KS.n++;KS.t=4.5;rushCheck();if(hd)snd('headshot',.9);if(KS.n>=2){const q=KSN[Math.min(KS.n,6)];banner(q[S.lang=='ar'?0:1]);snd('combo',1,Math.min(4,KS.n-1));if(KS.n>=3)snd('streak',.7);S.coins+=KS.n*3}else if(hd)banner(S.lang=='ar'?'تصويبة رأس!':'HEADSHOT!')}
function spawnDrop(x,z,y0){const q={x,z},g=new THREE.Group();
 {const box=new THREE.Mesh(GB,M(0x3d5a3a));box.scale.set(1.7,1.3,1.7);box.position.y=.65;g.add(box)}
 for(const s of[-1,1]){const st=new THREE.Mesh(GB,MB(0xf0b800));st.scale.set(.18,1.34,1.74);st.position.set(s*.5,.65,0);g.add(st)}
 const bc=new THREE.Mesh(SPH,MB(0xff3030));bc.scale.set(.35,.35,.35);bc.position.y=1.5;g.add(bc);
 const cn=canopyMesh('#ff7a00','#fff',3.2,1.5);cn.position.y=5.2;g.add(cn);const ln=[];for(let i=0;i<6;i++){const a=i/6*6.283;ln.push(new V(Math.cos(a)*3.2,5.2,Math.sin(a)*3.2),new V(Math.cos(a)*.6,1.5,Math.sin(a)*.6))}
 const lm=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(ln),new THREE.LineBasicMaterial({color:0xcccccc}));g.add(lm);
 g.position.set(q.x,y0,q.z);g.userData.nochunk=true;world.add(g);AD={x:q.x,z:q.z,y:y0,m:g,cn,lm,land:0,sm:0};}
function adUpd(dt){if(state!='play')return;
 dqUpd(dt);
 if(!AD){if(!DQ){ADT-=dt;if(ADT<=0&&!P.para){const q=dropSpot();queueDrop(q.x,q.z,0);ADT=rnd(100,150)}}return}   /* v61: four drops per match, spread out - never all at the start */
 if(!AD.land){AD.y-=8*dt;AD.m.position.y=AD.y;AD.m.rotation.z=Math.sin(tm*1.4)*.05;
  if(AD.y<=0){AD.y=0;AD.land=1;AD.m.position.y=0;AD.m.rotation.z=0;AD.m.remove(AD.cn);AD.m.remove(AD.lm);fx(new V(AD.x,.3,AD.z),12,1,4,.4,1.2,-.3);snd('crash',.5);
   /* v42: the supply crate is a LOOT BOX now - it never gives anything by itself; the player has to walk to it
      and press the hand button (✋) to open the contents panel, exactly like a death box. */
   const items=[{ty:'h'},{ty:'a'},{ty:'v3'},{ty:'e3'},{ty:'g'},{ty:'f'},{ty:'s'},{ty:'m'},{ty:'w',wi:pick([3,4,6,8,9])},{ty:'bp'},{ty:'c'}];
   AD.m.add(lootLabel(S.lang=='ar'?'📦 صندوق إمداد':'📦 SUPPLY CRATE','#ffd24a'));
   DB.push({x:AD.x,z:AD.z,y:0,m:AD.m,items,sup:1});
   toast(S.lang=='ar'?'📦 صندوق إمداد نزل — افتحه بزر اليد':'📦 Supply crate landed — open it by hand');
   AD=null;ADT=rnd(100,150);return}}
 AD.sm-=dt;if(AD.sm<=0){AD.sm=.1;fx(new V(AD.x,AD.y+1.8,AD.z),1,2,.6,.55,2.8,-1.3)}}
function ksTick(dt){rushTick(dt);P.swT=Math.max(0,P.swT-dt);KS.t-=dt;if(KS.t<=0)KS.n=0;P.inv=Math.max(0,P.inv-dt);P.hbT-=dt;if(P.hp>0&&P.hp<P.mh*.3&&P.hbT<=0&&state=='play'){P.hbT=1;snd('heart',.9);if((P.bhc=(P.bhc||0)+1)%3==0)snd('breath',.55)}}
const VIC={jeep:'veh_22',sedan:'veh_14',buggy:'veh_13'};
const VN={jeep:['جيب','Jeep'],sedan:['سيدان','Sedan'],buggy:['باغي','Buggy'],bike:['دراجة','Bike'],boat:['قارب','Boat'],horse:['حصان','Horse']};
function vName(v){const n=VN[v.ty]||VN.jeep;return n[S.lang=='ar'?0:1]}
function vCond(p){const ar=S.lang=='ar';return p>=75?(ar?'سليمة':'Good'):p>=45?(ar?'متضررة':'Damaged'):p>=20?(ar?'متضررة بشدة':'Heavily damaged'):(ar?'على وشك الانفجار':'About to explode')}
const GEAR={vest:[.18,.30,.42],helm:[.10,.18,.26]};
function gearRed(){return Math.min(.68,(P.vest?GEAR.vest[P.vest-1]:0)+(P.helm?GEAR.helm[P.helm-1]:0))}
function hudX(){
 $('lives').textContent='❤'.repeat(Math.max(0,P.lives))+'🖤'.repeat(Math.max(0,3-P.lives));
 let tx='';
 if(P.fly)tx='✈ '+(P.y|0)+' m · 📍 '+Math.round(Math.hypot(MAPMK.x-P.x,MAPMK.z-P.z))+' m';
 else if(P.para)tx=P.open?'🪂 '+Math.max(0,P.y|0)+' m':'🪂 '+(P.y|0)+' m — '+t('para');
 else if(P.veh){const v=P.veh,hz=v.ty=='horse',pc=Math.max(0,Math.round(v.hp/v.mhp*100));tx=(hz?'🐎 ':v.T.boat?'⛵ ':v.ty=='bike'?'🚲 ':'🚗 ')+Math.round(Math.abs(v.sp)*3.6)+' '+t('spd')+'  ·  '+(hz?'❤ ':'🔧 ')+pc+'%  ·  '+vCond(pc)}
 else if(P.sw)tx=t('swim');
 if(P.down>0)tx='🆘 '+(S.lang=='ar'?'ساقط':'DOWN')+' '+Math.max(0,Math.ceil(P.downT))+'s — '+(S.lang=='ar'?'زميلك قادم':'teammate incoming');
 const nv=nearVeh();if(nv&&!tx){const pc=Math.max(0,Math.round(nv.hp/nv.mhp*100));tx=(nv.T&&nv.T.boat?'⛵ ':nv.ty=='bike'?'🚲 ':nv.ty=='horse'?'🐎 ':'🚗 ')+vName(nv)+' · 🔧 '+pc+'% · '+vCond(pc)+'  ·  '+(S.lang=='ar'?'اضغط زر الركوب 🚗':'Press the drive button 🚗')}
 if(!tx&&P.lootHint&&state=='play')tx=P.lootHint;
 if(!tx&&state=='play'&&!P.veh){const ad=APTD.find(a=>Math.hypot(P.x-a.x,P.z-a.z)<6.5&&Math.abs(P.y)<3);if(ad)tx='🚪 '+(S.lang=='ar'?'باب العمارة — السلالم داخلها تؤدي إلى السطح':'Entrance — inside stairs lead to the roof')}
 if(!tx&&state=='play'&&!P.veh){const ap=APT.find(a=>Math.abs(P.x-a.x)<a.w/2&&Math.abs(P.z-a.z)<a.d/2&&P.y<1.2);if(ap)tx='🪜 '+(S.lang==='ar'?'السلالم إلى السطح — على يمين المدخل':'Roof stairs — right of the entrance')}
 const hn=$('hint'),vk=(P.veh&&P.veh.ty!='horse')?(P.veh.key||VIC[P.veh.ty]):null,vu=vk&&RES.url[vk];
 if(vu){if(!hn._im||hn._im!==vu){hn._im=vu;hn.innerHTML='<img class="hi" src="'+vu+'" alt=""><span></span>'}hn.lastChild.textContent=tx.replace('🚗 ','')}else{if(hn._im){hn._im=null;hn.textContent=''}hn.textContent=tx}hn.style.opacity=tx?1:0;
 $('bD').style.display=((nv||P.veh)&&state=='play')?'flex':'none';$('bO').style.display=(P.para&&!P.open&&state=='play')?'flex':'none';$('uw').style.opacity=P.sw?1:0;$('mp').textContent='🗺 '+Math.floor(dscN/DSC.length*100)+'%'}
/* ---- skins / upgrades / resources UI ---- */
const skinOK=i=>SK[i].g==2||SK[i].g==S.gen;
const UPC={hp:[80,10],dm:[100,8],sp:[70,4],st:[60,10],rl:[60,8],ar:[90,10]},UPM=6;
const upCost=k=>Math.round(UPC[k][0]*(1+S.up[k]*1.1)*(1+S.up[k]*.35));
function rUpg(){const ks=Object.keys(UPC);return ks.map(k=>{const lv=S.up[k],mx=lv>=UPM,val=k=='hp'?'+'+lv*10+' HP':k=='ar'?'+'+lv*10+' 🛡':'+'+lv*UPC[k][1]+'%',nx=k=='hp'?'+10 HP':k=='ar'?'+10 🛡':'+'+UPC[k][1]+'%';
 return'<div class="card"><b>'+t('u_'+k)+'</b><br><span style="letter-spacing:2px;color:#ffc43d">'+'●'.repeat(lv)+'<span style="opacity:.35">'+'●'.repeat(UPM-lv)+'</span></span><br><small dir="ltr" style="unicode-bidi:isolate">'+val+(mx?'':' → '+nx)+'</small><br>'+(mx?'★ '+t('maxlv'):'<button class="b g" onclick="G.upg(\''+k+'\')">🪙 '+upCost(k)+'</button>')+'</div>'}).join('')}
function rRes(){const m=RES.man;$('rinfo').textContent=m?(m.mode=='full'?'HD · ':'LITE · ')+Object.keys(m.tex).length+' tex · '+Object.keys(m.sfx).length+' sfx · '+Object.keys(m.music).length+' music · '+(m.bytes/1048576).toFixed(1)+' MB':t('rnone');$('rsrv').value=S.srv||'';$('rbar').style.width='0%';$('rst').textContent=''}

/* ---- map discovery (fog of war) ---- */
const DG=64,DC=MAX_COORD*2/DG,DSC=new Uint8Array(DG*DG);let dscMap=-1,dscN=0,dscMile=0;
function loadDisc(mi){if(S.dscv!==2){S.dsc={};S.dscv=2}dscMap=mi;DSC.fill(0);const s=(S.dsc||{})[mi]||'';for(let i=0;i<DG*DG&&i<s.length;i++)DSC[i]=s.charCodeAt(i)==49?1:0;dscN=0;for(let i=0;i<DSC.length;i++)dscN+=DSC[i];dscMile=Math.floor(dscN/DSC.length*10)}
const isDisc=(x,z)=>{const gx=Math.floor((x+MAX_COORD)/DC),gz=Math.floor((z+MAX_COORD)/DC);return gx>=0&&gz>=0&&gx<DG&&gz<DG&&DSC[gz*DG+gx]==1};
function discover(){if(dscMap<0)return;const r=P.fly?150:P.para?90:P.y>3?78:P.veh?56:44,r2=r*r;
 const x0=Math.max(0,Math.floor((P.x-r+MAX_COORD)/DC)),x1=Math.min(DG-1,Math.floor((P.x+r+MAX_COORD)/DC)),z0=Math.max(0,Math.floor((P.z-r+MAX_COORD)/DC)),z1=Math.min(DG-1,Math.floor((P.z+r+MAX_COORD)/DC));let ch=0;
 for(let gz=z0;gz<=z1;gz++)for(let gx=x0;gx<=x1;gx++){const cx=gx*DC-MAX_COORD+DC/2,cz=gz*DC-MAX_COORD+DC/2,dx=cx-P.x,dz=cz-P.z;if(dx*dx+dz*dz<r2&&!DSC[gz*DG+gx]){DSC[gz*DG+gx]=1;ch++}}
 if(ch){dscN+=ch;(S.dsc||(S.dsc={}))[dscMap]=Array.prototype.join.call(DSC,'');const p=Math.floor(dscN/DSC.length*10);if(p>dscMile){dscMile=p;S.coins+=25;gainXP(10);toast('🗺 '+t('disc')+' '+p*10+'% · +25 🪙');snd('pk');hud()}}}
function minimap(){const c=$('mm').getContext('2d'),s=55/60,gt=hx(MP[S.map].g);
 c.clearRect(0,0,110,110);c.save();
 c.beginPath();c.arc(55,55,54,0,7);c.clip();
 c.translate(55,55);c.rotate(P.yaw);
 c.fillStyle='#0a0f16';c.fillRect(-60,-60,120,120);
 const gx0=Math.floor((P.x-70+MAX_COORD)/DC),gx1=Math.floor((P.x+70+MAX_COORD)/DC),gz0=Math.floor((P.z-70+MAX_COORD)/DC),gz1=Math.floor((P.z+70+MAX_COORD)/DC),cw_=DC*s+1;
 c.globalAlpha=.55;c.fillStyle=gt;for(let gz=gz0;gz<=gz1;gz++)for(let gx=gx0;gx<=gx1;gx++)if(gx>=0&&gz>=0&&gx<DG&&gz<DG&&DSC[gz*DG+gx])c.fillRect((gx*DC-MAX_COORD-P.x)*s,(gz*DC-MAX_COORD-P.z)*s,cw_,cw_);c.globalAlpha=1;
 c.fillStyle='#1f6aa8';for(const r of WR)c.fillRect((r.x0-P.x)*s,(r.z0-P.z)*s,(r.x1-r.x0)*s,(r.z1-r.z0)*s);c.fillStyle='#777';for(const r of NW)c.fillRect((r.x0-P.x)*s,(r.z0-P.z)*s,(r.x1-r.x0)*s,(r.z1-r.z0)*s);
 c.fillStyle='#888';
 for(const o of CO){const dx=o.x-P.x,dz=o.z-P.z;if(Math.abs(dx)<80&&Math.abs(dz)<80&&o.w>2&&!o.tree&&o.b===undefined)c.fillRect((dx-o.w/2)*s,(dz-o.d/2)*s,o.w*s,o.d*s)}
 c.fillStyle='#0a0f16';for(let gz=gz0;gz<=gz1;gz++)for(let gx=gx0;gx<=gx1;gx++)if(!(gx>=0&&gz>=0&&gx<DG&&gz<DG&&DSC[gz*DG+gx]))c.fillRect((gx*DC-MAX_COORD-P.x)*s,(gz*DC-MAX_COORD-P.z)*s,cw_,cw_);
 zoneMini(c,s);
 const dot=(x,z,col,r)=>{c.fillStyle=col;c.beginPath();c.arc((x-P.x)*s,(z-P.z)*s,r,0,7);c.fill()};
 for(const e of ES)if(!e.dead&&e.t!='e')dot(e.x,e.z,e.t=='a'?'#3f6':'#ccc',2.5);
 for(const s of SQ){const e=s.e;if(e&&!e.dead&&!e.sqh){dot(e.x,e.z,e.down?'#ffa02a':'#4ade80',3.6);c.strokeStyle='#fff';c.lineWidth=1;c.beginPath();c.arc((e.x-P.x)*s,(e.z-P.z)*s,4.7,0,7);c.stroke()}}
 pingsMini(c,s,dot);
 {const dx=(MAPMK.x-P.x)*s,dz=(MAPMK.z-P.z)*s,dl=Math.hypot(dx,dz)||1,m=Math.min(1,50/dl),ax=dx*m,az=dz*m;
  c.fillStyle='#ff3b30';c.strokeStyle='#fff';c.lineWidth=1.2;c.beginPath();c.arc(ax,az,4,0,7);c.fill();c.stroke()}
 if(PLANE&&PLANE.m.visible){const dx=(PLANE.x-P.x)*s,dz=(PLANE.z-P.z)*s,dl=Math.hypot(dx,dz)||1,m=Math.min(1,50/dl);c.save();c.translate(dx*m,dz*m);c.fillStyle='#fff';c.font='bold 12px sans-serif';c.textAlign='center';c.fillText('✈',0,4);c.restore()}
 for(const p of PK)if(p.ty=='i')dot(p.x,p.z,'#0ef',4);
 for(const h of HOUSES)if(isDisc(h.x,h.z))dot(h.x,h.z,'#a67c52',3);for(const v of VEH)if(v===P.veh||isDisc(v.x,v.z))dot(v.x,v.z,v===P.veh?'#fff':v.ty=='horse'?'#e0a060':v.T.boat?'#4ad0ff':'#5cf',3.2);if(AD)dot(AD.x,AD.z,'#ffa500',4.5);
 c.restore();
 c.fillStyle='#fff';c.beginPath();c.moveTo(55,49);c.lineTo(60,61);c.lineTo(50,61);c.fill()}
function rFullOld(){const cv=$('fm'),c=cv.getContext('2d'),W_=cv.width,k=W_/(MAX_COORD*2),m=MP[S.map],X=x=>(x+MAX_COORD)*k,Z=z=>(z+MAX_COORD)*k;
 c.clearRect(0,0,W_,W_);c.fillStyle=hx(m.g);c.fillRect(0,0,W_,W_);
 c.fillStyle='rgba(230,211,160,.6)';c.fillRect(0,Z(CZ-52),W_,W_-Z(CZ-52));
 c.fillStyle='rgba(60,110,50,.5)';for(const f of[[130,-110,48],[-310,-120,60],[320,100,56],[-80,-320,60],[200,-300,52],[-250,160,56],[-480,-60,60],[450,-20,60],[-340,-520,60],[330,-500,55],[-30,-380,50],[100,380,55],[-400,160,50],[400,-190,50]])c.fillRect(X(f[0]-f[2]),Z(f[1]-f[2]),f[2]*2*k,f[2]*2*k);
 c.fillStyle='#3a3a40';for(const rx of ROADX)c.fillRect(X(rx-5),0,10*k,Z(CZ-30));for(const rz of ROADZ)c.fillRect(0,Z(rz-5),W_,10*k);
 c.fillStyle='#2f6fa8';for(const r of WR){const x0=Math.max(r.x0,-MAX_COORD),x1=Math.min(r.x1,MAX_COORD),z0=Math.max(r.z0,-MAX_COORD),z1=Math.min(r.z1,MAX_COORD);c.fillRect(X(x0),Z(z0),(x1-x0)*k,(z1-z0)*k)}
 c.fillStyle='#9a9a94';for(const r of NW)c.fillRect(X(r.x0),Z(r.z0),(r.x1-r.x0)*k,(r.z1-r.z0)*k);
 for(const o of CO){if(o.tree){c.fillStyle='#2f6b2f';c.fillRect(X(o.x)-1,Z(o.z)-1,2.2,2.2)}else if(o.w>2.5&&o.w<400&&o.d<400&&o.b===undefined){c.fillStyle='#b3a99a';c.fillRect(X(o.x-o.w/2),Z(o.z-o.d/2),Math.max(1.5,o.w*k),Math.max(1.5,o.d*k))}}
 for(const q of MESAS){c.fillStyle='#5f8f42';c.fillRect(X(q[0]-q[2]/2),Z(q[1]-q[3]/2),q[2]*k,q[3]*k);c.strokeStyle='#eaf7c8';c.lineWidth=1.5;c.strokeRect(X(q[0]-q[2]/2),Z(q[1]-q[3]/2),q[2]*k,q[3]*k)}
 for(const q of CAVES){c.fillStyle='#14121a';c.fillRect(X(q[0]-50),Z(q[1]-20),100*k,40*k);c.strokeStyle='#ffd98a';c.lineWidth=1.5;c.strokeRect(X(q[0]-50),Z(q[1]-20),100*k,40*k)}
 c.fillStyle='rgba(8,13,20,.93)';const cs=DC*k+.8;for(let gz=0;gz<DG;gz++)for(let gx=0;gx<DG;gx++)if(!DSC[gz*DG+gx])c.fillRect(gx*DC*k,gz*DC*k,cs,cs);
 zoneFull(c,X,Z,k);c.strokeStyle='#ffc43d';c.lineWidth=2;c.strokeRect(1,1,W_-2,W_-2);
 c.font='bold 13px Tahoma,Arial';c.textAlign='center';
 for(const z of ZN){if(!isDisc(z[1],z[2]))continue;c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=3;c.beginPath();c.arc(X(z[1]),Z(z[2]),4,0,7);c.fill();c.strokeText(t(z[0]),X(z[1]),Z(z[2])-8);c.fillText(t(z[0]),X(z[1]),Z(z[2])-8)}
 for(const q of TOWERS)if(isDisc(q.x,q.z)){c.fillStyle='#ffd24a';c.fillRect(X(q.x)-3,Z(q.z)-3,6,6)}
 for(const q of VEH)if(isDisc(q.x,q.z)){c.fillStyle=q.ty=='horse'?'#e0a060':q.T.boat?'#4ad0ff':'#5cf';c.fillRect(X(q.x)-2.5,Z(q.z)-2.5,5,5)}
 for(const s of SQ){const e=s.e;if(e&&!e.dead&&isDisc(e.x,e.z)){c.fillStyle='#4ade80';c.beginPath();c.arc(X(e.x),Z(e.z),4,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=1.5;c.stroke()}}
 if(AD){c.fillStyle='#ffa500';c.beginPath();c.arc(X(AD.x),Z(AD.z),6,0,7);c.fill();c.fillStyle='#fff';c.fillText('📦',X(AD.x),Z(AD.z)-9)}
 pingsFull(c,X,Z);
 c.save();c.translate(X(P.x),Z(P.z));c.rotate(-P.yaw);c.fillStyle='#fff';c.strokeStyle='#e63946';c.lineWidth=3;c.beginPath();c.moveTo(0,-11);c.lineTo(8,9);c.lineTo(0,5);c.lineTo(-8,9);c.closePath();c.fill();c.stroke();c.restore();
 $('mft').textContent=t('map');$('mfi').textContent='🧭 '+t('disc')+' '+Math.floor(dscN/DSC.length*100)+'%  ·  '+dscN+'/'+DSC.length}
/* ===== v22: explorable 2D map - drag to pan, pinch or +/- to zoom, tap (or the marker button) to set a destination ===== */
const MAPV={x:0,z:0,zoom:1,init:0};
function mapK(){const cv=$('fm');return cv.width/(MAX_COORD*2)*MAPV.zoom}
function mapClamp(){const cv=$('fm'),k=mapK(),hx_=cv.width/2/k,hz_=cv.height/2/k;
 MAPV.zoom=clamp(MAPV.zoom,1,8);
 MAPV.x=clamp(MAPV.x,-MAX_COORD+hx_,MAX_COORD-hx_);
 MAPV.z=clamp(MAPV.z,-MAX_COORD+hz_,CZ-hz_);
 if(hx_>=MAX_COORD)MAPV.x=0;
 if(hz_>=(CZ+MAX_COORD)/2)MAPV.z=0}
function mapScreen(cx,cy){const cv=$('fm'),r=cv.getBoundingClientRect(),k=mapK(),sx=cv.width/r.width,sy=cv.height/r.height;
 return{x:MAPV.x+((cx-r.left)*sx-cv.width/2)/k,z:MAPV.z+((cy-r.top)*sy-cv.height/2)/k}}
function rFull(){const cv=$('fm'),c=cv.getContext('2d'),W_=cv.width,H_=cv.height,m=MP[S.map];
 if(!MAPV.init){MAPV.init=1;MAPV.x=0;MAPV.z=0;MAPV.zoom=1}
 mapClamp();const k=mapK(),X=x=>W_/2+(x-MAPV.x)*k,Z=z=>H_/2+(z-MAPV.z)*k,HX_=W_/2/k,HZ_=H_/2/k,
  x0=MAPV.x-HX_,x1=MAPV.x+HX_,z0=MAPV.z-HZ_,z1=MAPV.z+HZ_;
 c.clearRect(0,0,W_,H_);c.fillStyle=hx(m.g);c.fillRect(0,0,W_,H_);
 c.fillStyle='rgba(230,211,160,.6)';c.fillRect(0,Z(CZ-52),W_,H_);
 c.fillStyle='rgba(60,110,50,.5)';for(const f of[[130,-110,48],[-310,-120,60],[320,100,56],[-80,-320,60],[200,-300,52],[-250,160,56],[-480,-60,60],[450,-20,60],[-340,-520,60],[330,-500,55],[-30,-380,50],[100,380,55],[-400,160,50],[400,-190,50]]){if(f[0]+f[2]<x0||f[0]-f[2]>x1||f[1]+f[2]<z0||f[1]-f[2]>z1)continue;c.fillRect(X(f[0]-f[2]),Z(f[1]-f[2]),f[2]*2*k,f[2]*2*k)}
 c.fillStyle='#3a3a40';for(const rx of ROADX)c.fillRect(X(rx-5),Z(-MAX_COORD),10*k,(CZ-30+MAX_COORD)*k);
 for(const rz of ROADZ)c.fillRect(X(-MAX_COORD),Z(rz-5),MAX_COORD*2*k,10*k);
 c.fillStyle='#2f6fa8';for(const r of WR){const a0=Math.max(r.x0,-MAX_COORD),a1=Math.min(r.x1,MAX_COORD),b0=Math.max(r.z0,-MAX_COORD),b1=Math.min(r.z1,MAX_COORD);if(a1<x0||a0>x1||b1<z0||b0>z1)continue;c.fillRect(X(a0),Z(b0),(a1-a0)*k,(b1-b0)*k)}
 c.fillStyle='#9a9a94';for(const r of NW)c.fillRect(X(r.x0),Z(r.z0),(r.x1-r.x0)*k,(r.z1-r.z0)*k);
 for(const o of CO){if(o.x<x0-24||o.x>x1+24||o.z<z0-24||o.z>z1+24)continue;
  if(o.tree){c.fillStyle='#2f6b2f';c.fillRect(X(o.x)-1.2,Z(o.z)-1.2,2.4,2.4)}
  else if(o.w>2.5&&o.w<400&&o.d<400&&o.b===undefined){c.fillStyle='#b3a99a';c.fillRect(X(o.x-o.w/2),Z(o.z-o.d/2),Math.max(1.5,o.w*k),Math.max(1.5,o.d*k))}}
 for(const q of MESAS){  if(q[0]+q[2]/2<x0||q[0]-q[2]/2>x1||q[1]+q[3]/2<z0||q[1]-q[3]/2>z1)continue;c.fillStyle='#5f8f42';c.fillRect(X(q[0]-q[2]/2),Z(q[1]-q[3]/2),q[2]*k,q[3]*k);c.strokeStyle='#eaf7c8';c.lineWidth=1.5;c.strokeRect(X(q[0]-q[2]/2),Z(q[1]-q[3]/2),q[2]*k,q[3]*k)}
 for(const q of CAVES){if(q[0]+50<x0||q[0]-50>x1||q[1]+20<z0||q[1]-20>z1)continue;c.fillStyle='#14121a';c.fillRect(X(q[0]-50),Z(q[1]-20),100*k,40*k);c.strokeStyle='#ffd98a';c.lineWidth=1.5;c.strokeRect(X(q[0]-50),Z(q[1]-20),100*k,40*k)}
 c.fillStyle='rgba(8,13,20,.22)';const cs=DC*k+.8,gx0=Math.max(0,Math.floor((x0+MAX_COORD)/DC)),gx1=Math.min(DG-1,Math.ceil((x1+MAX_COORD)/DC)),gz0=Math.max(0,Math.floor((z0+MAX_COORD)/DC)),gz1=Math.min(DG-1,Math.ceil((z1+MAX_COORD)/DC));
 for(let gz=gz0;gz<=gz1;gz++)for(let gx=gx0;gx<=gx1;gx++)if(!DSC[gz*DG+gx])c.fillRect(X(gx*DC-MAX_COORD),Z(gz*DC-MAX_COORD),cs,cs);
 zoneFull(c,X,Z,k);
 c.strokeStyle='rgba(255,255,255,.1)';c.lineWidth=1;for(let g=Math.ceil(x0/200)*200;g<x1;g+=200){c.beginPath();c.moveTo(X(g),0);c.lineTo(X(g),H_);c.stroke()}for(let g=Math.ceil(z0/200)*200;g<z1;g+=200){c.beginPath();c.moveTo(0,Z(g));c.lineTo(W_,Z(g));c.stroke()}
 c.font='bold 13px Tahoma,Arial';c.textAlign='center';
 for(const z of ZN){if(z[1]<x0||z[1]>x1||z[2]<z0||z[2]>z1||!isDisc(z[1],z[2]))continue;c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=3;c.beginPath();c.arc(X(z[1]),Z(z[2]),4,0,7);c.fill();c.strokeText(t(z[0]),X(z[1]),Z(z[2])-8);c.fillText(t(z[0]),X(z[1]),Z(z[2])-8)}
 for(const q of TOWERS)if(isDisc(q.x,q.z)&&q.x>x0&&q.x<x1&&q.z>z0&&q.z<z1){c.fillStyle='#ffd24a';c.fillRect(X(q.x)-3,Z(q.z)-3,6,6)}
 for(const q of VEH)if(isDisc(q.x,q.z)&&q.x>x0&&q.x<x1&&q.z>z0&&q.z<z1){c.fillStyle=q.ty=='horse'?'#e0a060':q.T.boat?'#4ad0ff':'#5cf';c.fillRect(X(q.x)-2.5,Z(q.z)-2.5,5,5)}
 if(AD){c.fillStyle='#ffa500';c.beginPath();c.arc(X(AD.x),Z(AD.z),6,0,7);c.fill()}
 pingsFull(c,X,Z);
 /* v59: squad members are always marked in green on the full map - no fog-of-war gate */
 for(const s of SQ){const e=s.e;if(!e||e.dead||e.sqh)continue;const sx=X(e.x),sz=Z(e.z);if(sx<-14||sx>W_+14||sz<-14||sz>H_+14)continue;
  c.fillStyle='rgba(74,222,128,.20)';c.beginPath();c.arc(sx,sz,12,0,7);c.fill();
  c.fillStyle=e.down?'#ffa02a':'#4ade80';c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.arc(sx,sz,5.5,0,7);c.fill();c.stroke();
  const nm_=SQN[(e.sk===undefined?SQ.indexOf(s):e.sk)][S.lang=='ar'?0:1];c.font='bold 12px Tahoma,Arial';c.textAlign='center';c.lineWidth=4;c.strokeStyle='rgba(0,0,0,.8)';c.strokeText(nm_,sx,sz-11);c.fillStyle='#d9ffe6';c.fillText(nm_,sx,sz-11)}
 if(PLANE&&PLANE.m.visible){c.save();c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=3;c.setLineDash([14,10]);c.beginPath();c.moveTo(X(PLANE.x-PLANE.dx*3000),Z(PLANE.z-PLANE.dz*3000));c.lineTo(X(PLANE.x+PLANE.dx*3000),Z(PLANE.z+PLANE.dz*3000));c.stroke();c.setLineDash([]);
  c.translate(clamp(X(PLANE.x),14,W_-14),clamp(Z(PLANE.z),14,H_-14));c.rotate(Math.atan2(PLANE.dz,PLANE.dx));c.fillStyle='#fff';c.font='bold 20px sans-serif';c.textAlign='center';c.fillText('✈',0,7);c.restore()}
 {const md=Math.hypot(MAPMK.x-P.x,MAPMK.z-P.z),mx=X(MAPMK.x),mz=Z(MAPMK.z);
  c.strokeStyle='rgba(255,59,48,.55)';c.lineWidth=2;c.setLineDash([7,6]);c.beginPath();c.moveTo(X(P.x),Z(P.z));c.lineTo(mx,mz);c.stroke();c.setLineDash([]);
  c.save();c.translate(mx,mz);c.fillStyle='#ff3b30';c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.moveTo(0,-11);c.lineTo(9,-2);c.lineTo(0,11);c.lineTo(-9,-2);c.closePath();c.fill();c.stroke();c.restore();
  $('mfi').textContent=(S.lang=='ar'?'المسافة إلى العلامة ':'Marker distance ')+Math.round(md)+' m  ·  '+Math.round(MAPV.zoom*100)+'%'}
 c.save();c.translate(clamp(X(P.x),12,W_-12),clamp(Z(P.z),12,H_-12));c.rotate(-P.yaw);c.fillStyle='#fff';c.strokeStyle='#e63946';c.lineWidth=3;c.beginPath();c.moveTo(0,-11);c.lineTo(8,9);c.lineTo(0,5);c.lineTo(-8,9);c.closePath();c.fill();c.stroke();c.restore();
 c.strokeStyle='#ffc43d';c.lineWidth=2;c.strokeRect(1,1,W_-2,H_-2);
 $('mft').textContent=t('map')+' · '+t('disc')+' '+Math.floor(dscN/DSC.length*100)+'%'}
const markTex=()=>{if(TEX.mk)return TEX.mk;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.lineJoin='round';x.beginPath();x.moveTo(8,14);x.lineTo(56,14);x.lineTo(32,54);x.closePath();x.fillStyle='#ff3030';x.fill();x.lineWidth=6;x.strokeStyle='rgba(255,255,255,.95)';x.stroke();x.fill();return TEX.mk=new THREE.CanvasTexture(c)};
const MKM=()=>mats.mk||(mats.mk=new THREE.SpriteMaterial({map:markTex(),transparent:true,depthWrite:false,sizeAttenuation:false,fog:false}));

/* ---- called / automatic air-drop: red smoke marker -> cargo plane fly-over -> parachute crate ---- */
function planeMesh(){const g=new THREE.Group(),m1=M(0x6b7a5a),m2=M(0x3b4a3a),mk=(geo,sx,sy,sz,x,y,z,mt,rx)=>{const q=new THREE.Mesh(geo,mt);q.scale.set(sx,sy,sz);q.position.set(x,y,z);if(rx)q.rotation.x=rx;g.add(q);return q};
 mk(CY,2.4,16,2.4,0,0,0,m1,Math.PI/2);mk(SPH,2.4,2.4,3.4,0,0,8.4,m1);mk(GB,26,.4,3.6,0,.2,1,m2);mk(GB,8,.3,2.2,0,.6,-7.5,m2);mk(GB,.3,3.4,2.6,0,2,-7.5,m2);mk(GB,1.7,.5,.1,0,.9,5.4,M(0x1a2430));
 for(const s of[-1,1]){mk(CY,1.3,3.4,1.3,s*5.6,-.2,2.2,m1,Math.PI/2);mk(CY,3.4,.06,3.4,s*5.6,-.2,4.1,MB(0x20242a),Math.PI/2)}
 g.scale.setScalar(1.7);g.userData.nochunk=true;return g}
let DROPCALL=0;
function queueDrop(x,z,mine){if(DROPCALL>=4){if(mine)toast(S.lang=='ar'?'انتهت الدروبات الأربعة لهذه الجولة':'All 4 drops are used this round');return false}if(AD||DQ){toast(t('dbusy'));return false}
 DROPCALL++;
 DQ={x,z,t:mine?4.5:6.5,ph:0,pl:null,po:null,sm:0,px:0,pz:0,py:118,dx:1,dz:0};toast(t(mine?'dcall':'drop'));snd('radio');return true}
function dqUpd(dt){if(!DQ)return;
 DQ.sm-=dt;if(DQ.sm<=0){DQ.sm=.1;fx(new V(DQ.x+rnd(-.3,.3),.5,DQ.z+rnd(-.3,.3)),1,2,.7,.5,3.2,-.9)}
 if(DQ.ph==0){DQ.t-=dt;if(DQ.t>0)return;
  const a=rnd(0,6.283);DQ.dx=Math.cos(a);DQ.dz=Math.sin(a);DQ.px=DQ.x-DQ.dx*430;DQ.pz=DQ.z-DQ.dz*430;
  DQ.pl=planeMesh();DQ.pl.rotation.y=Math.atan2(DQ.dx,DQ.dz);DQ.pl.position.set(DQ.px,DQ.py,DQ.pz);world.add(DQ.pl);DQ.po=propOn();DQ.ph=1;return}
 DQ.px+=DQ.dx*90*dt;DQ.pz+=DQ.dz*90*dt;DQ.pl.position.set(DQ.px,DQ.py,DQ.pz);DQ.pl.rotation.z=Math.sin(tm*.9)*.035;
 propSet(DQ.po,DQ.px,DQ.py,DQ.pz,DQ.dx*90,DQ.dz*90);
 const pr=(DQ.px-DQ.x)*DQ.dx+(DQ.pz-DQ.z)*DQ.dz;
 if(DQ.ph==1&&pr>=0){DQ.ph=2;spawnDrop(DQ.x,DQ.z,56);snd('chute',.55);banner(S.lang=='ar'?'📦 إمداد جوي قادم!':'📦 AIR DROP INBOUND!')}
 if(pr>440){world.remove(DQ.pl);propOff(DQ.po);DQ=null}}
function callDrop(){if(state!='play')return;
 if(P.para||P.veh){toast(t('dno'));return}
 if(P.bc<=0){toast(t('dnb'));return}
 if(AD||DQ){toast(t('dbusy'));return}
 const fx_=-Math.sin(P.yaw),fz_=-Math.cos(P.yaw),q=rpos(P.x+fx_*18,P.z+fz_*18,0,7);
 if(!zoneIn(q.x,q.z,22)){toast(t('dzone'));return}
 P.bc--;snd('flare');queueDrop(q.x,q.z,1);dcAdd('drop',1);hud()}
/* v52: “استدعاء الدروب” - a red signal pistol looted in the map; fire it at the sky and the plane comes */
function summonDrop(){if(state!='play')return false;
 if(DROPCALL>=4){toast(S.lang=='ar'?'انتهت الدروبات الأربعة لهذه الجولة':'All 4 drops are used this round');return false}
 if(AD||DQ){toast(t('dbusy'));return false}
 const fx_=-Math.sin(P.yaw),fz_=-Math.cos(P.yaw),q=rpos(P.x+fx_*16,P.z+fz_*16,0,7);
 snd('flare');shake=Math.max(shake,.25);fx(new V(P.x,P.y+2,P.z),14,2,5,.24,1.2,-1.6);fx(new V(P.x,P.y+1.6,P.z),6,0,2,.15,.5);
 toast(S.lang=='ar'?'🚀 تم إطلاق استدعاء الدروب — الطائرة قادمة':'🚀 Drop beacon fired — plane inbound');
 const ok=queueDrop(q.x,q.z,1);if(ok)dcAdd('drop',1);hud();return ok}
/* ---- bots spread over the whole map ---- */
function garrison(){const have=ES.filter(e=>e.t=='e'&&!e.dead).length,tgt=Math.min(clamp(Math.round(94+MI.s*1.4+(S.dif==2?6:S.dif==0?-8:0)),85,100),100)-have,sites=GSP.filter(s=>Math.hypot(s[0]-P.x,s[1]-P.z)>85).sort(()=>Math.random()-.5);let n=0,i=0;
 while(tgt>0&&n<tgt&&sites.length&&i<sites.length*3){const s=sites[i++%sites.length],c=Math.min(tgt-n,1+(Math.random()<.45?1:0)+(Math.random()<.15?1:0));FACC=facOf(s);
  for(let k=0;k<c;k++){const p=rpos(s[0],s[1],2,13),e=spawnE('e',etype(),p.x,p.z);e.pt=Math.random()<.34;n++}}
 return n}
function alertShot(w){const R=w.z?110:w.s>1?85:65;for(const e of ES){if(e.t!='e'||e.dead||e.sl||e.tg)continue;const dx=e.x-P.x,dz=e.z-P.z;if(dx*dx+dz*dz<R*R)e.al={x:P.x,z:P.z,t:7}}}

/* ---- air-drops only land inside the (next) safe zone ---- */
function dropSpot(){
 if(ZO.on&&ZO.landed){const g=ZO.tg,R=Math.max(12,g.r-32);
  for(let i=0;i<80;i++){const a=rnd(0,6.283),r=Math.sqrt(Math.random())*R,x=g.x+Math.cos(a)*r,z=g.z+Math.sin(a)*r;
   if(x<-MAX_COORD+40||x>MAX_COORD-40||z<-MAX_COORD+40||z>CZ-70)continue;
   if(!free(x,z)||FEAT.some(f=>Math.hypot(x-f.x,z-f.z)<f.r)||(i<50&&Math.hypot(x-P.x,z-P.z)<50))continue;
   return{x,z}}
  const q=rpos(g.x,g.z,0,Math.max(12,g.r-40));return zoneIn(q.x,q.z,10)?q:{x:g.x,z:g.z}}
 return rpos(P.x,P.z,60,130)}
/* ---- soft aim assist: only while zoomed; stronger at close range; the player stays in control ---- */
function aimNear(){P.asn=0;P.atg=null;if(!I.aim||S.ab!=1||P.veh||P.para)return;
 const w=W[cw()],R=w.z?70:50;cam.updateMatrixWorld();const fw=new V();cam.getWorldDirection(fw);const ey=P.y+(I.prone?.48:I.crouch?1.02:1.65);let bs=.9,best=null,bq=0;
 for(const e of ES){if(e.dead||e.sl||e.t!='e')continue;const dx=e.x-P.x,dz=e.z-P.z,d=Math.hypot(dx,dz);if(d>R)continue;
  const q=new V(dx,e.y+1.15*e.sc-ey,dz).normalize(),dp=fw.dot(q)-d*.0006+(d<14?.015:0);
  if(dp>bs&&los(P.x,P.z,e.x,e.z,P.y+1.6,(e.y||0)+1.2)){bs=dp;best=e;bq=fw.dot(q)}}
 if(best){P.atg=best;if(bq>.965)P.asn=1}}
function assistPull(dt){const e=P.atg;if(!e||e.dead||e.sl||!I.aim||S.ab!=1||P.veh||P.para)return;
 const ey=P.y+(I.prone?.48:I.crouch?1.02:1.65),dx=e.x-P.x,dz=e.z-P.z,hd=Math.hypot(dx,dz)||1,hy=e.y+1.15*e.sc,
  ty=Math.atan2(-dx,-dz),tp=Math.atan2(hy-ey,hd);let da=ty-P.yaw;da=Math.atan2(Math.sin(da),Math.cos(da));const dp=tp-P.pitch;
 const act=(tm-(P.lkT||0))<.22?.3:1,close=clamp(1.25-hd/55,.25,1),k=Math.min(1,dt*1.9*act*close),cap=dt*1.1;
 P.yaw+=clamp(da*k,-cap,cap);P.pitch=clamp(P.pitch+clamp(dp*k,-cap*.8,cap*.8),-1.4,1.4)}


function collide(o,r,y){
 if(PERFINFO.dg)PERFINFO.ncol++;
 let fl=groundH(o.x,o.z,y);
 for(const c of near(o.x,o.z)){
   const hx=c.w/2+r,hz=c.d/2+r,dx=o.x-c.x,dz=o.z-c.z;
   if(Math.abs(dx)<hx&&Math.abs(dz)<hz){
     if(c.off||(c.po&&y!==undefined)||(c.cs&&y===undefined))continue;
     /* v40: the player only crosses a window opening / sill while JUMPING (or climbing); walking into it is a wall */
     const wj=(o===P?P.wj>0:1);
     if(c.br&&y!==undefined&&y<-0.5)continue;   /* v53: under the bridge (swimming) the piers are ignored - no more getting stuck from below */
     if(c.win&&wj)continue;
     if(c.sill&&wj&&y!==undefined&&y<c.h-.05&&y>(c.b||0)-1.2){fl=Math.max(fl,c.h);if(o===P)P.winDuck=.75;continue}   /* step up over a window sill (and duck) instead of being pushed back */
     if(y!==undefined&&y<-4.5&&c.b===undefined&&c.h>0)continue;
     /* v38: while stepping through a window opening the player ducks, so the 1.2 m-high opening can be crossed */
     const hgt=(o===P&&(P.winDuck>0||wj))?1.05:1.75;   /* v55: duck through a window while jumping or vaulting */
     if(c.b!==undefined&&(y===undefined?0:y)+hgt<=c.b+.02)continue;
     if(y!==undefined&&y>=c.h-(c.st?.65:.35)){fl=Math.max(fl,c.h);continue}
     const px=hx-Math.abs(dx),pz=hz-Math.abs(dz);
     if(px<pz)o.x+=(dx<0?-1:1)*px;else o.z+=(dz<0?-1:1)*pz;
   }
 }
 o.x=clamp(o.x,-MAX_COORD,MAX_COORD);
 o.z=clamp(o.z,-MAX_COORD,MAX_COORD);
 return fl;
}
function moveWithCollision(o,dx,dz,r,y){
 const dist=Math.hypot(dx,dz);
 if(dist<0.001){collide(o,r,y);return 0}
 const steps=Math.max(1,Math.ceil(dist/0.12));
 let fl=0;
 for(let i=0;i<steps;i++){
   const px=o.x,pz=o.z;
   o.x+=dx/steps;
   o.z+=dz/steps;
   const _y=(y===undefined?o.y:y);
   const _bh=bridgeH(o.x,o.z);
   if(_bh>_y+.55&&_y>_bh-2.2){o.x=px;o.z=pz}
   const f=collide(o,r,y);
   if(f>fl)fl=f;
 }
 return fl;
}
function rbox(o,d,b){if(b.off||b.po)return 1e9;let t0=0,t1=1e9;const mn=[b.x-b.w/2,b.b||0,b.z-b.d/2],mx=[b.x+b.w/2,b.h,b.z+b.d/2],oo=[o.x,o.y,o.z],dd=[d.x,d.y,d.z];
 for(let i=0;i<3;i++){if(Math.abs(dd[i])<1e-6){if(oo[i]<mn[i]||oo[i]>mx[i])return 1e9}else{let a=(mn[i]-oo[i])/dd[i],c=(mx[i]-oo[i])/dd[i];if(a>c){const q=a;a=c;c=q}t0=Math.max(t0,a);t1=Math.min(t1,c);if(t0>t1)return 1e9}}return t0}
function rs(o,d,cx,cy,cz,r){const lx=cx-o.x,ly=cy-o.y,lz=cz-o.z,tc=lx*d.x+ly*d.y+lz*d.z;if(tc<0)return 1e9;const d2=lx*lx+ly*ly+lz*lz-tc*tc;if(d2>r*r)return 1e9;return Math.max(0,tc-Math.sqrt(r*r-d2))}
// ✅ LOS دقيق — خطوة 0.6 وحدة
const BXL=[];let STAMP=1;
function boxesAlong(ax,az,bx,bz){BXL.length=0;if(!GRD||GRDn!==CO.length)gridBuild();STAMP++;const dx=bx-ax,dz=bz-az,n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/4));let last=-1e9;
 for(let i=0;i<=n;i++){const px=ax+dx*i/n,pz=az+dz*i/n,key=Math.floor(px/24)*4096+Math.floor(pz/24);if(key===last)continue;last=key;const a=GRD.get(key);if(a)for(let j=0;j<a.length;j++){const c=a[j];if(c._s!==STAMP){c._s=STAMP;BXL.push(c)}}}
 return BXL}
function los(ax,az,bx_,bz,ya,yb){
 ya=ya===undefined?1.4:ya;yb=yb===undefined?ya:yb;
 const dx=bx_-ax,dz=bz-az,x0_=Math.min(ax,bx_),x1_=Math.max(ax,bx_),z0_=Math.min(az,bz),z1_=Math.max(az,bz),L=boxesAlong(ax,az,bx_,bz);
 for(let i=0;i<L.length;i++){const c=L[i];if(c.off||(c.h<=1.8&&c.b===undefined))continue;
  const x0=c.x-c.w/2,x1=c.x+c.w/2,z0=c.z-c.d/2,z1=c.z+c.d/2;
  if(x1_<x0||x0_>x1||z1_<z0||z0_>z1)continue;
  let t0=0,t1=1;
  if(Math.abs(dx)<1e-9){if(ax<x0||ax>x1)continue}else{let a=(x0-ax)/dx,b=(x1-ax)/dx;if(a>b){const q=a;a=b;b=q}t0=Math.max(t0,a);t1=Math.min(t1,b);if(t0>t1)continue}
  if(Math.abs(dz)<1e-9){if(az<z0||az>z1)continue}else{let a=(z0-az)/dz,b=(z1-az)/dz;if(a>b){const q=a;a=b;b=q}t0=Math.max(t0,a);t1=Math.min(t1,b);if(t0>t1)continue}
  const y0=ya+(yb-ya)*t0,y1=ya+(yb-ya)*t1;if(Math.max(y0,y1)<(c.b||0)||Math.min(y0,y1)>c.h)continue;
  return false}
 return true;
}
function rpos(cx,cz,r1,r2){for(let i=0;i<50;i++){const a=rnd(0,6.283),r=rnd(r1,r2);const x=clamp(cx+Math.cos(a)*r,-MAX_COORD+6,MAX_COORD-6);const z=clamp(cz+Math.sin(a)*r,-MAX_COORD+6,MAX_COORD-6);if(free(x,z))return{x,z}}for(let a=0;a<24;a++){const x=clamp(cx+Math.cos(a*2.399)*6,-MAX_COORD+6,MAX_COORD-6);const z=clamp(cz+Math.sin(a*2.399)*6,-MAX_COORD+6,MAX_COORD-6);if(free(x,z))return{x,z}}return{x:clamp(cx,-MAX_COORD+6,MAX_COORD-6),z:clamp(cz,-MAX_COORD+6,MAX_COORD-6)}}

const BOT_NAMES=['7AID_77','ŦIGER★07','أبو_فهد99','x_Sa3d_x','MOH-07','ليلى☠','K1NG_$','نمر_٤٤','ZZ-TOP','سيف⚡','0MAR_0','RASHID#1','فهد_٢٢','NOOB$LAYER','أحمد♦','VIP_ALI','جوكر★','HUSSAIN-9','ملاك_07','DRAGON_X','يوسف#7','SHADOW☾','عبدالله_٥','SN1PER_99','ريم✿','F4HAD','كوبرا☠','MOH_77','سلطان♦','xX_OMAR_Xx','نورة★','GHOST-7','تركي_٣','WOLF$99','هلال☾','KSA_07','منصور#4','IRON-MAN','سامي_٩٩','TIGER_77','لؤي⚡','BAD_BOY','مازن★','سيف-٧٧','NOOR_07','رعد☠','ALPHA-1','حسن_٥٥','ZAIN_$','دانة✿','FALCON_9','كريم★','SNAKE-07','عمار_٣','LION_99','جنى☾','BOXER#1','مروان⚡','AYMAN_07','وشاح★','HUNTER-4','بدر_٧','KS1_$','غيث☠','ACE_77','سعد_٢٢','M4GIC_7','رامي★','SHARK-9','عمر_٠٧'];
let NAMEPOOL=[];
function nextBotName(){if(!NAMEPOOL.length)NAMEPOOL=BOT_NAMES.slice().sort(()=>Math.random()-.5);const s=NAMEPOOL.pop()||('BOT_'+(1000+Math.random()*8999|0));return{ar:s,en:s}}
function botNameOf(e){return e&&e.name?(S.lang=='ar'?e.name.ar:e.name.en):null}
function spawnE(tm_,ty,x,z,boss){
 const E=ET[ty],e_=tm_=='e',stageBoost=1+Math.max(0,(MI.s||S.sel||1)-1)*.11+Math.max(0,S.lvl-1)*.018;
 const k=clamp(S.skill*[.75,1,1.35][S.dif]*stageBoost,.5,2.8);
 const scl=(E.sc||1)*(boss?1.3:1)*(ty=='r'?.95:1);
 const m=human(E.c,0,0x111111,0,false,charSpec(ty=='n'?'n':e_?'e':'a',ty,E.c,boss));if(ty=='n'){m.userData.free=true;m.userData.gn.visible=false}
 m.scale.setScalar(scl);
 m.traverse(o=>{if(o.isMesh)o.castShadow=false});   /* v58: no bot shadows - big phone GPU saving */
 if(ty=='x'){const sh=new THREE.Mesh(GB,M(0x9fb4c8));sh.scale.set(.95,1.3,.08);sh.position.set(0,.2,.5);m.userData.bd.add(sh)}
 if(ty=='m'||ty=='am'){const cx=new THREE.Mesh(GB,MB(0xff2d2d));cx.scale.set(.22,.22,.05);cx.position.set(0,.35,.17);m.userData.bd.add(cx)}
 if(ty=='j'||ty=='ah'){const mg=new THREE.Mesh(GB,MM(0x222222));mg.scale.set(.18,.18,.9);mg.position.set(.38,.35,.65);m.userData.bd.add(mg)}
 if(ty=='b'){const bp=new THREE.Mesh(GB,M(0x333333));bp.scale.set(.5,.6,.25);bp.position.set(0,.3,-.28);m.userData.bd.add(bp)}
 world.add(m);
 const e={t:tm_,ty,m,x,z,hx:x,hz:z,fac:e_?FACC:0,hp:E.hp*(e_?(.8+k*.25)*(boss?3.5:1):1),acc:E.acc*(e_?clamp(.75+k*.18,.65,1.2):1),ad:E.ad,r:E.r/(e_?Math.sqrt(k):1),sp:E.sp*(e_?1+Math.min(.25,(k-1)*.12):1),rg:E.rg,dm:E.dm*(e_?clamp(.32+.025*Math.max(0,(MI.s||S.sel||1)-1)+.008*Math.max(0,S.lvl-1),.32,.48):1),y:0,sc:scl,cd:rnd(0,1),lt:rnd(0,.3),fl:rnd(0,6.28),sd:1,sdv:Math.random()<.5?1:-1,ph:0,spd:0,face:rnd(0,6.28),boss,off:[rnd(-5,5),rnd(3,7)],dr:E.dr,pers:e_?pick(['a','c','f']):'',cvt:0,gc:rnd(2,5),hc:rnd(1,3)};e.vest=ty=='x'||ty=='j'?3:ty=='h'?2:(Math.random()<.45?1:0);
 if(e.pers=='a'){e.ad*=.7;e.sp*=1.1}else if(e.pers=='c'){e.ad*=1.4;e.acc*=1.1}
 /* v40: nobody leaves the plane with a vest - bots have to find one in the loot like the player */
 e.vest=0;
 e.mhp=e.hp;e.vf=e.face;m.userData.onstep=rf=>{if(e.dead)return;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<30){snd('step',.6,undefined,{x:e.x,z:e.z});if(rf>.5)fx(new V(e.x,.12,e.z),1,1,.5,.16,.45,-.3)}};if(ty!='n'){const hc=document.createElement('canvas');hc.width=64;hc.height=8;const tx=new THREE.CanvasTexture(hc),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false}));sp.scale.set(1.05,.13,1);sp.position.y=2.3;sp.visible=false;m.add(sp);e.hb={c:hc,t:tx,s:sp}}if(tm_=='e'){e.name=nextBotName();e.armed=0;if(m.userData.gn)m.userData.gn.visible=false;const np=nameLabel(botNameOf(e));np.position.y=2.62;m.add(np);e.nsp=np}
 ES.push(e);return e;
}
function etype(){const s_=MI.s,pool=['g','g','s','r'];if(s_>=2)pool.push('s','m');if(s_>=3)pool.push('h','b');if(s_>=4)pool.push('x','k');if(s_>=6)pool.push('h','x','b','k');if(s_>=7)pool.push('j');return pick(pool)}
function coverPos(e,tg){let best=null,bd=20;for(const c of CO){if(c.h<1.2||c.w>14||c.d>14)continue;const d=Math.hypot(c.x-e.x,c.z-e.z);if(d<bd){const dx=c.x-tg.x,dz=c.z-tg.z,l=Math.hypot(dx,dz)||1,off=Math.max(c.w,c.d)/2+1.3,p={x:c.x+dx/l*off,z:c.z+dz/l*off};if(free(p.x,p.z)){bd=d;best=p}}}return best}
function cover(e,tg,dt){e.cvt-=dt;if(!e.cv||e.cvt<=0){e.cv=coverPos(e,tg);e.cvt=3}if(!e.cv)return null;const gx=e.cv.x-e.x,gz=e.cv.z-e.z,gl=Math.hypot(gx,gz);return gl>1.2?[gx/gl,gz/gl]:[0,0]}
function throwG(tg){const m=new THREE.Mesh(GD,MB(0xff3333));m.scale.setScalar(.3);m.position.set(tg.x,.3,tg.z);world.add(m);GR.push({x:tg.x,z:tg.z,t:1.8,m});snd('clk')}
/* v34: hold the grenade button to aim - a faint red ballistic arc shows where it will land and grows with the
   distance; the grenade is only released when the finger is lifted (power = how long you held). */
let NARC=null,NARP=null,NARR=null;
function nadeArc(){
 if(!(P.nHold>0)||P.grenades<=0||state!='play'||P.fly||P.para){if(NARC)NARC.visible=false;if(NARP)NARP.visible=false;if(NARR)NARR.visible=false;return}
 if(!NARC){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(30*3),3));const m=new THREE.LineBasicMaterial({color:0xff4a3a,transparent:true,opacity:.5,depthWrite:false});m.fog=false;NARC=new THREE.Line(g,m);NARC.frustumCulled=false;NARC.userData.nochunk=1;sc.add(NARC);const pm=new THREE.PointsMaterial({color:0xff6a55,size:.22,sizeAttenuation:true,transparent:true,opacity:.75,depthWrite:false});pm.fog=false;NARP=new THREE.Points(g,pm);NARP.frustumCulled=false;NARP.userData.nochunk=1;sc.add(NARP);NARP.visible=false;const rm=new THREE.MeshBasicMaterial({color:0xff3b2f,transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide});rm.fog=false;NARR=new THREE.Mesh(new THREE.RingGeometry(.42,.62,26),rm);NARR.rotation.x=-Math.PI/2;NARR.frustumCulled=false;NARR.userData.nochunk=1;sc.add(NARR);NARR.visible=false}
 const pw=clamp(.35+P.nHold/.7,0,1),fx_=-Math.sin(P.yaw),fz_=-Math.cos(P.yaw);
 let x=P.x+fx_*.8,y=P.y+1.25,z=P.z+fz_*.8,vx=fx_*(8+pw*10),vz=fz_*(8+pw*10),vy=3.6+clamp(-P.pitch,0,1.2)*5+pw*1.6;
 const a=NARC.geometry.attributes.position;let n=0;
 for(let i=0;i<30;i++){a.setXYZ(i,x,y,z);n=i+1;vy-=9.8*.055;x+=vx*.055;y+=vy*.055;z+=vz*.055;if(y<.25||Math.abs(x)>MAX_COORD||z<-MAX_COORD||z>CZ)break}
 NARC.geometry.setDrawRange(0,Math.max(2,n));
 const dist=Math.hypot(x-P.x,z-P.z);NARC.material.opacity=clamp(.85-dist/70,.3,.85);NARP.material.opacity=clamp(.9-dist/70,.35,.9);
 NARC.visible=true;NARP.visible=true;NARR.position.set(a.getX(n-1),Math.max(a.getY(n-1),.08)+.04,a.getZ(n-1));NARR.material.opacity=clamp(.9-dist/90,.3,.9);NARR.visible=true;a.needsUpdate=true}
function throwPlayerGrenade(power){
 if(state!='play'||P.grenades<=0||P.grenadeCD>0){if(P.grenades<=0)toast('لا توجد قنابل');return}
 const pw=clamp(power===undefined?1:power,.35,1);
 P.grenades--;P.grenadeCD=.55;P.sqRally=tm+6;
 const fwx=-Math.sin(P.yaw),fwz=-Math.cos(P.yaw),v0=8+pw*10,up=3.6+clamp(-P.pitch,0,1.2)*5+pw*1.6;
 const g=new THREE.Mesh(GD,MM(0xe65b32));g.scale.setScalar(.34);g.position.set(P.x+fwx*.8,P.y+1.25,P.z+fwz*.8);world.add(g);
 PGR.push({x:g.position.x,z:g.position.z,vx:fwx*v0,vz:fwz*v0,vy:up,t:1.8,m:g});hud();snd('clk')}
function spawnG(n,cx,cz,r1,r2){FACC=(Math.random()*4)|0;for(let i=0;i<n;i++){let p=rpos(cx===undefined?P.x:cx,cz===undefined?P.z:cz,r1||32,r2||58);p=zoneSafe(p);spawnE('e',etype(),p.x,p.z)}}
function findT(e){if(PERFINFO.dg)PERFINFO.nft++;let best=null,bd=e.rg*[1,.85,.6][T.wx]*(NIGHT>.6?.8:1);const list=e.t=='e'?[P].concat(ES.filter(o=>!o.dead&&!o.sqh&&(o.t=='a'||(o.t=='e'&&o!==e&&o.fac!==e.fac&&!o.sl)))):ES.filter(o=>o.t=='e'&&!o.dead);
 for(const o of list){if(o===P&&(P.hp<=0||P.y>8||P.inv>0))continue;const d=Math.hypot(o.x-e.x,o.z-e.z);if(d<bd&&!smokeBlock(e.x,e.z,o.x,o.z)&&los(e.x,e.z,o.x,o.z,(e.y||0)+1.3,o===P?P.y+1.5:(o.y||0)+1.3)){bd=d;best=o}}
 /* v29: even without a clean line of sight, walk towards a close enemy instead of idling by a rock */
 if(!best){let nd=24;for(const o of list){if(o===P&&(P.hp<=0||P.y>8||P.inv>0))continue;const d=Math.hypot(o.x-e.x,o.z-e.z);if(d<nd){nd=d;best=o}}}
 return best}
function alertNear(e,s){for(const o of ES)if(o.t==e.t&&!o.dead&&o!==e&&(!s||s.t!='e'||o.fac===e.fac)&&Math.hypot(o.x-e.x,o.z-e.z)<40)o.al={x:s.x,z:s.z,t:8}}
function step(e,mx,mz,sp,dt){
 const l=Math.hypot(mx,mz);
 if(l>.01){
   mx/=l;mz/=l;
   if(e.slide&&tm<e.slide.t){mx=e.slide.x;mz=e.slide.z;sp*=1.15}
   const ox=e.x,oz=e.z,wet0=inWater(e.x,e.z);
   if(wet0)sp*=.45;
   moveWithCollision(e,mx*sp*dt,mz*sp*dt,.5);
   const mv=Math.hypot(e.x-ox,e.z-oz);
   e.spd=mv/dt;
   if(wet0&&!e.veh){e.sw=1;e.y=-1.15}else{if(e.sw){e.sw=0;e.y=0}const gh=groundH(e.x,e.z,e.y);/* v38: an underground cave floor is below 0 - bots keep the real floor instead of being clamped to the surface */e.y=gh<-.5?gh:Math.max(0,gh)}
   if(wet0)e.stk=0;
   /* v29: if a bot is walking into a rock for a while, give it a new waypoint / side-step */
   if(!e.tg&&!e.veh&&mv<sp*dt*.4){e.blk=(e.blk||0)+dt;if(e.blk>.55){e.blk=0;e.wp=null;e.wpT=0;if(!e.zsd)e.zsd=Math.random()<.5?1:-1;e.slide={x:-mz*e.zsd,z:mx*e.zsd,t:tm+.9}}}else e.blk=0;
   e.stk=mv<sp*dt*.3?(e.stk||0)+dt:0;
   if(e.stk>.55){if(!e.slide||tm>=e.slide.t){const sd_=Math.random()<.5?1:-1;e.slide={x:-mz*sd_,z:mx*sd_,t:tm+.7}}e.wp=null;e.stk=0}
   /* v58: bots climb low walls / rocks / cars when the way is blocked */
   if(!e.veh&&e.stk>.75){const ob=nearLowOb(e.x,e.z,e.y);if(ob){const L=Math.hypot(mx,mz)||1;e.x+=mx/L*(Math.max(ob.w,ob.d)/2+1.0);e.z+=mz/L*(Math.max(ob.w,ob.d)/2+1.0);e.y=Math.max(0,groundH(e.x,e.z));e.stk=0;e.blk=0;e.slide=null}}
   if(!e.tg)e.face=Math.atan2(mx,mz);
 }else e.spd=0;
}
function wander(e,dt,k){
 if(!e.wp||Math.hypot(e.wp.x-e.x,e.wp.z-e.z)<2||tm>(e.wpT||0)){let q=null;
  for(let i=0;i<12;i++){const c=e.pt?rpos(e.x,e.z,25,85):rpos(e.hx,e.hz,3,e.t=='n'?14:26);if(free(c.x,c.z)){q=c;break}}
  e.wp=q||rpos(e.hx,e.hz,3,20);e.wpT=tm+rnd(12,26)}
 step(e,e.wp.x-e.x,e.wp.z-e.z,e.sp*k,dt)}

// ✅ efire مع raycast ثلاثي الأبعاد — يمنع الإصابة عبر الجدران
function efire(e,tg,ds){
 if(e.t=='e'&&!e.armed)return;   /* v52: a bot without a gun knifes instead of shooting */
 /* v30: humans fire in bursts and take a breath between them */
 if(e.bn===undefined)e.bn=rnd(3,6);
 e.bn--;
 if(e.bn<=0){e.bn=rnd(3,7);e.cd=e.r*(1.9+rnd(.6,1.8));return}
 e.cd=e.r*(1+rnd(0,.5));
 if(e.t=='e'&&(e.x-P.x)*(e.x-P.x)+(e.z-P.z)*(e.z-P.z)<7225)gunPing(e.x,e.z);
 fx(new V(e.x+Math.sin(e.face)*.9*e.sc,1.3*e.sc,e.z+Math.cos(e.face)*.9*e.sc),1,0,0,.1,.07,0);
 const o=new V(e.x,(e.y||0)+1.3*e.sc,e.z);
 const tp=tg===P?new V(P.x,P.y+1.2,P.z):new V(tg.x,(tg.y||0)+1.2,tg.z);
 // Raycast من العدو إلى الهدف
 const dirV=tp.clone().sub(o);
 const dist3D=dirV.length();
 dirV.normalize();
 let blocked=false;
 for(const c of boxesAlong(o.x,o.z,tp.x,tp.z)){
   if(c.tower)continue;
   const t_=rbox(o,dirV,c);
   // تجاهل بداية الشعاع (قد يكون العدو ملاصقاً للجدار)
   if(t_>0.3&&t_<dist3D-0.2){blocked=true;break}
 }
 if(!blocked&&smokeBlock(o.x,o.z,tp.x,tp.z))blocked=true;
 if(blocked){
   // الرصاصة تصطدم بالجدار — لا ضرر
   const wallHit=o.clone().addScaledVector(dirV,Math.min(dist3D*.9,dist3D-0.5));
   tracer(o,wallHit);fx(wallHit,2,0,2,.06,.25);
   snd('eshot',1,undefined,{x:e.x,z:e.z});
   return;
 }
 const hit=Math.random()<e.acc*clamp(1.3-ds/e.rg,.25,1)*((e.spd||0)<.7?1.08:1);   /* v34: standing bots aim a little better */
 if(!hit){tp.x+=rnd(-1.5,1.5);tp.y+=rnd(-.6,.6);tp.z+=rnd(-1.5,1.5)}
 tracer(o,tp);
 snd('eshot',1,undefined,{x:e.x,z:e.z});
 if(!hit&&tg===P&&ds<90)snd('whiz',.9,undefined,{x:P.x+rnd(-3,3),z:P.z+rnd(-3,3)});
 if(hit){if(tg===P)hurt(e.dm,e);else dmgE(tg,e.dm*(tg.t=='e'?3.8:tg.sq?1.7:1),false,e)}
}
function fireR(e){if(e.t!='e')return e.rg*.95;return Math.min(e.rg*.55,e.ty=='k'?58:38)}
function hideChoice(e){let a=null,b=null,da=1e9,db=1e9;
 for(const h of HIDES){const px=h.ent?h.ent.x:h.door?h.door.x:h.x,pz=h.ent?h.ent.z:h.door?h.door.z:h.z,d=Math.hypot(px-e.x,pz-e.z);if(d<da){b=a;db=da;a=h;da=d}else if(d<db){b=h;db=d}}
 for(const h of [a,b]){if(!h)continue;let n=0;for(const o of ES)if(o!==e&&!o.dead&&o.hs===h)n++;if(n<1)return h}return null}
function zoneAheadBlocked(e){const g=ZO.tg,dx=g.x-e.x,dz=g.z-e.z,l=Math.hypot(dx,dz)||1,fx=dx/l,fz=dz/l;
 for(const o of ES){if(o===e||o.dead||o.sl||o.t!='e'||o.fac===e.fac)continue;const ox=o.x-e.x,oz=o.z-e.z,d=Math.hypot(ox,oz);if(d>30||d<1)continue;if((ox*fx+oz*fz)/d<.35)continue;if(los(e.x,e.z,o.x,o.z,(e.y||0)+1.2,(o.y||0)+1.2))return 1}
 if(P.hp>0&&!P.inv){const ox=P.x-e.x,oz=P.z-e.z,d=Math.hypot(ox,oz);if(d<30&&d>1&&(ox*fx+oz*fz)/d>.35&&los(e.x,e.z,P.x,P.z,(e.y||0)+1.2,P.y+1.5))return 1}
 return 0}
function ai(e,dt){
 if(e.down){e.tg=null;const _dx=P.x-e.x,_dz=P.z-e.z,_dd=Math.hypot(_dx,_dz)||1;
  if(state=='play'&&_dd>2.6){const _s=.55*dt;moveWithCollision(e,_dx/_dd*_s,_dz/_dd*_s,.5,e.y);e.spd=.55;e.face=Math.atan2(_dx,_dz)}else e.spd=0;
  if(e.m){e.m.position.set(e.x,(e.y||0)+.15,e.z);e.m.rotation.x=1.2}return}
 /* v58: when the player is down every teammate drops the fight and runs to revive him */
 if(e.t=='a'&&P.down>0&&!e.down&&!e.sqh){if(e.ride)sqUnboard(e);if(e.veh)botExit(e);e.tg=null;e.lw=null;e.rescue=null;e.guard=0;const _d=Math.hypot(P.x-e.x,P.z-e.z);
  if(_d>2.1){step(e,(P.x-e.x)/_d,(P.z-e.z)/_d,e.sp*1.6,dt);if(e.m)e.m.position.set(e.x,e.y||0,e.z);e.face=Math.atan2(P.x-e.x,P.z-e.z)}return}
 if(e.para){botPara(e,dt);return}
 if(!e.zf)e.eng=0;
 if(e.zf&&ZO.on&&ZO.landed){
  e.zc=(e.zc||0)-dt;
  if(e.zc<=0){e.zc=.22;
   const foe=(e.atk&&!e.atk.dead&&tm<(e.atkT||0))?e.atk:e.tg,fd=foe?Math.hypot(foe.x-e.x,foe.z-e.z):1e9;
   const engaged=!!foe&&!foe.dead&&(foe===P?P.hp>0:!foe.sl)&&fd<Math.min(65,(e.rg||90)*1.1)&&los(e.x,e.z,foe.x,foe.z,(e.y||0)+1.2,foe===P?P.y+1.5:(foe.y||0)+1.2);
   e.eng=(engaged||zoneAheadBlocked(e))?1:0}
  if(!e.eng){zoneFlee(e,dt);return}
 }
 if(e.ty=='n'){wander(e,dt,.6);return}
 if(e.t=='e'&&e.veh){const v=e.veh;e.x=v.x;e.z=v.z;e.y=(v.y||0)+.3;e.face=v.yaw;
  e.vst=(e.vst||0)-dt;if(e.vst<=0){e.vst=1.2;const n=findT(e);if(n)e.tg=n}
  if(e.zf&&!e.tg)e.tg={x:ZO.tg.x,z:ZO.tg.z};
  if(e.tg){const d=Math.hypot(e.tg.x-v.x,e.tg.z-v.z);if(d<26||v.hp<=0||e.hp<=0)botExit(e);else if(d<65&&tm>(e.rtm||0)&&Math.random()<.5&&los(v.x,v.z,e.tg.x,e.tg.z,1.5,1.5))efire(e,e.tg,d)}
  if(e.hp<=0)botExit(e);
  return}
 /* v29: bots hop into any free car/bike when their target is far away or they have none */
 if(e.t=='e'&&!e.veh){e.vbT=(e.vbT||0)-dt;if(e.vbT<=0){e.vbT=3;
   const t0=e.tg,far=!t0||t0.dead||Math.hypot((t0.x||0)-e.x,(t0.z||0)-e.z)>26;
   if(far||Math.random()<.14){const v=nearBotVeh(e);if(v&&!inWater(v.x,v.z)){e.veh=v;v.bot=e;v.occ=true;e.x=v.x;e.z=v.z;e.y=v.y||0;e.stk=0;e.vtgt=null;return}}}}
 e.cd-=dt;e.lt-=dt;if(e.al){e.al.t-=dt;if(e.al.t<=0)e.al=null}
 if(e.lt<=0){e.lt=.3;const n=findT(e),cur=e.tg,keep=!!cur&&!cur.dead&&(cur!==P||P.hp>0)&&Math.hypot(cur.x-e.x,cur.z-e.z)<e.rg*1.5;
  if(!(keep&&Math.random()<.72)){if(n&&!keep&&e.t=='e'&&Math.random()<.45){alertNear(e,n);if(Math.random()<.3)snd('vc',1,undefined,{x:e.x,z:e.z})}if(n!==cur)e.rtm=tm+rnd(.16,.4);e.tg=n}
  /* v30: personal space - bots fan out instead of standing inside one another */
  if(e.t=='e'){let sx=0,sz=0;for(const o of ES){if(o===e||o.dead||o.t!='e')continue;const ox=e.x-o.x,oz=e.z-o.z,dd=Math.hypot(ox,oz);if(dd<3.8&&dd>.001){sx+=ox/dd*(3.8-dd)*.5;sz+=oz/dd*(3.8-dd)*.5}}e.sep={x:sx,z:sz}}}
 /* v30: like a real player, get back inside the circle first - the gas kills faster than a firefight */
 if(e.t=='e'&&!e.veh&&ZO.on&&ZO.landed&&Math.hypot(e.x-ZO.cur.x,e.z-ZO.cur.z)>ZO.cur.r){zoneFlee(e,dt);return}
 /* v40: dropped with no vest - a bot hunts the nearest vest/helmet loot before it picks a fight, and drops the hunt
    once an enemy is close enough to matter */
 if(e.t=='e'&&!e.veh&&!e.hs&&(e.vest||0)<1){e.glT=(e.glT===undefined?rnd(1,6):e.glT)-dt;
  const td=e.tg&&!e.tg.dead?Math.hypot(e.tg.x-e.x,e.tg.z-e.z):1e9;
  if(e.gl&&(td<14||!PK.includes(e.gl)||(e.gl.ty[0]=='v'&&(e.vest||0)>=+e.gl.ty[1])))e.gl=null;
  if(e.glT<=0){e.glT=5;
   if(!e.gl&&(td>26||!e.tg)&&tm-(e.dmgT||-99)>6){let bd=55,best=null;for(const p of PK){if(!p.ty||(p.ty[0]!='v'&&p.ty[0]!='e'))continue;const d=Math.hypot(p.x-e.x,p.z-e.z);if(d<bd&&Math.abs((p.y0||0)-(e.y||0))<2.2){bd=d;best=p}}if(best)e.gl=best}}}
 const tg=e.tg;let mx=0,mz=0,sp=e.sp;e.hc=(e.hc||0)-dt;e.gc=(e.gc||0)-dt;
 /* v21: wounded bots break contact and hide inside houses / caves, then fire from cover */
 e.hsT=(e.hsT===undefined?0:e.hsT)-dt;
 if(e.t=='e'&&!e.hs&&!e.tac&&e.hsT<=0&&(e.hp<e.mhp*.55||tm-(e.dmgT||-9)<2.5)){e.hsT=4;const h=hideChoice(e);if(h){e.hs=h;e.hsUntil=tm+16;e.hsArr=0;e.hsIn=0}}   /* v40: local cover behind a rock/wall comes before running to a house */
 /* v38: cave runs - a share of the bots walk to the cave stair mouth and patrol the hall (not only wounded ones) */
 if(e.t=='e'&&!e.veh&&!e.hs){
  if(e.caveT===undefined)e.caveT=tm+rnd(3,26);
  if(!e.cave&&tm>e.caveT){e.caveT=tm+rnd(55,100);
   const cs=HIDES.filter(h=>h.cave&&Math.hypot(h.ent.x-e.x,h.ent.z-e.z)<140);
   if(cs.length&&(!e.tg||e.tg.dead||Math.hypot((e.tg.x||0)-e.x,(e.tg.z||0)-e.z)>55)){e.cave={h:cs[(Math.random()*cs.length)|0],until:tm+rnd(22,42),in:0}}}
  else if(e.cave&&tm>e.cave.until){e.cave=null}
 }
 if(e.ty=='m'&&e.hc<=0){const w=ES.find(o=>o.t==e.t&&!o.dead&&o!==e&&o.hp<o.mhp*.8&&Math.hypot(o.x-e.x,o.z-e.z)<14);if(w){w.hp=Math.min(w.mhp,w.hp+40);hbar(w);e.hc=3.5;fx(new V(w.x,1.5,w.z),6,3,2,.12,.5)}else e.hc=1}
 /* v59: the squad medic no longer hands out free HP - health comes only from medkits found on the map */
 if(e.ty=='b'&&tg&&e.gc<=0){const dg=Math.hypot(tg.x-e.x,tg.z-e.z);if(dg>7&&dg<35){throwG(tg);e.gc=rnd(5,8)}else e.gc=1}
 if(e.hs){
  const h=e.hs;if(h.house)h.house.botUse=tm+.7;
  if(h.ent&&!e.hsArr&&Math.hypot(e.x-h.ent.x,e.z-h.ent.z)<3){e.x=h.x;e.z=h.z;e.y=h.y;e.hsArr=1;fx(new V(e.x,e.y+1,e.z),5,3,1.6,.15,.5)}
  if(h.door&&!e.hsIn&&Math.hypot(e.x-h.door.x,e.z-h.door.z)<1.6){e.hsIn=1;e.x=h.x;e.z=h.z;e.y=h.y;e.hsArr=1;fx(new V(e.x,1,e.z),4,3,1.2,.14,.5)}
  if(!h.ent&&Math.hypot(h.x-e.x,h.z-e.z)<1.1&&Math.abs((e.y||0)-h.y)<.8){e.x=h.x;e.z=h.z;e.y=h.y;e.hsArr=1}
  if(e.hsArr){mx=0;mz=0;sp=0}
  else{const tx_=(h.door&&!e.hsIn)?h.door.x:(h.ent?h.ent.x:h.x),tz_=(h.door&&!e.hsIn)?h.door.z:(h.ent?h.ent.z:h.z),gx=tx_-e.x,gz=tz_-e.z,gl=Math.hypot(gx,gz)||1;mx=gx/gl;mz=gz/gl;sp=Math.min(10,e.sp*1.8)}
  if(tg){const ax=tg.x-e.x,az=tg.z-e.z,ad=Math.hypot(ax,az)||1;e.face=Math.atan2(ax,az);
   if(e.cd<=0&&tm>(e.rtm||0)&&ad<Math.max(38,fireR(e))&&los(e.x,e.z,tg.x,tg.z,(e.y||0)+1.3,tg===P?P.y+1.5:(tg.y||0)+1.3))efire(e,tg,ad)}
  if(tm>e.hsUntil||(e.hp>e.mhp*.72&&tm-(e.dmgT||-9)>4)){if(h.ent){e.x=h.ent.x;e.z=h.ent.z;e.y=0}e.hs=null;e.hsArr=0;e.hsIn=0}
 }
 else if(e.gl){const lp=e.gl;if(!PK.includes(lp)){e.gl=null;e.glT=5}
  else{const dx=lp.x-e.x,dz=lp.z-e.z,l=Math.hypot(dx,dz)||1;e.face=Math.atan2(dx,dz);
   if(l<1.6){if(lp.ty[0]=='v')e.vest=Math.max(e.vest||0,+lp.ty[1]);world.remove(lp.m);const k=PK.indexOf(lp);if(k>=0)PK.splice(k,1);e.gl=null;e.glT=6;hbar(e)}
   else{mx=dx/l;mz=dz/l;sp=Math.min(9,e.sp*1.4)}}}
 else if(e.cave){const h=e.cave.h;
  if(!e.cave.in){const gx=h.ent.x-e.x,gz=h.ent.z-e.z,gl=Math.hypot(gx,gz)||1;
   if(gl<3.4){e.cave.in=1;e.x=h.x;e.z=h.z;e.y=h.y;e.hsArr=0;e.wp=null;fx(new V(e.x,e.y+1,e.z),5,3,1.6,.15,.5);snd('door',.5,undefined,{x:e.x,z:e.z})}
   else{mx=gx/gl;mz=gz/gl;sp=Math.min(10,e.sp*1.6)}}
  else{mx=0;mz=0;sp=0;
   if(tg&&!tg.dead){const ax=tg.x-e.x,az=tg.z-e.z,ad=Math.hypot(ax,az)||1;e.face=Math.atan2(ax,az);
    if(e.cd<=0&&tm>(e.rtm||0)&&ad<Math.max(38,fireR(e))&&los(e.x,e.z,tg.x,tg.z,(e.y||0)+1.3,tg===P?P.y+1.5:(tg.y||0)+1.3))efire(e,tg,ad)}
   if(tm>e.cave.until){e.cave=null;e.x=h.ent.x;e.z=h.ent.z;e.y=0;e.caveT=tm+rnd(55,100)}}}
 else if(tg&&!(e.t=='a'&&(e.guard||0)>tm)){const dx=tg.x-e.x,dz=tg.z-e.z,ds=Math.hypot(dx,dz)||1;e.face=Math.atan2(dx,dz);
  /* v40: shot at -> dive behind the nearest solid cover, then lean out and return fire */
  if(e.tac&&tm<e.tac.until){
   const cx=e.tac.x-e.x,cz=e.tac.z-e.z,cl=Math.hypot(cx,cz);
   if(cl>1.1){mx=cx/cl;mz=cz/cl;sp=Math.min(9.5,e.sp*1.5)}
   else if(tm>e.tac.peekT){const lx=-dz/ds*e.tac.side,lz=dx/ds*e.tac.side;mx=lx;mz=lz;sp=e.sp*.75}
   if(e.cd<=0&&tm>(e.rtm||0)&&ds<fireR(e)&&los(e.x,e.z,tg.x,tg.z,(e.y||0)+1.3,tg===P?P.y+1.5:(tg.y||0)+1.3))efire(e,tg,ds);
  }
  else if(e.hp<e.mhp*.25&&e.ty!='k'&&e.ty!='j'&&e.t=='e'){mx=-dx/ds;mz=-dz/ds;sp*=1.1}
  else if(e.hp<e.mhp*.55&&e.t=='e'&&e.ty!='r'&&e.ty!='m'&&e.ty!='j'&&(e.cvm=cover(e,tg,dt))){mx=e.cvm[0];mz=e.cvm[1];sp*=1.2}
  else if(ds>Math.min(e.ad*1.25,e.t=='e'?fireR(e)*.8:1e9)){if(e.pers=='f')e.fl+=dt*.35;const gx=tg.x+Math.cos(e.fl)*e.ad*.8-e.x,gz=tg.z+Math.sin(e.fl)*e.ad*.8-e.z,gl=Math.hypot(gx,gz)||1;mx=gx/gl;mz=gz/gl}
  else{e.sd-=dt;if(e.sd<=0){e.sdv=-e.sdv;e.sd=rnd(2.2,4.5)}mx=-dz/ds*e.sdv*.5;mz=dx/ds*e.sdv*.5;if(ds<e.ad*.5){mx-=dx/ds*.6;mz-=dz/ds*.6}}
  if(!los(e.x,e.z,tg.x,tg.z,(e.y||0)+1.3,tg===P?P.y+1.5:(tg.y||0)+1.3)){mx=dx/ds;mz=dz/ds;sp*=1.3}
  if(e.cd<=0&&tm>(e.rtm||0)&&ds<fireR(e)&&los(e.x,e.z,tg.x,tg.z,(e.y||0)+1.3,tg===P?P.y+1.5:(tg.y||0)+1.3))efire(e,tg,ds);
 }
 else if(e.al){const dx=e.al.x-e.x,dz=e.al.z-e.z,ds=Math.hypot(dx,dz);if(ds>4){mx=dx/ds;mz=dz/ds;sp*=1.15}else e.al=null}
 else if(e.t=='a'){
  /* v55: every teammate is a real player: he hunts and loots on his own ground and never trails the player.
     Two things bring him back - the "hold" order and the player being in danger; then he sprints over and
     covers him. If the player drives away in a vehicle they stay behind and keep fighting. */
  const goP=(SQHOLD&&e.sq)?SQHOLD:(P.down>0?P:null);   /* v59: no following - only a downed player brings them running */
  if(!e.tg||e.tg.dead){let _ne=null,_nd=90;for(const _q of ES)if(_q.t=='e'&&!_q.dead){const _d=Math.hypot(_q.x-e.x,_q.z-e.z);if(_d<_nd){_nd=_d;_ne=_q}}e.tg=_ne}
  let gx=0,gz=0,chase=0;
  const resq=(e.rescue&&!e.rescue.dead&&e.rescue.down)?e.rescue:null;
  if(resq){gx=resq.x-e.x;gz=resq.z-e.z;chase=1}
  else if(e.lw&&PK.includes(e.lw)&&!(P.down>0)){gx=e.lw.x-e.x;gz=e.lw.z-e.z;chase=1}
  else{e.lw=null;
   if(goP){gx=goP.x-e.x;gz=goP.z-e.z;chase=1}
   else if(e.tg&&!e.tg.dead&&Math.hypot(e.tg.x-e.x,e.tg.z-e.z)<70){gx=e.tg.x-e.x;gz=e.tg.z-e.z;chase=1}
   else{if(!e.wp||tm>(e.wpT||0)||Math.hypot(e.wp.x-e.x,e.wp.z-e.z)<2.6){const a=rnd(0,6.283),r=rnd(14,40);e.wp={x:clamp(e.x+Math.cos(a)*r,-MAX_COORD+8,MAX_COORD-8),z:clamp(e.z+Math.sin(a)*r,-MAX_COORD+8,CZ-40)};e.wpT=tm+rnd(6,13)}
    gx=e.wp.x-e.x;gz=e.wp.z-e.z;chase=2}}
  const gl=Math.hypot(gx,gz);if(gl>2.2){mx=gx/gl;mz=gz/gl;sp*=(chase==1?1.85:.9)}
  if(e.tg&&!e.tg.dead){const th=e.tg,ad=Math.hypot(th.x-e.x,th.z-e.z);
   if(e.cd<=0&&ad<Math.min(70,fireR(e))&&los(e.x,e.z,th.x,th.z,(e.y||0)+1.3,th===P?P.y+1.5:(th.y||0)+1.3))efire(e,th,ad)}}
 else if(e.t=='e'&&e.sqid!==undefined){
  /* v34: land -> look for loot -> take it -> then push to the fight */
  e.lootT=(e.lootT===undefined?rnd(0,3):e.lootT)-dt;
  if(e.lootT<=0){e.lootT=4;e.lw=null;let bd=48;for(const p of PK){if(p.ty=='i'||(p.vl&&!p.vl.in))continue;const d=Math.hypot(p.x-e.x,p.z-e.z);if(d<bd){bd=d;e.lw=p}}}
  const lp=(e.lw&&PK.includes(e.lw))?e.lw:null;
  if(lp){const dx=lp.x-e.x,dz=lp.z-e.z,l=Math.hypot(dx,dz)||1;
   if(l<1.6){if(lp.ty=='h')e.hp=Math.min(e.mhp,e.hp+35);else if(lp.ty=='a')e.hp=Math.min(e.mhp,e.hp+18);else if(lp.ty=='w'){e.dm+=.8;e.armed=1;if(e.m&&e.m.userData.gn)e.m.userData.gn.visible=true;snd('pk',.6,undefined,{x:e.x,z:e.z})}else if(lp.ty=='v1'||lp.ty=='v2'||lp.ty=='v3'){e.vest=Math.max(e.vest||0,+lp.ty[1]);gearKnives(e.m,e.vest,e.helm)}else if(lp.ty[0]=='e'&&+lp.ty[1]){e.helm=Math.max(e.helm||0,+lp.ty[1]);gearKnives(e.m,e.vest,e.helm)}
    world.remove(lp.m);const k=PK.indexOf(lp);if(k>=0)PK.splice(k,1);e.lw=null}
   else{mx=dx/l;mz=dz/l;sp=Math.min(9,e.sp*1.25)}}
  else{
   e.sk=(e.sk||0)-dt;if(e.sk<=0){e.sk=4;let o=null;for(let k=0;k<14;k++){const q=ES[(Math.random()*ES.length)|0];if(q&&!q.dead&&q.t=='e'&&q.fac!==e.fac){o=q;break}}e.seek=o?{x:o.x,z:o.z}:{x:ZO.tg.x,z:ZO.tg.z}}
   const dx=e.seek.x-e.x,dz=e.seek.z-e.z,l=Math.hypot(dx,dz);if(l>14){mx=dx/l;mz=dz/l;sp*=1.35}else wander(e,dt,.5)}}
 else wander(e,dt,.5);
 if(e.sep){mx+=e.sep.x;mz+=e.sep.z}
 if(e.t=='e'&&!e.armed&&!e.veh&&e.tg&&!e.tg.dead){const dd=Math.hypot(e.tg.x-e.x,e.tg.z-e.z);if(dd<2.4&&(e.knT||0)<tm){e.knT=tm+1.1;if(e.tg===P)hurt(24,e);else dmgE(e.tg,62,false,e,'knife');fx(new V(e.x,e.y+1.2,e.z),4,2,2,.1,.4);snd('flesh',.7,undefined,{x:e.x,z:e.z})}}
 step(e,mx,mz,sp,dt);
}
function hbar(e){const q=e.hb;if(!q)return;const x=q.c.getContext('2d'),r=clamp(e.hp/e.mhp,0,1);x.clearRect(0,0,64,8);x.fillStyle='rgba(0,0,0,.7)';x.fillRect(0,0,64,8);x.fillStyle=e.t=='e'?(r>.5?'#ff5a4a':'#ffa02a'):'#4ade80';x.fillRect(1,1,62*r,6);q.t.needsUpdate=true;q.s.visible=e.hp>0&&e.hp<e.mhp}
function dmgE(e,dm,hd,src,cause){if(e.dead)return;if(e.t=='a'&&(e.inv>0||e.sqh))return;if(e.sq){e.dmT=tm}e.dmgT=tm;
 if(e.down>0){e.dnHp-=dm*2.4;hbar(e);if(e.dnHp<=0){e.hp=0;e.down=0;e.inv=0}else return}if(e.t=='a'&&e.ar>0){const ab=Math.min(e.ar,dm*.6);e.ar-=ab;dm-=ab}if(e.vest&&!hd)dm*=1-[.15,.25,.35][e.vest-1];if(e.dr&&!hd)dm*=e.dr;e.hp-=dm;hbar(e);if(dm>0)snd('flesh',.85,undefined,{x:e.x,z:e.z});if(e.m&&e.m.userData)e.m.userData.hit=.22;if(src===P){hm(hd);dnum(e,dm,hd)} if(e.t=='e'&&src){alertNear(e,src);e.atk=src;e.atkT=tm+9;if(!e.tg||e.tg.dead||e.tg.sl)e.tg=src;
  /* v40: the first bullet makes the bot seek cover behind any solid object (rock, wall, crate, car) */
  e.gl=null;   /* v40: under fire, gear hunting stops - the bot fights back from cover first */
  if(!e.tac||tm>e.tac.until){const cp=coverPos(e,{x:src.x,z:src.z});if(cp&&Math.hypot(cp.x-e.x,cp.z-e.z)<24)e.tac={x:cp.x,z:cp.z,until:tm+4.5,peekT:tm+1.5,side:Math.random()<.5?1:-1}}}
 if(e.hp<=0&&e.t=='a'&&e.sq&&!(e.down>0)&&(SQUADN|0)>0){e.down=1;e.downT=30;e.dnHp=60;e.hp=0;e.tg=null;e.spd=0;e.inv=0;if(e.m){e.m.rotation.x=1.2;e.m.position.y=(e.y||0)+.15}hbar(e);toast(S.lang=='ar'?'🆘 '+SQN[e.sk||0][0]+' سقط — أسرع لإنقاذه!':'🆘 '+SQN[e.sk||0][1]+' is down — revive him!');snd('grunt',.9);kfAdd('<span class="kn z">🆘</span><span class="kv">'+SQN[e.sk||0][S.lang=='ar'?0:1]+'</span>');return}
 if(e.hp<=0){if(e.veh)botExit(e);e.dead=1;e.down=0;e.dt=1.2;if(e.nsp)e.nsp.visible=false;kfDeath(e,src,hd,cause);snd('grunt',1,undefined,{x:e.x,z:e.z});fx(new V(e.x,1,e.z),10,2,4,.15,.7);
  if(e.t=='e'){const pk_=src===P,ak_=!!src&&src.t=='a';if(pk_||ak_)S.kills++;if(pk_){RSX.k++;dcAdd('kill',1);if(hd){RSX.hs++;dcAdd('hs',1)}}else if(e.zk)RSX.zk++;if(pk_)ksAdd(!!hd);if(hd&&pk_)S.hs++;const c=Math.round(rnd(4,9)*(e.ty=='h'||e.ty=='x'||e.ty=='j'?3:e.ty=='b'||e.ty=='m'?2:1));if(pk_){S.coins+=c;gainXP(e.ty=='h'?25:12);if(!e.zk)toast('🪙 +'+c);if(e.name){const nm=botNameOf(e);const msgCause=cause||(P.veh?(P.veh.ty=='bike'?'bike':'car'):(hd?'headshot':'gun'));const causeTxt=S.lang=='ar'?(msgCause=='headshot'?'بضربة رأس':msgCause=='bike'?'بدراجة':msgCause=='car'?'بسيارة':msgCause=='grenade'?'بقنبلة':msgCause=='molotov'?'بمولوتوف':'برصاصة'):(msgCause=='headshot'?'with a headshot':msgCause=='bike'?'by motorcycle':msgCause=='car'?'by car':msgCause=='grenade'?'with a grenade':msgCause=='molotov'?'with a molotov':'with a bullet');toast((S.lang=='ar'?'أنت أسقطت ':'You dropped ')+nm+' '+causeTxt)}}
   if(MI.ty=='kill'||MI.ty=='br')MI.k++;if(e.boss)MI.k=1;
   if(!e.db){e.db=1;dropBox(e)}achk()}
  else if(e.t=='a')toast(t('allydown'));chk()}}
function boom(b){const i=BR.indexOf(b);if(i<0)return;BR.splice(i,1);world.remove(b.m);const j=CO.indexOf(b.c);if(j>=0)CO.splice(j,1);const p=new V(b.x,1,b.z);fx(p,28,0,9,.3,.8);fx(p,14,1,6,.25,1);fx(p,9,1,2.2,.8,2.4,-1.5);bl(p);snd('boom',1,undefined,{x:b.x,z:b.z});
 for(const e of ES){if(e.dead)continue;const d=Math.hypot(e.x-b.x,e.z-b.z);if(d<7)dmgE(e,130*(1-d/7),false,P,'grenade')}
 const d=Math.hypot(P.x-b.x,P.z-b.z);if(d<7.5)hurt(d<3.2?170:120*(1-d/7.5),p,'grenade');
 for(const v of VEH)if(v!==P.veh&&v.hp>0){const dv=Math.hypot(v.x-b.x,v.z-b.z);if(dv<7.5)vehDmg(v,110*(1-dv/7.5))}
 for(const o of BR.slice())if(Math.hypot(o.x-b.x,o.z-b.z)<5)setTimeout(()=>boom(o),150)}
function vehDmg(v,dm){if(!v||v.hp<=0||v.sunk)return;v.hp-=dm;if(v.m&&v.m.userData)v.m.userData.hit=.16;fx(new V(v.x,(v.y||0)+1,v.z),3,1,2.2,.12,.45,-.3);snd('ric',.7,undefined,{x:v.x,z:v.z});if(v.hp<=0)vehBlow(v)}

/* ===== v31: a destroyed vehicle keeps its own model and burns with fire + black smoke ===== */
function wsmMat(){if(WSM_M.length)return WSM_M;const tx=smokeTex();for(const o of[.62,.46,.3,.15])WSM_M.push(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,color:0x151311,opacity:o}));return WSM_M}
function smogAt(x,y,z,sc){if(WSMK.length>80)return;const m=wsmMat(),s_=new THREE.Sprite(m[0]);s_.position.set(x,y,z);s_.scale.setScalar(sc||2.1);s_.userData.nochunk=1;world.add(s_);WSMK.push({s:s_,y,a:0,vy:rnd(.5,1.35),vx:rnd(-.45,.45),vz:rnd(-.45,.45),sc:sc||2.1})}
function wreckAdd(v){WRECK.push({x:v.x,z:v.z,y:v.y||0,m:v.m,t:16,e:0})}
function wreckUpd(dt){
 for(let i=WRECK.length-1;i>=0;i--){const w=WRECK[i];w.t-=dt;w.e-=dt;
  if(w.t>0){if(w.e<=0){w.e=.15;fx(new V(w.x+rnd(-.5,.5),w.y+.7+rnd(0,.4),w.z+rnd(-.6,.6)),1,0,1.2,.24,.75);if(Math.random()<.7)smogAt(w.x+rnd(-.9,.9),w.y+1.3,w.z+rnd(-.9,.9),rnd(1.7,2.7));if(Math.random()<.2)bl(new V(w.x,w.y+.5,w.z))}}
  else{world.remove(w.m);WRECK.splice(i,1)}}
 for(let i=WSMK.length-1;i>=0;i--){const s=WSMK[i];s.a+=dt;s.y+=s.vy*dt;s.s.position.set(s.s.position.x+s.vx*dt,s.y,s.s.position.z+s.vz*dt);
  const k=s.a/2.8;s.s.scale.setScalar(s.sc*(1+k*1.5));s.s.material=wsmMat()[Math.min(3,(k*4)|0)];if(k>=1){world.remove(s.s);WSMK.splice(i,1)}}
}
/* ===== v31: molotov cocktail - fire that burns players, bots and vehicles; water puts it out ===== */
function throwMolotov(){if(state!='play'||P.molo<=0||P.grenadeCD>0){if(P.molo<=0)toast(S.lang=='ar'?'لا توجد قنابل مولوتوف':'No molotovs');return}
 P.molo--;P.grenadeCD=.6;const fwx=-Math.sin(P.yaw),fwz=-Math.cos(P.yaw),g=new THREE.Group();
 {const bt=new THREE.Mesh(CY,MB(0x2f7a3a));bt.scale.set(.09,.42,.09);g.add(bt);
  const cap=new THREE.Mesh(CY,MB(0xb9c4cc));cap.scale.set(.1,.13,.1);cap.position.y=.27;g.add(cap);
  const rag=new THREE.Mesh(GB,MB(0xffcf6a));rag.scale.set(.06,.17,.06);rag.position.y=.41;g.add(rag)}
 g.position.set(P.x+fwx*.85,1.05,P.z+fwz*.85);world.add(g);
 MOLP.push({x:g.position.x,y:1.05,z:g.position.z,vx:fwx*15,vz:fwz*15,vy:5.6,m:g,t:2.6});hud();snd('clk')}
function igniteFire(x,z){if(inWater(x,z))return;for(const q of FIRES)if(Math.hypot(q.x-x,q.z-z)<1.9){q.t=Math.max(q.t,9);return}
 if(FIRES.length>=12)FIRES.shift();FIRES.push({x,z,t:9,dt:0,hit:0});snd('boom',.45,undefined,{x,z});bl(new V(x,.7,z));fx(new V(x,.45,z),4,0,2.2,.26,.75)}
function moloUpd(dt){
 for(let i=MOLP.length-1;i>=0;i--){const q=MOLP[i];q.t-=dt;q.vy-=13*dt;q.x+=q.vx*dt;q.z+=q.vz*dt;q.y+=q.vy*dt;q.m.rotation.x+=dt*10;q.m.rotation.z+=dt*6;
  if(q.y<=.22||q.t<=0){q.y=Math.max(.18,q.y);q.m.position.set(q.x,q.y,q.z);world.remove(q.m);MOLP.splice(i,1);
   if(inWater(q.x,q.z)){fx(new V(q.x,.12,q.z),9,3,2.6,.14,.55);snd('splash',.7)}else igniteFire(q.x,q.z)}
  else q.m.position.set(q.x,q.y,q.z)}
 for(let i=FIRES.length-1;i>=0;i--){const f=FIRES[i];f.t-=dt;f.dt-=dt;
  if(f.dt<=0){f.dt=.17;fx(new V(f.x+rnd(-.9,.9),.4+rnd(0,.3),f.z+rnd(-.9,.9)),1,0,1.2,.2,.6);if(Math.random()<.35)smogAt(f.x+rnd(-.7,.7),1.4,f.z+rnd(-.7,.7),rnd(1.2,1.9))}
  f.hit-=dt;if(f.hit<=0){f.hit=.32;const r=2.7;
   for(const e of ES)if((e.t=='e'||e.t=='a')&&!e.dead){const d=Math.hypot(e.x-f.x,e.z-f.z);if(d<r)dmgE(e,18*(1-d/r)+8,false,P,'molotov')}
   for(const v of VEH)if(v!==P.veh&&v.hp>0&&!v.sunk){const d=Math.hypot(v.x-f.x,v.z-f.z);if(d<r+1)vehDmg(v,35*(1-d/(r+1))+10)}
   for(const b of BR.slice())if(Math.hypot(b.x-f.x,b.z-f.z)<r)boom(b);
   const dp=Math.hypot(P.x-f.x,P.z-f.z);if(dp<r)hurt(dp<1.1?16:12*(1-dp/r)+5,{x:f.x,z:f.z})}
  if(f.t<=0)FIRES.splice(i,1)}
}

const cw=()=>P.sl[P.wi]>=0?P.sl[P.wi]:P.sl[0];
/* v43: each carried weapon gets its own accent colour (band + magazine plate + charm), so the guns read as
   decorated instead of one grey block.  A bought skin still overrides the main finish. */
const ACOL=[0xe0523f,0x3fa9e0,0x49c46a,0xe8b93a,0x9a5ce0,0xe07a3a,0x2fc7c7,0xe05a9a,0x7a8cff,0xd8d8d8];
function setGun(){while(gunG.children.length)gunG.remove(gunG.children[0]);const w=cw(),WD=W[w],c=GS[S.gs].c,hq=S.q>0,ac=ACOL[w%ACOL.length];
 if(AST.ok){const WM=['weapons_realistic_01','weapons_realistic_07','weapons_realistic_09','weapons_realistic_05','weapons_realistic_03'],WL=[.85,.4,.72,.98,.8];
  const wg=AST.weapon(WM[w]||WM[0],WL[w]||.8);
  if(wg){gunG.add(wg);const wl_=wg.userData.mz||WL[w]||.8;
   const ring=new THREE.Mesh(CY,MB(ac));ring.scale.set(.055,.028,.055);ring.rotation.x=Math.PI/2;ring.position.set(0,0,-wl_*.55);gunG.add(ring);
   const mg=new THREE.Mesh(GB,MB(ac));mg.scale.set(.05,.1,.03);mg.position.set(0,-.1,-wl_*.22);gunG.add(mg);
   const chm=new THREE.Mesh(SPH,MB(ac));chm.scale.set(.028,.028,.028);chm.position.set(.07,-.02,-wl_*.42);gunG.add(chm);
   const fm=new THREE.SpriteMaterial({map:mflash(),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false});flash=new THREE.Sprite(fm);flash.scale.setScalar(.55);flash.position.set(0,.02,-(wg.userData.mz||WL[w]||.8)-.05);gunG.add(flash);flash.visible=false;return}}
 const len=(w==3||w==8)?.95:(w==1||w==7)?.34:w==2?.66:w==5?.82:.7,pis=(w==1||w==7);
 const a=(geo,sx,sy,sz,x,y,z,mt,rx)=>{const m=new THREE.Mesh(geo,mt);m.scale.set(sx,sy,sz);m.position.set(x,y,z);if(rx)m.rotation.x=rx;gunG.add(m);return m};
 /* v29: each gun has its own finish (camo / blued steel / tan) unless a bought skin is equipped */
 const WCOL=[0x37414b,0x2f3a44,0x4a3b2a,0x2b3a2f,0x3d3340,0x50453a,0x243139,0x42352a,0x33404a,0x3a3a3a];
 const metal=MM(S.gs>0?c:WCOL[w%WCOL.length]),dark=MM(0x16181b),grip=M(0x2a1e14),glove=M(0x1c1c1f),skin=CM(SK[S.sk].c);
 a(GB,.07,.1,len,0,0,-len/2,metal);
 a(GB,.085,.075,len*.38,0,-.004,-len*.74,dark);
 a(CY,.034,len*.55,.034,0,.012,-len-len*.2,dark,Math.PI/2);
 a(CY,.052,.07,.052,0,.012,-len-len*.5,dark,Math.PI/2);
 if(hq){a(GB,.04,.022,len*.8,0,.062,-len/2-.03,dark);a(GB,.012,.04,.02,0,.085,-len-.06,dark);a(GB,.03,.03,.02,0,.08,-.1,dark)}
 a(GB,.05,pis?.14:.2,.075,0,pis?-.1:-.15,-len*.45,metal,.16);
 a(GB,.056,.16,.07,0,-.12,-.0,grip,-.3);
 if(!pis)a(GB,.06,.13,.3,0,-.03,.2,grip);
 if(WD.z){a(CY,.07,.34,.07,0,.115,-len*.45,dark,Math.PI/2);a(CY,.078,.03,.078,0,.115,-len*.45-.18,MB(0x5aa6ff),Math.PI/2);a(CY,.078,.03,.078,0,.115,-len*.45+.18,MB(0x3a5fa0),Math.PI/2)}
 else if(w==0||w==5||w==6)a(GB,.05,.05,.12,0,.085,-len*.5,dark);
 if(WD.pl){a(GB,.074,.028,len*.7,0,.04,-len/2,MB(0x00e5ff));a(GB,.088,.03,len*.2,0,.0,-len*.78,MB(0x00e5ff))}
 if(w==2)a(GB,.09,.07,.2,0,-.055,-len*.62,grip);
 /* v43: coloured accent band on the barrel, magazine base plate and a small charm */
 a(CY,.045,.026,.045,0,.006,-len*.8,MB(ac),Math.PI/2);
 a(GB,.062,.03,.095,0,-.188,-len*.5,MB(ac));
 a(SPH,.034,.034,.034,.075,-.03,-len*.34,MB(ac));
 a(GB,.085,.09,.11,0,-.15,0,glove);
 a(GB,.085,.08,.12,0,-.075,-len*.62,glove);
 const arm1=a(GB,.065,.065,.42,.06,-.2,.24,skin);arm1.rotation.set(.3,-.2,0);
 const arm2=a(GB,.06,.06,.4,-.07,-.17,-len*.62+.24,skin);arm2.rotation.set(.3,.18,0);
 const fm=new THREE.SpriteMaterial({map:mflash(),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false});
 flash=new THREE.Sprite(fm);flash.scale.setScalar(.55);flash.position.set(0,.012,-len-len*.52-.08);gunG.add(flash);flash.visible=false}
/* v43: a small backpack on the player's back, coloured and sized by the backpack tier (1 brown, 2 blue, 3 gold) */
const BAGCOL=[0x6b4a2a,0x2f6bd6,0xd4af37];
function updateBagMesh(){
 if(!P.mesh)return;
 if(P.bagM&&P.bagM.parent)P.bagM.parent.remove(P.bagM);
 P.bagM=null;
 const tier=clamp(P.bag||1,1,3),col=BAGCOL[tier-1],k=[1,1.12,1.26][tier-1];
 const g=new THREE.Group();
 const body=new THREE.Mesh(GB,M(col));body.scale.set(.34*k,.4*k,.17*k);body.position.z=-.02;g.add(body);
 const flap=new THREE.Mesh(GB,MM(col));flap.scale.set(.345*k,.15*k,.185*k);flap.position.set(0,.17*k,-.03);g.add(flap);
 const buck=new THREE.Mesh(GB,MM(0xc9a227));buck.scale.set(.055,.05,.025);buck.position.set(0,.15*k,-.12*k);g.add(buck);
 for(const s of[-1,1]){const st=new THREE.Mesh(GB,MM(0x2b2b2b));st.scale.set(.045,.42*k,.03);st.position.set(s*.12*k,0,-.095*k);g.add(st)}
 const host=(P.mesh.userData&&P.mesh.userData.bd)?P.mesh.userData.bd:P.mesh;
 g.position.set(0,host===P.mesh?1.12:.3,-.22);
 host.add(g);P.bagM=g;
}
/* v52: knives strapped to the vest and the helmet of the player and of every bot that finds gear */
function gearKnives(m,v,h){if(!m||!m.userData||!m.userData.bd)return;const bd=m.userData.bd;
 if(v>0&&!m.userData.knV){const blade=new THREE.Mesh(GB,MM(0xd7e3ec));blade.scale.set(.045,.42,.09);blade.position.set(-.2,.95,.2);blade.rotation.z=.35;bd.add(blade);const hilt=new THREE.Mesh(GB,M(0x241a10));hilt.scale.set(.07,.15,.1);hilt.position.set(-.13,1.13,.2);bd.add(hilt);m.userData.knV=1}
 if(h>0&&!m.userData.knH){const blade=new THREE.Mesh(GB,MM(0xd7e3ec));blade.scale.set(.04,.26,.06);blade.position.set(.31,1.02,.05);blade.rotation.z=-.55;bd.add(blade);m.userData.knH=1}}
function buildPM(){if(P.mesh)sc.remove(P.mesh);P.mesh=human(SK[S.sk].c,0x222222,GS[S.gs].c,0x4fc3ff,S.gen);P.mesh.userData.onstep=rf=>{if(state!='play'||P.y>.3)return;snd('step',(I.crouch||I.prone?.22:.45)+rf*.22);if(rf>.5)fx(new V(P.x,.12,P.z),1,1,.5,.16,.45,-.3)};P.mesh.visible=false;P.mesh.rotation.order='YXZ';sc.add(P.mesh);updateBagMesh()}
function swap(n){if(state!='play'||P.veh||P.para)return;if(n===undefined)n=P.wi?0:1;if(n<0||n>1||n===P.wi||!(P.sl[n]>=0))return;P.wi=n;P.rl=0;P.cdn=Math.max(P.cdn,.4);P.swT=.4;I.fire=0;setGun();snd('swap');hud()}
function reload(){const w=cw(),a=P.am[w];if(!a||W[w].melee||P.rl>0||a.mag>=W[w].m||a.res<=0)return;P.rl=(w==3?2:1.4)*(1-.08*S.up.rl);snd('rl');hud()}
function aimAssist(dir){if(!I.aim||S.ab==0)return dir;
let best=null,score=.94,bd=999;cam.updateMatrixWorld();
 for(const e of ES){if(e.dead||e.sl||e.t!='e')continue;const dx=e.x-P.x,dz=e.z-P.z,d=Math.hypot(dx,dz);if(d>140)continue;
  const q=new V(e.x,e.y+1.2*e.sc,e.z).sub(cam.position).normalize(),dp=dir.dot(q),thr=d<45?.935:.975;
  if(dp>thr&&dp>score&&los(P.x,P.z,e.x,e.z,P.y+1.6,(e.y||0)+1.2)){score=dp;best=q;bd=d}}
 if(best){dir.lerp(best,bd<45?.3:.16).normalize()}return dir}
/* v52: melee knife - a close swing, no ammo */
function knifeHit(){P.cdn=.42;P.swT=.25;snd('swap',.7);let best=null,bd=2.9;const fx_=-Math.sin(P.yaw),fz_=-Math.cos(P.yaw);
 for(const e of ES){if(e.dead||e.sl||e.t!='e')continue;const dx=e.x-P.x,dz=e.z-P.z,d=Math.hypot(dx,dz);if(d>bd)continue;if((dx*fx_+dz*fz_)/Math.max(d,.01)<.3)continue;if(Math.abs((e.y||0)-P.y)>1.8)continue;bd=d;best=e}
 if(best){dmgE(best,74*(1+.1*S.up.dm),Math.random()<.22,P,'knife');fx(new V(best.x,best.y+1.1*best.sc,best.z),8,2,3,.1,.4);snd('flesh',.9,undefined,{x:best.x,z:best.z})}
 hud()}
function fire(){const wi=cw(),w=W[wi],a=P.am[wi];if(w.melee){knifeHit();return}if(!a||a.mag<=0){if(a&&a.res>0)reload();else toast(t('noammo'));return}
 a.mag--;P.cdn=w.r;kick=1;alertShot(w);RSX.fired++;P.rec+=w.z?.06:.012;flT=.05;if(flash){flash.scale.setScalar(rnd(.42,.78));flash.material.rotation=rnd(0,6.28);flash.material.color.set(w.pl?0x55eaff:0xffffff)}if(!w.pl&&Math.random()<(w.r<.15?.3:.75))setTimeout(()=>snd('casing',.55),170+Math.random()*130);snd(w.pl?'pl':'shot',1,wi);if(window.__NET&&__NET.shot)__NET.shot(!!w.pl);
 cam.updateMatrixWorld();const d0=new V();cam.getWorldDirection(d0);if(!P.para&&!P.veh)aimAssist(d0);
 const sp=w.sp*(I.aim?.35:1)*(P.spd>.5?1.6:1)+(P.para?.035:0)+(P.veh?.022:0),o=cam.position.clone();
 const mz=new V(P.x-Math.sin(P.yaw)*.8+Math.cos(P.yaw)*.25,P.y+1.4,P.z-Math.cos(P.yaw)*.8-Math.sin(P.yaw)*.25);
 for(let i=0;i<w.s;i++){const d=d0.clone();d.x+=rnd(-sp,sp);d.y+=rnd(-sp,sp);d.z+=rnd(-sp,sp);d.normalize();shoot(o,d,w,mz)}if(RSX.hf){RSX.hit++;RSX.hf=0}
 if(a.mag==0&&a.res>0)setTimeout(reload,250);hud()}
function shoot(o,d,w,mz){let bt=250,hit=null,hd=false;
 for(const c of boxesAlong(o.x,o.z,o.x+d.x*250,o.z+d.z*250)){const t_=rbox(o,d,c);if(t_<bt)bt=t_}
 for(const e of ES){if(e.dead||e.sl||e.t!='e')continue;let t_=rs(o,d,e.x,e.y+1.1*e.sc,e.z,.5*e.sc);if(t_<bt){bt=t_;hit=e;hd=false}t_=rs(o,d,e.x,e.y+1.8*e.sc,e.z,.28*e.sc);if(t_<bt){bt=t_;hit=e;hd=true}}
 for(const b of BR){const t_=rs(o,d,b.x,.7,b.z,.6);if(t_<bt){bt=t_;hit=b;hd=false}}
 for(const v of VEH){if(v.hp<=0||v===P.veh)continue;const t_=rs(o,d,v.x,(v.y||0)+.9,v.z,(v.T&&v.T.boat)?2.5:2.1);if(t_<bt){bt=t_;hit=v;hd=false}}
 const end=o.clone().add(d.clone().multiplyScalar(bt));tracer(mz,end);if(!hit&&bt<240){fx(end,3,0,2.6,.07,.3);fx(end,1,1,.7,.28,.7,-.4);if(Math.random()<.45)snd('ric',.8,undefined,{x:end.x,z:end.z})}
 if(hit){if(hit.br)boom(hit);else if(hit.T)vehDmg(hit,w.d*(1+.08*S.up.dm)*(1.6+(w.s>1?1:0)));else{RSX.hf=1;dmgE(hit,w.d*(1+.08*S.up.dm)*(hd?2.7:1)*(w.s>1?clamp(1-bt/40,.2,1):1),hd,P,hd?'headshot':'gun');fx(end,4,2,3,.12,.4)}}}
/* ===== v58: knockdown / revive =====
   A player or teammate at 0 HP is not instantly dead: he drops to the ground for 30 s, crawls very slowly,
   loses HP fast when hit again, and dies if nobody revives him. */
function pDown(cause){if(P.down>0)return;P.down=1;P.downT=30;P.dnHp=100;P.hp=0;P.vy=0;P.g=true;P.wj=0;I.fire=0;I.aim=0;
 P.deathCause=cause||P.deathCause||'gun';
 toast(S.lang=='ar'?'🆘 سقطت! زميلك يمكنه إنقاذك — 30 ثانية':'🆘 You are DOWN! A teammate can revive you — 30s');
 banner(S.lang=='ar'?'🆘 اسقط!':'🆘 DOWN!');snd('grunt',1);hud()}
function revivePlayer(){if(!P.down)return false;P.down=0;P.downT=0;P.hp=Math.min(P.mh,P.mh*.45);P.dnHp=100;P.inv=1.6;P.deathCause=null;
 toast(S.lang=='ar'?'💚 أنقذك زميلك!':'💚 A teammate revived you!');snd('pk');fx(new V(P.x,1.2,P.z),8,3,2,.2,.6);hud();return true}
function hurt(dm,src,cause){if(!(dm>0))return;if(P.hp<=0&&!(P.down>0))return;if(P.inv>0)return;CMB=7;P.dmgT=tm;if(src)hitDir(src);
 if(P.down>0){P.dnHp-=dm*2.2;snd('hurt');if(P.dnHp<=0){P.down=0;P.downT=0;P.hp=0;P.deathCause=cause||'gun';}return}
 if(P.ar>0){const ab=Math.min(P.ar,dm*.6);P.ar-=ab;dm-=ab}dm*=1-gearRed();P.hp-=dm;
 P.deathCause=cause||(src&&src.T?(src.ty=='bike'?'bike':'car'):'gun');
 snd('hurt');if(dm>7)snd('grunt',.7);shake=Math.max(shake,.4);const e=$('dmg');e.style.opacity=.9;setTimeout(()=>e.style.opacity=0,80);
 if(P.hp<=0&&state=='play'&&(SQUADN|0)>0)pDown(P.deathCause)}
function hm(hd){const e=$('hm');e.style.color=hd?'#f33':'#fff';e.style.opacity=1;setTimeout(()=>e.style.opacity=0,120);snd('hit')}

/* v47: small name plate above each bot's head - thin uppercase text with a soft dark edge,
   scaled to read at fight distance without covering the model */
const NLC={};
function nameLabel(txt){let mat=NLC[txt];
 if(!mat){const t_=String(txt||'').toUpperCase(),c=document.createElement('canvas'),m0=c.getContext('2d');
  m0.font='bold 27px Tahoma,Arial,sans-serif';const w=Math.min(440,Math.max(64,Math.ceil(m0.measureText(t_).width)+34));
  c.width=w;c.height=46;const x=c.getContext('2d');
  x.font='bold 27px Tahoma,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
  x.lineWidth=8;x.strokeStyle='rgba(0,0,0,.8)';x.strokeText(t_,w/2,24);
  x.fillStyle='rgba(255,242,238,.96)';x.fillText(t_,w/2,24);
  const tex=new THREE.CanvasTexture(c);tex.minFilter=THREE.LinearFilter;tex.needsUpdate=true;
  mat=NLC[txt]=new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,opacity:.95})}
 const h=0.26,w2=h*(mat.map.image.width/mat.map.image.height),s0=new THREE.Sprite(mat);
 s0.scale.set(w2,h,1);s0.position.y=2.3;return s0}
/* v59: green squad name plate - reads as a teammate from any distance and never mixes with enemy names */
const SQC={};
function squadTag(txt){let mat=SQC[txt];
 if(!mat){const t_=String(txt||''),c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');
  x.fillStyle='rgba(5,34,20,.86)';x.strokeStyle='#4ade80';x.lineWidth=5;x.beginPath();x.roundRect(4,4,248,56,16);x.fill();x.stroke();
  x.font='bold 27px Tahoma,Arial';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#eafff2';x.fillText('🛡 '+t_,128,34);
  const tex=new THREE.CanvasTexture(c);tex.minFilter=THREE.LinearFilter;tex.needsUpdate=true;
  mat=SQC[txt]=new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,opacity:.98})}
 const sp=new THREE.Sprite(mat);sp.scale.set(2.15,.54,1);sp.position.y=2.5;sp.renderOrder=5;return sp}
const LBLC={};function lootLabel(txt,color){const ck=txt+color;if(LBLC[ck]){const s0=new THREE.Sprite(LBLC[ck]);s0.scale.set(2.0,.5,1);s0.position.y=1.05;return s0}const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');
 x.fillStyle='rgba(5,12,20,.88)';x.strokeStyle=color;x.lineWidth=5;x.beginPath();x.roundRect(4,4,248,56,14);x.fill();x.stroke();
 x.font='bold 25px Tahoma,Arial';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText(txt,128,33);
 const tex=new THREE.CanvasTexture(c);const mat=new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false});
 LBLC[ck]=mat;const sp=new THREE.Sprite(mat);sp.scale.set(2.7,.68,1);sp.position.y=1.45;return sp}
function addPK(ty,x,z,wi,y0){const g=new THREE.Group();
 const colors={h:0x2ecc71,m:0xf1c40f,a:0x3498db,w:0xd4af37,i:0x00e5ff,g:0xe65b32,f:0xe05a1e,s:0xb8c4cc,v1:0x2f7fd6,v2:0x1f9d8a,v3:0x7b4fd6,e1:0x9aa3ad,e2:0x3a8f62,e3:0xd4af37,bp:0xb98b3c,ds:0xe23b2e};
 const names={h:['إسعاف +40','MEDKIT +40'],m:['ذخيرة','AMMO'],a:['درع +50','ARMOR +50'],w:['سلاح','WEAPON'],i:['وثائق','INTEL'],g:['قنابل','GRENADES'],f:['🔥 مولوتوف','🔥 MOLOTOV'],s:['قنبلة دخان','SMOKE'],v1:['🦺 سدرية ١','Vest Lv1'],v2:['🦺 سدرية ٢','Vest Lv2'],v3:['🦺 سدرية ٣','Vest Lv3'],e1:['⛑ خوذة ١','Helmet Lv1'],e2:['⛑ خوذة ٢','Helmet Lv2'],e3:['⛑ خوذة ٣','Helmet Lv3'],bp:['🎒 حقيبة','Backpack'],ds:['📣 الدروب','📣 THE DROP']};
 const idx=wi===undefined?pick([0,1,2]):wi;
 let spr=null;const p3spr=((ty=='w'||ty=='m'||ty=='g'||ty=='s')?pkSprite(ty,idx):null);if(p3spr)g.add(p3spr);
 let p3ok=0;

 if(!p3ok&&!p3spr){const primPK=()=>{if((ty=='w'||ty=='m'||ty=='g'||ty=='s')&&(spr=pkSprite(ty,idx)))g.add(spr);else if(ty=='i'){const box=new THREE.Mesh(GB,M(colors.i));box.scale.set(.8,.55,.8);box.position.y=.3;g.add(box);const glow=new THREE.Mesh(GB,MB(0x00e5ff));glow.scale.set(.18,1.1,.18);glow.position.y=.8;g.add(glow)}
 else if(ty=='g'||ty=='f'){const body=new THREE.Mesh(GD,MM(ty=='f'?0x2f7a3a:colors.g));if(ty=='f')body.scale.set(.34,.5,.34);else body.scale.set(.42,.42,.42);body.position.y=.38;g.add(body);if(ty=='f'){const cap=new THREE.Mesh(CY,MB(0xb9c4cc));cap.scale.set(.12,.14,.12);cap.position.y=.66;g.add(cap)}const pin=new THREE.Mesh(GC,MM(0xc8c8c8));pin.scale.set(.12,.28,.12);pin.position.set(.22,.65,0);g.add(pin)}
 else if(ty=='w'){const box=new THREE.Mesh(GB,M(0x4c5963));box.scale.set(.8,.45,.65);box.position.y=.25;g.add(box);const gun=new THREE.Mesh(GB,MM(W[idx].pl?0x00e5ff:0x252a30));gun.scale.set(.12,.16,1.15);gun.position.set(0,.58,0);g.add(gun)}
 else if(ty=='ds'){const body=new THREE.Mesh(GB,M(0xd62b20));body.scale.set(.28,.22,.9);body.position.y=.42;g.add(body);const bar=new THREE.Mesh(GB,MM(0x1c1c20));bar.scale.set(.2,.3,.26);bar.position.set(0,.3,.28);bar.rotation.x=-.4;g.add(bar);const tip=new THREE.Mesh(CY,MB(0xffdcd2));tip.scale.set(.09,.22,.09);tip.position.set(0,.55,-.5);tip.rotation.x=Math.PI/2;g.add(tip)}
 else if(ty=='s'){const body=new THREE.Mesh(GC,MM(0x9aa8b2));body.scale.set(.3,.5,.3);body.position.y=.32;g.add(body);const band=new THREE.Mesh(GC,MM(0x4a5a66));band.scale.set(.32,.12,.32);band.position.y=.46;g.add(band);const pin=new THREE.Mesh(GC,MM(0xd8d8d8));pin.scale.set(.1,.26,.1);pin.position.set(.16,.62,0);g.add(pin)}
 else if(ty[0]=='v'){const body=new THREE.Mesh(GB,M(colors[ty]));body.scale.set(.6,.72,.3);body.position.y=.44;g.add(body);for(const s_ of[-1,1]){const st=new THREE.Mesh(GB,MM(0xdfe6ee));st.scale.set(.1,.46,.32);st.position.set(s_*.27,.64,0);g.add(st)}const bd=new THREE.Mesh(GB,MB(0x7fe3ff));bd.scale.set(.18,.14,.05);bd.position.set(0,.54,.19);g.add(bd)}
 else if(ty[0]=='e'){const body=new THREE.Mesh(SPH,M(colors[ty]));body.scale.set(.44,.36,.44);body.position.y=.52;g.add(body);const brim=new THREE.Mesh(GB,M(colors[ty]));brim.scale.set(.54,.07,.24);brim.position.set(0,.42,.3);g.add(brim);const lens=new THREE.Mesh(GB,MB(0x2b3b4a));lens.scale.set(.3,.13,.05);lens.position.set(0,.53,.22);g.add(lens)}
 else{const box=new THREE.Mesh(GB,M(colors[ty]));box.scale.set(.72,.58,.72);box.position.y=.28;g.add(box);
  if(ty=='h'){const cross=new THREE.Mesh(GB,MB(0xffffff));cross.scale.set(.16,.5,.12);cross.position.y=.62;g.add(cross)}
  if(ty=='m'){for(let i=0;i<3;i++){const mag=new THREE.Mesh(GB,MM(0x333333));mag.scale.set(.13,.42,.18);mag.position.set((i-1)*.2,.65,0);g.add(mag)}}
  if(ty=='a'){const sh=new THREE.Mesh(GD,MM(0x9edbff));sh.scale.set(.38,.42,.16);sh.position.set(0,.67,0);g.add(sh)}}
 };primPK()}
g.add(lootLabel(names[ty][S.lang=='ar'?0:1],hx(colors[ty])));
 g.scale.setScalar(ty=='ds'?.5:.74);g.position.set(x,(y0||0)+.08,z);world.add(g);PK.push({ty,x,z,m:g,wi:idx,y0:y0||0})}

/* ===== v21: loot is never auto-collected - the hand button takes one item, death boxes open a contents panel ===== */
const ITN={h:['إسعاف +40','Medkit +40'],m:['ذخيرة','Ammo'],a:['درع +50','Armor +50'],g:['قنابل +2','Grenades +2'],s:['قنبلة دخان','Smoke grenade'],w:['سلاح','Weapon'],f:['🔥 مولوتوف +2','🔥 Molotov +2'],v1:['سدرية ١','Vest Lv1'],v2:['سدرية ٢','Vest Lv2'],v3:['سدرية ٣','Vest Lv3'],e1:['خوذة ١','Helmet Lv1'],e2:['خوذة ٢','Helmet Lv2'],e3:['خوذة ٣','Helmet Lv3'],bp:['🎒 حقيبة أكبر','Bigger backpack'],c:['عملات +120','Coins +120'],ds:['📣 الدروب','📣 THE DROP']};
function useItem(ty,wi,pos){const ar=S.lang=='ar';
 if(ty=='ds'){return summonDrop()}
 if(ty=='c'){S.coins+=120;gainXP(30);toast('📦 +120 🪙');hud();return true}
 if(ty=='bp'){if((P.bag||1)>=3){toast(ar?'أقصى حجم للحقيبة':'Backpack is already maxed');return false}P.bag=Math.min(3,(P.bag||1)+1);S.bag=P.bag;save();updateBagMesh();toast('🎒 '+(ar?'صنف الحقيبة ':'Backpack tier ')+P.bag+' · '+BAGCAP[P.bag-1]+(ar?' خانة':' slots'));hud();return true}
 if(ty=='g'){if(P.grenades>=5){toast(ar?'لا يمكن حمل أكثر من 5 قنابل':'Max 5 grenades');return false}P.grenades=Math.min(5,P.grenades+2);toast('💣 '+P.grenades+'/5');return true}
 if(ty=='s'){if(P.smoke>=5){toast(ar?'لا يمكن حمل أكثر من 5 قنابل دخان':'Max 5 smoke grenades');return false}P.smoke=Math.min(5,P.smoke+1);toast('💨 '+P.smoke+'/5');return true}
 if(ty=='f'){if(P.molo>=5){toast(ar?'لا يمكن حمل أكثر من 5 مولوتوف':'Max 5 molotovs');return false}P.molo=Math.min(5,P.molo+2);toast('🔥 '+P.molo+'/5');return true}
 if(ty=='m'){const w=cw();P.am[w].res+=W[w].m*3;toast('🧲 +'+(W[w].m*3));return true}
 if(ty=='w'){if(!P.am[wi])P.am[wi]={mag:W[wi].m,res:W[wi].m*4};
  if(P.sl.includes(wi)){P.am[wi].res+=W[wi].m*3;toast('🧲 +'+(W[wi].m*3));return true}
  const sl_=P.sl[1]<0?1:P.wi,old=P.sl[sl_];
  P.sl[sl_]=wi;syncWeapons();
  if(old>=0&&old!==wi){const q=pos||{x:P.x-Math.sin(P.yaw)*1.3,z:P.z-Math.cos(P.yaw)*1.3},oy=pos&&pos.y?pos.y:(P.y>.7?P.y:0);
   if(!P.am[old])P.am[old]={mag:W[old].m,res:W[old].m*2};addPK('w',clamp(q.x,-MAX_COORD+6,MAX_COORD-6),clamp(q.z,-MAX_COORD+6,MAX_COORD-6),old,oy>0?oy:undefined)}
  if(sl_===P.wi)setGun();toast('🔫 '+nm(W[wi]));snd('swap');return true}
 if(ty=='h'){if(P.hp>=P.mh){toast(ar?'الصحة ممتلئة':'Health is full');return false}P.hp=Math.min(P.mh,P.hp+40);toast('💚 +40');return true}
 if(ty=='a'){if(P.ar>=100){toast(ar?'الدرع ممتلئ':'Armor is full');return false}P.ar=Math.min(100,P.ar+50);toast('🛡 +50');return true}
 if(ty[0]=='v'){const lv=+ty[1];if(P.vest>=lv){toast(ar?(P.vest>lv?'لديك سدرية أقوى بالفعل':'لديك سدرية بنفس الدرجة'):'Better vest equipped');return false}const old=P.vest;P.vest=lv;P.ar=Math.min(100,P.ar+lv*15);if(old>0&&pos)addPK('v'+old,pos.x,pos.z,undefined,pos.y||undefined);toast('🦺 '+(ar?'سدرية':'Vest')+' '+lv+' (1)');return true}
 if(ty[0]=='e'){const lv=+ty[1];if(P.helm>=lv){toast(ar?(P.helm>lv?'لديك خوذة أقوى بالفعل':'لديك خوذة بنفس الدرجة'):'Better helmet equipped');return false}const old=P.helm;P.helm=lv;if(old>0&&pos)addPK('e'+old,pos.x,pos.z,undefined,pos.y||undefined);toast('⛑ '+(ar?'خوذة':'Helmet')+' '+lv+' (1)');return true}
 return false}
function usePK(p){return useItem(p.ty,p.wi,{x:p.x,z:p.z,y:p.y0||0})}
/* v34: 3-tier backpack - overview of everything carried + the loot lying next to the player */
const BAGCAP=[10,20,30];
function bagCap(){return BAGCAP[clamp(P.bag||1,1,3)-1]}
/* v36: the backpack carries at most TWO weapons (the two slots) plus gear; capacity 10 / 20 / 30 items */
function syncWeapons(){const out=[];for(const s of P.sl)if(s>=0&&!out.includes(s))out.push(s);P.wl=out;return out}
function bagUsed(){let q=0;for(const s of P.sl)if(s>=0)q++;if(P.vest)q++;if(P.helm)q++;q+=Math.ceil((P.grenades||0)/3)+Math.ceil((P.molo||0)/3)+Math.ceil((P.smoke||0)/3);return q}
function bagFull(){return bagUsed()>=bagCap()}
let BAGOPEN=0,BAGNEAR=[],BAGT=0;
function pkIcon(ty){return ty=='w'?'🔫':ty=='ds'?'📣':ty=='h'?'💚':ty=='m'?'🧲':ty=='a'?'🛡':ty=='g'?'💣':ty=='f'?'🔥':ty=='s'?'💨':ty[0]=='v'?'🦺':ty[0]=='e'?'⛑':ty=='bp'?'🎒':ty=='c'?'🪙':'📦'}
function pkName(ty,wi){return ty=='w'?nm(W[wi]):(ITN[ty]?ITN[ty][S.lang=='ar'?0:1]:ty)}
function bagNear(){const out=[];for(const p of PK){if(p.ty=='i'||(p.vl&&!p.vl.in))continue;const d=Math.hypot(p.x-P.x,p.z-P.z);if(d<9&&Math.abs(P.y-(p.y0||0))<3)out.push({p,d})}out.sort((a,b)=>a.d-b.d);return out.slice(0,8).map(o=>o.p)}
/* v36: every carried line has a 🗑 button - the player can throw away anything unwanted */
let BAGITEMS=[];
function bagDropAt(ty,wi){const q={x:P.x-Math.sin(P.yaw)*1.2,z:P.z-Math.cos(P.yaw)*1.2};
 addPK(ty,clamp(q.x,-MAX_COORD+6,MAX_COORD-6),clamp(q.z,-MAX_COORD+6,MAX_COORD-6),wi,P.y>.7?P.y:undefined)}
function bagDrop(i){
 if(state!='play')return;const it=BAGITEMS[i];if(!it)return;const ar=S.lang=='ar';
 if(it.k=='w'){const wi=it.wi,n=P.sl.filter(s=>s>=0).length;
  if(n<=1){toast(ar?'لا يمكن رمي سلاحك الأخير':'You cannot drop your last weapon');return}
  for(let s=0;s<2;s++)if(P.sl[s]===wi)P.sl[s]=-1;
  let any=P.sl[0]>=0?0:(P.sl[1]>=0?1:-1);
  if(any<0){toast(ar?'سلاحك الأخير':'Last weapon');return}
  if(P.sl[P.wi]<0)P.wi=any;
  syncWeapons();bagDropAt('w',wi);setGun();toast('🗑 '+nm(W[wi]))}
 else if(it.k=='g'){if(P.grenades<=0)return;P.grenades--;bagDropAt('g')}
 else if(it.k=='f'){if(!P.molo)return;P.molo--;bagDropAt('f')}
 else if(it.k=='s'){if(!P.smoke)return;P.smoke--;bagDropAt('s')}
 else if(it.k=='v'){if(!P.vest)return;bagDropAt('v'+P.vest);P.vest=0;toast('🗑 '+(ar?'سدرية':'Vest'))}
 else if(it.k=='h'){if(!P.helm)return;bagDropAt('e'+P.helm);P.helm=0;toast('🗑 '+(ar?'خوذة':'Helmet'))}
 else return;
 renderBag();hud();snd('clk')}
function renderBag(){
 const ar=S.lang=='ar',el=$('bag-list');if(!el)return;BAGITEMS=[];
 const dr=i=>'<button class="bag-drop" onclick="G.bagDrop('+i+')">🗑</button>';
 let h='<div class="bag-h">🎒 '+(ar?'الحقيبة':'Backpack')+' — '+(ar?'صنف':'Tier')+' '+(P.bag||1)+'/3 · '+bagUsed()+'/'+bagCap()+'</div>';
 h+='<div class="bag-h" style="border:0;padding:0 2px 4px;margin:0;font-weight:700;opacity:.9">'+(ar?'سلاحان كحد أقصى · '+'سعة ':'Max 2 weapons · capacity ')+bagCap()+(ar?' قطعة':' items')+'</div>';
 for(const wi of P.wl){const q=P.am[wi]||{mag:0,res:0};const i=BAGITEMS.push({k:'w',wi})-1;
  h+='<div class="lbox-row"><span>🔫 '+nm(W[wi])+' <small dir="ltr">'+q.mag+'/'+q.res+'</small></span><span class="bag-tag">'+(P.sl.includes(wi)?t('equipped'):'')+'</span>'+dr(i)+'</div>'}
 if(P.grenades){const i=BAGITEMS.push({k:'g'})-1;h+='<div class="lbox-row"><span>💣 '+(ar?'قنابل':'Grenades')+'</span><b>'+P.grenades+'</b>'+dr(i)+'</div>'}
 if(P.molo){const i=BAGITEMS.push({k:'f'})-1;h+='<div class="lbox-row"><span>🔥 '+(ar?'مولوتوف':'Molotov')+'</span><b>'+P.molo+'</b>'+dr(i)+'</div>'}
 if(P.smoke){const i=BAGITEMS.push({k:'s'})-1;h+='<div class="lbox-row"><span>💨 '+(ar?'دخان':'Smoke')+'</span><b>'+P.smoke+'</b>'+dr(i)+'</div>'}
 if(P.vest){const i=BAGITEMS.push({k:'v'})-1;h+='<div class="lbox-row"><span>🦺 '+(ar?'سدرية':'Vest')+' '+P.vest+'</span><b>'+Math.round((1-gearRed())*100)+'%</b>'+dr(i)+'</div>'}
 if(P.helm){const i=BAGITEMS.push({k:'h'})-1;h+='<div class="lbox-row"><span>⛑ '+(ar?'خوذة':'Helmet')+' '+P.helm+'</span>'+dr(i)+'</div>'}
 h+='<div class="lbox-row"><span>❤ '+(ar?'صحة':'Health')+'</span><b>'+Math.max(0,Math.round(P.hp))+'/'+Math.round(P.mh)+'</b></div>';
 h+='<div class="lbox-row"><span>🛡 '+(ar?'درع':'Armor')+'</span><b>'+Math.round(P.ar)+'</b></div>';
 BAGNEAR=bagNear();
 if(BAGNEAR.length){h+='<div class="bag-h">✋ '+(ar?'غنائم قريبة':'Nearby loot')+'</div>';
  BAGNEAR.forEach((p,i)=>{h+='<div class="lbox-row"><span>'+pkIcon(p.ty)+' '+pkName(p.ty,p.wi)+'</span><button onclick="G.pickNear('+i+')">'+(ar?'أخذ':'Take')+'</button></div>'})}
 else h+='<div class="lbox-f">'+(ar?'لا توجد غنائم قريبة':'No loot nearby')+'</div>';
 el.innerHTML=h;$('bag').classList.add('on');BAGOPEN=1}
function openBag(){if(state!='play')return;ainit();I.fire=0;renderBag();snd('clk')}
function closeBag(){BAGOPEN=0;const q=$('bag');if(q)q.classList.remove('on')}
function pickNear(i){const p=BAGNEAR[i];if(!p||!PK.includes(p))return;
 if(bagFull()&&p.ty!='h'&&p.ty!='a'&&p.ty!='bp'){toast(S.lang=='ar'?'الحقيبة ممتلئة':'Backpack is full');return}
 if(usePK(p)){world.remove(p.m);const k=PK.indexOf(p);if(k>=0)PK.splice(k,1);snd('pk');renderBag();hud()}}
function nearBox(){let best=null,bd=3.3;for(const b of DB){const d=Math.hypot(b.x-P.x,b.z-P.z);if(d<bd&&Math.abs((b.y||0)-P.y)<2.4){bd=d;best=b}}return best}
function dropBox(e){if(e.t!='e'||e.noBox)return;
 const items=[{ty:'m'}];if(Math.random()<.8)items.push({ty:'h'});if(Math.random()<.55)items.push({ty:'a'});if(Math.random()<.35)items.push({ty:'g'});if(Math.random()<.42)items.push({ty:'s'});if(Math.random()<.34)items.push({ty:'f'});if(Math.random()<.3)items.push({ty:'w',wi:pick([0,1,2])});if(Math.random()<.22)items.push({ty:'bp'});if(Math.random()<.55)items.push({ty:pick(['v1','v2','v3','e1','e2','e3'])});
 const g=new THREE.Group();
 {const body=new THREE.Mesh(GB,MM(0x6b4a2a));body.scale.set(1.05,.6,.75);body.position.y=.3;g.add(body)}
 const glow=new THREE.Mesh(GB,MB(0xffd24a));glow.scale.set(.9,.03,.6);glow.position.y=.77;g.add(glow);
 g.add(lootLabel(S.lang=='ar'?'🎒 صندوق غنائم':'🎒 LOOT BOX','#ffd24a'));
 if(e.name){const nl=lootLabel(botNameOf(e),'#ffffff');nl.position.y=1.55;nl.scale.set(1.8,.45,1);g.add(nl)}
 g.scale.setScalar(.82);g.position.set(e.x,(e.y||0)+.05,e.z);g.userData.nochunk=true;world.add(g);
 DB.push({x:e.x,z:e.z,y:e.y||0,m:g,items,name:e.name})}
let LBX=null;
function renderBox(){const b=LBX;if(!b)return;const ar=S.lang=='ar';let h='';
 for(let i=0;i<b.items.length;i++){const it=b.items[i],ic=it.ty=='w'?'🔫':it.ty=='h'?'💚':it.ty=='m'?'🧲':it.ty=='a'?'🛡':it.ty=='s'?'💨':it.ty=='f'?'🔥':it.ty[0]=='v'?'🦺':it.ty[0]=='e'?'⛑':it.ty=='bp'?'🎒':it.ty=='c'?'🪙':'💣',nm_=it.ty=='w'?nm(W[it.wi]):ITN[it.ty][ar?0:1];
  h+='<div class="lbox-row"><span>'+ic+' '+nm_+'</span><button onclick="G.takeBox('+i+')">'+(ar?'أخذ':'Take')+'</button></div>'}
 if(!b.items.length)h='<div class="lbox-f">'+(ar?'الصندوق فارغ':'Box is empty')+'</div>';
 $('lbox-list').innerHTML=h;$('lbox').classList.add('on')}
function openBox(b){if(!b)return;LBX=b;renderBox();snd('clk')}
function closeBox(){LBX=null;const q=$('lbox');if(q)q.classList.remove('on')}
function takeBox(i){const b=LBX;if(!b)return;const it=b.items[i];if(!it)return;if(!useItem(it.ty,it.wi,{x:b.x,z:b.z+1.4,y:b.y||0}))return;
 b.items.splice(i,1);snd('pk');if(!b.items.length){world.remove(b.m);const k=DB.indexOf(b);if(k>=0)DB.splice(k,1);closeBox();toast(S.lang=='ar'?'📦 أخذت كل ما تحتاجه':'📦 Box emptied');return}renderBox()}

function collectHealthLoot(){if(state!='play')return;let best=null,bd=5.0;
 for(const p of PK){if(p.ty!=='h'||Math.abs(P.y-(p.y0||0))>2)continue;const d=Math.hypot(p.x-P.x,p.z-P.z);if(d<bd){bd=d;best=p}}
 if(!best){toast('اقترب من الإسعاف');return}
 if(P.hp>=P.mh){toast('الصحة ممتلئة');return}
 P.hp=Math.min(P.mh,P.hp+40);world.remove(best.m);PK.splice(PK.indexOf(best),1);snd('pk');toast('💚 +40 صحة');hud()}


/* ===== v55: "عجلة الحظ الميدانية" — a wheel of fortune of my own design that appears where you land ===== */
const FWPRIZE=[['h',1,14],['a',1,12],['w',8,12],['v3',1,10],['g',2,9],['m',1,9],['f',2,8],['s',2,6],['ds',1,6],['bp',1,5],['c',250,4],['c',600,3],['r',1,1],['x',1,1]];   /* v58: new varied prize set */
let FWHEEL=null,FWHINT=0;
/* v59: “IF LUCKY” — a completely new prize wheel: a painted 14-sector gold-and-navy face on a lit steel frame,
   with a studded rim, a crowned hub and a 3D pointer. The old drum is gone. */
const FWICON={h:'💚',a:'🛡',w:'🔫',v3:'🦺',g:'💣',m:'🧲',f:'🔥',s:'💨',ds:'📣',bp:'🎒',c:'🪙',r:'✨',x:'💎'};
function wheelFaceTex(mirror){
 const _k=mirror?'fwb':'fw';if(TEX[_k])return TEX[_k];const N=FWPRIZE.length,S=1024,R=S*.46,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),cx=S/2,cy=S/2;
 x.translate(cx,cy);x.beginPath();x.arc(0,0,R+38,0,6.2832);const rimG=x.createLinearGradient(-R,-R,R,R);rimG.addColorStop(0,'#ffe89a');rimG.addColorStop(.35,'#d99a1f');rimG.addColorStop(.6,'#fff2b8');rimG.addColorStop(1,'#a86c08');x.fillStyle=rimG;x.fill();
 const step=6.2832/N;
 for(let i=0;i<N;i++){const a0=-1.5708+i*step,a1=a0+step;x.beginPath();x.moveTo(0,0);x.arc(0,0,R,a0,a1);x.closePath();x.fillStyle=i%2?'#0d2135':'#143450';x.fill();x.strokeStyle='rgba(255,213,74,.85)';x.lineWidth=3;x.stroke();
  const am=a0+step/2,tx=Math.cos(am)*R*.70,ty=Math.sin(am)*R*.70;x.save();x.translate(tx,ty);x.rotate(am+Math.PI/2);
  x.font='bold 62px Tahoma,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(FWICON[FWPRIZE[i][0]]||'🎁',0,0);
  if(FWPRIZE[i][0]=='c'){x.font='bold 24px Tahoma,Arial';x.fillStyle='#ffe89a';x.fillText('+'+FWPRIZE[i][1],0,44)}
  x.restore()}
 x.beginPath();x.arc(0,0,R-4,0,6.2832);x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=5;x.stroke();
 for(let i=0;i<28;i++){const a=i/28*6.2832;x.beginPath();x.arc(Math.cos(a)*(R+19),Math.sin(a)*(R+19),5,0,6.2832);x.fillStyle='#fff6cf';x.fill()}
 x.beginPath();x.arc(0,0,84,0,6.2832);const hg=x.createRadialGradient(-20,-20,8,0,0,84);hg.addColorStop(0,'#fff3bd');hg.addColorStop(1,'#c98a12');x.fillStyle=hg;x.fill();
 x.beginPath();x.arc(0,0,62,0,6.2832);x.fillStyle='#0a1826';x.fill();x.strokeStyle='#ffd54a';x.lineWidth=5;x.stroke();
 x.fillStyle='#ffd54a';x.font='bold 46px Tahoma,Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('IF',0,2);x.font='bold 22px Tahoma,Arial';x.fillText('LUCKY',0,34);
 const tex=new THREE.CanvasTexture(c);tex.minFilter=THREE.LinearFilter;tex.magFilter=THREE.LinearFilter;tex.generateMipmaps=false;
 /* v61: the back face uses the same artwork mirrored on X, so it never reads reversed from behind */
 if(mirror){tex.wrapS=THREE.RepeatWrapping;tex.repeat.x=-1;tex.offset.x=1}
 tex.needsUpdate=true;return TEX[_k]=tex}
function mkFieldWheel(x,z){
 const g=new THREE.Group(),bill=new THREE.Group(),dr=new THREE.Group();
 const face=new THREE.Mesh(new THREE.CircleGeometry(2.1,72),new THREE.MeshBasicMaterial({map:wheelFaceTex(false),transparent:true}));face.position.z=.17;dr.add(face);
 const face2=new THREE.Mesh(new THREE.CircleGeometry(2.1,72),new THREE.MeshBasicMaterial({map:wheelFaceTex(true),transparent:true}));face2.rotation.y=Math.PI;face2.position.z=-.19;dr.add(face2);   /* v61: mirrored artwork on the back - no reversed text */
 const back=new THREE.Mesh(new THREE.CylinderGeometry(2.12,2.12,.26,40),MM(0x0a1420));back.rotation.x=Math.PI/2;back.position.z=-.02;dr.add(back);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(2.16,.10,10,48),MB(0xffd54a));ring.position.z=.2;dr.add(ring);
 const ring2=new THREE.Mesh(new THREE.TorusGeometry(2.33,.055,8,48),MB(0xfff0b0));ring2.position.z=.18;dr.add(ring2);
 for(let i=0;i<4;i++){const a=i/4*6.2832+.3,b=new THREE.Mesh(SPH,MB(0xfff6cf));b.scale.setScalar(.11);b.position.set(Math.cos(a)*2.16,Math.sin(a)*2.16,.24);dr.add(b)}
 /* steel A-frame that holds the wheel */
 for(const s of[-1,1]){const leg=new THREE.Mesh(new THREE.CylinderGeometry(.09,.13,3.1,10),MM(0x2c3542));leg.position.set(s*2.0,1.45,0);leg.rotation.z=s*.30;g.add(leg);
  const arm=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.9,8),MM(0x3b4655));arm.rotation.z=Math.PI/2;arm.position.set(s*1.7,2.7,0);g.add(arm)}
 const axle=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.5,12),MM(0xffd54a));axle.rotation.x=Math.PI/2;axle.position.z=.05;dr.add(axle);
 dr.position.y=2.7;bill.add(dr);g.add(bill);   /* v61: the disc + pointer live in a billboard group */
 const base=new THREE.Mesh(new THREE.CylinderGeometry(1.75,2.0,.34,24),MM(0x141b26));base.position.y=.17;g.add(base);
 const trim=new THREE.Mesh(new THREE.TorusGeometry(1.78,.055,8,40),MB(0xffd54a));trim.rotation.x=Math.PI/2;trim.position.y=.35;g.add(trim);
 /* pointer with a red gem tip */
 const ptr=new THREE.Mesh(new THREE.ConeGeometry(.34,.95,4),MB(0xffd54a));ptr.position.set(0,4.95,.28);ptr.rotation.z=Math.PI;bill.add(ptr);
 const gem=new THREE.Mesh(SPH,MB(0xff3b30));gem.scale.setScalar(.17);gem.position.set(0,4.46,.34);bill.add(gem);
 /* additive glow disc + soft beam so it is visible from far away */
 const glowM=new THREE.MeshBasicMaterial({color:0xffd54a,transparent:true,opacity:.17,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending});
 const gl=new THREE.Mesh(new THREE.CircleGeometry(3.4,40),glowM);gl.rotation.x=-Math.PI/2;gl.position.y=.36;g.add(gl);
 const lb=lootLabel(S.lang=='ar'?'🎡 عجلة الحظ':'🎡 IF LUCKY','#ffd54a');lb.position.set(0,5.85,0);lb.scale.set(3.9,.9,1);g.add(lb);
 g.position.set(x,0,z);world.add(g);
 return{x,z,m:g,bill,dr,glow:glowM,gem,rot0:0,spin:0,dur:0,t:0,res:null,used:0}}
function spinFieldWheel(){
 if(!FWHEEL)return false;
 if(FWHEEL.spin>0)return false;
 if(FWHEEL.used){toast(S.lang=='ar'?'🎡 هذه العجلة استُخدمت في هذه الجولة':'🎡 This wheel is already spent this match');return false}
 FWHEEL.used=1;FWHEEL.spin=1;FWHEEL.dur=2.6;FWHEEL.t=0;FWHEEL.rot0=FWHEEL.dr.rotation.z;
 let tot=0;for(const q of FWPRIZE)tot+=q[2];let r=Math.random()*tot,k=FWPRIZE.length-1;
 for(let i=0;i<FWPRIZE.length;i++){r-=FWPRIZE[i][2];if(r<0){k=i;break}}
 FWHEEL.res=FWPRIZE[k];snd('tickhi',.7);
 toast(S.lang=='ar'?'🎡 العجلة تدور…':'🎡 The wheel is spinning…');
 return true}
function fwright(){
 const q=FWHEEL&&FWHEEL.res;if(!q)return;const ar=S.lang=='ar';
 if(q[0]=='c'){S.coins+=q[1];toast('🎡 🪙 +'+q[1]);hud()}
 else if(q[0]=='ds'){addPK('ds',FWHEEL.x+.95,FWHEEL.z+.5);toast('🎡 🔴 '+(ar?'استدعاء الدروب':'Call drop'))}
 else if(q[0]=='w'){addPK('w',FWHEEL.x+.95,FWHEEL.z+.5,Math.max(0,q[1]|0));toast('🎡 🔫 '+(ar?'سلاح':'Weapon'))}
 else if(q[0]=='v2'){addPK('v2',FWHEEL.x+.95,FWHEEL.z+.5);toast('🎡 🦺 '+(ar?'سدرية ٢':'Vest Lv2'))}
 else if(q[0]=='r'){S.coins+=300;P.ar=Math.min(100,(P.ar||0)+60);P.vest=3;toast('🎡 ✨ '+(ar?'جائزة نادرة: سدرية ٣ + 300 عملة':'Rare prize: Vest Lv3 + 300 coins'));hud();snd('star');banner(ar?'🎡 جائزة نادرة!':'🎡 RARE PRIZE!');return}
 else if(q[0]=='x'){S.coins+=800;P.ar=Math.min(100,(P.ar||0)+90);P.vest=3;P.helm=3;P.grenades=Math.min(9,P.grenades+5);addPK('w',FWHEEL.x+.95,FWHEEL.z+.5,Math.max(0,8));toast('🎡 💎 '+(ar?'جائزة أسطورية: سدرية ٣ + خوذة ٣ + 800 عملة + سلاح + 5 قنابل':'Legendary: Vest3 + Helm3 + 800 coins + weapon + 5 grenades'));hud();snd('star');banner(ar?'🎡 💎 جائزة أسطورية!':'🎡 💎 LEGENDARY!');return}
 else{addPK(q[0],FWHEEL.x+.95,FWHEEL.z+.5);toast('🎡 '+ITN[q[0]][ar?0:1])}
 snd('star');banner(ar?'🎡 جائزة العجلة!':'🎡 WHEEL PRIZE!')}
function fieldWheelTick(dt){
 if(state!='play')return;
 if(!FWHEEL){if(P.para||!P.g)return;
  let x=P.x+Math.cos(P.yaw)*11,z=P.z-Math.sin(P.yaw)*11;
  /* v59: never spawn the wheel outside the playable map or in water */
  x=clamp(x,-MAX_COORD+12,MAX_COORD-12);z=clamp(z,-MAX_COORD+12,CZ-46);
  const clear=(qx,qz)=>{if(!free(qx,qz)||inWater(qx,qz,1))return 0;for(const c of near(qx,qz)){if(c.h>1.8&&!c.off&&Math.abs(qx-c.x)<c.w/2+2.4&&Math.abs(qz-c.z)<c.d/2+2.4)return 0}return 1};
  if(!clear(x,z)){const q=rpos(clamp(P.x,-MAX_COORD+20,MAX_COORD-20),clamp(P.z,-MAX_COORD+20,CZ-60),6,18);x=q.x;z=q.z}
  FWHEEL=mkFieldWheel(x,z);return}
 /* v61: the wheel is a true billboard. It faces the camera square-on every frame, so the spiral is always a
    perfect circle (never a foreshortened oval) and the prize text is never seen through a mirrored back face. */
 {const b_=FWHEEL.bill||FWHEEL.m,ddx=cam.position.x-FWHEEL.x,ddz=cam.position.z-FWHEEL.z;
  if(ddx*ddx+ddz*ddz>1)b_.rotation.y=Math.atan2(ddx,ddz)}
 if(FWHEEL.glow)FWHEEL.glow.opacity=.14+.055*Math.sin(tm*2.6);
 if(FWHEEL.gem)FWHEEL.gem.scale.setScalar(.15+.04*Math.sin(tm*4.2));
 if(Math.hypot(FWHEEL.x-P.x,FWHEEL.z-P.z)<8&&tm>FWHINT){FWHINT=tm+30;
  toast(S.lang=='ar'?'🎡 عجلة الحظ هنا — اضغط ✋ لتدويرها':'🎡 Lucky wheel here — press ✋ to spin')}
 if(FWHEEL.spin>0){FWHEEL.t+=dt;const k=Math.min(1,FWHEEL.t/FWHEEL.dur),e=1-Math.pow(1-k,3);
  FWHEEL.dr.rotation.z=FWHEEL.rot0+e*6.2832*3.4;
  if(k>=1&&FWHEEL.spin===1){FWHEEL.spin=2;fwright()}}}

/* v54: only the ride button (wheels icon) boards or leaves a vehicle - the hand button never does */
function rideBtn(){if(state!='play')return;if(P.fly||P.para)return;if(P.veh){exitVeh();return}const nv=nearVeh();if(nv)enterVeh(nv)}
function interact(){if(state!='play')return;
 if(P.fly)return;
 if(P.down>0)return;   /* v58: a downed player cannot rescue anyone */
 if(P.para){openChute();return}
 const dn=SQ.find(s=>s.e&&s.e.down&&!s.e.dead&&Math.hypot(s.e.x-P.x,s.e.z-P.z)<3.0);
 if(dn){reviveSquad(SQ.indexOf(dn));return}
 const tower=TOWERS.find(q=>Math.hypot(q.lx-P.x,q.z-P.z)<3.2);
 if(tower){I.mx=I.mz=0;P.x=tower.lx;P.z=tower.z;P.vy=0;
   if(P.y>3){P.climbTo=0;toast('⬇ نزول')}else{P.climbTo=tower.h+.12;toast('⬆ صعود')}return}
 /* v38: bridge ladders - press the hand button to climb down (or up) safely */
 const lad=BLAD.find(q=>Math.hypot(q.x-P.x,q.z-P.z)<2.8);
 if(lad){I.mx=I.mz=0;P.x=lad.x;P.z=lad.z;P.vy=0;
   if(P.y>3.2){P.climbTo=0;P.climbLad=null;toast(S.lang=='ar'?'⬇ نزول السلّم':'⬇ Ladder down')}else{P.climbTo=4.72;P.climbLad=lad;toast(S.lang=='ar'?'⬆ صعود السلّم':'⬆ Ladder up')}return}
 const door=P.y<2.5&&HOUSES.find(q=>Math.abs(P.z-(q.front-.17))<1.7&&Math.abs(P.x-q.x)<1.15);
 if(door){door.open=!door.open;door.dir=P.z>=door.front-.17?1:-1;door.lock=tm+3;door.doorCol.off=door.open?1:0;toast(door.open?'🚪 مفتوح':'🚪 مغلق');snd('door',.7,undefined,{x:door.x,z:door.front});return}
 /* hand button: open a loot box, or pick up exactly one nearby item */
 const bx_=nearBox();if(bx_){openBox(bx_);return}
 let lp=null,ld=3.2;for(const p of PK){if(p.ty=='i')continue;const d=Math.hypot(p.x-P.x,p.z-P.z);if(d<ld&&Math.abs(P.y-(p.y0||0))<2.4){ld=d;lp=p}}
 if(lp){if(usePK(lp)){world.remove(lp.m);const k=PK.indexOf(lp);if(k>=0)PK.splice(k,1);snd('pk');dcAdd('loot',1)}return}
 // ✅ الوثائق = نقاط
 let b=null,bd=4.5;for(const p of PK){if(p.ty=='i'){const d=Math.hypot(p.x-P.x,p.z-P.z);if(d<bd){bd=d;b=p}}}
 if(b){
   world.remove(b.m);PK.splice(PK.indexOf(b),1);
   MI.k++;
   S.coins+=30;
   gainXP(15);
   snd('pk');
   toast('📄 +30 🪙  XP+15');
   hud();
   chk();
   return;
 }
 if(FWHEEL&&Math.hypot(FWHEEL.x-P.x,FWHEEL.z-P.z)<3.4){spinFieldWheel();return}
 for(const e of ES)if(e.ty=='n'&&!e.dead&&Math.hypot(e.x-P.x,e.z-P.z)<3.5){toast('💬 '+NPCL[(Math.random()*3)|0][S.lang=='ar'?0:1]);return}
 toast(t('nothing'))}

function missionFor(s){const ty=lvType(s);return{s,ty,k:0,n:lvCount(s),sp:0,t:0,done:0,wv:6}}
const aliveE=()=>{let n=0;for(let i=0;i<ES.length;i++){const e=ES[i];if(e.t=='e'&&!e.dead)n++}return n};
function objMet(){return(MI.ty=='br'&&aliveE()===0)||((MI.ty=='kill'||MI.ty=='br')&&MI.k>=MI.n)||(MI.ty=='intel'&&MI.k>=MI.n)||(MI.ty=='surv'&&MI.t>=MI.n)||(MI.ty=='boss'&&MI.k>=1)}
function mtxt(){const p=t('stage')+' '+MI.s+': ',a=aliveE();if(objMet())return p+t('o_clear')+'  👁 '+a;
 return p+(MI.ty=='kill'?t('o_kill')+' '+MI.k+'/'+MI.n:MI.ty=='intel'?t('o_int')+' '+MI.k+'/'+MI.n:MI.ty=='surv'?t('o_surv')+' '+Math.ceil(Math.max(0,MI.n-MI.t))+'s':MI.ty=='br'?t('o_br')+' '+Math.max(0,MI.n-MI.k)+' '+t('left'):t('o_boss'))+(a&&MI.ty!='br'?'  ·  👁 '+a:'')}
function chk(){if(state!='play'||MI.done)return;if(!objMet())return;const a=aliveE();
 if(a>0){if(!MI.om){MI.om=1;banner(t('o_clear'));toast('👁 '+a)}return}
 MI.done=1;setTimeout(()=>endGame(true),900)}
function gainXP(n){RSX.xp+=n;S.xp+=n;while(S.xp>=S.lvl*120){S.xp-=S.lvl*120;S.lvl++;S.coins+=S.lvl*40;toast('⬆ '+t('lvl')+' '+S.lvl+' 🪙+'+S.lvl*40);
 if(S.lvl>=3&&!S.ow.includes(2)){S.ow.push(2);toast(t('unl')+' '+nm(W[2]))}if(S.lvl>=6&&!S.ow.includes(3)){S.ow.push(3);toast(t('unl')+' '+nm(W[3]))}}}
function achk(){for(const a of ACH)if(!S.ach[a[0]]&&a[3]()){S.ach[a[0]]=1;S.coins+=a[4];toast('🏆 '+(S.lang=='ar'?a[1]:a[2])+' 🪙+'+a[4])}}
function toast(s){const d=document.createElement('div');d.textContent=s;$('tl').appendChild(d);setTimeout(()=>d.remove(),2400);if($('tl').children.length>4)$('tl').children[0].remove()}

function startGame(){FWHEEL=null;closeBag();S.sel=1;S.map=0;WARE=0;buildWorld(0);MI={s:1,ty:'br',k:0,n:50,sp:0,t:0,done:0,wv:6};RSX_reset();
 Object.assign(P,{x:0,y:0,z:30,vy:0,yaw:0,pitch:0,hp:100+10*S.up.hp,mh:100+10*S.up.hp,ar:0,vest:0,helm:0,lives:1,inv:3,veh:null,para:0,open:0,sw:0,hbT:0,st:100,rl:0,cdn:0,rec:0,wi:0,am:{},climbTo:null,grenades:0,molo:0,grenadeCD:0,smoke:0,smokeCD:0,bc:1+(S.lvl>5?1:0),swT:0,asn:0,fly:0,spdS:0,bag:clamp(S.bag||1,1,3),nHold:0,winDuck:0,wj:0,climbLad:null,name:(S.pname||'').trim()||(S.lang=='ar'?'لاعب':'Player')});   /* v52: one heart, a knife and nothing else - guns, gear, ammo, grenades and coins must be found */
 I.aim=I.crouch=I.prone=I.run=0;syncStance();
 SQUADN=(S.squadMode|0)===2?3:(S.squadMode|0)===1?1:0;DROPCALL=0;P.coin0=S.coins;
 P.wl=[10];P.am={10:{mag:1,res:0}};P.sl=[10,-1];P.wi=0;syncWeapons()
 buildPM();setGun();T.wx=0;T.wt=1e9;
 squadInit();
 brSpawn(50);driveTraffic();
 for(let i=0;i<3;i++){const q=dropSpot();addPK('ds',q.x,q.z)}   /* v58: three "الدروب" flare pistols laid out on the map */
 MAPMK.x=rnd(-260,260);MAPMK.z=rnd(-300,140);if(MKWM)MKWM.visible=false;
 zoneInit(1);
 engOff();KS.n=0;if(WARE){P.x=0;P.z=62;P.y=0;P.vy=0;P.para=0;P.open=0;P.pitch=0;PCH&&(PCH.visible=false)}else startPlane();
 state='play';show('');$('hud').classList.add('on');$('tc').classList.toggle('on',isT);applyUI();applyLay();hud();toast(mtxt());fs()}
function endGame(win){if(state!='play')return;state='end';engOff();closeBox();closeBag();ZO.on=0;if(P.veh){P.veh.occ=false;P.veh=null}if(PCH)PCH.visible=false;P.para=0;I.fire=0;I.aim=0;
 document.exitPointerLock&&document.exitPointerLock();$('hud').classList.remove('on');$('tc').classList.remove('on');$('bH').style.display='none';$('zhud').style.display='none';$('zout').style.opacity=0;$('zov').style.opacity=0;
 let stars=0;const L0=RSX.l0;
 if(win){stars=starsFor();const c=60+MI.s*20+stars*30+RSX.k*2,x=50+MI.s*20+stars*20;S.coins+=c;gainXP(x);S.done=(S.done||0)+1;if(MI.s==S.stage)S.stage=Math.min(LVMAX+1,S.stage+1);S.skill=clamp(S.skill+(P.hp>60?.1:.04),.6,1.8);S.stars=S.stars||{};S.stars[MI.s]=Math.max(S.stars[MI.s]||0,stars);dcAdd('win',1)}
 else S.skill=clamp(S.skill-.1,.6,1.8);
 dcSet('zone',RSX.ph);dcAdd('coin',Math.max(0,S.coins-RSX.c0));achk();save();snd(win?'win':'lose');showResults(win,stars,L0)}
const isFS=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
/* v41: the orientation lock only works AFTER the fullscreen request is granted, so chain it on the promise.
   Previously lock() ran in the same tick and always failed on Android Chrome. */
const lockLand=()=>{try{const o=screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape');o&&o.catch&&o.catch(()=>{})}catch(e){}};
const fs=()=>{try{const el=document.documentElement,rq=el.requestFullscreen||el.webkitRequestFullscreen;
 if(!isFS()&&rq){const q=rq.call(el,{navigationUI:'hide'});if(q&&q.then)q.then(lockLand).catch(()=>{});else lockLand()}
 else lockLand();}catch(e){}};
/* v41: portrait phones get a one-tap fullscreen + landscape entry instead of a dead "rotate" screen */
try{addEventListener('orientationchange',()=>{if(isFS())setTimeout(lockLand,350)})}catch(_){}
function toggleFS(){if(isFS()){const ex=document.exitFullscreen||document.webkitExitFullscreen;ex&&ex.call(document)}else fs()}
let fsT=0;addEventListener('pointerup',()=>{if(!edit&&!isFS()&&performance.now()-fsT>2500&&!/appassets\.local/.test(location.host)){fsT=performance.now();fs()}},true);addEventListener('keydown',e=>{if(e.code=='F11'||(e.code=='KeyH'&&state=='play'))toggleFS()});


const ss=(a,b,x)=>{const q=clamp((x-a)/(b-a),0,1);return q*q*(3-2*q)};
const cZ=new THREE.Color(0x2a6ccf),cH=new THREE.Color(),cT=new THREE.Color(),cN1=new THREE.Color(0x0f1a34),cN2=new THREE.Color(0x040816),cS1=new THREE.Color(0xff8c52),cS2=new THREE.Color(0x35487c),cW1=new THREE.Color(0x8899aa),cW2=new THREE.Color(0x9aaab8),sD=new V(),lD=new V();
const FV=new THREE.Vector3();let envRT=null,envCam=null,envSc=null,envT=0;
let envF=-1;
function updEnv(){try{if(!envRT){envRT=new THREE.WebGLCubeRenderTarget(isT?64:128,{generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});envCam=new THREE.CubeCamera(1,1000,envRT);envCam.position.set(0,0,0);envCam.updateMatrixWorld(true);envSc=new THREE.Scene();const d2=new THREE.Mesh(dome.geometry,dome.material);d2.frustumCulled=false;envSc.add(d2);envF=0}
 envRT.texture.generateMipmaps=envF==5;R.setRenderTarget(envRT,envF);R.render(envSc,envCam.children[envF]);R.setRenderTarget(null);envF++;
 if(envF>5){envF=0;sc.environment=envRT.texture;envT=14}else envT=0}catch(e){sc.environment=null;envT=1e9}}
function makeEnv(){sc.environment=null;envT=(S.q==2&&SAFE<1)?0:1e9}
function env(dt,fx_,fz_){
 /* v43: the weather is always clear - no random rain / fog, no weather tint */
 T.wt=1e9;T.wx=0;
 if(S.tm==0){T.tp=(T.tp||0)+dt/60;T.tod=.52+.19*Math.sin(T.tp)}else T.tod=[0,.42,.715][Math.min(2,S.tm)];
 const ang=(T.tod-.25)*Math.PI*2,el=Math.sin(ang),kd=ss(-.18,.28,el),tw=Math.max(0,1-Math.abs(el)/.32),wx=T.wx;
 NIGHT=ss(.04,-.22,el);
 const m=MP[S.map];
 cH.set(m.sky);if(wx==1)cH.lerp(cW1,.35);if(wx==2)cH.lerp(cW2,.55);
 cT.copy(cH).lerp(cZ,[.7,.2,.3][wx]*(S.map==1?.4:1)).multiplyScalar(.92);
 cH.lerp(cN1,1-kd);cT.lerp(cN2,1-kd);
 cH.lerp(cS1,tw*(wx==1?.3:.72));cT.lerp(cS2,tw*.5);
 if(!sc.background)sc.background=new THREE.Color(m.sky);
 if(S.q>0){if(!sc.fog)sc.fog=new THREE.Fog(0xbfd6f0,240,1100);sc.fog.color.copy(cH);sc.fog.near=S.q==2?280:180;sc.fog.far=S.q==2?1150:820}else sc.fog=null;
 sc.background.copy(cH);
 sD.set(Math.cos(ang),el,.35).normalize();
 if(el>=0)lD.copy(sD);else lD.set(-sD.x,-sD.y,sD.z);
 lD.y=Math.max(lD.y,.16);lD.normalize();
 sun.position.set(fx_+lD.x*100,lD.y*100,fz_+lD.z*100);sun.target.position.set(fx_,0,fz_);
 if(el>=0){sun.color.setRGB(1,.95-.37*tw,.88-.6*tw);sun.intensity=1.2*ss(0,.2,el)*(wx==1?.65:wx==2?.8:1)}
 else{sun.color.setRGB(.55,.66,1);sun.intensity=.42*NIGHT*(wx==1?.6:1)}
 hemi.intensity=(.36+.42*kd)*(wx==1?.85:1)*(1-.62*UG);sun.intensity*=1-.9*UG;sprTint(sun.intensity,sun.color,hemi.intensity,hemi.color);hemi.color.copy(cH).lerp(cN1.set(0xffffff),.45);cN1.set(0x0f1a34);
 hemi.groundColor.setHex(0x445566).multiplyScalar(.35+.65*kd);
 R.toneMappingExposure=1.2+NIGHT*.4;
 SKY.top.value.copy(cT);SKY.hor.value.copy(cH);SKY.sunDir.value.copy(sD);SKY.sunI.value=ss(-.12,.1,el);
 SKY.sunCol.value.setRGB(1,.88-.33*tw,.65-.35*tw);
 SKY.cov.value=S.q>0?[.38,.7,.6][wx]:0;
 if(SKY.useMap.value<.5)applySky();SKY.tm.value+=dt;{const dm=.4+.6*ss(-.1,.25,el),rn=wx==1?1:0;SKY.tint.value.setRGB((1-.06*tw)*dm*(1-.38*rn),(1-.3*tw)*dm*(1-.34*rn),(1-.52*tw)*dm*(1-.28*rn))}
 envT-=dt;if(envT<=0&&S.q==2){envT=PERFINFO.soft?30:(isT?12:6);updEnv()}
 dome.position.copy(cam.position);
 FAC.forEach(mm=>mm.emissiveIntensity=NIGHT*1.25);
 for(const q of WTS){q.offset.x+=dt*.012;q.offset.y+=dt*.007}
 if(LAMP)LAMP.color.setRGB(.5+.5*NIGHT,.45+.42*NIGHT,.3+.28*NIGHT);
 if(HALO)HALO.opacity=NIGHT*.95;
 if(stars){stars.material.opacity=NIGHT*(wx==0?1:.3);stars.position.copy(cam.position)}
 if(FL)FL.intensity=(S.q>0&&state=='play')?NIGHT*2.2:0;
   if(rain){rain.visible=false;
   if(rain.visible){rain.position.set(fx_,0,fz_);const p=rain.geometry.attributes.position.array;for(let i=0;i<1000;i+=2){const k=i*3;p[k+1]-=38*dt;p[k+4]=p[k+1]-.9;if(p[k+1]<0){p[k+1]+=25;p[k+4]=p[k+1]-.9}}rain.geometry.attributes.position.needsUpdate=true}}
 if(ag)ag.gain.value=BUF.rain?0:(wx==1?.22:0);
}

function update(dt){
 tm+=dt;S2D.camX=cam.position.x;S2D.camZ=cam.position.z;S2D.tick(dt,NIGHT,sc);lookApply(dt);{const _e=PERFINFO.dg?performance.now():0;env(dt,P.x,P.z);if(_e)PERFINFO.env+=performance.now()-_e}ambUpd(dt);adUpd(dt);ambAir(dt);ksTick(dt);zoneUpd(dt);doorsUpd(dt);ugUpd(dt);squadUpd(dt);villaUpd(dt);smokeUpd(dt);wreckUpd(dt);moloUpd(dt);if(window.__NET&&__NET.tick)__NET.tick(dt);SPU.uTime.value=tm;SPU.a2c.value=(PP&&PP.smp>0)?1:0;RSX.t+=dt;
 for(const v of MOVECARS){v.phase+=dt*v.speed*v.dir;const off=Math.sin(v.phase)*v.range;const dx=v.axis=='x'?off:0,dz=v.axis=='z'?off:0;for(const p of v.parts){p.m.position.x=p.x+dx;p.m.position.z=p.z+dz}}
 for(const v of VEH){const T_=v.traf;if(!T_||v.occ||v.hp<=0)continue;let nx=v.x,nz=v.z;if(T_.ax)nz+=T_.dir*T_.spd*dt;else nx+=T_.dir*T_.spd*dt;
  if(nx<-MAX_COORD+80||nx>MAX_COORD-80||nz<-MAX_COORD+80||nz>CZ-90){T_.dir*=-1;continue}
  if(inWater(nx,nz,3)){T_.dir*=-1;continue}
  v.x=nx;v.z=nz;v.yaw=T_.ax?(T_.dir>0?Math.PI:0):(T_.dir>0?-Math.PI/2:Math.PI/2);v.sp=T_.spd;v.m.position.set(v.x,0,v.z);v.m.rotation.y=v.yaw;
  for(const w of v.wh)w.sp.rotation.x-=T_.spd*dt/(w.r||.5)}
 const fwdSprint=!!((I.mz<-.72&&Math.abs(I.mx)<.5)||I.run||K.ShiftLeft);   /* v34: speed button removed - full forward on the stick sprints */
 const sprinting=fwdSprint&&P.st>1&&!I.aim&&!I.crouch&&!I.prone&&!P.sw&&!P.veh&&!P.para&&!P.fly;
 const stanceSpeed=I.prone?.22:I.crouch?.45:1;
 let sp=(P.rush>0?1.16:1)*(sprinting?8.8:5.8)*(I.aim?.55:1)*stanceSpeed*(1+.04*S.up.sp);
 if(P.down>0)sp=Math.min(sp,1.05);   /* v58: downed = crawl only */
 const swNow=!P.veh&&!P.para&&P.climbTo===null&&P.y<.6&&inWater(P.x,P.z);
 if(swNow!==!!P.sw){if(swNow){fx(new V(P.x,.1,P.z),14,3,4,.2,.8);fx(new V(P.x,.1,P.z),8,1,2,.5,.9,-.5);snd('splash');shake=Math.max(shake,.15)}else if(P.sw)snd('splash',.5);P.sw=swNow?1:0}
 if(P.sw)sp=(fwdSprint?3.8:2.5)*(1+.04*S.up.sp);
 /* v28: eased speed - sprint start/stop no longer jerks the camera */
 {const prev=(P.spSm===undefined?sp:P.spSm);P.spSm=prev+(sp-prev)*(1-Math.exp(-dt*(sp>prev?7.5:16)));sp=P.spSm;if(sp<.02)sp=0}
 P.st=clamp(P.st+(sprinting?-23*(1-.1*S.up.st):(P.sw&&(I.run||K.ShiftLeft))?-10:13)*dt,0,100);
 if(P.climbTo!==null){
   P.y+=(P.climbTo-P.y)*Math.min(1,dt*2.8);P.fy0=P.y;   /* v38: climbing a ladder is never counted as a fall */
   if(Math.abs(P.climbTo-P.y)<.12){P.y=P.climbTo;P.climbTo=null;
     if(P.climbFree){P.climbFree=0;P.vy=0;P.g=true;P.fy0=P.y;toast(S.lang=='ar'?'🧗 ✔':'🧗 ✔')}
     else if(P.y>3){if(P.climbLad){P.x=P.climbLad.dx;P.z=P.climbLad.dz;P.climbLad=null;toast(S.lang=='ar'?'🎯 سطح الجسر':'🎯 Bridge deck')}
      else{const tw=TOWERS.reduce((a,b)=>Math.hypot(b.lx-P.x,b.z-P.z)<Math.hypot(a.lx-P.x,a.z-P.z)?b:a);P.x=tw.x;P.z=tw.z;toast('🎯 سطح البرج')}}
     else toast('✔ الأرض')}
 }
 let ix=I.mx+((K.KeyD||K.ArrowRight)?1:0)-((K.KeyA||K.ArrowLeft)?1:0);
 let iz=I.mz+((K.KeyS||K.ArrowDown)?1:0)-((K.KeyW||K.ArrowUp)?1:0);
 const il=Math.hypot(ix,iz);if(il>1){ix/=il;iz/=il}if(il<.12)ix=iz=0;
 planeTick(dt);
 if(P.vault){vaultStep(dt)}
 else if(P.fly){flyUpd(dt)}
 else if(P.veh){vehStep(P.veh,ix,iz,dt,true)}
 else if(P.para){paraUpd(ix,iz,dt)}
 else{
  const c=Math.cos(P.yaw),s=Math.sin(P.yaw),vx=c*ix+s*iz,vz=-s*ix+c*iz;
  const mvX=vx*sp*dt,mvZ=vz*sp*dt,mvDist=Math.hypot(mvX,mvZ);
  P.spd=mvDist/dt;P.spdS=(P.spdS||0)+(P.spd-(P.spdS||0))*Math.min(1,dt*10);
     if(mvDist>.001){const n=Math.max(1,Math.ceil(mvDist/.08));for(let i=0;i<n;i++){const ex=P.x,ez=P.z;P.x+=mvX/n;P.z+=mvZ/n;collide(P,.4,P.y);
    const _gh2=groundH(P.x,P.z,P.y);if(_gh2>P.y+1.15&&P.y>_gh2-8&&P.vy<=0&&P.climbTo===null){P.x=ex;P.z=ez;P.spd=0;break}   /* v58: no walking into a hill / plateau from below */
    const _bh=bridgeH(P.x,P.z);if(_bh>P.y+.55&&P.y>_bh-2.2&&P.wj<=0){P.x=ex;P.z=ez;P.spd=0;break}   /* v55: the ramp side is a wall, not a step - no clipping into the deck */
    if(P.g&&P.vy<=0&&P.y>1.1&&P.wj<=0&&collide({x:P.x,z:P.z},.4,P.y)<P.y-.85){P.x=ex;P.z=ez;P.spd=0;break}}}   /* v40: a roof / tower platform / bridge deck has a real edge - walking off is blocked, jumping is not */
  if(P.climbTo===null)P.vy-=22*dt;else P.vy=0;
  if(I.jump&&vaultWin())I.jump=0;
  if(I.jump&&P.g&&P.climbTo===null&&!P.sw&&!P.down){
   P.wj=.7;   /* v40: this jump also unlocks the window/sill pass and the roof-edge guard */
   const cl=climbNear();
   if(cl){P.x=cl.x;P.z=cl.z;P.vy=0;P.g=false;P.climbTo=cl.top;P.climbLad=null;P.climbFree=1;snd('step',.9);toast(S.lang=='ar'?'🧗 تسلّق':'🧗 Climbing')}
   else{const lad=P.y>3.2?BLAD.find(q=>Math.hypot(q.x-P.x,q.z-P.z)<2.4):null;
   if(lad){P.x=lad.x;P.z=lad.z;P.vy=0;P.climbTo=0;P.climbLad=null;toast(S.lang=='ar'?'⬇ نزول السلّم':'⬇ Ladder down')}
   else{P.vy=8;P.g=false}}}
  I.jump=0;P.y+=P.vy*dt;
  /* v38: a long drop (jump off a roof / cliff / bridge) deploys the parachute automatically and glides you down */
  if(!P.sw&&!P.g&&P.vy<-3&&P.climbTo===null&&P.fy0!==undefined&&(P.fy0-P.y)>8&&!P.para){const y0_=P.fy0;startPara(P.x,P.z,P.y);P.pfy=y0_;P.man=1;P.vy=-6;openChute()}
  const fl=Math.max(collide(P,.4,P.y),vehFloor(P.x,P.z,P.y));
  if(P.sw){P.vy=0;P.y+=(-1.15-P.y)*Math.min(1,dt*7);P.g=true;P.fy0=-1.15;P.sf=(P.sf||0)-dt;if(P.spd>.8&&P.sf<=0){P.sf=.55;snd('swim',.7);fx(new V(P.x,.1,P.z),3,3,2,.14,.5)}}
  else if(P.y<=fl){const drop=(P.fy0===undefined?P.y:P.fy0)-fl;  /* v37: measure the true fall (to the landing surface), not the overshot below-ground frame */
   /* v37: gradual fall damage everywhere; instant death only from bridge-deck height (~4.6 m).
      The 3.2 m blanket rule killed players on ordinary terrain/hills. */
   if(drop>=4.6){toast(S.lang=='ar'?'💥 سقطت من ارتفاع مميت':'💥 Fatal fall');hurt(9999,{x:P.x,z:P.z},'fall')}
   else if(drop>2.1){hurt((drop-2.1)*40,{x:P.x,z:P.z})}  /* v37: 40/hp per m above 2.1 m - a 4.5 m fall hurts badly but survives; 4.6 m (bridge deck) is the lethal line */if(P.y<fl-.06)P.y+=(fl-P.y)*Math.min(1,dt*22);else P.y=fl;P.vy=0;P.g=true;P.fy0=P.y}
  /* v42: while a ladder climb is active the climb itself owns P.y - the ground snap used to drag the player
     straight back to the floor on the first frame, so the ladder never lifted anyone. */
  else if(P.climbTo===null&&P.g&&P.y-fl<.95){P.y=fl;P.vy=0;P.fy0=P.y}
  else P.g=false}
 {const _vc=PERFINFO.dg?performance.now():0;for(let _vi=VEH.length-1;_vi>=0;_vi--){const v=VEH[_vi];if(v!==P.veh&&!v.traf)vehStep(v,0,0,dt,false)}vehCollideAll();if(_vc)PERFINFO.veh+=performance.now()-_vc}
 fieldWheelTick(dt);S._distT=(S._distT||0)+P.spd*dt;if(S._distT>1){const _dn=Math.floor(S._distT);S._distT-=_dn;dcAdd('dist',_dn)}S._survT=(S._survT||0)+dt;if(S._survT>=1){S._survT=0;dcAdd('surv',1);if(MI.done||state!='play')S._survT=0}bob+=P.spd*dt*1.8;P.cdn-=dt;if(P.winDuck>0)P.winDuck-=dt;if(P.wj>0)P.wj-=dt;P.rec=Math.max(0,P.rec-dt*.25);
 P.grenadeCD=Math.max(0,P.grenadeCD-dt);P.smokeCD=Math.max(0,P.smokeCD-dt);
 if(P.nHold>0){P.nHold+=dt;nadeArc()}
 if(P.rl>0){P.rl-=dt;if(P.rl<=0){const w=cw(),a=P.am[w],n=Math.min(W[w].m-a.mag,a.res);a.mag+=n;a.res-=n;hud()}}
 if(I.fire&&P.rl<=0&&P.cdn<=0&&!P.fly&&!P.down){fire();if(!W[cw()].a)I.fire=0}   /* v29: fire while parachuting or driving */
 for(let i=ES.length-1;i>=0;i--){const e=ES[i];
  if(e.dead){if(e.ch){world.remove(e.ch);e.ch=null}e.dt-=dt;e.m.rotation.x=-Math.min(1,(1.2-e.dt)*3)*1.5;if(e.m.userData.v2d&&e.m.userData.spr){e.m.userData.spr.material.rotation=e.m.rotation.x;e.m.userData.spr.position.y=Math.max(.2,e.m.userData.spr.position.y-dt*1.2)}if(e.dt<=0){world.remove(e.m);ES.splice(i,1)}continue}
    if(e.t=='e'&&!e.para){const dd_=(e.x-P.x)*(e.x-P.x)+(e.z-P.z)*(e.z-P.z);if(dd_>19600){if(!e.sl){e.sl=1;world.remove(e.m)}continue}if(e.sl&&dd_<14400){e.sl=0;world.add(e.m)}if(e.sl)continue}if(e.t=='e')e.m.visible=e.para||((e.x-P.x)*(e.x-P.x)+(e.z-P.z)*(e.z-P.z))<8100;
  if(e.t=='e'&&!e.veh&&!e.para){const _d2=(e.x-P.x)*(e.x-P.x)+(e.z-P.z)*(e.z-P.z);
   if(_d2>10000){e.aiAcc=(e.aiAcc||0)+dt;if(e.aiAcc<.5){e.m.position.set(e.x,e.y||0,e.z);continue}e.aiAcc=0}
   else if(_d2>3025){e.aiAcc=(e.aiAcc||0)+dt;if(e.aiAcc<.16){e.m.position.set(e.x,e.y||0,e.z);continue}e.aiAcc=0}}
  if(e.ride){const rv=e.ride;e.x=rv.x;e.z=rv.z;e.y=rv.y||0;continue}
  if(e.sqh){e.m.position.set(e.x,e.y||0,e.z);continue}
  {const _a=PERFINFO.dg?performance.now():0;ai(e,dt);if(_a){PERFINFO.ai+=performance.now()-_a;PERFINFO.aiN++}}e.m.position.set(e.x,e.y||0,e.z);{let dd=e.face-e.vf;dd=Math.atan2(Math.sin(dd),Math.cos(dd));const mr=(e.ty=='r'?7:4.6)*dt;if(dd>mr)dd=mr;else if(dd<-mr)dd=-mr;e.face=e.vf+dd;e.vf+=dd*Math.min(1,dt*(e.tg?11:7));e.m.rotation.y=e.vf}if((e.x-P.x)*(e.x-P.x)+(e.z-P.z)*(e.z-P.z)<4900)anim(e.m,e.spd,dt)}
 const alive=ES.filter(e=>e.t=='e'&&!e.dead&&!e.sl&&Math.abs(e.x-P.x)<120&&Math.abs(e.z-P.z)<120).length;
 if(MI.ty=='kill'&&MI.sp<MI.n&&alive<7){const n=Math.min(3,MI.n-MI.sp);spawnG(n);MI.sp+=n}
 if(MI.ty=='surv'&&!P.para){MI.t+=dt;MI.wv-=dt;if(MI.wv<=0&&alive<14&&MI.t<MI.n){MI.wv=10;spawnG(3+(MI.s>>1))}chk()}
 let nearHealth=false,lootNear=null,lbD=2.6;
 for(let i=PK.length-1;i>=0;i--){const p=PK[i];p.m.rotation.y+=dt*2;p.m.position.y=(p.y0||0)+.08+Math.sin(tm*3+i)*.06;p.m.visible=(p.ty=='i'||((p.x-P.x)*(p.x-P.x)+(p.z-P.z)*(p.z-P.z))<7200)&&(!p.vl||p.vl.in);if(p.ty=='i')continue;
  const pd=Math.hypot(p.x-P.x,p.z-P.z);
  if(p.ty=='h'&&pd<5.0&&P.hp<P.mh&&Math.abs(P.y-(p.y0||0))<2)nearHealth=true;
  if(pd<lbD&&Math.abs(P.y-(p.y0||0))<2){lbD=pd;lootNear=p}}
 P.lootHint=lootNear?('✋ '+(S.lang=='ar'?'التقط: ':'Pick up: ')+ITN[lootNear.ty][S.lang=='ar'?0:1]):'';
 /* v42: no auto-pickup - every ground drop, death box and supply crate has to be checked by the hand button
    (or the backpack panel) before it goes into the inventory. */
 if(BAGOPEN){BAGT-=dt;if(BAGT<=0){BAGT=.7;renderBag()}}
 if(!P.veh&&!P.para){const nb_=nearBox();if(nb_)P.lootHint='✋ '+(S.lang=='ar'?'افتح صندوق الغنائم':'Open loot box')}
 if(LBX&&Math.hypot(LBX.x-P.x,LBX.z-P.z)>4.5)closeBox();
 if(MKWM&&Math.hypot(P.x-MAPMK.x,P.z-MAPMK.z)<5&&state=='play')MKWM.visible=false;
 for(const q of DB)if(q.m){q.m.rotation.y+=dt*.8;q.m.position.y=q.y+.05+Math.sin(tm*2.4+q.x)*.05}
 $('bH').style.display=nearHealth?'flex':'none';
 for(let i=PGR.length-1;i>=0;i--){const g=PGR[i];g.t-=dt;g.vy-=9.8*dt;g.x+=g.vx*dt;g.z+=g.vz*dt;g.m.position.set(g.x,Math.max(.25,g.m.position.y+g.vy*dt),g.z);if(g.m.position.y<=.3){g.m.position.y=.3;g.vy=Math.abs(g.vy)*.28;g.vx*=.78;g.vz*=.78}g.m.rotation.x+=dt*7;g.m.rotation.z+=dt*5;
  if(g.t<=0){world.remove(g.m);PGR.splice(i,1);if(g.sm){smokeAt(g.x,g.z);continue}const pos=new V(g.x,.8,g.z);fx(pos,24,0,8,.3,.8);fx(pos,12,1,5,.22,1);bl(pos);snd('boom',1,undefined,{x:g.x,z:g.z});
    for(const o of ES)if((o.t=='e'||o.t=='a')&&!o.dead){const d=Math.hypot(o.x-g.x,o.z-g.z);if(d<7)dmgE(o,95*(1-d/7),false,P,'grenade')}
    const d=Math.hypot(P.x-g.x,P.z-g.z);if(d<6)hurt(160*(1-d/6)+12,{x:g.x,z:g.z},'grenade');
    for(const v of VEH)if(v!==P.veh&&v.hp>0){const dv=Math.hypot(v.x-g.x,v.z-g.z);if(dv<6)vehDmg(v,120*(1-dv/6))}}}
 for(let i=GR.length-1;i>=0;i--){const g=GR[i];g.t-=dt;g.m.visible=((g.t*6)|0)%2==0;
  if(g.t<=0){world.remove(g.m);GR.splice(i,1);const p=new V(g.x,.8,g.z),dp=Math.hypot(P.x-g.x,P.z-g.z);fx(p,22,0,8,.28,.7);fx(p,10,1,5,.2,.9);fx(p,6,1,2,.7,2,-1.5);bl(p);snd('boom',1,undefined,{x:g.x,z:g.z});
    if(dp<6)hurt(150*(1-dp/6)+8,{x:g.x,z:g.z},'grenade');
    for(const v of VEH)if(v!==P.veh&&v.hp>0){const dv=Math.hypot(v.x-g.x,v.z-g.z);if(dv<6)vehDmg(v,120*(1-dv/6))}
    for(const o of ES)if(o.t=='a'&&!o.dead&&Math.hypot(o.x-g.x,o.z-g.z)<5.5)dmgE(o,45,false,null)}}
 for(const f of FX){if(f.l>0){f.l-=dt;if(f.l>0){f.m.position.addScaledVector(f.v,dt);f.v.y-=f.g*dt;const k=f.l/f.l0;f.m.material.opacity=Math.min(1,k*1.7);f.m.scale.setScalar(f.s0*(1+(1-k)*FXG[f.ci]));if(f.ci==1)f.v.multiplyScalar(1-dt*1.6)}else f.m.visible=false}}
 if(BL&&BL.intensity>0)BL.intensity=Math.max(0,BL.intensity-dt*18);shake=Math.max(0,shake-dt*4.2);
 for(const q of TR)if(q.t>0){q.t-=dt;if(q.t<=0)q.l.visible=false}
 if(P.hp<=0&&!(P.down>0)){if(state=='play'&&(SQUADN|0)>0&&!P.para&&!P.veh){pDown(P.deathCause)}else{S.coins=Math.min(S.coins,P.coin0||0);if(P.lives>1)respawnP();else{P.lives=0;hud();endGame(false);return}}}
 if(P.down>0){P.downT-=dt;I.fire=0;I.aim=0;P.hp=0;P.spd=0;if(P.downT<=0||P.dnHp<=0){P.down=0;P.lives=0;P.hp=0;hud();endGame(false);return}}
 hudT-=dt;if(hudT<=0){hudT=.22;discover();aimNear();hud();minimap()}
 aimbot(dt);assistPull(dt);camUp(dt);
}

function camUp(dt){
 if(P.fly&&PLANE){const cx=PLANE.x-PLANE.dx*48,cz=PLANE.z-PLANE.dz*48;cam.position.set(cx,PLANE.y+24,cz);cam.lookAt(PLANE.x,PLANE.y+2,PLANE.z);if(Math.abs(cam.fov-66)>.3){cam.fov+=(66-cam.fov)*Math.min(1,dt*6);cam.updateProjectionMatrix()}P.mesh.visible=false;gunG.visible=false;if(PCH)PCH.visible=false;$('scope').style.display='none';return}
 const stanceHeight=P.sw?1.3:I.prone?.48:I.crouch?1.02:1.65;
 const eyeT=P.y+stanceHeight;if(CAMY===null||Math.abs(eyeT-CAMY)>4.5)CAMY=eyeT;else CAMY+=(eyeT-CAMY)*(1-Math.exp(-dt*(P.para?50:18)));const eyeY=CAMY;
 const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);
 const rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw);
 const w=W[cw()],zmS=Math.max(1,w.zm||2),scoped=zmS>=6;
 /* v52: inside a house / tower the camera comes in close so it never pushes through a wall */
 let indoor=0;{const ns_=near(P.x,P.z);for(const c of ns_){if(c.b!==undefined||c.h<2.4||c.off||c.po)continue;if(Math.abs(P.x-c.x)<c.w/2-.25&&Math.abs(P.z-c.z)<c.d/2-.25){indoor=1;break}}}
 const inV=!!P.veh;let useTPP=(tps&&!(I.aim&&scoped))||inV||!!P.para,rfp=clamp(((P.spdS||P.spd)-5.2)/3.0,0,1),mvp=P.spd>.35?1:0;
 if(CYAW===null){CYAW=P.yaw;CPIT=P.pitch}else{let sdy=P.yaw-CYAW;sdy=Math.atan2(Math.sin(sdy),Math.cos(sdy));const ck=1-Math.exp(-dt*24);CYAW+=sdy*ck;CPIT+=(P.pitch-CPIT)*ck}
 cam.rotation.set(CPIT+P.rec*(I.prone?.35:I.crouch?.65:1),CYAW,0);
 if(useTPP){
   const backDist=inV?(P.veh.ty=='horse'?6.2:7.8):indoor?2.1:I.aim?2.6:I.prone?2.6:3.9;
   const sideDist=inV?0:I.aim?.6:.45;
   const upOff=inV?(P.veh.ty=='horse'?2.1:1.35):I.aim?.7:I.prone?.55:.75;
   const bobY=0;
   {const tx=P.x-fx*backDist+rx*sideDist,ty=eyeY+upOff+bobY,tz=P.z-fz*backDist+rz*sideDist,ox=P.x,oy=eyeY+.15,oz=P.z,ddx=tx-ox,ddy=ty-oy,ddz=tz-oz,len=Math.hypot(ddx,ddy,ddz)||1,dn=new V(ddx/len,ddy/len,ddz/len);
    let bt=len;const og={x:ox,y:oy,z:oz};for(const c of boxesAlong(ox,oz,tx,tz)){if(c.tower||c.off||c.po||(c.h<2.4&&c.b===undefined))continue;const t_=rbox(og,dn,c);if(t_>.05&&t_<bt)bt=t_-.35}
    bt=Math.max(indoor?.55:I.aim?.85:.8,bt);
    if(!CDIST||Math.abs(CDIST-len)<.01)CDIST=bt;else CDIST+=(bt-CDIST)*(1-Math.exp(-dt*(bt<CDIST?26:6)));
    CDIST=Math.min(CDIST,len+.2);
    cam.position.set(ox+dn.x*CDIST,oy+dn.y*CDIST,oz+dn.z*CDIST)
    if(!inV&&CDIST<2.5){useTPP=false;cam.position.set(P.x+rx*.14,eyeY,P.z+rz*.14);cam.rotation.set(CPIT+P.rec*(I.prone?.35:I.crouch?.65:1),CYAW,0)}}
   cam.rotation.set(CPIT+P.rec+(inV?-.14:0),CYAW,0);
 }else{
   const sideOff=I.aim?.13:0;
   const camBob=0,sw_=sideOff;
   {const ksm=1-Math.exp(-dt*30);if(SCAMX===null||Math.abs(SCAMX-P.x)>1.5)SCAMX=P.x+rx*sw_;else SCAMX+=(P.x+rx*sw_-SCAMX)*ksm;if(SCAMZ===null||Math.abs(SCAMZ-P.z)>1.5)SCAMZ=P.z+rz*sw_;else SCAMZ+=(P.z+rz*sw_-SCAMZ)*ksm;cam.position.set(SCAMX,eyeY+camBob,SCAMZ);}
 }
 /* v35: a boat under a raised bridge must keep its low camera - the terrain clamp used to shove the
    camera up onto the deck (it read bridgeH as ground) and the boat "hit" the bridge. */
 if(!(P.veh&&P.veh.T&&P.veh.T.boat)){const gy_=groundH(cam.position.x,cam.position.z,cam.position.y)+.3;if(cam.position.y<gy_)cam.position.y=gy_}
 /* v61: a softer, slower shake - the old fast wobble read as the screen "vibrating" */
 if(shake>0){const sk=shake*shake*.9+shake*.1;cam.rotation.x+=Math.sin(tm*31+1)*sk*.011;cam.rotation.y+=Math.sin(tm*23+2)*sk*.011;cam.position.y+=Math.sin(tm*37)*sk*.014}
 {const rt=useTPP?0:-I.mx*.012;CROLL+=(rt-CROLL)*(1-Math.exp(-dt*10));cam.rotation.z=CROLL}
 if(I.aim&&scoped){cam.rotation.x+=Math.sin(tm*1.3)*.0016;cam.rotation.y+=Math.cos(tm*1.7)*.0016}
 const tf=inV?75+Math.min(14,Math.abs(P.veh.sp)*.45):I.aim?(useTPP?58:Math.max(9.5,75/zmS)):75+rfp*8+(P.para&&!P.open?18:0);   /* v34: driving keeps one zoom level (no aim-FOV snap) */
 if(Math.abs(cam.fov-tf)>.3){cam.fov+=(tf-cam.fov)*Math.min(1,dt*12);cam.updateProjectionMatrix()}
 $('scope').style.display=I.aim&&scoped&&!P.veh&&!useTPP?'block':'none';if(ZMS!==!!I.aim){ZMS=!!I.aim;document.body.classList.toggle('zm',ZMS)}
 /* v33: the first-person gun is a camera child; in the third-person driving view it floated behind the car.
    Hide it whenever the player is seated in any vehicle (car, bike, horse, boat) - firing still works. */
 gunG.visible=!P.fly&&!inV&&((!useTPP&&!(I.aim&&scoped))||!!P.para);
 kick=Math.max(0,kick-dt*8);
 const gs_=I.aim?0:1;gunG.position.set((I.aim?0:.2)+Math.sin(bob)*.012*mvp*gs_,(I.aim?-.14:-.2)+Math.sin(bob*2)*.008*mvp*gs_-rfp*.05*gs_-Math.pow(P.swT/.4,2)*.5,-.4+kick*.06);
 gunG.rotation.x=(P.rl>0?-.6:-rfp*.2*gs_)+P.swT*1.5;gunG.rotation.y=rfp*.3*gs_;gunG.rotation.z=Math.sin(bob)*.02*mvp*gs_;
 if(flash){flT-=dt;flash.visible=flT>0;muz.intensity=flT>0&&S.q>0?2.5:0}
 const rideVis=inV&&!!P.veh&&(P.veh.ty=='bike'||(P.veh.T&&P.veh.T.boat));
 P.mesh.visible=useTPP&&(!inV||rideVis);if(PCH&&PCH.visible){PCH.position.set(P.x,P.y,P.z);PCH.rotation.y=P.yaw;PCH.rotation.z=Math.sin(tm*1.3)*.04;PCH.scale.setScalar(.2+.8*Math.min(1,(P.ot||0)/.7))}P.mesh.userData.swim=P.sw?1:0;
 if(rideVis){const v=P.veh;P.mesh.position.set(v.x,(v.y||0)+(v.ty=='bike'?.02:.15),v.z);P.mesh.rotation.y=v.yaw+Math.PI}
 else{P.mesh.position.set(P.x,P.y+(I.prone?.16:0),P.z);P.mesh.rotation.y=P.yaw+Math.PI}
 P.mesh.scale.set(1,1,1);
 P.mesh.rotation.x+=((I.prone?Math.PI*.5:0)-P.mesh.rotation.x)*Math.min(1,dt*9);P.mesh.rotation.z*=Math.max(0,1-dt*9);
 anim(P.mesh,rideVis?0:(P.spdS||0)*(I.prone?.55:1),dt);
 poseBody(P.mesh,dt,inV);
 {const fl=$('flare');if(fl){if(S.q>0&&sD.y>.12){FV.copy(sD).multiplyScalar(300).add(cam.position).project(cam);
   if(FV.z<1){const d=Math.hypot(FV.x,FV.y);fl.style.opacity=(clamp(1.2-d*.6,0,1)*[.95,.18,.35][T.wx]).toFixed(2);fl.style.transform='translate('+((FV.x*.5+.5)*VW()).toFixed(0)+'px,'+((-FV.y*.5+.5)*VH()).toFixed(0)+'px) scale('+(1+(1-clamp(d,0,1))*.5).toFixed(2)+')'}else fl.style.opacity=0}else fl.style.opacity=0}}
}

function hud(){const w=cw(),a=P.am[w]||{mag:1,res:0};gearKnives(P.mesh,P.vest,P.helm);{const bn=$('bBagN');if(bn)bn.textContent=bagUsed()+'/'+bagCap()}
 $('hf').style.width=Math.max(0,P.hp/P.mh*100)+'%';
 $('af').style.width=P.ar+'%';
 $('xf').style.width=S.xp/(S.lvl*120)*100+'%';
 $('sf').style.width=P.st+'%';
 $('am').innerHTML=wIc(w,'ai')+'<span>'+nm(W[w])+'</span> '+(W[w].melee?'<b>∞</b>':'<b>'+a.mag+'</b> / '+a.res)+(P.rl>0?' ⟳':'')+'  '+(icoI('grenade','gi')||'💣')+' '+P.grenades+'  🔥 '+P.molo+'  📦 '+P.bc+(P.veh&&!P.veh.T.horse&&!P.veh.T.boat?'  ⛽ '+Math.round(P.veh.fuel===undefined?100:P.veh.fuel)+'%':'')+(P.vest?'  🦺'+P.vest:'')+(P.helm?'  ⛑'+P.helm:'');
 for(let i=0;i<2;i++){const el=$('s'+i),wi=P.sl[i];if(wi>=0){const q=P.am[wi];el.style.display='flex';el.innerHTML='<b>'+(i+1)+'</b>'+wIc(wi,'si')+'<span>'+nm(W[wi])+'</span><i>'+(W[wi].melee?'∞':q.mag+'/'+q.res)+'</i>';el.classList.toggle('on',P.wi===i)}else el.style.display='none'}
 $('cr').classList.toggle('as',!!P.asn);$('bA').classList.toggle('on',!!I.aim);
 $('co').textContent='🪙 '+S.coins;{const jl=$('bJl');if(jl)jl.textContent=P.fly?(S.lang=='ar'?'هبوط':'DROP'):'';const bj=$('bJ');if(bj)bj.classList.toggle('land',!!P.fly)}
 $('lv').textContent=t('lvl')+' '+S.lvl;$('low').style.opacity=P.hp<35&&P.hp>0?(.45+.35*Math.sin(tm*7)):0;$('cr').style.setProperty('--sp',(5+Math.min(14,P.spd*1.1)+P.rec*70+(I.aim?-3:0))+'px');
 $('ms').textContent=mtxt();hudX()}


/* ===== v9: render-health watchdog + static-mesh batching =====
   Some phone GPUs/WebViews silently fail to compile the lit (PBR) shaders: sprites/sky still draw but ground, houses and every
   lit mesh disappear.  The watchdog reads back a few pixels of the ground area right after rendering (and checks every shader
   program's link status); if the world is blank it steps down: 1) lite lighting / no culling / no cube env, 2) Lambert materials,
   3) unlit Basic materials.  The level that works is remembered (S.sf). */
const BADP=new Set();let SAFE=S.sf|0,bdN=0,bdT=3,bdOK=0,FB=0,CVT=0,MSGD=0;const SAFEM=new Map(),DUMMYL={intensity:0};
function cvMat(m,kind){
 if(!m||m._k===kind)return m;
 if(!(m.isMeshStandardMaterial||m.isMeshPhysicalMaterial||(kind=='basic'&&m.isMeshLambertMaterial)))return m;
 const key=m.uuid+kind;let r=SAFEM.get(key);if(r)return r;
 const o={color:m.color?m.color.clone():new THREE.Color(0xffffff),map:m.map||null,transparent:m.transparent,opacity:m.opacity,side:m.side,depthWrite:m.depthWrite,vertexColors:!!m.vertexColors};
 if(kind=='basic'){o.color.multiplyScalar(.9);r=new THREE.MeshBasicMaterial(o)}
 else{o.emissive=m.emissive?m.emissive.clone():new THREE.Color(0);o.emissiveMap=m.emissiveMap||null;o.emissiveIntensity=m.emissiveIntensity===undefined?1:m.emissiveIntensity;r=new THREE.MeshLambertMaterial(o)}
 r._k=kind;SAFEM.set(key,r);return r}
function convAll(kind){sc.traverse(o=>{if(!(o.isMesh||o.isInstancedMesh)||!o.material)return;
 if(Array.isArray(o.material)){let ch=0;const a=o.material.map(q=>{const n=cvMat(q,kind);if(n!==q)ch=1;return n});if(ch)o.material=a}
 else{const n=cvMat(o.material,kind);if(n!==o.material)o.material=n}})}
function safeApply(lv){
 if(lv>=1){PPF=1;ppOff();if(CHM){for(const c of CHM){c.v=true;for(const o of c.o)o.visible=true}}sc.environment=null;envT=1e9;
  if(BL){sc.remove(BL);BL=null}if(muz&&muz.parent)muz.parent.remove(muz);muz=DUMMYL;if(R)R.shadowMap.type=THREE.PCFShadowMap}
 if(lv>=2){S.q=Math.min(S.q,1);applyQ();convAll('lambert')}
 if(lv>=3){S.q=0;applyQ();R.shadowMap.enabled=false;sun.castShadow=false;convAll('basic')}
 sc.traverse(o=>{if(o.material){for(const m of[].concat(o.material))m.needsUpdate=true}})}
function safeStep(why){progFail(true);SAFE++;S.sf=SAFE;try{save()}catch(e){}bdT=3;bdN=0;bdOK=0;safeApply(SAFE);
 console.warn('[safe-mode] level',SAFE,why||'');toast(S.lang=='ar'?'⚙ تم ضبط الرسوميات تلقائيًا ('+SAFE+')':'⚙ Graphics auto-adjusted ('+SAFE+')')}
function progFail(mark){let bad=false;try{const gl=R.getContext(),ps=R.info.programs||[];for(const p of ps){if(BADP.has(p))continue;if((p.diagnostics&&p.diagnostics.runnable===false)||(p.program&&!gl.getProgramParameter(p.program,gl.LINK_STATUS))){bad=true;if(mark)BADP.add(p)}}}catch(e){}return bad}
function blankCheck(){
 if(FB)return true;
 try{const gl=R.getContext();if(!gl||gl.isContextLost()||cam.rotation.x>.2)return false;
  const W_=gl.drawingBufferWidth,H_=gl.drawingBufferHeight,hr=SKY.hor.value,tr=hr.r*255,tg=hr.g*255,tb=hr.b*255,px=new Uint8Array(4);let n=0;
  for(const fy of[.08,.18,.28])for(const fx of[.18,.5,.82]){gl.readPixels(Math.floor(W_*fx),Math.floor(H_*fy),1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);if(Math.abs(px[0]-tr)<28&&Math.abs(px[1]-tg)<28&&Math.abs(px[2]-tb)<28)n++}
  return n>=8}catch(e){return false}}
function wdog(rdt){
 if(SAFE>=2){CVT-=rdt;if(CVT<=0){CVT=.8;convAll(SAFE>=3?'basic':'lambert')}}
 if(state!='play'&&state!='menu'){bdN=0;return}
 bdT-=rdt;if(bdT>0)return;bdT=1.6;
 if(SAFE>=3&&!FB){if(S.sf!==3){S.sf=3}return}
 const pf=progFail(),bl=pf||blankCheck();
 if(bl){bdN+=pf?2:1;bdOK=0;if(bdN>=2){if(SAFE>=3){if(!MSGD){MSGD=1;toast(S.lang=='ar'?'⚠ بطاقة الرسوميات لا تدعم اللعبة':'⚠ GPU not supported')}bdN=0}else safeStep(pf?'shader link failure':'blank world')}}
 else{bdN=0;bdOK++;if(bdOK==4&&SAFE>0){S.sf=SAFE;try{save()}catch(e){}}}}
/* ---- merge static scenery into one mesh per (50 m chunk x material): thousands of draw calls -> hundreds ---- */
function mergeStatic(){
 const groups=new Map();
 for(const o of world.children){
  if(!o.isMesh||o.isInstancedMesh||(o.userData&&(o.userData.nochunk||o.userData.dyn))||Array.isArray(o.material)||o.children.length)continue;
  const g=o.geometry;if(!g||g.type=='PlaneGeometry'||!g.attributes.position||!g.attributes.normal||!g.attributes.uv)continue;
  const s=o.scale;if(Math.max(s.x,s.y,s.z)>45)continue;
  const kx=Math.floor(o.position.x/50),kz=Math.floor(o.position.z/50),k=(kx*4096+kz)+'|'+o.material.uuid+(o.castShadow?'c':'')+(o.receiveShadow?'r':'')+((o.geometry.attributes.color)?'v':'');
  let e=groups.get(k);if(!e){e={mat:o.material,cx:kx*50+25,cz:kz*50+25,cs:!!o.castShadow,rs:!!o.receiveShadow,list:[]};groups.set(k,e)}e.list.push(o)}
 const v=new V(),n3=new THREE.Matrix3();let merged=0;
 for(const e of groups.values()){if(e.list.length<2)continue;
  let nv=0,ni=0;for(const o of e.list){const g=o.geometry;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}
  const Pp=new Float32Array(nv*3),Nn=new Float32Array(nv*3),Uu=new Float32Array(nv*2),Ii=new Uint32Array(ni),Cc=new Float32Array(nv*3);let vo=0,io=0,anyCol=false;
  for(const o of e.list){o.updateMatrix();const m=o.matrix,g=o.geometry,pa=g.attributes.position,na=g.attributes.normal,ua=g.attributes.uv,c=pa.count;n3.getNormalMatrix(m);
   for(let i=0;i<c;i++){v.fromBufferAttribute(pa,i).applyMatrix4(m);let j=(vo+i)*3;Pp[j]=v.x-e.cx;Pp[j+1]=v.y;Pp[j+2]=v.z-e.cz;
    v.fromBufferAttribute(na,i).applyMatrix3(n3).normalize();Nn[j]=v.x;Nn[j+1]=v.y;Nn[j+2]=v.z;Uu[(vo+i)*2]=ua.getX(i);Uu[(vo+i)*2+1]=ua.getY(i)}
   if(g.index){const ix=g.index,ic=ix.count;for(let i=0;i<ic;i++)Ii[io+i]=ix.getX(i)+vo;io+=ic}else{for(let i=0;i<c;i++)Ii[io+i]=vo+i;io+=c}
   const ca=g.attributes.color;if(ca){anyCol=true;for(let i=0;i<c;i++){Cc[(vo+i)*3]=ca.getX(i);Cc[(vo+i)*3+1]=ca.getY(i);Cc[(vo+i)*3+2]=ca.getZ(i)}}else{for(let i=0;i<c;i++){Cc[(vo+i)*3]=1;Cc[(vo+i)*3+1]=1;Cc[(vo+i)*3+2]=1}}
   vo+=c;world.remove(o)}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(Pp,3));geo.setAttribute('normal',new THREE.BufferAttribute(Nn,3));geo.setAttribute('uv',new THREE.BufferAttribute(Uu,2));geo.setIndex(new THREE.BufferAttribute(Ii,1));if(anyCol)geo.setAttribute('color',new THREE.BufferAttribute(Cc,3));
  geo.computeBoundingSphere();
  const mm=new THREE.Mesh(geo,e.mat);mm.position.set(e.cx,0,e.cz);mm.castShadow=e.cs;mm.receiveShadow=e.rs;world.add(mm);merged+=e.list.length}
 return merged}

/* ===== v10: clarity pass - MSAA render target + unsharp mask + gentle contrast/vibrance (also gives phones real anti-aliasing) ===== */
let PP=null,PPF=0,ML=1;
const PPV='varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const PPFS='uniform sampler2D tD;uniform vec2 px;uniform float amt;uniform float con;uniform float sat;varying vec2 vUv;void main(){vec3 c=texture2D(tD,vUv).rgb;'
 +'vec3 n=texture2D(tD,vUv+vec2(px.x,0.)).rgb+texture2D(tD,vUv-vec2(px.x,0.)).rgb+texture2D(tD,vUv+vec2(0.,px.y)).rgb+texture2D(tD,vUv-vec2(0.,px.y)).rgb;'
 +'vec3 d=texture2D(tD,vUv+px*1.5).rgb+texture2D(tD,vUv-px*1.5).rgb+texture2D(tD,vUv+vec2(px.x,-px.y)*1.5).rgb+texture2D(tD,vUv+vec2(-px.x,px.y)*1.5).rgb;'
 +'vec3 b=mix(n*.25,d*.25,.4);vec3 dt=clamp(c-b,vec3(-.1),vec3(.1));vec3 s=c+dt*amt;'
 +'float l=dot(s,vec3(.299,.587,.114));s=mix(vec3(l),s,sat);s=(s-.5)*con+.5;gl_FragColor=vec4(clamp(s,0.,1.),1.);}';
function setPR(){if(!R)return;R.setPixelRatio(pr()*ML);ppSize()}
const ppWant=()=>S.q>=1&&SAFE<1&&!PPF&&!isT;
function ppBuild(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
 const mat=new THREE.ShaderMaterial({uniforms:{tD:{value:null},px:{value:new THREE.Vector2(1,1)},amt:{value:1.05},con:{value:1.14},sat:{value:1.26}},vertexShader:PPV,fragmentShader:PPFS,depthTest:false,depthWrite:false});
 const m=new THREE.Mesh(g,mat);m.frustumCulled=false;const s=new THREE.Scene();s.add(m);PP={mat,sc:s,cam:new THREE.OrthographicCamera(-1,1,1,-1,0,1),rt:null,smp:-1}}
function ppRT(w,h,smp){const o={format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true,stencilBuffer:false};
 return smp>0?Object.assign(new THREE.WebGLMultisampleRenderTarget(w,h,o),{samples:smp}):new THREE.WebGLRenderTarget(w,h,o)}
function ppOff(){if(PP){try{PP.rt&&PP.rt.dispose()}catch(e){}PP=null}document.body.classList.remove('pp')}
function ppSize(){if(!R)return;if(!ppWant()){ppOff();return}
 try{const sz=R.getDrawingBufferSize(new THREE.Vector2()),w=Math.max(2,sz.x|0),h=Math.max(2,sz.y|0),big=w>2300,smp=(R.capabilities.isWebGL2&&!big)?(S.q==2?(isT?2:3):2):0;
  if(!PP)ppBuild();
  if(PP.smp!==smp){if(PP.rt)PP.rt.dispose();PP.rt=ppRT(w,h,smp);PP.smp=smp;PP.mat.uniforms.tD.value=PP.rt.texture}
  else if(PP.rt.width!==w||PP.rt.height!==h)PP.rt.setSize(w,h);
  PP.mat.uniforms.px.value.set(1/w,1/h);PP.mat.uniforms.amt.value=big?.72:1.05;document.body.classList.add('pp')}catch(e){console.error(e);PPF=1;ppOff()}}
function renderFrame(){if(R.shadowMap.enabled){PERFINFO.shT-=dtS;if(PERFINFO.shT<=0){PERFINFO.shT=RS<.9?.42:.22;R.shadowMap.needsUpdate=true}}   /* v61: when the resolution governor is working, shadows refresh at half the rate too */if(PP&&PP.rt){try{R.setRenderTarget(PP.rt);R.render(sc,cam);R.setRenderTarget(null);R.render(PP.sc,PP.cam);return}catch(e){console.error(e);PPF=1;ppOff()}}R.render(sc,cam)}
/* ===== v10: battle-royale zone =====  (v29: seven stages, 7:00 opening down to a 2:00 last stage)
   first zone countdown 7:00 after landing; then seven closing stages with shrinking cycle times; radii are different for every level.
   bots flee towards the next safe circle and die (hp drains) if they stay outside the current one. ===== */
const ZO={on:0,landed:0,t:0,k:0,n:0,C:[],cur:{x:0,z:0,r:620},tg:{x:0,z:0,r:620},ph:'wait',wall:null,ring:null,wtex:null,hudT:0,msgK:-1,warned:-1,out:0,tickT:0,bt:0};
/* v29: seven closing stages; the countdown starts at 7:00 and the last stage lasts 2:00 */
const ZSTG=7,ZFIRST=420,ZW=30,ZSH=30,ZDUR=[300,240,210,180,160,140,120];
const zDur=k=>ZDUR[Math.max(0,Math.min(ZSTG-1,k-1))];
const zTi=k=>{let s=ZFIRST;for(let i=1;i<k;i++)s+=zDur(i);return s};
const ft=(s,o)=>s.replace(/\{(\w+)\}/g,(m,k)=>o[k]);
const mmss=s=>{s=Math.max(0,Math.ceil(s));return (s/60|0)+':'+('0'+s%60).slice(-2)};
function zTex(){if(ZO.wtex)return ZO.wtex;const cv=document.createElement('canvas');cv.width=64;cv.height=256;const x=cv.getContext('2d'),g=x.createLinearGradient(0,0,0,256);
 g.addColorStop(0,'rgba(80,170,255,0)');g.addColorStop(.55,'rgba(80,170,255,.32)');g.addColorStop(1,'rgba(140,210,255,.85)');x.fillStyle=g;x.fillRect(0,0,64,256);
 x.strokeStyle='rgba(210,238,255,.6)';x.lineWidth=2;x.beginPath();for(let i=0;i<4;i++){x.moveTo(i*16,256);x.lineTo(i*16+16,0)}x.stroke();x.beginPath();x.moveTo(0,251);x.lineTo(64,251);x.stroke();
 const t_=new THREE.CanvasTexture(cv);t_.wrapS=t_.wrapT=THREE.RepeatWrapping;return ZO.wtex=t_}
function zoneMeshes(){
 const wm=new THREE.MeshBasicMaterial({map:zTex(),color:0x78bcff,transparent:true,opacity:.75,side:THREE.DoubleSide,depthWrite:false,fog:false});
 ZO.wall=new THREE.Mesh(new THREE.CylinderGeometry(1,1,260,96,1,true),wm);ZO.wall.position.y=100;ZO.wall.frustumCulled=false;ZO.wall.renderOrder=3;ZO.wall.userData.nochunk=1;ZO.wall.userData.dyn=1;world.add(ZO.wall);
 const rm=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.17,side:THREE.DoubleSide,depthWrite:false,fog:false});
 ZO.ring=new THREE.Mesh(new THREE.CylinderGeometry(1,1,150,96,1,true),rm);ZO.ring.position.y=55;ZO.ring.frustumCulled=false;ZO.ring.renderOrder=3;ZO.ring.userData.nochunk=1;ZO.ring.userData.dyn=1;ZO.ring.visible=false;world.add(ZO.ring)}
function zoneInit(s){
 const n=ZSTG,R0=Math.round(MAX_COORD*1.46);
 ZO.on=1;ZO.landed=0;ZO.t=0;ZO.k=0;ZO.n=n;ZO.ph='wait';ZO.msgK=-1;ZO.warned=-1;ZO.out=0;ZO.hudT=0;
 let fin=[-120,-80];const FIN=[[-120,-80],[40,-160],[-210,120],[180,40],[0,-260],[-320,-40],[260,-220],[-60,-340]];
 for(const q of FIN){if(!inWater(q[0],q[1],45)&&Math.hypot(q[0],q[1])<430&&q[1]>-380&&q[1]<280&&MESAS.every(m=>Math.hypot(q[0]-m[0],q[1]-m[1])>Math.max(m[2],m[3])/2+55)){fin=q;break}}
 ZO.C=[{x:0,z:0,r:R0}];
 for(let i=1;i<=n;i++){const t_=i/n,r=R0*Math.pow(26/R0,t_);ZO.C.push({x:fin[0]*t_+rnd(-18,18)*(1-t_),z:fin[1]*t_+rnd(-18,18)*(1-t_),r})}
 ZO.C[n].x=fin[0];ZO.C[n].z=fin[1];ZO.C[n].r=26;   /* v29: a real arena, not a 4 m dot */
 zoneMeshes();ZO.cur={...ZO.C[0]};ZO.tg={...ZO.C[0]};zoneApply();
 $('zhud').style.display='none';$('zout').style.opacity=0;$('zov').style.opacity=0}
function zoneApply(){if(!ZO.wall)return;const c=ZO.cur,g=ZO.tg;ZO.wall.scale.set(c.r,1,c.r);ZO.wall.position.x=c.x;ZO.wall.position.z=c.z;ZO.wall.material.map.repeat.x=Math.max(8,c.r*.2);ZO.wall.visible=c.r<MAX_COORD*1.38;
 ZO.ring.visible=ZO.ph=='warn'||ZO.ph=='shrink';if(ZO.ring.visible){ZO.ring.scale.set(g.r,1,g.r);ZO.ring.position.x=g.x;ZO.ring.position.z=g.z}}
const zoneIn=(x,z,m)=>!ZO.on||!ZO.landed||Math.hypot(x-ZO.tg.x,z-ZO.tg.z)<ZO.tg.r-(m===undefined?8:m);
function zoneSafe(p){if(zoneIn(p.x,p.z))return p;const g=ZO.tg,dx=p.x-g.x,dz=p.z-g.z,l=Math.hypot(dx,dz)||1,k=g.r*.6/l;return rpos(g.x+dx*k,g.z+dz*k,0,14)}
function zoneFlee(e,dt){const g=ZO.tg;
 /* v29: every bot owns a slot inside the circle, so the final zone is not one big pile */
 if(e.zslA===undefined||tm>(e.zslT||0)){e.zslA=Math.random()*6.283;e.zslR=.2+Math.random()*.62;e.zslT=tm+rnd(20,45)}
 const ur=Math.max(3,g.r*.86),tx=g.x+Math.cos(e.zslA)*ur*e.zslR,tz=g.z+Math.sin(e.zslA)*ur*e.zslR;
 let mx=tx-e.x,mz=tz-e.z;
 for(const o of ES){if(o===e||o.dead||o.t!='e'||o.sl)continue;const ox=e.x-o.x,oz=e.z-o.z,d=Math.hypot(ox,oz);if(d<3.6&&d>.01){mx+=ox/d*(3.6-d)*2.4;mz+=oz/d*(3.6-d)*2.4}}
 if((e.stk||0)>.5){if(!e.zsd)e.zsd=Math.random()<.5?1:-1;const a=e.zsd*1.0,c=Math.cos(a),s=Math.sin(a),x2=mx*c-mz*s;mz=mx*s+mz*c;mx=x2}
 e.tg=null;e.al=null;step(e,mx,mz,e.sp*1.25,dt)}
/* v34: bots jump from the plane with their own parachute, each at a different spot, then loot + fight */
let BCHM=null;
function botChuteMat(){if(BCHM)return BCHM;const cv=document.createElement('canvas');cv.width=64;cv.height=40;const x=cv.getContext('2d');
 for(let i=0;i<8;i++){x.fillStyle=i%2?'#f2f2f2':'#d83a2a';x.fillRect(i*8,0,8,18)}
 x.strokeStyle='#dcdcdc';x.lineWidth=1.5;for(let i=0;i<8;i++){x.beginPath();x.moveTo(i*8+4,18);x.lineTo(32,40);x.stroke()}
 const t_=new THREE.CanvasTexture(cv);BCHM=new THREE.SpriteMaterial({map:t_,transparent:true,depthWrite:false});return BCHM}
function botPara(e,dt){
 e.pT=(e.pT||0)+dt;
 if(!e.open&&e.pT>1.1)e.open=1;
 e.py=Math.max(0,(e.py||300)+(e.open?-9:-40)*dt);
 const dx=(e.drop?e.drop.x:e.x)-e.x,dz=(e.drop?e.drop.z:e.z)-e.z,dl=Math.hypot(dx,dz);
 if(dl>1.2){const sp=Math.min(16,5+dl*.35);e.x+=dx/dl*sp*dt;e.z+=dz/dl*sp*dt}
 e.y=e.py;e.m.position.set(e.x,e.py,e.z);
 if(e.ch){e.ch.position.set(e.x,e.py+3.4,e.z);e.ch.visible=!!e.open}
 if(e.py<=0){e.py=0;e.para=0;e.open=0;e.y=0;if(e.ch){world.remove(e.ch);e.ch=null}e.m.position.set(e.x,0,e.z);e.lootT=0}
}
function brSpawn(n){const sites=GSP.filter(s=>Math.hypot(s[0]-P.x,s[1]-P.z)>80).sort(()=>Math.random()-.5),sq=Math.ceil(n/4);let c=0;
 for(let s=0;s<sq&&c<n;s++){const site=sites[(s*7+3)%sites.length]||rpos(0,0,120,420),p0=rpos(site[0],site[1],6,24),fac=s+1;FACC=fac;
  for(let q=0;q<4&&c<n;q++){const p=rpos(p0.x,p0.z,2.5,9),e=spawnE('e',etype(),p.x,p.z);e.fac=fac;e.sqid=s;e.sqd={x:p0.x,z:p0.z};e.pt=0;e.dm*=.55;e.acc=Math.min(.6,e.acc*.9);c++;
   const org=sites[(s*7+3)%sites.length]||p0,dp=rpos(org[0],org[1],16,85);
   e.para=1;e.open=0;e.pT=0;e.py=260+Math.random()*90;e.drop=dp;e.y=e.py;
   e.ch=new THREE.Sprite(botChuteMat());e.ch.scale.set(3.2,2,1);e.ch.position.set(e.x,e.py+3.4,e.z);e.ch.visible=false;world.add(e.ch);
   e.m.position.set(e.x,e.py,e.z)}}
 MI.n=c;MI.sp=c}
function zoneBots(dt,k){const cur=ZO.cur,g=ZO.tg,fz=g.r-5,df=.02*(1+.35*Math.max(1,k));ZO.bt-=dt;const hb=ZO.bt<=0;if(hb)ZO.bt=.4;
 for(let i=ES.length-1;i>=0;i--){const e=ES[i];if(e.dead)continue;
  e.zf=Math.hypot(e.x-g.x,e.z-g.z)>fz&&(e.eng||Math.hypot(e.x-cur.x,e.z-cur.z)>cur.r-8||ZO.ph!='wait');
  if(!e.eng&&Math.hypot(e.x-cur.x,e.z-cur.z)>cur.r){e.hp-=e.mhp*df*dt;if(hb&&e.hb)hbar(e);if(e.hp<=0){e.zk=1;e.hp=.001;dmgE(e,1,false,null);continue}}
  if(e.sl&&e.zf){const dx=g.x-e.x,dz=g.z-e.z,l=Math.hypot(dx,dz)||1;moveWithCollision(e,dx/l*10*dt,dz/l*10*dt,.5,e.y);e.y=Math.max(0,groundH(e.x,e.z));e.hx=e.x;e.hz=e.z}}}
function zonePhase(e){const n=ZO.n,C=ZO.C;
 if(e<zTi(1)){const left=zTi(1)-e,warn=e>=zTi(1)-ZW;return{k:0,ph:warn?'warn':'wait',cur:C[0],tg:warn?C[1]:C[0],left,nk:1}}
 for(let k=1;k<=n;k++){const st=zTi(k),du=zDur(k),el=e-st;
  if(el<du){
   if(el<ZSH){const p=el/ZSH,a=C[k-1],b=C[k];return{k,ph:'shrink',cur:{x:a.x+(b.x-a.x)*p,z:a.z+(b.z-a.z)*p,r:a.r+(b.r-a.r)*p},tg:b,left:ZSH-el,nk:k}}
   if(k<n)return{k,ph:'warn',cur:C[k],tg:C[k+1],left:du-el,nk:k+1};
   return{k,ph:'final',cur:C[k],tg:C[k],left:0,nk:k}}}
 return{k:n,ph:'final',cur:C[n],tg:C[n],left:0,nk:n}}
function zoneUpd(dt){
 if(!ZO.on||state!='play')return;
 if(!ZO.landed){if(!P.para&&!P.fly)ZO.landed=1;else return}
 ZO.t+=dt;const e=ZO.t,n=ZO.n,C=ZO.C;
 const PS=zonePhase(e),k=PS.k,ph=PS.ph;let cur=PS.cur,tg=PS.tg,left=PS.left,nk=PS.nk;
 /* final circle stays at the chosen inland spot (away from the sea and the mountain ring) */
 if(ph=='warn'&&ZO.warned!==nk){ZO.warned=nk;banner(ft(t('zban1'),{k:nk}));toast(ft(t('zban1'),{k:nk}));snd('zone',.9)}
 if(ph=='shrink'&&ZO.msgK!==k){ZO.msgK=k;banner(t('zban2'));snd('zone',.7);RSX.ph=Math.max(RSX.ph,k);dcSet('zone',k)}
 ZO.cur=cur;ZO.tg=tg;ZO.k=k;ZO.ph=ph;zoneApply();
 if((ph=='warn'||ph=='wait')&&left<=10.5&&left>0){const sc=Math.ceil(left);if(sc!==ZO.tk){ZO.tk=sc;snd(sc<=3?'tickhi':'tick',.8)}}
 if(ZO.wall)ZO.wall.material.map.offset.x+=dt*.15;
 const dp=Math.hypot(P.x-cur.x,P.z-cur.z);ZO.out=dp>cur.r;
 if(ZO.out&&!P.para&&P.hp>0){P.deathCause='zone';P.hp-=(1.6+1.5*Math.max(1,k))*dt;ZO.tickT-=dt;if(ZO.tickT<=0){ZO.tickT=1;snd('hurt',.35);shake=Math.max(shake,.12)}}
 zoneBots(dt,k);
 ZO.hudT-=dt;if(ZO.hudT<=0){ZO.hudT=.25;const el=$('zhud'),ar=S.lang=='ar';let tx;
  if(ph=='wait')tx=ft(t('zw'),{k:1,t:mmss(left)});else if(ph=='warn')tx=ft(t('zwarn'),{k:nk,t:mmss(left)});else if(ph=='shrink')tx=ft(t('zshr'),{k:k,t:mmss(left)});else tx=t('zfin');
  el.style.display='block';el.className=ph;el.innerHTML=tx+'<small>'+(ZO.out?'':('📏 '+Math.max(0,Math.round(cur.r-dp))+' m'))+'</small>';
  const out=ZO.out&&!P.para;$('zout').style.opacity=out?1:0;$('zov').style.opacity=out?1:0;
  if(out){const ty=Math.atan2(-(cur.x-P.x),-(cur.z-P.z));let rel=ty-P.yaw;rel=Math.atan2(Math.sin(rel),Math.cos(rel));$('zar').style.transform='rotate('+(-rel*57.3).toFixed(0)+'deg)';$('zto').textContent=t('zouttx')}}}
function zoneMini(c,s){if(!ZO.on)return;const cu=ZO.cur,g=ZO.tg;c.save();c.globalAlpha=.4;c.fillStyle='#2f78ff';c.beginPath();c.rect(-62,-62,124,124);c.arc((cu.x-P.x)*s,(cu.z-P.z)*s,cu.r*s,0,6.2832,true);c.fill('evenodd');c.restore();
 c.save();c.strokeStyle='#bfe0ff';c.lineWidth=1.6;c.beginPath();c.arc((cu.x-P.x)*s,(cu.z-P.z)*s,cu.r*s,0,6.2832);c.stroke();
 if(ZO.ph=='warn'||ZO.ph=='shrink'){c.strokeStyle='#fff';c.setLineDash([4,3]);c.beginPath();c.arc((g.x-P.x)*s,(g.z-P.z)*s,g.r*s,0,6.2832);c.stroke()}c.restore()}
function zoneFull(c,X,Z,k){if(!ZO.on)return;const cu=ZO.cur,g=ZO.tg;c.save();c.globalAlpha=.34;c.fillStyle='#2f78ff';c.beginPath();c.rect(0,0,c.canvas.width,c.canvas.height);c.arc(X(cu.x),Z(cu.z),cu.r*k,0,6.2832,true);c.fill('evenodd');c.restore();
 c.save();c.strokeStyle='#bfe0ff';c.lineWidth=2;c.beginPath();c.arc(X(cu.x),Z(cu.z),cu.r*k,0,6.2832);c.stroke();
 if(ZO.ph=='warn'||ZO.ph=='shrink'){c.strokeStyle='#fff';c.setLineDash([6,4]);c.beginPath();c.arc(X(g.x),Z(g.z),g.r*k,0,6.2832);c.stroke()}c.restore()}
/* ===== v10: lobby (PUBG / Free Fire style), 60 levels, daily challenges, rank, results screen ===== */
const LVMAX=60,LVT=['kill','intel','surv','br','boss'],LVI={kill:'☠',intel:'📄',surv:'⏱',br:'🔵',boss:'👑'};
const LNA=['Iron','Storm','Shadow','Falcon','Ghost','Viper','Thunder','Ember','Frost','Phantom','Cobra','Titan'],LNB=['Strike','Dawn','Siege','Run','Gate','Edge','Fury','Hunt'];
const LNAA=['الحديد','العاصفة','الظل','الصقر','الشبح','الأفعى','الرعد','الجمر','الصقيع','الطيف','الكوبرا','العملاق'],LNBA=['الضربة','الفجر','الحصار','المطاردة','البوابة','الحافة','الغضب','الصيد'];
const lvName=s=>S.lang=='ar'?'عملية '+LNAA[(s*5+3)%12]+' '+LNBA[(s*3+1)%8]:'Op. '+LNA[(s*5+3)%12]+' '+LNB[(s*3+1)%8];
const lvType=s=>LVT[(s-1)%5],lvMap=s=>Math.floor((s-1)/20)%3,lvDiff=s=>Math.min(5,1+(((s-1)/12)|0));
function lvCount(s){const ty=lvType(s);return ty=='kill'?Math.min(100,40+s*4):ty=='intel'?Math.min(3+(((s-1)/10)|0),6):ty=='surv'?Math.min(60+s*5,240):ty=='br'?100:1}
const RK=[[1,'Rookie','مبتدئ','#9aa7b8','🔰'],[3,'Bronze','برونزي','#cd7f32','🥉'],[6,'Silver','فضي','#cfd6df','🥈'],[10,'Gold','ذهبي','#ffd24a','🥇'],[15,'Platinum','بلاتيني','#7fe3ff','💠'],[21,'Diamond','ماسي','#7aa7ff','💎'],[28,'Master','ماستر','#c77dff','🔮'],[36,'Conqueror','فاتح','#ff5a4a','👑']];
const rankOf=l=>{let r=RK[0];for(const q of RK)if(l>=q[0])r=q;return r};
const RSX={k:0,hs:0,fired:0,hit:0,hf:0,t:0,zk:0,ph:0,xp:0,c0:0,l0:1};
function RSX_reset(){Object.assign(RSX,{k:0,hs:0,fired:0,hit:0,hf:0,t:0,zk:0,ph:0,xp:0,c0:S.coins,l0:S.lvl})}
/* ---- daily challenges ---- */
const DCP=[['kill',[12,20,30],'قضِ على {n} عدو','Eliminate {n} enemies',80],['hs',[3,5,8],'{n} تصويبات رأس','{n} headshots',90],['win',[1,2],'أنهِ {n} مرحلة','Win {n} levels',110],['zone',[2,3],'اصمد حتى المنطقة {n}','Reach zone {n}',140],['coin',[150,250],'اجمع {n} عملة','Earn {n} coins',60],['loot',[8,14,20],'اجمع {n} غنيمة','Loot {n} items',70],['surv',[120,180,240],'انجُ {n} ثانية','Survive {n} seconds',75],['drop',[1,2],'استدعِ {n} إمداد جوي','Call {n} air drops',100],['veh',[2,3],'دمّر {n} مركبة','Destroy {n} vehicles',95],['dist',[800,1500],'اقطع {n} متر','Travel {n} m',65],['lvl',[1,2],'أكمل {n} مرحلة','Clear {n} levels',120]];
const DCIC=['☠','🎯','🏆','🔵','🪙','🎒','⏱','📦','🚗','🏃','⭐'];
function dcGet(){const d=new Date().toDateString();if(!S.dc||S.dc.d!==d){let seed=0;for(const ch of d)seed=(seed*31+ch.charCodeAt(0))>>>0;const rr=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
 const idx=DCP.map((_,i)=>i).sort(()=>rr()-.5).slice(0,4);S.dc={d,p:{},c:{},q:idx.map(i=>({id:DCP[i][0],n:DCP[i][1][(rr()*DCP[i][1].length)|0],i}))}}return S.dc}
const dcAdd=(k,n)=>{const d=dcGet();d.p[k]=(d.p[k]||0)+n};
const dcSet=(k,v)=>{const d=dcGet();d.p[k]=Math.max(d.p[k]||0,v)};
function rChal(){const d=dcGet(),ar=S.lang=='ar';
 $('chl').innerHTML=d.q.map((q,i)=>{const c=DCP[q.i],p=Math.min(q.n,d.p[q.id]||0),ok=p>=q.n,cl=!!d.c[i];
  return'<div class="ch '+(cl?'cl':ok?'ok':'')+'"><div class="chi">'+DCIC[q.i]+'</div><div class="cht"><b>'+(ar?c[2]:c[3]).replace('{n}',q.n)+'</b><div class="chb"><i style="width:'+(p/q.n*100)+'%"></i></div><small>'+p+' / '+q.n+'  ·  🪙 '+c[4]+'  ·  XP 40</small></div>'+(cl?'<span class="chd">✔</span>':ok?'<button class="b g" onclick="G.claim('+i+')">'+t('claim')+'</button>':'<span class="chd">…</span>')+'</div>'}).join('')}
/* ---- 3-D character preview renderer (shared by lobby / characters / arsenal) ---- */
let FR=null,FS_=null,FC_=null,FW=0,FH=0;const LC={m:null,key:'',rot:0,tm:0,t:0,iv:null,drag:0,dx:0,off:0};
function figInit(){if(FR)return;FR=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});FR.setClearColor(0,0);FS_=new THREE.Scene();
 FS_.add(new THREE.HemisphereLight(0xffffff,0x44505f,1.05));const dl=new THREE.DirectionalLight(0xfff0d8,1.25);dl.position.set(3,5,4);FS_.add(dl);const rl=new THREE.DirectionalLight(0x6aa8ff,.7);rl.position.set(-4,2,-3);FS_.add(rl);
 FC_=new THREE.PerspectiveCamera(28,1,.1,50)}
function figSize(w,h){if(FW!==w||FH!==h){FW=w;FH=h;FR.setSize(w,h,false);FC_.aspect=w/h;FC_.updateProjectionMatrix()}}
function fig(){try{figInit();figSize(220,340);FC_.position.set(2.7,1.45,4.6);FC_.lookAt(0,.98,0);if(LC.m)LC.m.visible=false;if(LC.holo)LC.holo.visible=false;
 const m=human(SK[S.sk].c,0x222222,GS[S.gs].c,0x4fc3ff,S.gen);m.userData.ph=.9;anim(m,3.4,0,true);m.rotation.y=-.55;FS_.add(m);FR.render(FS_,FC_);
 document.querySelectorAll('.fig').forEach(c=>{c.width=220;c.height=340;const x=c.getContext('2d');x.clearRect(0,0,220,340);x.drawImage(FR.domElement,0,0)});FS_.remove(m);if(LC.m)LC.m.visible=true;if(LC.holo)LC.holo.visible=true}catch(e){console.error(e)}}
/* v54: a real 3-D stage under the lobby character - chrome disc, three counter-rotating
   light rings, a soft floor glow and six orbiting shards, all rendered in WebGL */
function lbHolo(){if(LC.holo)return LC.holo;
 const g=new THREE.Group(),bas=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.9,side:THREE.DoubleSide});
 LC.disc=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.66,.13,56,1,true),new THREE.MeshBasicMaterial({color:0x0a1626,transparent:true,opacity:.72,side:THREE.DoubleSide}));LC.disc.position.y=-.07;g.add(LC.disc);
 const ring=(r,t,c,o)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,8,72),bas(c));m.material.opacity=o;m.rotation.x=Math.PI/2;g.add(m);return m};
 LC.r1=ring(1.56,.028,0x63e0ff,.95);LC.r1.position.y=.05;
 LC.r2=ring(1.22,.02,0xffc94a,.85);LC.r2.position.y=.02;
 LC.r3=ring(.9,.014,0x9af2ff,.6);LC.r3.position.y=.09;
 LC.glow=new THREE.Mesh(new THREE.CircleGeometry(1.5,48),new THREE.MeshBasicMaterial({color:0x1b6fbf,transparent:true,opacity:.2,side:THREE.DoubleSide}));LC.glow.rotation.x=-Math.PI/2;LC.glow.position.y=-.05;g.add(LC.glow);
 LC.shards=[];for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.OctahedronGeometry(.075,0),bas(i%2?0xffd24a:0x6fe3ff));s.userData.o={a:i/6*6.283,r:.8+(i%3)*.13,y:.34+(i%4)*.24,sp:.55+i*.11};g.add(s);LC.shards.push(s)}
 LC.holo=g;FS_.add(g);return g}
function lbHoloUpd(){const h=lbHolo(),t=LC.tm;h.rotation.y=t*.12;LC.r1.rotation.z=t*.7;LC.r2.rotation.z=-t*.95;LC.r3.rotation.z=t*1.35;
 for(const s of LC.shards){const o=s.userData.o,a=o.a+t*o.sp;s.position.set(Math.cos(a)*o.r,o.y+Math.sin(t*1.3+o.a)*.08,Math.sin(a)*o.r);s.rotation.y=t*1.6+o.a;s.rotation.x=t*.9}
 LC.glow.material.opacity=.15+Math.sin(t*2.1)*.055}
function lobbyFrame(){
 const mel=$('menu');if(!mel||!mel.classList.contains('on')||document.hidden)return;
 try{figInit();const key=S.sk+'|'+S.gs+'|'+S.gen+'|'+S.q;
  if(LC.key!==key){if(LC.m)FS_.remove(LC.m);LC.m=human(SK[S.sk].c,0x222222,GS[S.gs].c,0x4fc3ff,S.gen);LC.key=key;FS_.add(LC.m)}
  const now=performance.now(),dt=Math.min(.1,(now-(LC.t||now))/1000);LC.t=now;LC.tm+=dt;
  if(!LC.drag)LC.off*=Math.pow(.2,dt);
  LC.m.rotation.y=-.5+Math.sin(LC.tm*.55)*.32+LC.off;LC.m.userData.free=false;anim(LC.m,0,dt);
  LC.m.userData.bd.rotation.x+=Math.sin(LC.tm*1.9)*.012;
  lbHoloUpd();
  figSize(360,520);FC_.position.set(2.2+Math.sin(LC.tm*.35)*.18,1.38+Math.sin(LC.tm*.6)*.04,4.4);FC_.lookAt(0,.98,0);FR.render(FS_,FC_);
  const c=$('lobc'),x=c.getContext('2d');x.clearRect(0,0,360,520);x.drawImage(FR.domElement,0,0)}catch(e){console.error(e)}}
function lobbyStart(){if(LC.iv)return;LC.iv=setInterval(lobbyFrame,45);
 const st=$('lb-stage');let lx=0;
 st.addEventListener('pointerdown',e=>{LC.drag=1;lx=e.clientX;try{st.setPointerCapture(e.pointerId)}catch(_){}});
 st.addEventListener('pointermove',e=>{if(LC.drag){LC.off+=(e.clientX-lx)*.012;lx=e.clientX}});
 const up=()=>{LC.drag=0};st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
 const fx=$('lb-fx');let h='';for(let i=0;i<20;i++)h+='<i style="left:'+((Math.random()*100)|0)+'%;animation-delay:-'+(Math.random()*9).toFixed(1)+'s;animation-duration:'+(5+Math.random()*6).toFixed(1)+'s;width:'+(2+Math.random()*3).toFixed(1)+'px;height:'+(2+Math.random()*3).toFixed(1)+'px"></i>';fx.innerHTML=h;
 let ti=0;const tp=()=>{const a=S.lang=='ar',T_=a?['المنطقة الأولى تبدأ بعد 5 دقائق من النزول!','اضغط ⤒ لفتح المظلة قبل الاصطدام بالأرض','اطلب إمداداً جوياً بزر الإشارة 📻','اركب السيارات لتدهس الأعداء!','ابقَ داخل الدائرة البيضاء — البوتات تموت خارجها','طوّر شخصيتك من المتجر ← تطوير','استكشف الكهوف تحت الأرض واصعد الهضاب للحصول على غنائم نادرة']:['Zone 1 starts 5:00 after landing!','Tap ⤒ to open the chute before you hit the ground','Call an air-drop with the flare button 📻','Run enemies over with a vehicle!','Stay inside the white circle — bots die outside','Upgrade your fighter in Shop → Upgrades','Explore underground caves and climb the plateaus for rare loot'];
  const el=$('lb-tip');if(el){el.style.opacity=0;setTimeout(()=>{el.textContent='💡 '+T_[ti++%T_.length];el.style.opacity=1},250)}};tp();setInterval(tp,5200)}
function lobby(){
 const r=rankOf(S.lvl),ar=S.lang=='ar',lv=clamp(S.sel,1,LVMAX),ty=lvType(lv);
 if(!S.pid)S.pid=1000+((Math.random()*9000)|0);
 $('lb-name').textContent='IRON-'+S.pid;$('lb-lv').textContent=t('lvl')+' '+S.lvl;$('lb-xpf').style.width=Math.min(100,S.xp/(S.lvl*120)*100)+'%';
 {const fi=faceI(SK[S.sk].ch);if(fi)$('lb-av').innerHTML=fi;else $('lb-av').textContent=S.gen?'♀':'♂'}$('lb-rank').innerHTML='<span style="color:'+r[3]+'">'+r[4]+'</span> '+(ar?r[2]:r[1]);
 $('lb-coin').textContent='🪙 '+S.coins;
 const dc=dcGet();let cl=0;dc.q.forEach((q,i)=>{if((dc.p[q.id]||0)>=q.n&&!dc.c[i])cl++});
 $('lb-chdot').style.display=cl?'block':'none';$('lb-gift').classList.toggle('dot',S.daily!==new Date().toDateString());
 $('lc-no').textContent=(ar?'باتل رويال':'BATTLE ROYALE');$('lc-name').textContent=(ar?'جزيرة الحديد الكبرى':'IRON ISLAND');
 $('lc-type').innerHTML='<span>🔵</span> '+(ar?'50 لاعب · 4 دروبات':'50 players · 4 drops');
 {const n=1+((S.squadMode|0)===2?3:(S.squadMode|0)===1?1:0),sr=$('lb-squadrow');if(sr)sr.innerHTML=Array.from({length:4},(_,i)=>'<span class="sqslot'+(i<n?' on':'')+'">'+(i<n?(i===0?(ar?'أنت':'YOU'):(ar?'بوت':'BOT')):''+'')+'</span>').join('')}$('lc-map').textContent='🗺 '+(ar?'مدينة · قرى · صحراء · جبال · بحر':'City · villages · desert · mountains · sea');
 $('lc-stars').innerHTML='<span style="color:#ffd24a">★ ★ ★</span>';
 $('lc-diff').textContent=(ar?'جولة واحدة':'ONE ROUND');$('lc-rw').textContent=(ar?'آخر ناجٍ يفوز':'Last survivor wins');
 $('lb-prev').style.display='none';$('lb-next').style.display='none';
 $('lb-wp').innerHTML=wIc(S.ld[0],'lbw')+'<span>'+nm(W[S.ld[0]])+'</span>'+(S.ld[1]>=0?'<em>|</em>'+wIc(S.ld[1],'lbw')+'<span>'+nm(W[S.ld[1]])+'</span>':'');
 const bc=$('lb-cont');if(bc)bc.style.display='none';
 lobbyStart();setTimeout(lobbyFrame,30);const _fam=$('lb-brand');if(_fam)_fam.classList.add('pubg')}
/* ---- level select ---- */
function rMaps(){const cp=S.cp===undefined?lvMap(S.sel):S.cp;
 $('mapl').innerHTML=MP.slice(0,3).map((m,i)=>'<div class="card '+(i==cp?'sel':'')+'" onclick="G.chap('+i+')"><b>'+nm(m)+'</b><br><small>'+(S.lang=='ar'?'المراحل ':'Levels ')+(i*20+1)+'–'+(i*20+20)+'</small></div>').join('');
 let h='';for(let q=1;q<=20;q++){const s=cp*20+q,lk=s>S.stage,st=(S.stars||{})[s]||0;
  h+='<div class="lv '+(lk?'lk':'')+(s==S.sel?' sel':'')+'" '+(lk?'':'onclick="G.pick('+s+')"')+'><b>'+s+'</b><u>'+LVI[lvType(s)]+'</u><i>'+(lk?'🔒':'★'.repeat(st)+'<span>'+'★'.repeat(3-st)+'</span>')+'</i></div>'}
 $('stg').innerHTML=h}
/* ---- results ---- */
function starsFor(){let s=1;if(P.lives>=3)s++;const par=MI.ty=='kill'?60+MI.n*7:MI.ty=='intel'?180+MI.n*30:MI.ty=='br'?480:MI.ty=='boss'?300:1e9;if(P.hp>=P.mh*.6||RSX.t<par)s++;return Math.min(3,s)}
function showResults(win,stars,L0){
 const ar=S.lang=='ar',tm=RSX.t|0,acc=RSX.fired?Math.round(RSX.hit/RSX.fired*100):0,mm=n=>(n/60|0)+':'+('0'+n%60).slice(-2);
 $('et').textContent=t(win?'win':'lose');$('et').className=win?'w':'l';
 const _cd=P.deathCause,_cdT=(!win&&_cd)?('  ·  '+(ar?'سبب الوفاة: ':'Cause: ')+({gun:ar?'رصاص':'bullet',headshot:ar?'رصاصة رأس':'headshot',bike:ar?'دراجة':'bike',car:ar?'سيارة':'car',grenade:ar?'قنبلة':'grenade',molotov:ar?'مولوتوف':'molotov',bleed:ar?'نزيف':'bleeding',zone:ar?'المنطقة':'the zone',fall:ar?'سقوط':'fall'}[_cd]||_cd)):'';
 $('rs-sub').textContent=(ar?'باتل رويال · جزيرة الحديد':'BATTLE ROYALE · IRON ISLAND')+_cdT;
 const tiles=[['⏱',t('rs_time'),mm(tm)],['☠',t('rs_k'),RSX.k],['🔵',t('rs_zk'),RSX.zk],['🎯',t('rs_hs'),RSX.hs],['📊',t('rs_acc'),acc+'%'],['🗺',t('rs_zone'),RSX.ph||'—'],['🪙',t('rs_coin'),'+'+Math.max(0,S.coins-RSX.c0)],['⭐','XP','+'+RSX.xp]];
 $('rs-grid').innerHTML=tiles.map((q,i)=>'<div class="rt" style="animation-delay:'+(i*.07+.15).toFixed(2)+'s"><u>'+q[0]+'</u><b>'+q[2]+'</b><small>'+q[1]+'</small></div>').join('');
 const sc=$('rs-stars').children;for(let i=0;i<3;i++){sc[i].className=i<stars?'on':'';sc[i].style.animationDelay=(.5+i*.35)+'s'}
 for(let i=0;i<stars;i++)setTimeout(()=>{if(state=='end')snd('star')},650+i*350);
 const r=rankOf(S.lvl);$('rs-lv').innerHTML=S.lvl>L0?'⬆ '+t('lvl')+' '+S.lvl+' — '+r[4]+' '+(ar?r[2]:r[1]):t('lvl')+' '+S.lvl;
 $('rs-xpf').style.width=Math.min(100,S.xp/(S.lvl*120)*100)+'%';
 $('nx').style.display=win&&MI.s<LVMAX?'':'none';show('end')}

function tapGate(){if(/appassets\.local/.test(location.host)||isFS())return;const el=$('tap');el.style.display='flex';el.addEventListener('pointerup',()=>{el.style.display='none';fs();ainit()},{once:true})}
/* ===== v14: image UI (weapon icons from the attached sheet, voxel portraits), world pickups with weapon sprites, map gun-pings, sky texture ===== */
const wIc=(i,cls)=>RES.url['wp'+i]?'<img class="'+(cls||'wi')+'" src="'+RES.url['wp'+i]+'" alt="">':'';
const icoI=(n,cls)=>RES.url[n]?'<img class="'+(cls||'ico')+'" src="'+RES.url[n]+'" alt="">':'';
const faceI=(i,cls)=>RES.url['fc'+i]?'<img class="'+(cls||'fci')+'" src="'+RES.url['fc'+i]+'" alt="">':'';
const TXI={},SPM={};
function imgTex(k){if(TXI[k])return TXI[k];const im=RES.img[k];if(!im)return null;const t_=new THREE.Texture(im);t_.minFilter=THREE.LinearFilter;t_.generateMipmaps=false;t_.anisotropy=4;t_.needsUpdate=true;return TXI[k]=t_}
function pkSprite(ty,idx){const k=ty=='w'?'wp'+idx:ty=='m'?'ammo':'grenade',im=RES.img[k];if(!im)return null;
 let m=SPM[k];if(!m)m=SPM[k]=new THREE.SpriteMaterial({map:imgTex(k),transparent:true,depthWrite:false,fog:false});
 const asp=im.width/im.height,w=ty=='w'?1.75:ty=='m'?1.0:.62,gr=new THREE.Group(),sp=new THREE.Sprite(m);sp.scale.set(w,w/asp,1);sp.position.y=.42+w/asp/2;gr.add(sp);
 const ring=new THREE.Mesh(RINGG||(RINGG=new THREE.CircleGeometry(.62,28)),RINGM||(RINGM=new THREE.MeshBasicMaterial({color:0xffd24a,transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide})));ring.rotation.x=-Math.PI/2;ring.position.y=.04;gr.add(ring);return gr}
let RINGG=null,RINGM=null;
/* sky panorama (user image) with time-of-day tint */
function applySky(){if(typeof SKY==='undefined'||!SKY)return;const im=RES.img&&RES.img.sky;if(!im)return;
 if(!SKY.skyMap.value){const t_=new THREE.Texture(im);t_.wrapS=THREE.RepeatWrapping;t_.wrapT=THREE.ClampToEdgeWrapping;t_.minFilter=THREE.LinearFilter;t_.magFilter=THREE.LinearFilter;t_.generateMipmaps=false;t_.anisotropy=Math.min(4,R.capabilities.getMaxAnisotropy());t_.needsUpdate=true;SKY.skyMap.value=t_}
 SKY.useMap.value=1}
/* ---- map: no enemies shown; close-range gunfire leaves a short-lived marker where the shot came from ---- */
const GPN=[];
function gunPing(x,z){GPN.push({x,z,t:tm});if(GPN.length>12)GPN.shift()}
function pingsMini(c,s,dot){for(let i=GPN.length-1;i>=0;i--){const q=GPN[i],age=tm-q.t;if(age>3.4){GPN.splice(i,1);continue}
  let dx=(q.x-P.x)*s,dz=(q.z-P.z)*s;const d=Math.hypot(dx,dz);if(d>50){dx*=50/d;dz*=50/d}
  const k=age/3.4;c.save();c.globalAlpha=1-k;c.fillStyle='#ff5a3a';c.strokeStyle='#ffd0a0';c.lineWidth=1.5;c.beginPath();c.arc(dx,dz,3+(1-k)*1.5,0,7);c.fill();c.beginPath();c.arc(dx,dz,4+k*11,0,7);c.stroke();c.restore()}}
function pingsFull(c,X,Z){for(const q of GPN){const age=tm-q.t;if(age>3.4)continue;const k=age/3.4;c.save();c.globalAlpha=1-k;c.fillStyle='#ff5a3a';c.strokeStyle='#ffe0b0';c.lineWidth=2;c.beginPath();c.arc(X(q.x),Z(q.z),4.5,0,7);c.fill();c.beginPath();c.arc(X(q.x),Z(q.z),6+k*18,0,7);c.stroke();c.restore()}}

/* ===== v17: lobby parade only (cars + boats from the Kenney sheets drive / sail along the bottom). The shop / collection was removed - the vehicles, boats and houses now live inside the game world. ===== */
const PAR_C=['veh_01','veh_02','veh_03','veh_04','veh_07','veh_08','veh_09','veh_10','veh_13','veh_14','veh_15','veh_16','veh_20','veh_21','veh_22','veh_23','veh_24','veh_25','veh_29','veh_30'],
 PAR_B=['boat_00','boat_01','boat_03','boat_10','boat_14','boat_15','boat_16','boat_18','boat_19','boat_24','boat_27','boat_29','boat_30','boat_33','boat_35','boat_38'];
function paradeTick(){if(state!='menu'||document.hidden)return;const mn=$('menu');if(!mn||!mn.classList.contains('on'))return;const box=$('lb-par');if(!box||box.children.length>4)return;
 const boat=Math.random()<.35,l=(boat?PAR_B:PAR_C).filter(k=>RES.url[k]);if(!l.length)return;const k=l[(Math.random()*l.length)|0],im=document.createElement('img');
 const big=boat&&/_(00|01|03|10|18|30|38)$/.test(k);im.src=RES.url[k];im.className='pa '+(boat?'bt':'');im.style.height=(big?80:54+((Math.random()*14)|0))+'px';im.style.bottom=(boat?2:8+((Math.random()*8)|0))+'px';
 const dur=(boat?19:13)+Math.random()*6,rtl=Math.random()<.4;im.style.animationDuration=dur+'s';if(rtl)im.classList.add('rl');box.appendChild(im);setTimeout(()=>im.remove(),dur*1000+300)}
setInterval(paradeTick,3600);

/* ===== v17: sprite scenery built from the attached Kenney sheets =====
   trees, rocks, cliffs, plants, fences, tents, villas, parked cars, boats and house furniture are camera-facing sprites
   drawn through ONE instanced draw call per image (cylindrical billboards + soft blob shadows). ===== */
const SPI=new Map();let SPG=null,SPSH=null,SPT=null,SPTM=null,SPSG=null;
const SPU={map:{value:null},tint:{value:new THREE.Vector3(1,1,1)},uTime:{value:0},a2c:{value:0}};
const sK=(p,list)=>list.map(i=>p+('00'+i).slice(-3)),sK2=(p,list)=>list.map(i=>p+('0'+i).slice(-2));
const SC={
 tree:sK('a_',[28,31,41,64,29,30,63,76]),
 pine:sK('a_',[10,15,17,25,37,38,50,61]),
 rockS:sK('a_',[7,11,12,13,14,20,21,22,23,24,26,39]),
 rockM:sK('a_',[6,8,9,36,18,32,42,47,48,49,51,53,56,57,58,59,62,65,73,77]),
 spire:sK('a_',[0,2,3,5,33,34,35,44,45,52]),
 cliff:sK('c_',[8,9,10,17,18,19,24,29,30,31,32,36,37,38,39,40,44,46]),
 flower:sK('a_',[99,105,106,107,108,112,113,114,115,116,123]),
 shroom:sK('a_',[124,125,126,115]),
 grass:sK('a_',[130,131,133,136,138,147,150,158,159,165]),
 cactus:sK('a_',[140,149]),
 fence:sK('a_',[96,100,101,102,109,118,119,120]),
 tent:['a_086','a_088','c_047'],
 log:['a_170','a_163','a_164'],
 stump:['a_065','a_077','a_161'],
 ring:['a_066','a_078'],
 box:['veh_26','veh_34','veh_32'],
 car:sK2('veh_',[8,10,13,14,15,16,20,21,22,23,24,25,29]),
 heavy:sK2('veh_',[1,2,3,4,7,9,30]),
 kart:sK2('veh_',[17,18,19,27,28]),
 boat:sK2('boat_',[0,1,3,10,11,12,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,33,35,36,37,38,39,41,42]),
 boatS:sK2('boat_',[14,19,22,24,25,26,27,28,33,34,35,36,41]),
 villa:sK2('home_',[4,5,6,9,10,11,12,14,15,18]),
 dock:['boat_31','boat_32']};
const sKeyOK=k=>!!RES.img[k];
const sPick=cat=>{const l=SC[cat].filter(sKeyOK);return l.length?l[(Math.random()*l.length)|0]:null};
let SPCAP=null,VSTYLE=false;const SPMAT=new Map();
function sprMat(key,flip){const k2=key+(flip?'~':'');let m=SPMAT.get(k2);if(m)return m;const t0=sprTex(key);if(!t0)return null;let t_=t0;
 if(flip){t_=t0.clone();t_.wrapS=THREE.RepeatWrapping;t_.repeat.x=-1;t_.offset.x=1;t_.needsUpdate=true}
 m=new THREE.SpriteMaterial({map:t_,alphaTest:.45,transparent:false,depthWrite:true,fog:false});SPMAT.set(k2,m);return m}
function sprObj(key,x,y,z,h,fl){const im=RES.img[key],m=sprMat(key,fl&1);if(!im||!m)return null;const w=h*im.width/im.height,s_=new THREE.Sprite(m);s_.center.set(.5,0);s_.scale.set(w,h,1);s_.position.set(x,y,z);world.add(s_);return{s:s_,w}}
/* v21: flat camera-facing image scenery removed from the map - only real 3-D meshes are placed */
function sprAdd(key,x,y,z,h,fl){return 0}
function sprAddW(key,x,y,z,w,fl){const im=RES.img[key];if(!im)return 0;return sprAdd(key,x,y,z,w*im.height/im.width,fl),w}
const SPTX=new Map();
function sprTex(key){let c=SPTX.get(key);if(c)return c;const im=RES.img[key];if(!im)return null;const t_=new THREE.Texture(im);t_.minFilter=THREE.LinearMipmapLinearFilter;t_.magFilter=THREE.LinearFilter;t_.generateMipmaps=true;t_.anisotropy=Math.min(4,R.capabilities.getMaxAnisotropy());t_.needsUpdate=true;SPTX.set(key,t_);return t_}
let SPMESH=[];const VIL=[];
function sprReset(){VIL.length=0;for(const m of SPMESH){try{m.geometry.dispose();m.material.dispose()}catch(e){}}SPMESH=[];SPI.clear()}
const SPV='attribute vec3 iPos;attribute vec3 iSz;uniform float uTime;varying vec2 vUv;void main(){vUv=uv;float fl=iSz.z;if(mod(fl,2.)>.5)vUv.x=1.-vUv.x;vec3 c=cameraPosition-iPos;c.y=0.;float l=length(c);vec3 f=l>.001?c/l:vec3(0.,0.,1.);vec3 r=vec3(f.z,0.,-f.x);vec3 p=iPos+r*position.x*iSz.x+vec3(0.,position.y*iSz.y,0.);if(fl>1.5)p.y+=sin(uTime*1.7+iPos.x*.31+iPos.z*.17)*.07;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}';
const SPF='uniform sampler2D map;uniform vec3 tint;uniform float a2c;varying vec2 vUv;void main(){vec4 c=texture2D(map,vUv);float a=smoothstep(.42,.92,c.a);if(a<.03||(a2c<.5&&a<.5))discard;gl_FragColor=vec4(c.rgb*tint,a2c>.5?a:1.);}';
const SHV='attribute vec3 iPos;attribute vec3 iSz;varying vec2 vUv;void main(){vUv=uv;vec3 p=vec3(iPos.x+position.x*iSz.x,iPos.y+.05,iPos.z+position.y*iSz.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}';
const SHF='varying vec2 vUv;void main(){float d=length(vUv-.5)*2.;float a=smoothstep(1.,.15,d)*.34;gl_FragColor=vec4(0.,0.,0.,a);}';
function sprGeo(flat){const g=new THREE.InstancedBufferGeometry(),pl=new THREE.PlaneGeometry(1,1);if(!flat)pl.translate(0,.5,0);else pl.rotateX(-Math.PI/2);
 g.index=pl.index;g.setAttribute('position',pl.attributes.position);g.setAttribute('uv',pl.attributes.uv);return g}
/* build the instanced meshes for everything queued since the last buildWorld */
function sprFlush(){
 SPSH=[];
 for(const [key,e] of SPI){const n=e.l.length/6;if(!n)continue;const tx=sprTex(key);if(!tx)continue;
  const g=sprGeo(false),pos=new Float32Array(n*3),sz=new Float32Array(n*3);
  for(let i=0;i<n;i++){pos[i*3]=e.l[i*6];pos[i*3+1]=e.l[i*6+1];pos[i*3+2]=e.l[i*6+2];sz[i*3]=e.l[i*6+3];sz[i*3+1]=e.l[i*6+4];sz[i*3+2]=e.l[i*6+5];
   if(!(e.l[i*6+5]>1.5)&&(e.l[i*6+3]>.3))SPSH.push(e.l[i*6],e.l[i*6+1],e.l[i*6+2],e.l[i*6+3]*(e.l[i*6+4]>4?.5:.78),e.l[i*6+3]*(e.l[i*6+4]>4?.3:.55))}
  g.setAttribute('iPos',new THREE.InstancedBufferAttribute(pos,3));g.setAttribute('iSz',new THREE.InstancedBufferAttribute(sz,3));g.instanceCount=n;
  const mt=new THREE.ShaderMaterial({uniforms:{map:{value:tx},tint:SPU.tint,uTime:SPU.uTime,a2c:SPU.a2c},vertexShader:SPV,fragmentShader:SPF,side:THREE.DoubleSide,alphaToCoverage:true});
  const m=new THREE.Mesh(g,mt);m.frustumCulled=false;m.userData.nochunk=1;m.userData.dyn=1;m.renderOrder=1;world.add(m);SPMESH.push(m)}
 const n=SPSH.length/5;
 if(n){const g=sprGeo(true),pos=new Float32Array(n*3),sz=new Float32Array(n*3);
  for(let i=0;i<n;i++){pos[i*3]=SPSH[i*5];pos[i*3+1]=SPSH[i*5+1];pos[i*3+2]=SPSH[i*5+2];sz[i*3]=SPSH[i*5+3];sz[i*3+1]=SPSH[i*5+4]}
  g.setAttribute('iPos',new THREE.InstancedBufferAttribute(pos,3));g.setAttribute('iSz',new THREE.InstancedBufferAttribute(sz,3));g.instanceCount=n;
  const mt=new THREE.ShaderMaterial({vertexShader:SHV,fragmentShader:SHF,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const m=new THREE.Mesh(g,mt);m.frustumCulled=false;m.userData.nochunk=1;m.userData.dyn=1;m.renderOrder=0;world.add(m);SPMESH.push(m)}
 SPI.clear();SPSH=null}
function sprTint(){SPU.tint.value.set(1,1,1)}
/* ---- replacements for the old 3-D scenery ---- */
var AT_TREES=['trees_01','trees_02','trees_03','trees_04','trees_05','trees_06','trees_07','trees_08','trees_09','trees_10'],AT_ROCKS=['rocks_01','rocks_02','rocks_03','rocks_04','rocks_05','rocks_06','rocks_07','rocks_08','rocks_09','rocks_10'],AT_GRASS=['grass_ground_01','grass_ground_02','grass_ground_03','grass_ground_04','grass_ground_05','grass_ground_06','grass_ground_07','grass_ground_08','grass_ground_09','grass_ground_10'],AT_SIGNS=['signs_01','signs_02','signs_03','signs_04','signs_05','signs_06','signs_07','signs_08','signs_09','signs_10'],AT_MTN=['mountains_01','mountains_02','mountains_03','mountains_04','mountains_05','mountains_06','mountains_07','mountains_08','mountains_09','mountains_10'];
function aProp(name,h){const info=AST.info&&AST.info(name);if(!info)return null;const mesh=AST.mesh(name);if(!mesh)return null;const s=h/info.h;mesh.scale.setScalar(s);mesh.position.y=-info.mn[1]*s;return mesh}
/* ===== v53: real 3-D trees and rocks (instanced, so thousands cost only a few draw calls) ===== */
const TQ={tk:[],pn:[],lf:[],pl:[],rk:[]};
function tree(x,z){if(!treeClear(x,z))return false;
 const h=rnd(6.5,10.5),pine=Math.random()<.42,c=pick([0x2f6b2f,0x356f2a,0x275c28,0x3f8a3a,0x24582a,0x4a8f3c]);
 TQ.tk.push([x,z,h,rnd(0,6.283),.82+Math.random()*.36]);
 if(pine){for(let i=0;i<3;i++)TQ.pn.push([x,z,h,c,i])}
 else{TQ.lf.push([x,z,h,c,0]);TQ.lf.push([x,z,h,c,1])}
 CO.push({x,z,w:1.2,d:1.2,h:h*.5,tree:true,ms:[]});return true}
function palm(x,z){const h=rnd(7.5,10);
 TQ.tk.push([x,z,h*1.06,rnd(0,6.283),.55]);
 for(let i=0;i<6;i++)TQ.pl.push([x,z,h,rnd(0,6.283),i]);
 CO.push({x,z,w:.95,d:.95,h:3,tree:true,ms:[]})}
function rock(x,z,s){if(onRoad(x,z,19+s*1.2))return;const h=s*rnd(.55,.9);
 TQ.rk.push([x,z,s,h,rnd(0,6.283),rnd(0,6.283)]);
 CO.push({x,z,w:s*2.15,d:s*2.15,h:Math.max(1.1,h*1.05),rk:1})}
function flushScenery(){
 const D=new THREE.Object3D(),C=new THREE.Color();
 const put=(geo,mat,list,fn,fnc)=>{const n=list.length;if(!n)return;const im=new THREE.InstancedMesh(geo,mat,n);let any=0;
  for(let i=0;i<n;i++){const q=list[i];fn(D,q);D.updateMatrix();im.setMatrixAt(i,D.matrix);if(fnc&&typeof im.setColorAt==='function'){try{C.setHex(fnc(q));im.setColorAt(i,C);any=1}catch(e){}}}
  im.instanceMatrix.needsUpdate=true;if(any&&im.instanceColor)im.instanceColor.needsUpdate=true;
  im.castShadow=S.q>0;im.userData.nochunk=1;im.userData.dyn=1;world.add(im);return im};
 put(new THREE.CylinderGeometry(.13,.26,1,6),M(0x6a4a2c),TQ.tk,(D,q)=>{D.position.set(q[0],q[2]*.26,q[1]);D.rotation.set(0,q[3],0);D.scale.set(q[4],q[2]*.52,q[4])});
 put(new THREE.ConeGeometry(1,1,7),M(0x2c5e33),TQ.pn,(D,q)=>{const i=q[4]||0,y=q[2]*(.44+i*.15),r=(1.15-i*.26)*q[2]*.17,hh=q[2]*(.34-i*.05);D.position.set(q[0],y,q[1]);D.rotation.set(0,q[0]*.7+i*.7,0);D.scale.set(r,hh,r)},q=>q[3]);
 put(new THREE.IcosahedronGeometry(1,1),M(0x3b7d33),TQ.lf,(D,q)=>{const up=q[4]?1:0;D.position.set(q[0],q[2]*(up?.74:.55),q[1]);D.rotation.set(0,q[0]*.5,0);const r=up?q[2]*.19:q[2]*.23;D.scale.set(r,q[2]*(up?.22:.18),r)},q=>q[3]);
 put(new THREE.IcosahedronGeometry(1,1),M(0x2f7a3a),TQ.pl,(D,q)=>{const a=q[4]/6*6.283+.4;D.position.set(q[0]+Math.cos(a)*q[2]*.16,q[2]*.98,q[1]+Math.sin(a)*q[2]*.16);D.rotation.set(0,-a,.18);D.scale.set(q[2]*.13,q[2]*.03,q[2]*.42)});
 put(new THREE.IcosahedronGeometry(1,1),M(0x8a8070),TQ.rk,(D,q)=>{D.position.set(q[0],q[3]*.42,q[1]);D.rotation.set(q[4],q[5],0);D.scale.set(q[2]*.95,q[3],q[2]*.85)},q=>pick([0x7a7a7a,0x8a8070,0x666666,0x6a655c,0x9a8a74]))}

/* big rock walls / cliffs (solid 3-D scenery, no flat images) */
function cliffAt(x,z,h){if(!sprOK(x,z,6)||onRoad(x,z,26))return;const n=2+(Math.random()*3|0);for(let i=0;i<n;i++){const a=i/n*6.283,s=rnd(h*.42,h*.78);shp(GD,x+Math.cos(a)*rnd(1,4),s*.42,z+Math.sin(a)*rnd(1,4),s*.95,s,s*.85,pick([0x7a6a58,0x8a7a66,0x6a5e50,0x9a8a74]))}CO.push({x,z,w:h*1.3,d:h*1.3,h:h*.9,rk:1})}
const sprOK=(x,z,m,nf)=>!inWater(x,z,m||6)&&!onRoad(x,z,m?m+4:12)&&free(x,z)&&(nf||!FEAT.some(f=>Math.hypot(x-f.x,z-f.z)<f.r))&&Math.abs(x)<MAX_COORD-14&&z<CZ-60&&z>-MAX_COORD+14;
/* ---- ground cover ---- */
function groundCover(qs){return;const n=Math.round(520*qs);
 for(let i=0;i<n;i++){const x=rnd(-MAX_COORD+12,MAX_COORD-12),z=rnd(-MAX_COORD+12,CZ-62);if(!sprOK(x,z,3))continue;
  const r=Math.random(),cat=r<.34?'grass':r<.72?'flower':r<.82?'shroom':r<.9?'stump':r<.95?'log':'cactus',k=sPick(cat);if(!k)continue;
  const h=cat=='grass'?rnd(.55,1.05):cat=='flower'?rnd(.55,.9):cat=='shroom'?rnd(.5,.8):cat=='stump'?rnd(.7,1.1):cat=='log'?rnd(.6,1):rnd(1.6,2.6);
  const w=sprAdd(k,x,0,z,h,Math.random()<.5?1:0);if(cat=='stump'||cat=='log')CO.push({x,z,w:Math.max(.9,w*.7),d:.9,h:.6})}}
/* ---- villas (sprite houses) along the roads, parked cars, moored boats ---- */
function villas(){const spots=[];
 for(const rx of ROADX)for(let z=-560;z<=470;z+=70){const sd=Math.random()<.5?-1:1;spots.push([rx+sd*(22+rnd(0,5)),z+rnd(-10,10)])}
 for(const rz of ROADZ)for(let x=-560;x<=560;x+=76){const sd=Math.random()<.5?-1:1;spots.push([x+rnd(-10,10),rz+sd*(24+rnd(0,5))])}
 spots.sort(()=>Math.random()-.5);let n=0;
 for(const s of spots){if(n>=38)break;const x=s[0],z=s[1];if(!sprOK(x,z,16)||Math.hypot(x,z)<90)continue;
  const near=CO.some(c=>!c.tree&&c.h>3&&Math.abs(x-c.x)<c.w/2+12&&Math.abs(z-c.z)<c.d/2+12);if(near)continue;
  const k=sPick('villa');if(!k)break;const h=rnd(8.6,12.2),im=RES.img[k],w=h*im.width/im.height,fw=clamp(w*.62,9.5,13),fd=clamp(w*.5,9.5,12);
  const n0=world.children.length,pk0=PK.length;SPCAP=[];VSTYLE=true;
  bld(x,z,fw,fd,7);VSTYLE=false;                                   /* the real house: walls, door, stairs, two floors, furniture, loot */
  const caps=SPCAP;SPCAP=null;
  const parts=[];for(let q=n0;q<world.children.length;q++){const o=world.children[q];if(o.isMesh){o.userData.nochunk=1;o.userData.dyn=1;parts.push(o)}}
  const hs=HOUSES[HOUSES.length-1];if(hs&&hs.pivot){hs.pivot.userData.nochunk=1;parts.push(hs.pivot)}
  for(const c of caps)parts.push(c);
  const V={x,z,r:Math.max(fw,fd)/2+9,spr:null,parts,in:true};for(const p_ of parts)p_.visible=true;   /* v21: no flat villa image - show the real house */
  for(let q=pk0;q<PK.length;q++){PK[q].vl=null;PK[q].m.visible=true}
  FEAT.push({x,z,r:Math.max(fw,fd)/2+4});n++;
  if(Math.random()<.5){const cx=x+rnd(-1,1)*4,cz=z+(z>0?-1:1)*(fd/2+3.4);if(sprOK(cx,cz,5,true))VEH.push(mkVeh(pick(['sedan','jeep','buggy']),cx,cz,Math.random()*6.28))}}}
function villaUpd(dt){villaT-=dt;if(villaT>0)return;villaT=.2;
 for(const V of VIL){const d=Math.hypot(P.x-V.x,P.z-V.z),inn=V.in?d<V.r+3:d<V.r;
  if(inn!==V.in){V.in=inn;for(const o of V.parts)o.visible=inn;if(V.spr)V.spr.visible=!inn&&d<300;for(const p of PK)if(p.vl===V)p.m.visible=inn}
  else if(V.spr&&!inn){const vis=d<300;if(V.spr.visible!==vis)V.spr.visible=vis}}}
let villaT=0;
/* ---- drivable sprite vehicles (cars, karts, trucks, boats, ships): the image is the vehicle, billboard-mirrored by heading ---- */
const SVT={car:{max:26,acc:1.7,turn:2.1,hp:270,R:1.35,h:[1.9,2.4]},kart:{max:30,acc:2.3,turn:2.7,hp:190,R:1.1,h:[1.5,1.9]},truck:{max:19,acc:1.2,turn:1.6,hp:480,R:1.7,ram:17,dm:1.5,h:[2.6,3.4]},
 boat:{max:19,acc:1.5,turn:2.3,tf:2.5,hp:240,R:1.35,dm:1.2,boat:1,h:[1.8,2.8]},ship:{max:13,acc:.9,turn:1.5,tf:3,hp:620,R:2.3,dm:1,boat:1,ram:15,h:[3.6,6]}};
const HEAVY=/^veh_(01|02|03|04|07|09|30)$/,KART=/^veh_(17|18|19|27|28)$/,SHIP=/^boat_(00|01|03|10|18|30|38|39|40|42)$/;
function sprShadow(g,w){const m=new THREE.Mesh(SHG||(SHG=new THREE.CircleGeometry(.5,20)),SHM||(SHM=new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.3,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})));m.rotation.x=-Math.PI/2;m.position.y=.06;m.scale.set(w*.9,w*.55,1);g.add(m)}
let SHG=null,SHM=null;
function mkSprVeh(key,x,z,yaw){const kind=SHIP.test(key)?'ship':key.startsWith('boat')?'boat':HEAVY.test(key)?'truck':KART.test(key)?'kart':'car',T_=SVT[kind],im=RES.img[key],mt=sprMat(key,0);
 const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.userData.nochunk=1;g.userData.dyn=1;const h=rnd(T_.h[0],T_.h[1]),w=h*im.width/im.height;
 const sp=new THREE.Sprite(mt);sp.center.set(.5,0);sp.scale.set(w,h,1);b.add(sp);sprShadow(g,w);g.position.set(x,0,z);g.rotation.y=yaw;world.add(g);
 return{ty:kind,key,m:g,b,wh:[],spr:sp,fl:0,x,z,yaw,sp:0,hp:T_.hp,mhp:T_.hp,T:T_,st:0,psp:0,pt:0,occ:false,fxT:0,y:0}}
function sprFlip(v){if(!v.spr)return;const e=cam.matrixWorld.elements,hx=-Math.sin(v.yaw),hz=-Math.cos(v.yaw),d=hx*e[0]+hz*e[2];
 if(Math.abs(d)>.28){const fl=d<0?1:0;if(fl!==v.fl){v.fl=fl;const m=sprMat(v.key,fl);if(m)v.spr.material=m}}}
function parkedCars(){let n=0;
 for(let g=0;g<260&&n<8;g++){const rx=pick(ROADX),z=rnd(-560,470),sd=Math.random()<.5?-1:1,x=rx+sd*rnd(10,13);if(!sprOK(x,z,2,true)||Math.abs(x)<40&&Math.abs(z)<60)continue;
  VEH.push(mkVeh(pick(['sedan','jeep','buggy','sedan']),x,z,sd>0?0:Math.PI));n++}
 for(let g=0;g<160&&n<12;g++){const rz=pick(ROADZ),x=rnd(-560,560),sd=Math.random()<.5?-1:1,z=rz+sd*rnd(10,13);if(!sprOK(x,z,2,true))continue;
  VEH.push(mkVeh(pick(['sedan','jeep','buggy']),x,z,Math.PI/2));n++}}
/* ===== v22: sailable 3-D boats, real furniture, 3-D tents, roof-access apartment blocks, walls, river banks ===== */
const BTT={max:17,acc:1.35,turn:2.15,tf:2.6,hp:320,R:1.5,dm:1.15,boat:1};
function mkBoat3D(x,z,yaw,big){
 const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.userData.nochunk=1;g.userData.dyn=1;
 const L=big?7.4:5.4,W=big?2.6:1.95,H=big?.95:.68;
 /* v31: boats are back to the old hand-built 3-D hull + sail model (no flat billboard image) */
 {const L=big?7.4:5.4,W=big?2.6:1.95,H=big?.95:.68;
 const hullM=MM(pick([0xf0ece2,0x2f5f8a,0xb03a2e,0x2f6b3a,0xd8b23a])),deck=M(0xa87e4e),wood=M(0x7a5630),trim=MM(0xc9ccd2),dark=M(0x22262b),sailM=S.q==2?new THREE.MeshStandardMaterial({color:0xf6f2e4,roughness:.92,side:THREE.DoubleSide}):new THREE.MeshLambertMaterial({color:0xf6f2e4,side:THREE.DoubleSide});
 const add=(geo,sx,sy,sz,px,py,pz,mt,rx,rz)=>{const m=new THREE.Mesh(geo,mt);m.scale.set(sx,sy,sz);m.position.set(px,py,pz);if(rx)m.rotation.x=rx;if(rz)m.rotation.z=rz;b.add(m);if(S.q>0)m.castShadow=true;return m};
 add(GB,W,H,L*.86,0,H*.55,0,hullM);
 add(GK,W*.5,L*.3,H*.55,0,H*.62,-L*.52,hullM,-Math.PI/2);
 add(GB,W*.92,.09,L*.78,0,H+.05,0,deck);
 add(GB,W*.98,.16,L*.96,0,H*.9,0,hullM);
 add(GB,.1,.22,L*.9,-W*.44,H+.16,0,trim);add(GB,.1,.22,L*.9,W*.44,H+.16,0,trim);
 add(GB,W*.9,.22,.1,0,H+.16,L*.45,trim);
 if(big){add(GB,W*.66,1.5,L*.3,0,H+1.05,L*.04,hullM);add(GB,W*.56,.55,L*.26,0,H+1.38,L*.04,dark);add(GB,W*.72,.12,L*.36,0,H+1.8,L*.04,hullM)}
 const mh=big?4.6:3.2;
 add(CY,.09,mh,.09,0,H+mh/2,L*.06,wood);
 add(GB,.07,.12,L*.56,0,H+mh*.83,L*.06,wood);
 add(GB,.05,mh*.52,L*.4,0,H+mh*.6,L*.09,sailM);
 add(GB,.05,.9,.05,0,H+mh*.94,-L*.16,wood);
 add(GB,W*.6,.18,.55,0,H*.95,L*.24,wood);
 add(GB,.36,.5,.4,0,H+.25,L*.42,dark);
 add(SPH,.1,.1,.1,0,H+.35,-L*.45,MB(0xfff0b0));
 }
g.position.set(x,0,z);g.rotation.y=yaw;world.add(g);
 return{ty:'boat',m:g,b,wh:[],x,z,yaw,sp:0,hp:BTT.hp,mhp:BTT.hp,T:BTT,st:0,psp:0,pt:0,occ:false,fxT:0,y:0};
}
function dock3(x,z,dir){
 const lg=9,wd=2.6,cz=z+dir*-lg/2;
 bx(x,0,cz,wd,.8,lg,0x8a6438,false);CO.push({x,z:cz,w:wd,d:lg,h:.8,st:1});
 bx(x,0,z+dir*.7,wd,.4,1.5,0x7a5630,false);CO.push({x,z:z+dir*.7,w:wd,d:1.5,h:.4,st:1});
 for(let i=0;i<4;i++){const zz=z+dir*-(i+1)*lg/4;for(const sx of[-wd*.42,wd*.42])bx(x+sx,.05,zz,.26,1.4,.26,0x5e422a,false)}
 for(const sx of[-wd*.42,wd*.42])bx(x+sx,.8,cz,.12,.9,lg,0x7a5630,false);
 for(let i=0;i<5;i++)bx(x,1.58,z+dir*-(i+.5)*lg/5,wd+.15,.1,.3,0x6b4a2c,false);
}
function boatsDecor(){let n=0;const spots=[];
 for(let x=-540;x<=540;x+=84){spots.push([x+rnd(-10,10),118.4,Math.PI/2],[x+rnd(-10,10),-438,Math.PI/2])}
 for(let z=-700;z<=90;z+=78){spots.push([267,z,0],[-423,z,Math.PI])}
 for(let x=-520;x<=520;x+=96)spots.push([x+rnd(-14,14),CZ+22,rnd(0,6.28)]);
 for(const s of spots){if(n>=48)break;const x=s[0],z=s[1];if(Math.abs(x)>MAX_COORD-8)continue;if(!inWater(x,z,1))continue;if(NW.some(q=>x>q.x0-12&&x<q.x1+12&&z>q.z0-12&&z<q.z1+12))continue;
  VEH.push(mkBoat3D(x,z,s[2],Math.random()<.35));n++}
 for(const q of[[-210,126.8],[-60,126.8],[150,126.8],[380,126.8],[-300,CZ-2],[60,CZ-2]])dock3(q[0],q[1],q[1]>200?-1:1);
}
/* ---- 3-D tents ---- */
function tent3(px,pz,rot,sc,c){
 const g=new THREE.Group();g.position.set(px,0,pz);g.rotation.y=rot;g.userData.nochunk=1;
 const mat=M(c),dark=M(0x2a2a24),pole=MM(0x9a9a9a);
 const body=new THREE.Mesh(new THREE.ConeGeometry(2.05,2.5,4),mat);body.position.y=1.25;body.rotation.y=Math.PI/4;body.scale.set(1,1,1.12);if(S.q>0)body.castShadow=true;g.add(body);
 const door=new THREE.Mesh(GB,dark);door.scale.set(1.0,1.45,.08);door.position.set(0,.73,1.04);g.add(door);
 const flap=new THREE.Mesh(GB,mat);flap.scale.set(.5,.9,.05);flap.position.set(.38,.95,1.08);flap.rotation.z=.2;g.add(flap);
 const pl=new THREE.Mesh(CY,pole);pl.scale.set(.05,3,.05);pl.position.y=1.5;g.add(pl);
 g.scale.setScalar(sc||1);world.add(g);CO.push({x:px,z:pz,w:3.1*(sc||1),d:3.1*(sc||1),h:2.2*(sc||1)});
}
/* ---- camps: tents, fire ring, logs, fences, loot ---- */
function camp(cx,cz){const p0=rpos(cx,cz,0,24),x=p0.x,z=p0.z;if(!sprOK(x,z,8))return;const nT=2+(Math.random()<.5?1:0);
 for(let i=0;i<nT;i++){const a=i/nT*6.283+rnd(-.3,.3),px=x+Math.cos(a)*5.8,pz=z+Math.sin(a)*5.8;
  tent3(px,pz,a+Math.PI,pick([.9,1,1.1]),pick([0x9a8a5a,0x7a7448,0xb0a070,0x6f6a3f]))}
 for(let i=0;i<6;i++){const a=i/6*6.283;shp(GD,x+Math.cos(a)*.85,.18,z+Math.sin(a)*.85,.24,.3,.24,0x6a635b)}
 shp(GK,x,.45,z,.55,.5,.55,0xff8a2a);shp(GI,x,.2,z,.7,.2,.7,0x3a2a20);
 for(let i=0;i<4;i++){const a=rnd(0,6.28);shp(GC,x+Math.cos(a)*9,.25,z+Math.sin(a)*9,.28,.5,.28,0x5b3a1e)}
 addPK('m',x+2.4,z-2.6,undefined,0);addPK('h',x-2.6,z+2.3,undefined,0);FEAT.push({x,z,r:10})}
function roadSideDecor(){
 /* v49: the coloured sphere clutter along the roads is gone - roadsides stay clean grass */ const ADS=[['IRON FRONT','BATTLE ROYALE','#ff7a00','#241000'],['🔥 LOOT','SURVIVE & WIN','#ffb703','#2a1600'],['SQUAD OF 4','100 PLAYERS','#00e5ff','#06222a'],['⚡ SPEED','DRIVE & FIGHT','#ff3d5a','#26040a'],['IRON CITY','DOWNTOWN','#7fe3ff','#061a24']];
 const ADSP=[[18,80,0],[-18,-70,0],[170,24,Math.PI/2],[-150,-36,Math.PI/2],[330,60,0],[-330,-90,0],[28,-260,0],[-24,220,0],[16,420,0],[-300,250,Math.PI/2]];
 for(let i=0;i<ADSP.length;i++){const p=ADSP[i],a=ADS[i%ADS.length];billboardAt(p[0],p[1],p[2],a)}}
function billboardAt(x,z,rot,a){
 if(inWater(x,z,3)||z>CZ-50)return;
 const cv=document.createElement('canvas');cv.width=512;cv.height=256;const c=cv.getContext('2d'),g=c.createLinearGradient(0,0,512,256);g.addColorStop(0,a[2]);g.addColorStop(1,a[3]);c.fillStyle=g;c.fillRect(0,0,512,256);
 c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=10;c.strokeRect(8,8,496,240);c.fillStyle='#fff';c.textAlign='center';c.font='bold 64px Tahoma,Arial';c.fillText(a[0],256,120);
 c.font='bold 34px Tahoma,Arial';c.fillStyle='rgba(255,255,255,.92)';c.fillText(a[1],256,180);c.font='bold 26px Tahoma,Arial';c.fillText('IRONFRONT3D',256,224);
 const t_=new THREE.CanvasTexture(cv);t_.anisotropy=4;const m=new THREE.Mesh(new THREE.PlaneGeometry(9,4.5),new THREE.MeshBasicMaterial({map:t_,side:THREE.DoubleSide}));m.position.set(x,5,z);m.rotation.y=rot;world.add(m);
 for(const sx of[-3.2,3.2]){const q=new THREE.Mesh(GB,M(0x6b6f76));q.scale.set(.28,5,.28);q.position.set(x+Math.cos(rot)*sx,2.5,z-Math.sin(rot)*sx);world.add(q)}}
var TRAFFIC=[];
function driveTraffic(){let n=0;
 for(const v of TRAFFIC){if(v.hp<=0||v.occ)continue;
  const e=ES.find(o=>o.t=='e'&&!o.dead&&!o.veh&&!o.sq&&!o.zk&&Math.abs(o.y||0)<2);if(!e)break;
  e.veh=v;e.tg=null;e.vtgt=null;e.vbT=9;v.bot=e;v.occ=true;e.x=v.x;e.z=v.z;e.y=v.y||0;if(e.m)e.m.visible=false;n++}
 return n}
function traffic(){let n=0;
 for(let i=0;i<220&&n<10;i++){const ax=Math.random()<.5,road=ax?pick(ROADX):pick(ROADZ),lane=road+(Math.random()<.5?3.4:-3.4);
  const x=ax?lane:rnd(-MAX_COORD+140,MAX_COORD-140),z=ax?rnd(-MAX_COORD+140,CZ-140):lane;
  if(inWater(x,z,12)||!ax&&Math.abs(x)<40&&Math.abs(z)<70)continue;
  const v=mkVeh(pick(['sedan','jeep','buggy']),x,z,ax?0:Math.PI/2);
  v.traf={ax,dir:Math.random()<.5?1:-1,spd:rnd(8,15)};
  const dv=human(0x8a6a4a,0x2a2a2a,0x33373d,0x202020,0);dv.scale.setScalar(.78);dv.position.set(.33,.52,.15);dv.rotation.y=Math.PI;v.b.add(dv);v.dv=dv;TRAFFIC.push(v);
  VEH.push(v);n++}}
/* v49: keep the asphalt clear - a parked car is moved to the nearest shoulder */
function parkOff(x,z){
 const push=(v,c)=>{const d=v-c;return Math.abs(d)>=8.6?null:(d<0?c-8.6:c+8.6)};
 for(const rx of ROADX){const v=push(x,rx);if(v!==null){x=v;break}}
 for(const rz of ROADZ){const v=push(z,rz);if(v!==null){z=v;break}}
 return [x,z]}
/* v49: final sweep - no collider, tree, rock or prop may stand on a road */
function roadClear(){
 const keep=[];
 for(const c of CO){
  /* c.b = bridge deck rails, c.cs/c.st = cave + plateau stairs - all kept */
  if(c.b!==undefined||c.cs||c.st){keep.push(c);continue}
  /* v51: use the real footprint, not just the centre - a wide boulder/cliff whose centre is 20 m away
     can still jut into the asphalt. This is what kept blocking some roads. */
  const hw=(+c.w||0)/2,hz=(+c.d||0)/2;let hit=0;
  for(let i=0;i<ROADX.length;i++)if(Math.abs(c.x-ROADX[i])<hw+7){hit=1;break}
  if(!hit)for(let i=0;i<ROADZ.length;i++)if(Math.abs(c.z-ROADZ[i])<hz+7){hit=1;break}
  if(!hit){keep.push(c);continue}
  if(c.ms)for(const m of c.ms){try{m.visible=false}catch(_){}}
  if(c.pivot){try{c.pivot.visible=false}catch(_){}}
 }
 CO.length=0;for(const c of keep)CO.push(c);
}
/* v51: a plateau (with its staircase and its foot boulders) must sit clear of every road */
function mesaFit(x,z,w,d){
 /* footprint + staircase (up to 6.5 m on one side) + asphalt corridor (7 m) */
 const hw=w/2+13.5,hd=d/2+13.5;
 const hit=(X,Z)=>{for(let i=0;i<ROADX.length;i++)if(Math.abs(X-ROADX[i])<hw)return 1;for(let i=0;i<ROADZ.length;i++)if(Math.abs(Z-ROADZ[i])<hd)return 1;return 0};
 if(!hit(x,z))return [x,z];
 for(const st of[16,32,48,64,80,96,112,128])for(const v of[[st,0],[-st,0],[0,st],[0,-st],[st,st],[-st,-st],[st,-st],[-st,st]]){
  const X=x+v[0],Z=z+v[1];
  if(!hit(X,Z)&&Math.abs(X)<MAX_COORD-70&&Z<CZ-90&&Z>-MAX_COORD+70)return [X,Z]}
 return null}
function decorate(qs){groundCover(qs);for(const c of[[-300,-60],[330,-60],[-40,-420],[210,-420],[-470,140],[470,260],[-150,300],[60,-230],[360,-300],[-280,-420],[500,-120],[-100,200]])camp(c[0],c[1]);
 villas();parkedCars();boatsDecor();bikes();apartments();walls();riverDecor();roadSideDecor();traffic();
 for(let i=0,n=0;i<400&&n<24;i++){const x=rnd(-MAX_COORD+20,MAX_COORD-20),z=rnd(-MAX_COORD+20,CZ-80);if(Math.abs(x)<60&&Math.abs(z)<80)continue;if(sprOK(x,z,6)&&!MESAS.some(q=>Math.abs(x-q[0])<q[2]/2+16&&Math.abs(z-q[1])<q[3]/2+20)&&!CAVES.some(c=>Math.abs(x-c[0])<68&&Math.abs(z-c[1])<34)){cliffAt(x,z,rnd(5.5,9));n++}}}
/* ---- v24: apartment blocks, road signs, ground detail, gear props ---- */
function assetsDecor(){
 if(!S2D.ok)return;
 const p2=v=>v<10?'0'+v:''+v;
 /* small village houses just off the roads */
 let hn=0;
 for(let t=0;t<220&&hn<26;t++){const x=rnd(-MAX_COORD+70,MAX_COORD-70),z=rnd(-MAX_COORD+70,CZ-120);
  if(!sprOK(x,z,14)||Math.hypot(x,z)<110)continue;
  const nm='houses_doors_'+p2(1+(rnd(0,9)|0)),h=rnd(6.5,9.5),sp=S2D.gsprite(nm,h,x,0,z);
  if(!sp)break;world.add(sp);CO.push({x,z,w:h*S2D.asp(nm)*.6,d:h*S2D.asp(nm)*.45,h:h*.9});hn++}
 /* traffic signs along every road */
 for(const rx of ROADX)for(let z=-MAX_COORD+90;z<CZ-100;z+=150){if(Math.random()<.35)continue;S2D.inst('signs',null,rx+(Math.random()<.5?-9.5:9.5),z,2.7,0,rnd(-.05,.05))}
 for(const rz of ROADZ)for(let x=-MAX_COORD+90;x<MAX_COORD-90;x+=150){if(Math.random()<.35)continue;S2D.inst('signs',null,x,rz+(Math.random()<.5?-9.5:9.5),2.7,0,rnd(-.05,.05))}
 /* painted grass/soil patches */
 for(let i=0;i<460;i++){const x=rnd(-MAX_COORD+40,MAX_COORD-40),z=rnd(-MAX_COORD+40,CZ-70);
  if(inWater(x,z,2)||onRoad(x,z,5))continue;
  const d=S2D.decal('grass_ground_'+p2(1+rnd(0,9)|0),x,z,rnd(1.3,3.6),rnd(0,6.28));if(d)world.add(d)}
 for(const q of HILLS)for(let i=0;i<12;i++){const a=rnd(0,6.283),rr=Math.sqrt(Math.random())*q.r*.92,x=q.x+Math.cos(a)*rr,z=q.z+Math.sin(a)*rr;
  const d=S2D.decal('grass_ground_'+p2(1+rnd(0,9)|0),x,z,rnd(1.2,2.6),rnd(0,6.28));if(d){d.position.y=hillH(x,z)+.03;world.add(d)}}
 /* loose gear lying around the military base */
 const bg=['helmets_01','helmets_03','helmets_05','vests_01','vests_04','vests_07','vests_09'];
 for(let i=0;i<bg.length;i++){const x=-120+rnd(-13,13),z=-86+rnd(-9,9),pr=S2D.gsprite(bg[i],.55,x,.02,z);
  if(pr){world.add(pr);CO.push({x,z,w:.6,d:.6,h:.45})}}
 /* v28: free-roaming horses are now real 3-D models (not flat billboards) */
 for(let i=0,n=0;i<220&&n<8;i++){const x=rnd(-560,560),z=rnd(-560,420);
  if(!free(x,z)||inWater(x,z,3))continue;
  VEH.push(mkHorse(x,z,rnd(0,6.28)));n++}
}
/* ---- furniture inside the houses: 3-D pieces merged into the house batch (no extra draw calls) ---- */
function furnish(x,z,rw,rd,FL2){
 if(!BAT)return;
 const wood=M(0x8a6034),wood2=M(0x6b4a28),cloth=M(0xa8503f),cloth2=M(0x3f5a7a),matM=M(0xe9e3d4),dark=M(0x26282c),metal=MM(0xa8aeb4),lampM=MB(0xffe8b0);
 const B=(w,h,d,ax,ay,az,m)=>bBox(m,ax,ay+h/2,az,w,h,d);
 const bedX=x-rw*.23,bedZ=z-rd*.22;
 B(2.2,.3,1.0,bedX,.06,bedZ,wood);B(2.02,.2,.86,bedX,.36,bedZ,matM);B(.52,.13,.68,bedX+.72,.56,bedZ,matM);B(1.1,.09,.84,bedX-.42,.55,bedZ,cloth);
 B(.8,.5,.5,x+rw*.25,.06,bedZ,wood2);B(.1,.3,.1,x+rw*.25,.56,bedZ,metal);B(.42,.24,.42,x+rw*.25,.86,bedZ,lampM);
 const tbX=x+rw*.2,tbZ=z+rd*.18;
 B(1.15,.08,.62,tbX,.72,tbZ,wood);for(const a of[-1,1])for(const b of[-1,1])B(.06,.7,.06,tbX+a*.5,.02,tbZ+b*.24,wood2);
 B(.44,.08,.44,tbX+.1,.44,tbZ+.85,wood2);B(.44,.5,.06,tbX+.1,.52,tbZ+.64,wood2);B(.06,.46,.06,tbX+.1,.02,tbZ+.64,wood2);
 B(.44,.08,.44,tbX-.1,.44,tbZ-.82,wood2);B(.44,.5,.06,tbX-.1,.52,tbZ-.63,wood2);B(.06,.46,.06,tbX-.1,.02,tbZ-.63,wood2);
 B(1.9,.02,1.4,x+rw*.05,.045,z+rd*.02,cloth2);
 const uY=FL2;
 B(1.58,.34,.7,x+rw*.12,uY+.15,z+rd*.32,cloth2);B(1.58,.55,.14,x+rw*.12,uY+.52,z+rd*.62,cloth2);B(.14,.48,.7,x+rw*.12-.72,uY+.35,z+rd*.32,cloth2);B(.14,.48,.7,x+rw*.12+.72,uY+.35,z+rd*.32,cloth2);
 B(.72,.12,.72,x+rw*.12,uY+.48,z+rd*.32,wood);
 B(.94,1.8,.34,x-rw*.3,uY+.9,z+rd*.12,wood2);for(let i=0;i<3;i++)B(.86,.05,.3,x-rw*.3,uY+.4+i*.45,z+rd*.12,wood);for(let i=0;i<4;i++)B(.08,.22,.24,x-rw*.3-.26+i*.17,uY+.62+((i%2)*.4),z+rd*.12,pick([0xb03a2e,0x2f6b8a,0xd8b23a,0x3a7a4a]));
 B(.8,.07,.8,x+rw*.3,uY+.72,z-rd*.08,wood);for(const a of[-1,1])for(const b of[-1,1])B(.06,.7,.06,x+rw*.3+a*.34,uY+.02,z-rd*.08+b*.34,wood2);B(.5,.34,.06,x+rw*.3,uY+.75,z-rd*.08-.36,dark);
 B(1.5,.34,.76,x-rw*.28,uY+.16,z+rd*.3,wood);B(1.4,.2,.66,x-rw*.28,uY+.4,z+rd*.3,matM);B(.62,.44,.07,x-rw*.28,uY+.6,z+rd*.62,wood2);
 B(.5,.08,.14,x+rw*.28,FL2+2.9,z,metal);B(.4,.12,.4,x+rw*.28,FL2+2.84,z,lampM);
}
/* ---- apartment blocks with an exterior staircase to a walkable roof ---- */
function apt(x,z,w,d,floors){
 const fh=3.1,H=floors*fh,th=.34;
 const wallM=M(pick([0xd9d2c6,0xcfc7bb,0xc3cbd2,0xd8c3b2])),dark=M(0x2a3d52),roofM=M(0x8d8b86),stairM=M(0xa8a196),railM=MM(0xb8bcc2),tankM=MM(0xb0b6bc),doorM=M(0x4a3222);
 BAT=new Map();BATx=x;BATz=z;
 const B=(mat,cx,cy,cz,sx,sy,sz)=>bBox(mat,cx,cy,cz,sx,sy,sz);
 const C=(cx,cz,sx,sz,h,b)=>CO.push({x:cx,z:cz,w:sx,d:sz,h,b});
 /* v43: real openings on every floor - each exterior wall is built in bands around the windows, so the
    hole is a true hole (bullets and the view pass through) with a frame, glass and a sill ledge. */
 const winW=Math.min(1.3,w*.15),winH=1.35,sill=.95,wf=M(0xece7dc),wg=HGL();   /* v43: see-through pane, so the opening reads as a real window */
 const segW=(axis,fix,a,b,ya,yb)=>{if(b-a<.02||yb-ya<.02)return;
  if(axis=='z'){B(wallM,(a+b)/2,(ya+yb)/2,fix,b-a,yb-ya,th);CO.push({x:(a+b)/2,z:fix,w:b-a,d:th,h:yb,b:ya>.05?ya:undefined})}
  else{B(wallM,fix,(ya+yb)/2,(a+b)/2,th,yb-ya,b-a);CO.push({x:fix,z:(a+b)/2,w:th,d:b-a,h:yb,b:ya>.05?ya:undefined})}};
 /* thin frame bars around a genuinely empty opening + a transparent pane and a sill ledge */
 const openW=(axis,fix,c,y0)=>{const cy=y0+sill+winH/2;
  if(axis=='z'){
   B(wf,c-winW/2-.06,cy,fix,.12,winH+.22,.13);B(wf,c+winW/2+.06,cy,fix,.12,winH+.22,.13);
   B(wf,c,y0+sill-.04,fix,winW+.24,.12,.13);B(wf,c,y0+sill+winH+.06,fix,winW+.24,.12,.13);
   B(wg,c,cy,fix+.02,winW-.06,winH-.06,.04);B(wf,c,y0+sill-.07,fix,winW+.3,.1,th+.18)}
  else{
   B(wf,fix,cy,c-winW/2-.06,.13,winH+.22,.12);B(wf,fix,cy,c+winW/2+.06,.13,winH+.22,.12);
   B(wf,fix,y0+sill-.04,c,.13,.12,winW+.24);B(wf,fix,y0+sill+winH+.06,c,.13,.12,winW+.24);
   B(wg,fix+.02,cy,c,.04,winH-.06,winW-.06);B(wf,fix,y0+sill-.07,c,th+.18,.1,winW+.3)}};
 const wallWin=(axis,fix,a0,a1,y0,y1,wins)=>{const m0=y0+sill,m1=y0+sill+winH;
  segW(axis,fix,a0,a1,y0,m0);segW(axis,fix,a0,a1,m1,y1);let cur=a0;
  for(const c of wins.slice().sort((p,q)=>p-q)){segW(axis,fix,cur,c-winW/2,m0,m1);openW(axis,fix,c,y0);cur=c+winW/2}
  segW(axis,fix,cur,a1,m0,m1)};
 const wxs=[x-w*.27,x,x+w*.27],wzs=[z-d*.27,z,z+d*.27];
 for(let f=0;f<floors;f++){const y0=f*fh,y1=y0+fh;
  wallWin('z',z-d/2+th/2,x-w/2+th,x+w/2-th,y0,y1,wxs);
  wallWin('x',x-w/2+th/2,z-d/2+th,z+d/2-th,y0,y1,wzs);
  wallWin('x',x+w/2-th/2,z-d/2+th,z+d/2-th,y0,y1,wzs);
  if(f>0)wallWin('z',z+d/2-th/2,x-w/2+th,x+w/2-th,y0,y1,wxs)}
 /* ground-floor lobby (real doorway, no invisible barrier) */
 B(wallM,x-w*.28,1.4,z+d/2-th/2,w*.44,2.8,th);C(x-w*.28,z+d/2-th/2,w*.44,th,2.8);
 B(wallM,x+w*.28,1.4,z+d/2-th/2,w*.44,2.8,th);C(x+w*.28,z+d/2-th/2,w*.44,th,2.8);
 B(wallM,x,(2.8+fh)/2,z+d/2-th/2,w,fh-2.8,th);C(x,z+d/2-th/2,w,th,fh,2.8);
 B(dark,x,2.85,z+d/2-1.6,1.7,.12,3.0);B(doorM,x-.75,1.1,z+d/2-.3,.1,2.2,.1);
 /* real double entrance door that opens for the player */
 {const ddw=1.7,dpx=x,dpz=z+d/2-.18,dpl=new THREE.Group(),dpr=new THREE.Group();dpl.position.set(dpx-ddw/2,0,dpz);dpr.position.set(dpx+ddw/2,0,dpz);world.add(dpl,dpr);
  const mkP=(g,sg)=>{const p_=new THREE.Mesh(GB,doorM);p_.scale.set(ddw/2-.05,2.3,.1);p_.position.set(sg*(ddw/2-.05)/2,1.15,0);g.add(p_)};
  mkP(dpl,1);mkP(dpr,-1);const dcol={x:dpx,z:dpz,w:ddw-.08,d:.22,h:2.6};CO.push(dcol);APTD.push({x:dpx,z:dpz,pivotL:dpl,pivotR:dpr,col:dcol,open:false,cur:0})}
 /* visible entrance: contrast frame, canopy, lit sign and a doorstep */
 {const frm=M(0xf2ede3),canM=M(0x33414f),sigM=MB(0x37e08a),ex=x,ez=z+d/2+.02;
  B(frm,ex-1.08,1.5,ez,.26,3.0,.36);B(frm,ex+1.08,1.5,ez,.26,3.0,.36);B(frm,ex,3.02,ez,2.42,.26,.36);
  B(canM,ex,3.3,ez+.58,2.6,.16,1.25);B(sigM,ex,3.66,ez+.55,.95,.36,.12);B(frm,ex,.06,ez+.6,2.0,.12,1.0);
  B(MB(0xfff0c0),ex,2.5,ez+.22,.3,.16,.06)}
 /* facade band on each storey line */
 for(let f=0;f<floors;f++)B(railM,x,f*fh+.45,z+d/2+.09,w,.09,.18);
 /* interior stairwell: a straight, walkable flight from the lobby up to the roof */
 const shW=1.8,shX=x+w/2-th-shW/2-.25,zStart=z+d/2-th-1.05,zEnd=z-d/2+th+.7,NS2=Math.max(26,Math.ceil(H/.29)),rise2=H/NS2,run2=(zStart-zEnd)/NS2;APT.push({x,z,w,d,floors,H,shX,shW,zStart,zEnd});
 /* real storeys: a walkable slab on every floor, open only above the stair shaft, plus a partition wall with a doorway and ceiling lamps */
 {const ix0=x-w/2+th,ix1=x+w/2-th,iz0=z-d/2+th+.02,iz1=z+d/2-th-.02,sx0=shX-shW/2,sx1=shX+shW/2,slabM=M(0xbdb6aa);
  const slab=(x0,x1,z0,z1,fy)=>{if(x1-x0<.05||z1-z0<.05)return;B(slabM,(x0+x1)/2,fy+.14,(z0+z1)/2,x1-x0,.28,z1-z0);CO.push({x:(x0+x1)/2,z:(z0+z1)/2,w:x1-x0,d:z1-z0,h:fy+.28,b:fy})};
  for(let f=1;f<floors;f++){const fy=f*fh,zw=z+d*.12;
   slab(ix0,sx0,iz0,iz1,fy);slab(sx1,ix1,iz0,iz1,fy);
   if(x-.8-ix0>.1){B(wallM,(ix0+x-.8)/2,fy+1.55,zw,x-.8-ix0,3.1,th);CO.push({x:(ix0+x-.8)/2,z:zw,w:x-.8-ix0,d:th,h:fy+3.1,b:fy})}
   if(sx0-(x+.8)>.1){B(wallM,(x+.8+sx0)/2,fy+1.55,zw,sx0-(x+.8),3.1,th);CO.push({x:(x+.8+sx0)/2,z:zw,w:sx0-(x+.8),d:th,h:fy+3.1,b:fy})}
   B(MB(0xffd27a),x-w*.22,fy+2.9,z-d*.15,.5,.08,.5);B(MB(0xffe8b0),x-w*.42,fy+2.9,z+d*.3,.5,.08,.5);
   B(M(0x7a5a3a),x-w*.34,fy+.36,z+d*.34,1.1,.68,1.1);B(M(0x6b5a44),x-w*.12,fy+.3,z-d*.3,.9,.56,.9)}}
 const stairLit=MB(0xffd27a);
 for(let i=0;i<NS2;i++){const top=(i+1)*rise2,cz=zStart-(i+.5)*run2;B(stairM,shX,top/2,cz,shW,top,run2);CO.push({x:shX,z:cz,w:shW,d:run2,h:top,st:1});if(i%3===0)B(railM,shX-shW/2-.06,top+.42,cz,.06,.8,.06);if(i%4===0)B(stairLit,shX+shW/2-.06,top+1.7,cz,.08,.3,.6)}
 B(stairM,shX-.35,H+.15,zEnd-.45,shW+1.25,.3,1.7);CO.push({x:shX-.35,z:zEnd-.45,w:shW+1.25,d:1.7,h:H+.3,b:H,st:1});
 B(MB(0x37e08a),shX,.1,zStart+.62,.62,.04,1.1);
 /* roof frame (leaves a real opening above the internal stairwell) + parapet + rooftop units */
 {const X0=x-(w+.5)/2,X1=x+(w+.5)/2,Z0=z-(d+.5)/2,Z1=z+(d+.5)/2,hx0=shX-shW/2-.3,hx1=shX+shW/2+.3,hz0=Math.max(Z0+.15,zEnd-1.05),hz1=Math.min(Z1-.15,zStart+.6);
  const rf=(cx,cz,sx,sz)=>{if(sx>.05&&sz>.05){B(roofM,cx,H+.15,cz,sx,.3,sz);C(cx,cz,sx,sz,H+.3,H)}};
  rf((X0+hx0)/2,(Z0+Z1)/2,Math.max(.01,hx0-X0),Z1-Z0);rf((hx1+X1)/2,(Z0+Z1)/2,Math.max(.01,X1-hx1),Z1-Z0);
  rf((hx0+hx1)/2,(Z0+hz0)/2,hx1-hx0,Math.max(.01,hz0-Z0));rf((hx0+hx1)/2,(hz1+Z1)/2,hx1-hx0,Math.max(.01,Z1-hz1))}
 /* v22: real loot inside every storey of the apartment blocks */
 for(let f=0;f<floors;f++){const fy=f*fh;
  addPK(pick(['h','m','a','w','s','g','v1','v2','v3','e1','e2','e3']),x-w*.28,z+d*.3,undefined,fy);
  if(Math.random()<.6)addPK(pick(['m','h','a','w','v1','v2','e1','e2']),x+w*.2,z-d*.28,undefined,fy)}
 const ph=1.05,py=H+.3+ph/2;
 B(railM,x,py,z-d/2-.2,w+.5,ph,.22);B(railM,x,py,z+d/2+.2,w+.5,ph,.22);B(railM,x-w/2-.2,py,z,.22,ph,d+.5);B(railM,x+w/2+.2,py,z,.22,ph,d+.5);
 B(tankM,x+w*.22,H+1.2,z-d*.2,1.4,1.8,1.4);C(x+w*.22,z-d*.2,1.5,1.5,H+2.1);
 B(M(0x8a8f96),x-w*.22,H+.85,z+d*.18,1.6,1.1,1.2);C(x-w*.22,z+d*.18,1.7,1.3,H+1.4);
 bFlush();
 addPK('w',x-w*.2,z-d*.2,pick([0,1,2]),H+.35);
 FEAT.push({x,z,r:Math.max(w,d)/2+12});
}
function apartments(){
 const AP=[[-238,42,14,12,4],[-386,-96,15,13,5],[246,182,14,12,4],[392,-128,15,14,5],[-60,-262,13,12,3],[118,54,14,13,5],[-150,318,14,12,4],[300,318,15,13,4],[-512,120,13,12,3],[528,96,15,13,5],[-780,300,14,12,4],[760,-260,15,13,5],[-420,-720,14,12,3],[480,-740,15,14,4],[860,520,14,12,5],[-880,-140,13,12,4],[112,700,14,12,3],[-140,660,15,13,4],[-720,-440,14,12,5],[700,400,13,12,3]];
 for(const q of AP){const x=q[0],z=q[1],w=q[2],d=q[3];let ok=Math.abs(x)+w/2<MAX_COORD-30&&z+d/2<CZ-40;
  if(ok)ok=!inWater(x,z,Math.min(w,d)/2)&&!onRoad(x,z,Math.min(w,d)/2+2);
  if(ok)apt(x,z,w,d,Math.min(7,q[4]+2))}   /* v43: two extra real storeys per apartment block */
}
/* ---- concrete walls in hand-picked places ---- */
function walls(){
 const WL=[[26,52,14,0],[-26,-64,14,0],[184,58,12,0],[-184,-72,12,0],[38,212,16,0],[-38,-212,16,0],[52,-318,14,0],[-52,318,14,0],[118,-52,12,0],[-118,52,12,0],[214,232,14,1],[-214,-232,14,1]];
 for(const q of WL){const x=q[0],z=q[1],len=q[2],ns=q[3];const w=ns?.45:len,d=ns?len:.45;
  if(!siteOK(x,z)||onRoad(x,z,9))continue;
  if(CO.some(c=>Math.abs(x-c.x)<c.w/2+w/2+2&&Math.abs(z-c.z)<c.d/2+d/2+2))continue;
  bx(x,0,z,w,2.7,d,0x9a958c);bx(x,2.7,z,w,.18,d+.14,0x7d7970,false);
  if(!ns){bx(x-len/2+.2,.35,z,.5,2.1,.5,0x7d7970,false);bx(x+len/2-.2,.35,z,.5,2.1,.5,0x7d7970,false)}
  else{bx(x,.35,z-len/2+.2,.5,2.1,.5,0x7d7970,false);bx(x,.35,z+len/2-.2,.5,2.1,.5,0x7d7970,false)}
  FEAT.push({x,z,r:len*.6})}
}
/* ---- rocks and small plants on both banks of every river ---- */
function riverDecor(){
 for(const r of WR){
  const horiz=(r.x1-r.x0)>(r.z1-r.z0),len=horiz?r.x1-r.x0:r.z1-r.z0,mid=horiz?(r.x0+r.x1)/2:(r.z0+r.z1)/2;
  if(len>1000)continue;
  for(let t=0;t<len;t+=9){const p=mid-len/2+t+rnd(-2,2);if(Math.abs(p)>MAX_COORD-14)continue;
   for(const sd of[-1,1]){const bx_=horiz?p+rnd(-2,2):(sd<0?r.x0-2.6:r.x1+2.6),bz_=horiz?(sd<0?r.z0-2.6:r.z1+2.6):p+rnd(-2,2);
    if(bx_<-MAX_COORD+10||bx_>MAX_COORD-10||bz_<-MAX_COORD+10||bz_>CZ-30)continue;
    if(NW.some(q=>bx_>q.x0-4&&bx_<q.x1+4&&bz_>q.z0-4&&bz_<q.z1+4))continue;
    if(onRoad(bx_,bz_,20))continue;   /* v49: never drop bank rocks on a road / bridge approach */
    if(Math.random()<.55){const s=rnd(.55,1.5),h=s*rnd(.5,.9);shp(GD,bx_,h*.42,bz_,s*.95,h,s*.85,pick([0x7a7a7a,0x8a8070,0x6c6a62,0x94908a]));CO.push({x:bx_,z:bz_,w:Math.max(1,s*1.25),d:Math.max(1,s*1.25),h:Math.max(.62,h*.9),rk:1})}
    if(Math.random()<.6){const c=pick([0x2f6b2f,0x3a7a36,0x2a6a4a]);shp(GI,bx_+rnd(-1,1),.28,bz_+rnd(-1,1),rnd(.4,.9),rnd(.35,.7),rnd(.4,.9),c)}
    if(Math.random()<.5){for(let k=0;k<3;k++)shp(GK,bx_+rnd(-.8,.8),.45,bz_+rnd(-.8,.8),.06,rnd(.7,1.3),.06,0x7a9a4a)}
   }}
 }
};
/* ---- stance poses: real crouch / prone / ride ---- */
function poseBody(m,dt,inV){
 const u=m.userData;if(!u||!u.lL)return;
 const ride=inV&&!!P.veh&&(P.veh.ty=='bike'||(P.veh.T&&P.veh.T.boat)),k=Math.min(1,dt*9);
 if(ride){
  u.lL.rotation.x+=(-1.5-u.lL.rotation.x)*k;u.lR.rotation.x+=(-1.42-u.lR.rotation.x)*k;
  u.kL.rotation.x+=(1.6-u.kL.rotation.x)*k;u.kR.rotation.x+=(1.5-u.kR.rotation.x)*k;
  u.aL.rotation.x+=(-1.32-u.aL.rotation.x)*k;u.aR.rotation.x+=(-1.28-u.aR.rotation.x)*k;
  u.bd.rotation.x+=(.2-u.bd.rotation.x)*k;u.rt.position.y+=(0-u.rt.position.y)*k;
 }else if(I.prone){
  u.lL.rotation.x=-.12;u.lR.rotation.x=.14;u.kL.rotation.x=.14;u.kR.rotation.x=.08;
  u.bd.rotation.x=.05;u.hd.rotation.x=-.32;u.aL.rotation.x=-2.45;u.aR.rotation.x=-2.35;u.aL.rotation.z=-.24;u.aR.rotation.z=.24;u.rt.position.y=0;
 }else if(I.crouch){
  u.lL.rotation.x+=(-.95-u.lL.rotation.x)*k;u.lR.rotation.x+=(-.8-u.lR.rotation.x)*k;
  u.kL.rotation.x+=(1.5-u.kL.rotation.x)*k;u.kR.rotation.x+=(1.36-u.kR.rotation.x)*k;
  u.rt.position.y+=(-.34-u.rt.position.y)*k;u.aL.rotation.z=-.1;u.aR.rotation.z=.1;
 }else{u.aL.rotation.z*=.9;u.aR.rotation.z*=.9}
 if(u.glb){u.aL.rotation.x+=1.25;u.aR.rotation.x+=1.25}
}
/* ---- smoke grenades: block bot sight, hide the squad ---- */
const SMC=[];let SMT=null;
function smokeTex(){if(SMT)return SMT;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(235,238,240,.95)');g.addColorStop(.45,'rgba(205,210,214,.6)');g.addColorStop(1,'rgba(180,186,190,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return SMT=new THREE.CanvasTexture(c)}
function smokeAt(x,z){
 const g=new THREE.Group();g.position.set(x,0,z);world.add(g);const ps=[];
 for(let i=0;i<26;i++){const a=rnd(0,6.283),r=Math.sqrt(Math.random())*2.4,m=new THREE.SpriteMaterial({map:smokeTex(),transparent:true,depthWrite:false,opacity:.7,color:0xdfe4e8});const s=new THREE.Sprite(m);s.scale.setScalar(rnd(4,7.5));s.position.set(Math.cos(a)*r,rnd(.6,3.4),Math.sin(a)*r);g.add(s);ps.push({s,a,r,vy:rnd(.15,.45),sp:rnd(.4,1.1)})}
 {const m=new THREE.Mesh(new THREE.CircleGeometry(4.6,20),new THREE.MeshBasicMaterial({color:0xd6dbe0,transparent:true,opacity:.5,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.09;g.add(m);ps.push({s:m,a:0,r:0,vy:0,sp:0,flat:1})}
 SMC.push({x,z,g,ps,t:0,life:26,r:7.2});snd('clk');toast('💨 '+(S.lang=='ar'?'قنبلة دخانية — الرؤية محجوبة':'Smoke out — vision blocked'))}
function smokeBlock(ax,az,bx,bz){
 for(const q of SMC){if(q.t<1||q.t>q.life-2)continue;const dx=bx-ax,dz=bz-az,L2=dx*dx+dz*dz||1;let t=((q.x-ax)*dx+(q.z-az)*dz)/L2;t=clamp(t,0,1);const px=ax+dx*t,pz=az+dz*t;if(Math.hypot(px-q.x,pz-q.z)<q.r)return true}
 return false}
function throwSmoke(){if(state!='play'||P.smoke<=0||P.smokeCD>0){if(P.smoke<=0)toast('لا توجد قنابل دخانية');return}
 P.smoke--;P.smokeCD=1;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),g=new THREE.Mesh(GC,MB(0x6a7a6a));g.scale.set(.3,.5,.3);g.position.set(P.x+fx*.8,.9,P.z+fz*.8);world.add(g);
 PGR.push({x:g.position.x,z:g.position.z,vx:fx*9,vz:fz*9,vy:5,t:1.2,m:g,sm:1});hud();snd('clk')}
function smokeUpd(dt){
 for(let i=SMC.length-1;i>=0;i--){const q=SMC[i];q.t+=dt;const grow=Math.min(1,q.t/2),fade=q.t>q.life-4?(q.life-q.t)/4:1;
  for(const p of q.ps){if(p.flat){p.s.material.opacity=.5*fade;continue}const rr=p.r*(.6+grow*1.8);p.s.position.x=Math.cos(p.a+q.t*.05)*rr;p.s.position.z=Math.sin(p.a+q.t*.07)*rr;p.s.position.y+=p.vy*dt;p.s.material.opacity=.7*fade*Math.max(0,Math.min(1,.25+q.t*1.5))}
  if(q.t>q.life){world.remove(q.g);for(const p of q.ps)p.s.material.dispose();SMC.splice(i,1)}}
}
/* ===== v17: AI squad - 3 teammates that always stay with the player (ride along in vehicles, drop in with you, respawn when lost) ===== */
const SQN=[['زياد','Ziad'],['ليلى','Layla'],['سامر','Samer']],SQT=['a','am','as'],SQO=[[-3.6,4.4],[3.6,4.4],[0,7.6]];
const SQ=[];
function sqSpot(k){const o=SQO[k],a=-P.yaw,c=Math.cos(a),s=Math.sin(a);let bx=P.x+(o[0]*c-o[1]*s)*.9,bz=P.z+(o[0]*s+o[1]*c)*.9;
 if(free(bx,bz)&&!inWater(bx,bz,1))return{x:bx,z:bz};const q=rpos(P.x,P.z,2.5,8);return q}
function sqSpawn(k){const sp=sqSpot(k),e=spawnE('a',SQT[k],sp.x,sp.z);e.sq=1;e.sk=k;e.off=[SQO[k][0],SQO[k][1]];e.hp=e.mhp=e.mhp*1.3;e.dm*=1.15;e.acc=Math.min(.75,e.acc*1.12);e.sp*=1.2;e.inv=1.2;e.ar=0;SQ[k].kits=2;SQ[k].wp=0;SQ[k].lT=0;
 e.ci=e.m.userData.ci;SQ[k].e=e;SQ[k].rt=0;SQ[k].ci=e.ci;hbar(e);
 e.tagTxt=SQN[k][S.lang=='ar'?0:1];e.tag=squadTag(e.tagTxt);e.m.add(e.tag);return e}
let SQUADN=0;
function squadInit(){SQ.length=0;SQHOLD=null;const q=$('sqd'),ar=S.lang=='ar',n=SQUADN|0;
 if(q)q.innerHTML=n?SQN.slice(0,n).map((nm_,k)=>'<div class="sqc" id="sq'+k+'"><i>🧑</i><b>'+nm_[ar?0:1]+'</b><span class="sqb"><span></span></span><em>✚2</em></div>').join(''):'';
 const bq=$('bQ');if(bq)bq.style.display='none';
 for(let k=0;k<n;k++)SQ.push({e:null,rt:0});
 if(n){const q0=$('sqd');if(q0)q0.style.display='flex'}}
function sqTeleport(e,k){const sp=sqSpot(k);e.x=sp.x;e.z=sp.z;e.hx=sp.x;e.hz=sp.z;e.stk=0;e.tg=null;e.al=null;e.lw=null;e.y=0;e.m.position.set(e.x,0,e.z);fx(new V(e.x,.6,e.z),5,3,2.2,.14,.5)}
function reviveSquad(k){const s=SQ[k],e=s&&s.e;if(!e||!e.down)return;e.down=0;e.downT=0;e.hp=Math.max(1,e.mhp*.5);e.dnHp=60;e.noDown=0;e.inv=1.6;e.rescue=null;if(e.m){e.m.rotation.x=0;e.m.position.y=e.y||0}for(const r of SQ)if(r.e&&r.e.rescue===e)r.e.rescue=null;hbar(e);toast(S.lang=='ar'?'💚 تم إنقاذ '+SQN[k][0]:'💚 '+SQN[k][1]+' was revived');snd('pk');fx(new V(e.x,1.2,e.z),8,3,2,.2,.6);hud()}
function squadUpd(dt){if(!SQ.length||state!='play')return;const hide=P.para,ar=S.lang=='ar';
 if(!P.down)P.rvT=0;
 if(SQHOLD&&(hide||Math.hypot(P.x-SQHOLD.x,P.z-SQHOLD.z)>75)){SQHOLD=null;$('bQ')&&$('bQ').classList.remove('on')}
   for(let k=0;k<SQ.length;k++){const s=SQ[k];let e=s.e;
  if(P.down>0&&e&&e.ride)sqUnboard(e);   /* v59: get out of the car and run to the downed player */
  if(P.down>0&&e&&!e.down&&!e.dead&&!hide&&Math.hypot(e.x-P.x,e.z-P.z)<2.9){P.rvT=(P.rvT||0)+dt;if(P.rvT>2.2)revivePlayer()}
  /* v58: a teammate at 0 HP is knocked down for 30 s - a nearby teammate revives him */
  if(e&&e.down&&!e.dead){e.downT=(e.downT||0)-dt;e.spd=0;if(e.m){e.m.rotation.x=1.2;e.m.position.y=(e.y||0)+.15}
   let rv=null;for(let j=0;j<SQ.length;j++){const r=j!==k?SQ[j].e:null;if(r&&!r.dead&&!r.down&&!r.sqh){rv=r;break}}
   for(const rr of SQ)if(rr.e&&rr.e!==e&&rr.e.rescue===e&&!rr.e.dead&&!rr.e.down){rv=rr.e;break}
   if(rv){rv.rescue=e;if(Math.hypot(rv.x-e.x,rv.z-e.z)<2.8){rv.rvT=(rv.rvT||0)+dt;if(rv.rvT>2.2)reviveSquad(k)}}
   if(e.downT<=0){e.down=0;e.noDown=1;e.hp=0;e.dead=1;e.dt=1.2;if(e.nsp)e.nsp.visible=false;if(e.m)e.m.rotation.x=0;kfDeath(e,null,false,'bleed');snd('grunt',1,undefined,{x:e.x,z:e.z});fx(new V(e.x,1,e.z),10,2,4,.15,.7);chk()}
   continue}
  /* v53: a fallen teammate stays down - no respawn, and the match loses one player */
  if(e&&(e.dead||ES.indexOf(e)<0)){if(!s.gone){s.gone=1;s.dis=1;s.rt=1e9;if(MI&&MI.n>1)MI.n--;toast('💔 '+SQN[k][ar?0:1]+(ar?' سقط — خرج من المباراة':' is down — out of the match'));kfAdd('<span class="kn z">☠</span><span class="kv">'+SQN[k][ar?0:1]+'</span>')}e=s.e=null}
  if(!e){if(!s.dis&&!hide&&tm>=s.rt){s.gone=0;const n=sqSpawn(k);toast('🪖 '+SQN[k][ar?0:1]+(ar?' انضم للفريق':' joined the squad'));fx(new V(n.x,.8,n.z),8,3,2.4,.2,.6)}continue}
  e.inv=Math.max(e.inv||0,hide?1:0);
  if(hide){e.sqh=1;e.m.visible=false;e.x=P.x;e.z=P.z;e.hx=P.x;e.hz=P.z;e.tg=null;e.al=null;e.spd=0;continue}
  if(e.sqh){e.sqh=0;e.m.visible=true;sqTeleport(e,k);e.inv=1;continue}
  const d=Math.hypot(e.x-P.x,e.z-P.z);
  /* v61: a teammate is NEVER warped to the player. If he ends up in deep water he gets out on the nearest dry
     ground beside HIMSELF; distance from the player alone never pulls him back (that read as "following"). */
  if(inWater(e.x,e.z,.3)&&tm-(e.tpT||0)>3){e.tpT=tm;
   let q=null;for(let a=0;a<12;a++){const qq=rpos(e.x,e.z,4,13);if(!inWater(qq.x,qq.z,.6)){q=qq;break}}
   if(q){e.x=q.x;e.z=q.z;e.y=Math.max(0,groundH(q.x,q.z));e.hx=e.x;e.hz=e.z;e.stk=0;e.m.position.set(e.x,e.y,e.z)}}
  /* v59: teammates never trail the player - they fight and loot like every other player until he goes down */
  if(e.guard)e.guard=0;
  /* v61: no automatic boarding - a teammate rides only if the player downed and was put in the car by the game,
     so the squad no longer travels glued to the player's vehicle */
  if(hide&&e.ride)sqUnboard(e);
  e.inv=Math.max(0,(e.inv||0)-dt);e.m.visible=true;sqLoot(e,k,s,dt,ar);}   /* v59: no automatic healing - a teammate only heals from a medkit he picks up */
 if((SQ.upT||0)<=tm){SQ.upT=tm+.2;for(let k=0;k<SQ.length;k++){const s=SQ[k],el=$('sq'+k);if(!el)continue;const e=s.e,f=el.firstChild,fi=RES.url['fc'+(s.ci||0)];
   if(fi&&f._u!==fi){f._u=fi;f.innerHTML='<img src="'+fi+'" alt="">'}
   const dn_=!!(e&&e.down);el.classList.toggle('dn',!e||dn_);el.children[2].firstChild.style.width=(e?clamp(e.hp/e.mhp,0,1)*100:0)+'%';el.lastChild.textContent=e?(dn_?'🆘 '+Math.max(0,Math.ceil(e.downT||0))+'s':'✚'+s.kits+((e.ar||0)>1?' 🛡':'')+' · HP '+Math.round(clamp(e.hp/e.mhp,0,1)*100)+'%'): '';el.classList.toggle('lo',!!e&&(dn_||e.hp<e.mhp*.35));if(e)el.title='HP '+Math.round(e.hp)+'/'+Math.round(e.mhp);
   if(e&&e.tag&&e.tagTxt!==SQN[k][ar?0:1]){e.tagTxt=SQN[k][ar?0:1];e.m.remove(e.tag);e.tag=squadTag(e.tagTxt);e.m.add(e.tag)}}}}

function sqBoard(e,v){if(e.ride||!e.m||!v||!v.b)return;e.ride=v;e.tg=null;e.al=null;e.gh=1;e.kits=e.kits||2;
 try{v.b.add(e.m);e.m.position.set(0,1.05,.55);e.m.rotation.set(0,0,0);e.m.visible=true}catch(_){e.ride=null}
 toast(S.lang=='ar'?'🪖 '+SQN[e.sk||0][0]+' ركب معك':'🪖 '+SQN[e.sk||0][1]+' is riding with you')}
function sqUnboard(e){const v=e.ride;if(!v)return;e.ride=null;
 try{world.add(e.m)}catch(_){}
 const rx=Math.cos(v.yaw),rz=-Math.sin(v.yaw);e.x=v.x+rx*2.2;e.z=v.z+rz*2.2;e.y=v.y||0;e.inv=1.2;
 if(e.m){e.m.position.set(e.x,e.y,e.z);e.m.rotation.set(0,e.face||0,0)}}
let sqU=0;

/* ---- squad members use medkits (carried or picked up), armour and weapons lying around, and heal themselves ---- */
function sqHeal(e,k,s,ar,frac,why){e.hp=Math.min(e.mhp,e.hp+e.mhp*frac);hbar(e);s.hT=tm;fx(new V(e.x,1.6,e.z),7,3,1.8,.13,.6);fx(new V(e.x,1,e.z),3,3,1.2,.3,.7);snd('pk',.55,undefined,{x:e.x,z:e.z});
 if(why)toast('💚 '+SQN[k][ar?0:1]+(ar?' يعالج نفسه':' heals up'))}
function sqLoot(e,k,s,dt,ar){
 if(e.lw){if(!PK.includes(e.lw))e.lw=null;else if(Math.hypot(e.lw.x-e.x,e.lw.z-e.z)<1.7&&Math.abs((e.lw.y0||0)-(e.y||0))<2){sqTake(e,k,s,ar,e.lw);e.lw=null}}
 s.lT-=dt;if(s.lT>0)return;s.lT=.45;
 if(e.tg){e.lw=null;return}
 if(e.lw)return;
 let best=null,bd=1e9;
 for(const p of PK){const ty=p.ty;if(ty!='h'&&ty!='a'&&ty!='w')continue;
  if(Math.abs((p.y0||0)-(e.y||0))>1.8)continue;
  const d=Math.hypot(p.x-e.x,p.z-e.z);if(d>24||d>=bd)continue;
  const want=ty=='h'?(e.hp<e.mhp*.9||s.kits<3):ty=='a'?(e.ar||0)<80:(s.wp||0)<4;if(!want)continue;
  if(SQ.some((o,j)=>j!==k&&o.e&&o.e.lw===p))continue;
  bd=d;best=p}
 e.lw=best}
function sqTake(e,k,s,ar,p){
 if(p.ty=='h'){if(e.hp<e.mhp*.92)sqHeal(e,k,s,ar,.48,false);else s.kits=Math.min(3,s.kits+1)}
 else if(p.ty=='a'){e.ar=Math.min(100,(e.ar||0)+55);fx(new V(e.x,1.4,e.z),6,3,1.6,.12,.5);snd('pk',.5,undefined,{x:e.x,z:e.z})}
 else if(p.ty=='w'){s.wp=(s.wp||0)+1;e.dm*=1.07;e.acc=Math.min(.85,e.acc+.02);e.r=Math.max(.12,e.r*.95);snd('swap',.5,undefined,{x:e.x,z:e.z})}
 world.remove(p.m);const i=PK.indexOf(p);if(i>=0)PK.splice(i,1);
 toast('🎒 '+SQN[k][ar?0:1]+(p.ty=='h'?' 💚':p.ty=='a'?' 🛡':' 🔫'))}

let FACC=0;const facOf=s=>(((Math.floor((s[0]+700)/300)*3+Math.floor((s[1]+700)/300)*5)%4)+4)%4;
/* ===== v19: combat feedback (kill feed, damage numbers, hit-direction arcs), adrenaline rush, squad hold/follow command, dynamic music (battle <-> combat), music ducking, indoor / cave sound filtering ===== */
let SQHOLD=null,CMB=0,DUCK=0,KST=[],cmbT=0,envT2=0,LPF=null;
const MUS={},musBusy={};
/* ---------- dynamic music: three looping tracks cross-faded by game state ---------- */
function musGet(n){if(MUS[n])return MUS[n];if(musBusy[n]||!RES.man||!RES.man.music[n])return null;musBusy[n]=1;
 RES.music(n).then(url=>{musBusy[n]=0;if(!url)return;const a=new Audio(url);a.loop=true;a.volume=0;MUS[n]=a;MUSA=a}).catch(()=>{musBusy[n]=0});return null}
function musTick(dt){if(!AC||!RES.man)return;
 DUCK=Math.max(0,DUCK-dt*1.5);CMB=Math.max(0,CMB-dt);
 const pl=state=='play',menu=state=='menu'||state=='splash'||state=='end',ps=state=='pause';
 const want={menu:menu?1:0,battle:pl&&CMB<=0?1:0,combat:pl&&CMB>0?1:0},hold=ps?.28:1,base=S.mv*.42*(1-.55*DUCK)*hold*(P.hp<P.mh*.25&&pl?.7:1);
 for(const k in want){const w=want[k];let a=MUS[k];if(!a){if(w>0||(k=='combat'&&pl))musGet(k);continue}
  const tv=w*base,sp=w>a.volume?1.6:1.1;a.volume=clamp(a.volume+(tv-a.volume)*Math.min(1,dt*sp),0,1);
  if(a.volume<.004&&w==0){if(!a.paused)a.pause()}else if(a.paused&&(w>0||ps)&&AC.state=='running')a.play().catch(()=>{})}}
/* ---------- indoor / cave sound filter + master low-pass ---------- */
function audioEnv(dt){envT2-=dt;if(envT2>0||!AC||!LPF)return;envT2=.25;let c=20000;
 if(UG>.5)c=800;else if(state=='play'&&!P.veh&&!P.para&&P.y<6.5){for(let i=0;i<HOUSES.length;i++){const h=HOUSES[i];if(h.X0!==undefined&&P.x>h.X0&&P.x<h.X1&&P.z>h.Z0&&P.z<h.Z1){c=3400;break}}}
 if(P.sw)c=Math.min(c,1500);LPF.frequency.setTargetAtTime(c,AC.currentTime,.12)}
/* ---------- combat awareness: drives the music and the adrenaline meter ---------- */
function combatScan(dt){cmbT-=dt;if(cmbT>0||state!='play')return;cmbT=.3;
 for(let i=0;i<ES.length;i++){const e=ES[i];if(e.t!='e'||e.dead||e.sl||!e.tg)continue;const dx=e.x-P.x,dz=e.z-P.z;if(dx*dx+dz*dz<4900){CMB=Math.max(CMB,6);break}}
 if(I.fire)CMB=Math.max(CMB,4)}
/* ---------- kill feed ---------- */
function kfAdd(h){const el=$('kf');if(!el)return;const d=document.createElement('div');d.className='kfi';d.innerHTML=h;el.prepend(d);while(el.children.length>4)el.lastChild.remove();setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),420)},4200)}
/* v46: PUBG-style kill banner -> [team badge] KILLER [weapon icon] [crawling victim icon] [team badge] VICTIM */
const KFSVG='<svg viewBox="0 0 26 15" aria-hidden="true"><circle cx="21.4" cy="3.8" r="2.6"/><path d="M3.4 10.6 16.3 4.4l4.2 3.3-10.8 6.5z"/><rect x="1.5" y="4.7" width="2.4" height="8" rx="1.2"/><rect x="6" y="1.5" width="2.2" height="6.6" rx="1.1" transform="rotate(22 7.1 4.8)"/></svg>';
function kfBadge(o){return '<span class="kb '+['a','b','c','d'][facOf([o.x,o.z])]+'">'+(o.sq?'★':o.t=='e'?'☠':o.t=='a'?'✚':'●')+'</span>'}
function kfDeath(e,src,hd,cause){const ar=S.lang=='ar',nmE=o=>o.sq?SQN[o.sk][ar?0:1]:o.t=='e'?(o.name?botNameOf(o):(o.boss?(ar?'القائد':'Boss'):(ar?'عدو':'Enemy'))):o.t=='a'?(ar?'حليف':'Ally'):(ar?'مدني':'Civilian');
 const wk=cause||(hd?'headshot':'gun'),wi={gun:'🔫',headshot:'🎯',bike:'🏍',car:'🚗',grenade:'💣',molotov:'🔥'}[wk]||'🔫';
 const a=src===P?'<span class="kn p">'+(ar?'أنت':'YOU')+'</span>':src?'<span class="kn">'+nmE(src)+'</span>':'<span class="kn z">☠</span>';
 kfAdd(a+'<span class="kw"><em>'+wi+'</em></span><span class="kv">'+nmE(e)+'</span>')}   /* v49: killer + small kill icon + victim, centered at the top */
/* ---------- floating damage numbers ---------- */
const DNV=new V();
function dnum(e,dm,hd){const c=$('dnum');if(!c||c.children.length>8||dm<1)return;DNV.set(e.x+rnd(-.25,.25),(e.y||0)+2.1*e.sc,e.z).project(cam);if(DNV.z>1)return;
 const d=document.createElement('div');d.className='dnp'+(hd?' hs':'');d.textContent=Math.round(dm);d.style.left=((DNV.x*.5+.5)*VW()+rnd(-14,14)).toFixed(0)+'px';d.style.top=((-DNV.y*.5+.5)*VH()).toFixed(0)+'px';c.appendChild(d);setTimeout(()=>d.remove(),800)}
/* ---------- hit-direction arcs ---------- */
let hdI=0;
function hitDir(s){const c=$('hdr');if(!c||!s)return;const dx=s.x-P.x,dz=s.z-P.z;if(dx*dx+dz*dz<1)return;let rel=Math.atan2(-dx,-dz)-P.yaw;rel=Math.atan2(Math.sin(rel),Math.cos(rel));
 const el=c.children[hdI++%c.children.length];el.style.transform='translate(-50%,-50%) rotate('+(-rel*57.2958).toFixed(0)+'deg)';el.classList.remove('go');void el.offsetWidth;el.classList.add('go');snd('dirhit',.7)}
/* ---------- adrenaline rush: 3 kills inside 8 s = faster, regenerating, louder music ---------- */
function rushCheck(){const n=tm;KST.push(n);while(KST.length&&n-KST[0]>8)KST.shift();if(KST.length>=3&&!(P.rush>0)){P.rush=7;banner(S.lang=='ar'?'⚡ اندفاع الأدرينالين!':'⚡ ADRENALINE RUSH!');snd('rush');document.body.classList.add('rush')}}
function rushTick(dt){if(P.rush>0){P.rush-=dt;if(P.hp>0)P.hp=Math.min(P.mh,P.hp+dt*5.5);CMB=Math.max(CMB,3);if(P.rush<=0){P.rush=0;document.body.classList.remove('rush')}}}
/* ---------- squad command: hold this position / follow me ---------- */
function squadCmd(){if(state!='play'||P.para)return;const ar=S.lang=='ar';
 if(SQHOLD){SQHOLD=null;toast('🪖 '+(ar?'الفريق يتبعك':'Squad: follow me'))}else{SQHOLD={x:P.x,z:P.z};toast('✋ '+(ar?'الفريق يحرس هذا المكان':'Squad: hold position'))}
 snd('squad',.9);setTimeout(()=>$('bQ')&&$('bQ').classList.toggle('on',!!SQHOLD),40)}

function gov(d){gv.a+=d;gv.n++;if(gv.a<1)return;const f=gv.n/gv.a;gv.a=gv.n=0;musSel();const el=$('fps');if(el)el.textContent=Math.round(f)+' FPS';
 if(state!='play'&&state!='menu')return;
 /* v31: the quality tier itself never drops by itself - the player's choice stays.
    v61: the render resolution is the one knob that buys smoothness without changing the look of the world, so a
    heavy scene trades a little sharpness for a steady frame rate. Hysteresis keeps it from oscillating. */
 if(PERFINFO.soft||SAFE>=2)return;
 if(f<45)gv.lo=(gv.lo||0)+1;else gv.lo=0;
 if(f>56)gv.hi=(gv.hi||0)+1;else gv.hi=0;
 if(gv.lo>=2){gv.lo=0;if(RS>.72){RS=Math.max(.72,RS-.06);setPR();gv.hi=0}}
 else if(gv.hi>=6){gv.hi=0;if(RS<1){RS=Math.min(1,RS+.04);setPR()}}}
/* ===== v32 · المرحلة 0: عداد أداء HUD يُحدَّث كل 1000ms (لا يمس الرسم) ===== */
const BUILD='v61',plog=[],PV2=new THREE.Vector2(),PH={el:null,txt:null,f:0,t:0,dts:[],on:0};
function perfHud(rdt){
 if(!PH.on)return;
 PH.f++;PH.t+=rdt;PH.dts.push(Math.min(rdt,1));if(PH.dts.length>240)PH.dts.shift();if(PH.t<1)return;
 const n=Math.max(1,PERFINFO.n),sx=PH.dts.slice().sort((a,b)=>a-b);
 const fps=PH.f/PH.t,p95=(sx[Math.min(sx.length-1,Math.floor(sx.length*.95))]||0)*1000,cpu=k=>(PERFINFO[k]/n).toFixed(2);
 PH.f=0;PH.t=0;PH.dts.length=0;
 let calls=0,tris=0,geo=0,tex=0,heap=0,bw=0,bh=0,pw=0,phh=0,psmp=-1;
 try{R.getDrawingBufferSize(PV2);bw=PV2.x|0;bh=PV2.y|0}catch(e){}
 try{if(PP&&PP.rt){pw=PP.rt.width|0;phh=PP.rt.height|0;psmp=PP.smp}}catch(e){}
 try{const i=R.info;calls=i.render.calls;tris=i.render.triangles;geo=i.memory.geometries;tex=i.memory.textures}catch(e){}
 try{heap=performance.memory?performance.memory.usedJSHeapSize/1048576:0}catch(e){}
 if(!PH.el){const d=document.createElement('div');d.id='phud';
  d.style.cssText='position:fixed;top:0;left:0;z-index:99999;margin:0;padding:4px 6px;background:rgba(0,0,0,.55);color:#9fe8ff;font:600 10px/1.35 ui-monospace,SFMono-Regular,monospace;direction:ltr;text-align:left;pointer-events:auto;border-bottom-right-radius:6px';
  d.title='no GPU timer on WebGL1 — calls/tris cover shadow + PP passes';
  d.innerHTML='<pre id="phtxt" style="margin:0;white-space:pre;font:inherit"></pre><div style="display:flex;gap:6px;margin-top:3px"><button id="phcp" style="flex:1;font:inherit;padding:1px 4px;border:1px solid #3b6b7a;background:#132430;color:#9fe8ff;border-radius:3px">copy</button><button id="phhd" style="font:inherit;padding:1px 6px;border:1px solid #3b6b7a;background:#132430;color:#9fe8ff;border-radius:3px">✕</button></div>';
  const cp=d.querySelector('#phcp'),hd=d.querySelector('#phhd');
  cp.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{navigator.clipboard.writeText(plogTxt())}catch(_){}cp.textContent='copied';setTimeout(()=>cp.textContent='copy',900)});
  hd.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();hudOn(0)});
  document.body.appendChild(d);PH.el=d;PH.txt=d.querySelector('#phtxt')}
 PH.txt.textContent=BUILD+' q'+(S.q|0)+' SAFE'+(SAFE|0)+' '+bw+'x'+bh+(S.f30?' ·30fps':'')+'\n'
  +'FPS '+fps.toFixed(1)+'  p95 '+p95.toFixed(1)+'ms\n'
  +(psmp>=0?'PP '+pw+'x'+phh+' s'+psmp:'PP off')+'\n'
  +'calls '+calls+'  tris '+(tris/1000).toFixed(1)+'k\n'
  +'cpu/f upd '+cpu('upd')+' ai '+cpu('ai')+' veh '+cpu('veh')+' env '+cpu('env')+'\n'
  +'per/f col '+(PERFINFO.ncol/n).toFixed(1)+' fT '+(PERFINFO.nft/n).toFixed(1)+'\n'
  +'tex '+tex+'  geo '+geo+'  heap '+heap.toFixed(1)+'MB';
 plog.push({t:+(performance.now()/1000).toFixed(1),fps:+fps.toFixed(1),p95:+p95.toFixed(1),calls,tris,geo,tex,heap:+heap.toFixed(1),bw,bh,pw,phh,psmp,upd:+cpu('upd'),ai:+cpu('ai'),veh:+cpu('veh'),env:+cpu('env'),col:+(PERFINFO.ncol/n).toFixed(2),ft:+(PERFINFO.nft/n).toFixed(2)});if(plog.length>900)plog.shift();
 PERFINFO.n=PERFINFO.ncol=PERFINFO.nft=PERFINFO.aiN=0;PERFINFO.upd=PERFINFO.ai=PERFINFO.veh=PERFINFO.env=0
}
function hudOn(v){PH.on=v?1:0;PERFINFO.dg=PH.on;if(PH.el)PH.el.style.display=PH.on?'block':'none';return PH.on}
const plogTxt=()=>'# IRON FRONT 3D '+BUILD+' gpu='+PERFINFO.gpu+' q='+S.q+' safe='+SAFE+' f30='+(S.f30?1:0)+'\n# t,fps,p95,calls,tris,geo,tex,heapMB,bufW,bufH,ppW,ppH,ppS,upd,ai,veh,env,col,ft\n'+plog.map(o=>[o.t,o.fps,o.p95,o.calls,o.tris,o.geo,o.tex,o.heap,o.bw,o.bh,o.pw,o.phh,o.psmp,o.upd,o.ai,o.veh,o.env,o.col,o.ft].join(',')).join('\n');
/* v30: graceful tier step-down without rebuilding the world */
function qDown(){S.q=Math.max(0,S.q-1);if(S.q==0){R.shadowMap.enabled=false;sun.castShadow=false;sc.environment=null;envT=1e9;convAll('lambert')}else{R.shadowMap.type=THREE.PCFShadowMap;if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}sun.shadow.mapSize.set(512,512)}setPR();toast(S.lang=='ar'?'⚙ خفّضنا الجودة تلقائيًا لسلاسة أعلى':'⚙ Quality lowered for smoother play')}
let dtS=.033,_pdt=0,_rAcc=0;const _R30=.0325;
function loop(){requestAnimationFrame(loop);if(document.hidden)return;
 /* v30: cap at ~60 fps - on a 120 Hz phone this alone halves the CPU/GPU wake-ups (and the battery drain) */
 const _raw=clock.getDelta();if(_raw<.0142)return;const rdt=_raw,d0=Math.min(.066,rdt);dtS=rdt>.12?d0:dtS+(d0-dtS)*.4;const dt=dtS;
 /* OPT-v32: optional 30 fps render cap. Only the draw is skipped - input, physics, AI, timers and
    HUD/audio keep running every frame at full rate. A long gap (tab resume/pause) resets the
    accumulator, so no catch-up frames are drawn afterwards. Toggling never touches q/rq/PR. */
 const _w=Math.min(rdt,1);_rAcc+=_w;_pdt+=_w;  /* capped: a resume gap never queues catch-up frames */
 const _draw=!S.f30||_rAcc>=_R30;if(_draw)_rAcc=0;
 if(PERFINFO.dg){PERFINFO.n++;if(_draw)R.info.reset()}
 musTick(rdt);audioEnv(rdt);combatScan(rdt);{const wl=(state=='play'||state=='pause')?1:.62;if(wl!==ML){ML=wl;setPR()}}chT-=rdt;if(chT<=0){chT=.4;chunkUpd()}
 if(state=='play'){const _u=PERFINFO.dg?performance.now():0;update(dt);if(_u)PERFINFO.upd+=performance.now()-_u}
 else if(state=='menu'||state=='splash'){orb+=dt*.12;cam.position.set(Math.cos(orb)*55,18,Math.sin(orb)*55);cam.lookAt(0,5,0);gunG.visible=false;if(P.mesh)P.mesh.visible=false;env(dt,0,0)}
 if(_draw){const _a=_pdt;_pdt=0;if(_a>0)gov(_a);renderFrame();if(_a>0)perfHud(_a);wdog(rdt)}
 else cam.updateMatrixWorld()
}

let LKX=0,LKY=0,CAMY=null,CROLL=0,CDIST=0,CYAW=null,CPIT=null,SCAMX=null,SCAMZ=null;
function look(dx,dy,s,imm){if(dx||dy)P.lkT=tm;if(P.asn&&I.aim)s*=.62;if(imm){P.yaw-=dx*s;P.pitch=clamp(P.pitch-dy*s,-1.4,1.4)}else{LKX+=dx*s;LKY+=dy*s}}
function lookApply(dt){if(!LKX&&!LKY)return;const k=1-Math.exp(-dt*34),ax=LKX*k,ay=LKY*k;LKX-=ax;LKY-=ay;if(Math.abs(LKX)<1e-5)LKX=0;if(Math.abs(LKY)<1e-5)LKY=0;P.yaw-=ax;P.pitch=clamp(P.pitch-ay,-1.4,1.4)}
function bind(id,dn,up){const el=$(id);if(!el)return;
 el.addEventListener('pointerdown',e=>{if(edit)return;e.preventDefault();el.setPointerCapture(e.pointerId);el.classList.add('on');ainit();dn&&dn()});
 const u=()=>{if(edit)return;el.classList.remove('on');up&&up()};
 el.addEventListener('pointerup',u);el.addEventListener('pointercancel',u)}
function bindToggle(id,getter,setter){const el=$(id);if(!el)return;
 el.classList.toggle('on',!!getter());
 el.addEventListener('pointerdown',e=>{if(edit)return;e.preventDefault();ainit();
   const newVal=!getter();setter(newVal);el.classList.toggle('on',!!newVal);snd('clk')})}
function syncStance(){const bc=$('bC'),bp=$('bP');if(bc)bc.classList.toggle('on',!!(I.crouch||I.prone));if(bp)bp.classList.toggle('on',!!I.prone);if(I.crouch||I.prone)I.run=0}

function initInput(){
 bind('bF',()=>I.fire=1,()=>I.fire=0);
 {const el=$('bA');el.addEventListener('pointerdown',e=>{if(edit)return;e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(_){}ainit();if(S.zm==1)I.aim=I.aim?0:1;else I.aim=1;el.classList.toggle('on',!!I.aim);snd('clk')});
  const up=()=>{if(edit)return;if(S.zm!=1){I.aim=0;el.classList.remove('on')}};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
 bind('bJ',()=>{I.jump=1;I.jh=1},()=>{I.jh=0});
 bind('bD',rideBtn);
 bind('bO',()=>{I.openReq=1;I.jump=1;openChute()});
 bind('bX',callDrop);
 bind('bQ',squadCmd);
 bind('bR',reload);
 bind('bW',()=>swap());
 bind('bI',interact);
 bindToggle('bV',()=>tps,v=>{tps=v});
 {const st=$('bC');if(st){let lt=0;const tap=()=>{const now=Date.now();if(now-lt<330){lt=0;I.prone=I.prone?0:1;if(I.prone)I.crouch=0}else{lt=now;if(I.crouch||I.prone){I.crouch=0;I.prone=0}else I.crouch=1}st.classList.toggle('on',!!(I.crouch||I.prone));snd('clk');syncStance()};st.addEventListener('pointerdown',e=>{if(edit)return;e.preventDefault();ainit();tap()})}}
 {const el=$('bG');if(el){
   el.addEventListener('pointerdown',e=>{if(edit)return;e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(_){}el.classList.add('on');ainit();
     if(state!='play')return;if(P.nHold>0)return;if(P.grenades<=0){toast('لا توجد قنابل');return}P.nHold=.001;nadeArc()});
   const up=()=>{el.classList.remove('on');if(P.nHold>0){const pw=clamp(.35+P.nHold/.7,0,1);P.nHold=0;if(NARC)NARC.visible=false;if(NARP)NARP.visible=false;if(NARR)NARR.visible=false;throwPlayerGrenade(pw)}};
   el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}}
 bind('bSm',throwSmoke);
 {const bb=$('bBag');if(bb)bb.addEventListener('pointerdown',e=>{if(edit)return;e.preventDefault();if(state!='play')return;openBag()})}
 bind('bMol',throwMolotov);
 const jy=$('joy'),kn=$('kn');let jid=null;
 const jm=e=>{const r=jy.getBoundingClientRect(),R2=r.width/2;let dx,dz;
   if(LND()){dx=e.clientY-(r.top+r.bottom)/2;dz=-(e.clientX-(r.left+r.right)/2)}   /* v41: undo the 90° page rotation for touch */
   else{dx=e.clientX-r.left-R2;dz=e.clientY-r.top-R2}
   const l=Math.hypot(dx,dz);if(l>R2*.8){dx*=R2*.8/l;dz*=R2*.8/l}kn.style.transform='translate(calc(-50% + '+dx+'px),calc(-50% + '+dz+'px))';I.mx=dx/(R2*.8);I.mz=dz/(R2*.8)};
 jy.addEventListener('pointerdown',e=>{if(edit)return;ainit();jid=e.pointerId;jy.setPointerCapture(jid);jm(e)});
 jy.addEventListener('pointermove',e=>{if(e.pointerId==jid&&!edit)jm(e)});
 const je=e=>{if(e.pointerId==jid){jid=null;I.mx=I.mz=0;kn.style.transform='translate(-50%,-50%)'}};
 jy.addEventListener('pointerup',je);jy.addEventListener('pointercancel',je);
 const lE=$('look');let lk=null;lE.addEventListener('contextmenu',e=>e.preventDefault());
 lE.addEventListener('pointerdown',e=>{if(edit||state!='play')return;ainit();
   if(e.pointerType=='mouse'&&!MOB){if(e.button==0){I.fire=1;if(!document.pointerLockElement)lE.requestPointerLock&&lE.requestPointerLock()}else if(e.button==2)I.aim=1;return}
   lk={id:e.pointerId,x:pxs(e),y:pys(e)};lE.setPointerCapture(e.pointerId)});
 lE.addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){if(document.pointerLockElement)look(e.movementX,e.movementY,.0022,true);return}
   if(lk&&e.pointerId==lk.id){look(pxs(e)-lk.x,pys(e)-lk.y,.0048*(I.aim?.5:1));lk.x=pxs(e);lk.y=pys(e)}});
 const lu=e=>{if(e.pointerType=='mouse'){I.fire=0;I.aim=0}if(lk&&e.pointerId==lk.id)lk=null};
 lE.addEventListener('pointerup',lu);lE.addEventListener('pointercancel',lu);
 addEventListener('keydown',e=>{if(e.repeat)return;K[e.code]=1;if(MOB)return;if(state!='play')return;const c=e.code;
   if(c=='Space')I.jump=1;
   if(c=='KeyR')reload();
   if(c=='KeyF')interact();
   if(c=='KeyG')throwPlayerGrenade();
   if(c=='KeyN')throwSmoke();
   if(c=='KeyV'){tps=!tps;$('bV').classList.toggle('on',tps)}
   if(c=='KeyM')G.openMap();
   if(c=='KeyT')callDrop();
   if(c=='KeyB')squadCmd();
   if(c=='KeyZ'){I.aim=I.aim?0:1;$('bA').classList.toggle('on',!!I.aim)}
   if(c=='KeyC'){I.crouch=I.crouch?0:1;if(I.crouch)I.prone=0;syncStance()}
   if(c=='KeyX'){I.prone=I.prone?0:1;if(I.prone)I.crouch=0;syncStance()}
   if(c=='KeyQ'||c=='KeyE'||c=='Tab'){swap();e.preventDefault()}
   if(c.startsWith('Digit'))swap(+c.slice(5)-1)});
 addEventListener('keyup',e=>K[e.code]=0);
 document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&state=='play'&&!isT)G.pz()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&state=='play')G.pz()});
 addEventListener('pointerdown',ainit);
 let dr=null,drX=0,drY=0;const dragEls=[...document.querySelectorAll('.cb')];if($('kf'))dragEls.push($('kf'));
 dragEls.forEach(el=>{
   el.addEventListener('pointerdown',e=>{if(!edit)return;dr=el;const r=el.getBoundingClientRect();drX=e.clientX-r.left;drY=e.clientY-r.top;try{el.setPointerCapture(e.pointerId)}catch(_){}});
   el.addEventListener('pointermove',e=>{if(!edit||dr!==el)return;const w=el.offsetWidth,h=el.offsetHeight;
    el.style.right=el.style.bottom='auto';el.style.transform='none';el.style.margin='0';
    el.style.left=clamp(e.clientX-drX,0,innerWidth-w)+'px';el.style.top=clamp(e.clientY-drY,0,innerHeight-h)+'px'});
   el.addEventListener('pointerup',()=>{if(edit&&dr===el){if(el.id=='kf')el.style.transform='none';S.lay[el.id]=[el.offsetLeft/innerWidth,el.offsetTop/innerHeight];save();dr=null}})})}
 /* v22: full-map gestures - drag to pan, pinch / wheel to zoom, tap to drop the destination marker */
 {const cv=$('fm');if(cv){const pts=new Map();let lx=0,ly=0,moved=0,pd=0;
  const upd=e=>{const q=pts.get(e.pointerId);if(q){q.x=e.clientX;q.y=e.clientY}};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();ainit();try{cv.setPointerCapture(e.pointerId)}catch(_){}pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(pts.size===1){lx=e.clientX;ly=e.clientY;moved=0}else if(pts.size===2){const a=[...pts.values()];pd=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}});
  cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;e.preventDefault();upd(e);
   if(pts.size>=2){const a=[...pts.values()],nd=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);if(pd>10&&nd>10){MAPV.zoom=clamp(MAPV.zoom*nd/pd,1,8);pd=nd;rFull()}return}
   const r=cv.getBoundingClientRect(),k=mapK()*cv.width/r.width,dx=e.clientX-lx,dz=e.clientY-ly;lx=e.clientX;ly=e.clientY;
   if(Math.abs(dx)+Math.abs(dz)>1.4){moved+=Math.abs(dx)+Math.abs(dz);MAPV.x-=dx/k;MAPV.z-=dz/k;rFull()}});
  const end=e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);if(pts.size<2)pd=0;
   if(pts.size===0&&moved<10&&state=='pause'){const q=mapScreen(e.clientX,e.clientY);setMark(q.x,q.z);rFull()}moved=0};
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  cv.addEventListener('wheel',e=>{e.preventDefault();MAPV.zoom=clamp(MAPV.zoom*(e.deltaY<0?1.2:1/1.2),1,8);rFull()},{passive:false})}}
function applyUI(){$('tc').style.setProperty('--u',S.ui)}
function applyLay(){for(const id in S.lay){const el=$(id);if(!el)continue;el.style.right=el.style.bottom='auto';if(id=='kf')el.style.transform='none';el.style.left=S.lay[id][0]*VW()+'px';el.style.top=S.lay[id][1]*VH()+'px'}}

const HK={menu:prof,maps:rMaps,chars:rChars,arsenal:rArs,shop:rShop,set:rSet,pause:rPause,wheel:rWheel,res:rRes,mapfull:rFull,chal:rChal};
function show(id){try{document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id==id));if(HK[id])HK[id]()}catch(e){console.error('show('+id+') failed:',e)}}
const hx=n=>'#'+(Number.isFinite(n)?n:0x777777).toString(16).padStart(6,'0');
function prof(){lobby()}

function own(type,i){return type=='w'?S.ow.includes(i):type=='s'?S.osk.includes(i):S.ogs.includes(i)}
function card(o,type,i,shop){const ow=own(type,i);if(!shop&&!ow)return'';const eq=type=='s'?S.sk==i:type=='g'?S.gs==i:false;let b;
 if(ow)b=type=='w'?'<span class="sls"><button class="b '+(S.ld[0]==i?'g':'d')+'" onclick="G.slot(0,'+i+')">①</button><button class="b '+(S.ld[1]==i?'g':'d')+'" onclick="G.slot(1,'+i+')">②</button></span>':eq?'★ '+t('equipped'):'<button class="b d" onclick="G.eq(\''+type+'\','+i+')">'+t('equip')+'</button>';else b='<button class="b g" onclick="G.buy(\''+type+'\','+i+')">🪙 '+o.p+'</button>';
 const st=type=='w'?'<small>'+o.d+(o.s>1?'×'+o.s:'')+' dmg · '+o.m+' 🔸</small>':'<i class="sw" style="background:'+hx(o.c)+'"></i>';
 const pic=type=='w'?wIc(i,'cwi'):type=='s'?faceI(o.ch,'fci'):'';return'<div class="card '+(eq?'sel':'')+'">'+pic+'<b>'+nm(o)+'</b><br>'+st+'<br>'+b+'</div>'}

function rChars(){$('genr').innerHTML=[0,1].map(g=>'<button class="b '+(S.gen==g?'g':'d')+'" onclick="G.gen('+g+')">'+(g?'♀ ':'♂ ')+t(g?'female':'male')+'</button>').join('');$('charl').innerHTML=SK.map((o,i)=>skinOK(i)?card(o,'s',i,false):'').join('');fig()}
function rArs(){$('arsw').innerHTML=W.map((o,i)=>card(o,'w',i,true)).join('');$('arsg').innerHTML=GS.map((o,i)=>card(o,'g',i,false)).join('');fig()}
let tab='w';function wkItems(){const pool=[];W.forEach((o,i)=>pool.push({ty:'w',i}));SK.forEach((o,i)=>pool.push({ty:'s',i}));GS.forEach((o,i)=>pool.push({ty:'g',i}));const s=Math.floor(Date.now()/604800000);for(let i=pool.length-1;i>0;i--){const j=(s*9301+i*49297)%(i+1);const t=pool[i];pool[i]=pool[j];pool[j]=t}return pool.slice(0,8)}function rShop(){$('coin').textContent='🪙 '+S.coins;if(tab=='u'){$('shopl').innerHTML=rUpg();return}if(tab=='k'){const pool=wkItems();$('shopl').innerHTML='<div style="font-size:12px;opacity:.8;margin-bottom:6px">🔄 '+(S.lang=='ar'?'عروض الأسبوع (تتغير كل 7 أيام)':'Weekly deals (rotate every 7 days)')+'</div>'+pool.map(p=>{const o=(p.ty=='w'?W:p.ty=='s'?SK:GS)[p.i];return (p.ty=='s'&&!skinOK(p.i))?'':card(o,p.ty,p.i,true)}).join('');return}const a=tab=='w'?W:tab=='s'?SK:GS;$('shopl').innerHTML=a.map((o,i)=>tab=='s'&&!skinOK(i)?'':card(o,tab,i,true)).join('')}
function rPause(){}
function seg(k,labels,vals){return'<div class="row">'+labels.map((l,i)=>'<button class="b '+(S[k]==vals[i]?'':'d')+'" onclick="G.set(\''+k+'\','+vals[i]+')">'+l+'</button>').join('')+'</div>'}
function rSet(){$('setl').innerHTML='<div>'+t('quality')+'</div>'+seg('q',[t('low'),t('med'),t('high')],[0,1,2])+'<div>'+t('diff')+'</div>'+seg('dif',[t('easy'),t('normal'),t('hard')],[0,1,2])+'<div>'+t('wx')+'</div>'+seg('wm',[t('auto'),t('clear'),t('rain')],[0,1,2])
 +'<div>'+t('fcap')+'</div>'+seg('f30',[t('f60'),t('f30')],[0,1])+'<div>'+t('zm')+'</div>'+seg('zm',[t('zmh'),t('zmt')],[0,1])+'<div>'+t('rq')+'</div>'+seg('rq',['Auto','HD 1080','2K','4K'],[0,1,2,3])+'<div>'+t('ab')+'</div>'+seg('ab',[t('abo'),t('abl')],[0,1])+'<div>'+t('tod')+'</div>'+seg('tm',[t('auto'),t('dayt'),t('sunset')],[0,1,2])+'<div>'+t('mus')+'</div><input type=range min=0 max=100 value='+S.mv*100+' oninput="G.sl(\'mv\',this.value)"><div>'+t('sfx')+'</div><input type=range min=0 max=100 value='+S.sv*100+' oninput="G.sl(\'sv\',this.value)"><div>'+t('ui')+'</div><input type=range min=60 max=140 value='+S.ui*100+' oninput="G.sl(\'ui\',this.value)">'+'<div>'+t('pname')+'</div><input type=text maxlength=16 value="'+(S.pname||'')+'" placeholder="'+(S.lang=='ar'?'لاعب':'Player')+'" oninput="G.pname(this.value)">'
 +'<div class="row" style="margin-top:8px"><button class="b" onclick="G.editC()">'+t('edit')+'</button><button class="b r" onclick="G.reset()">'+t('reset')+'</button></div>'}
const WH=[['c',50,30],['c',150,18],['g',3,10],['s',2,10],['w',2,8],['c',300,8],['s',3,6],['w',3,5],['w',4,3],['s',5,2]];
let wRot=0,wBusy=false;
const wIcon=q=>q[0]=='c'?'🪙'+q[1]:q[0]=='s'?'👕':q[0]=='g'?'🎨':'🔫';
function wDraw(){const c=$('wc').getContext('2d'),n=WH.length,a=Math.PI*2/n,cl=['#2f80ed','#e63946','#3aa655','#d99100','#8e44ad'];c.clearRect(0,0,260,260);
 for(let i=0;i<n;i++){c.beginPath();c.moveTo(130,130);c.arc(130,130,126,-Math.PI/2+i*a,-Math.PI/2+(i+1)*a);c.closePath();c.fillStyle=cl[i%5];c.fill();c.strokeStyle='#fff';c.stroke();
  c.save();c.translate(130,130);c.rotate(i*a+a/2);const an=(i*a+a/2)%6.2832,fl=an>Math.PI*.5&&an<Math.PI*1.5;if(fl)c.rotate(Math.PI);c.fillStyle='#fff';c.font='bold 17px sans-serif';c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=4;c.fillText(wIcon(WH[i]),0,fl?90:-90);c.shadowBlur=0;c.restore()}
 /* v53: glossy 3-D shading + golden hub over the flat segments */
 const gl=c.createRadialGradient(98,88,8,130,130,132);gl.addColorStop(0,'rgba(255,255,255,.5)');gl.addColorStop(.36,'rgba(255,255,255,.08)');gl.addColorStop(1,'rgba(0,0,0,.42)');c.fillStyle=gl;c.beginPath();c.arc(130,130,125,0,6.2832);c.fill();
 const hb=c.createRadialGradient(122,120,2,130,130,26);hb.addColorStop(0,'#fff6c8');hb.addColorStop(.55,'#ffc53a');hb.addColorStop(1,'#8a5300');c.beginPath();c.arc(130,130,24,0,6.2832);c.fillStyle=hb;c.fill();c.lineWidth=3;c.strokeStyle='#fff3b0';c.stroke()}   /* end wDraw */
function wUpd(){if(wBusy)return;const left=(S.wheelT||0)+36e5-Date.now(),b=$('wsp');
 if(left>0){const m=Math.floor(left/6e4),sc_=Math.floor(left/1e3)%60;$('wt').textContent=t('wnext')+' '+m+':'+String(sc_).padStart(2,'0');b.disabled=true;b.style.opacity=.5}else{$('wt').textContent='✔';b.disabled=false;b.style.opacity=1}}
function wItem(q){return q[0]=='w'?W[q[1]]:q[0]=='s'?SK[q[1]]:GS[q[1]]}
function rWheel(){wDraw();$('wr').textContent='';$('wl').textContent=WH.filter(q=>q[0]!='c').map(q=>wIcon(q)+' '+nm(wItem(q))).join(' · ');wUpd()}
function spin(){if(wBusy||Date.now()-(S.wheelT||0)<36e5)return;ainit();let r=Math.random()*WH.reduce((a,q)=>a+q[2],0),i=0;for(;i<WH.length-1;i++){r-=WH[i][2];if(r<0)break}
 const q=WH[i],seg=360/WH.length;S.wheelT=Date.now();wBusy=true;$('wsp').disabled=true;$('wr').textContent='';for(let k=0;k<26;k++)setTimeout(()=>tone(700+k*8,.04,'square',.08),Math.pow(k/26,1.8)*4200);
 wRot=Math.ceil((wRot+1800)/360)*360-(i+.5+rnd(-.35,.35))*seg;$('wc').style.transform='rotateX(18deg) rotate('+wRot+'deg)';
 let msg;const dup=v=>{S.coins+=v;return t('dup')+' 🪙'+v};
 if(q[0]=='c'){S.coins+=q[1];msg='🪙 +'+q[1]}
 else{const it=wItem(q),L_=q[0]=='w'?S.ow:q[0]=='s'?S.osk:S.ogs;if(L_.includes(q[1]))msg=nm(it)+' ('+dup(Math.max(50,it.p>>1))+')';else{L_.push(q[1]);msg=nm(it)}}
 save();setTimeout(()=>{wBusy=false;snd('pk');toast('🎡 '+t('won')+': '+msg);$('wr').textContent='🎁 '+msg;wUpd();prof();achk();save()},4300)}

const G=window.G={
 show,spin,pickHealth:collectHealthLoot,closeBox,takeBox,openBag,closeBag,pickNear,bagDrop,

 chap(i){S.cp=i;rMaps()},
 pick(s){S.sel=s;S.map=lvMap(s);S.cp=S.map;save();snd('clk');show('menu')},
 claim(i){const d=dcGet(),q=d.q[i];if(!q||d.c[i]||(d.p[q.id]||0)<q.n)return;d.c[i]=1;S.coins+=DCP[q.i][4];gainXP(40);snd('pk');toast('🎯 +'+DCP[q.i][4]+' 🪙');save();rChal()},
 mode(m){if(m=='br'){ainit();save();startGame()}},
 fs(){fs()},toggleFS(){toggleFS()},land(){land()},
 swapTo(i){swap(i)},
 slot(k,i){if(!S.ow.includes(i))return;if(S.ld[1-k]===i)S.ld[1-k]=S.ld[k];S.ld[k]=i;save();snd('clk');show(document.querySelector('.scr.on').id)},
 openMap(){if(state=='play')G.pz();if(state=='pause'){MAPV.x=P.x;MAPV.z=P.z;MAPV.zoom=Math.max(1.7,MAPV.zoom);G.map()}},
 gen(g){S.gen=g;if(!(SK[S.sk].g==2||SK[S.sk].g==g))S.sk=g?6:0;save();rChars()},
 upg(k){if(S.up[k]>=UPM)return;const c=upCost(k);if(S.coins<c){toast(t('noc'));return}S.coins-=c;S.up[k]++;snd('pk');toast('⬆ '+t('u_'+k)+' '+S.up[k]);save();rShop()},
 dl(){RES.download()},srv(v){S.srv=v.trim();save()},
 pname(v){S.pname=(v||'').trim().slice(0,16);save();if(state=='play'&&P)P.name=S.pname||(S.lang=='ar'?'لاعب':'Player')},
   map(i){S.map=i;save();rMaps()},
 map(){show('mapfull');rFull()},
 mapZoom(f){MAPV.zoom=clamp(MAPV.zoom*(f||1),1,8);rFull()},
 mapCenter(){MAPV.x=P.x;MAPV.z=P.z;MAPV.zoom=Math.max(2.2,MAPV.zoom);rFull()},
 mapMark(){setMark(MAPV.x,MAPV.z);rFull()},
 stg(d){S.sel=clamp(S.sel+d,1,Math.min(S.stage,LVMAX));S.map=lvMap(S.sel);S.cp=S.map;save();snd('clk');lobby()},
 arena(){ainit();startGame()},
 play(m){if(typeof m==='number')S.squadMode=m;ainit();save();startGame()},
 cont(){ainit();save();startGame()},
 apk(ev){try{ev&&ev.preventDefault();
  if(window.__ifPrompt){const p=window.__ifPrompt;window.__ifPrompt=null;p.prompt();p.userChoice&&p.userChoice.then(()=>{});return false}
  if((window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone){toast(S.lang=='ar'?'اللعبة مثبتة على جهازك ✓':'Already installed ✓');return false}
  const h=$('pwahelp');if(h){h.classList.add('on');const b=$('pwax');if(b)b.onclick=()=>h.classList.remove('on')}
  else toast(S.lang=='ar'?'افتح قائمة المتصفح ثم «إضافة إلى الشاشة الرئيسية»':'Open the browser menu → Add to Home screen')
 }catch(e){}return false},
 pz(){if(state!='play')return;closeBag();state='pause';engOff();I.fire=0;I.aim=0;$('bA').classList.remove('on');document.exitPointerLock&&document.exitPointerLock();$('hud').classList.remove('on');$('tc').classList.remove('on');$('bH').style.display='none';save();show('pause')},
 resume(){state='play';fs();if(P.veh&&P.veh.ty!='horse')engOn();show('');$('hud').classList.add('on');$('tc').classList.toggle('on',isT)},
 menu(){WARE=0;S.map=lvMap(S.sel);state='menu';$('hud').classList.remove('on');$('tc').classList.remove('on');$('bH').style.display='none';buildWorld(S.map);save();show('menu')},
 next(){startGame()},
 aim(){I.aim=I.aim?0:1;$('bA').classList.toggle('on',!!I.aim)},
 back(){show(state=='pause'?'pause':'menu')},
 tab(x){tab=x;rShop()},
 buy(ty,i){const o=(ty=='w'?W:ty=='s'?SK:GS)[i];if(S.coins<o.p){toast(t('noc'));return}S.coins-=o.p;(ty=='w'?S.ow:ty=='s'?S.osk:S.ogs).push(i);if(ty=='s')S.sk=i;if(ty=='g')S.gs=i;snd('pk');save();show(document.querySelector('.scr.on').id)},
 eq(ty,i){if(ty=='s')S.sk=i;else S.gs=i;save();show(document.querySelector('.scr.on').id)},
 lang(){S.lang=S.lang=='ar'?'en':'ar';save();tr();const s=document.querySelector('.scr.on');s&&show(s.id)},
 daily(){const d=new Date().toDateString();if(S.daily==d){toast(t('dcl'));return}const y=new Date(Date.now()-864e5).toDateString();S.streak=S.daily==y?Math.min(S.streak+1,7):1;S.daily=d;const c=50*S.streak;S.coins+=c;save();toast('🎁 +'+c);prof()},
 set(k,v){S[k]=v;save();if(k=='q'){applyQ();if(state=='menu')buildWorld(S.map)}if(k=='rq')setPR();if(k=='f30')_rAcc=_pdt=0;rSet()},
 sl(k,v){S[k]=v/100;save();vol();applyUI()},
   editC(){edit=true;prevScr=state;show('');$('tc').classList.add('on','ed');$('hud').classList.add('on');document.body.classList.add('edmode');$('edd').style.display='block';applyLay()},
  editD(){edit=false;$('tc').classList.remove('ed');document.body.classList.remove('edmode');$('edd').style.display='none';if(state!='play'){$('tc').classList.remove('on');$('hud').classList.remove('on')}show('set')},
 reset(){if(!G._rc){G._rc=1;toast(t('rconf'));setTimeout(()=>G._rc=0,3000);return}try{localStorage.removeItem(LS)}catch(e){}location.reload()}
};

function faceTexF(){if(TEX.faceF)return TEX.faceF;const cv=document.createElement('canvas');cv.width=128;cv.height=64;const x=cv.getContext('2d'),g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'#e8b895');g.addColorStop(1,'#d6a07c');x.fillStyle=g;x.fillRect(0,0,128,64);
 x.fillStyle='#fff';x.beginPath();x.ellipse(24,28,4.4,2.8,0,0,7);x.ellipse(40,28,4.4,2.8,0,0,7);x.fill();x.fillStyle='#3a2616';x.beginPath();x.arc(24,28,2,0,7);x.arc(40,28,2,0,7);x.fill();
 x.strokeStyle='#2a1810';x.lineWidth=1.4;x.beginPath();x.moveTo(19,26);x.lineTo(17,23);x.moveTo(22,25.5);x.lineTo(21,22);x.moveTo(45,26);x.lineTo(47,23);x.moveTo(42,25.5);x.lineTo(43,22);x.stroke();
 x.strokeStyle='#4a2c18';x.lineWidth=1.3;x.beginPath();x.moveTo(19,22);x.quadraticCurveTo(24,19.5,28,21.5);x.moveTo(36,21.5);x.quadraticCurveTo(40,19.5,45,22);x.stroke();
 x.fillStyle='#c4486a';x.beginPath();x.ellipse(32,44,4.6,2,0,0,7);x.fill();return TEX.faceF=new THREE.CanvasTexture(cv)}
const FCM2=f=>f?(S.q==0?M(0xe8b895):(mats.faceF||(mats.faceF=S.q==2?new THREE.MeshStandardMaterial({color:0xffffff,roughness:.7,metalness:0,map:faceTexF()}):new THREE.MeshLambertMaterial({color:0xffffff,map:faceTexF()})))):FCM();
/* ===== v14: voxel characters (Kenney sheet): cube heads with the real un-sheared face, blocky bodies, same animation rig ===== */
const CHS=[
 {i:0,skin:0xc4895f,hair:0x2d2d38,sh:0x4f8a5a,pn:0x343a50,ac:0x8a5a34,shoe:0x3a2a20},
 {i:1,skin:0xe9b98f,hair:0x9c5b3c,sh:0xc0393f,pn:0x5a6a9a,ac:0x7a4a2a,shoe:0x4a3020},
 {i:2,skin:0xe9b98f,hair:0x2e2e3a,sh:0x26307a,pn:0x26307a,ac:0xe0b020,shoe:0x15151c},
 {i:3,skin:0x7a4a3a,hair:0x22222b,sh:0x1c1c22,pn:0x1c1c22,ac:0xd02a3a,shoe:0x101014},
 {i:4,skin:0x6b3d2f,hair:0x26262c,sh:0xc93a45,pn:0x3a4a8a,ac:0x2a2a30,shoe:0x24242a},
 {i:5,skin:0xe0b890,hair:0xa8582e,sh:0x3a45b8,pn:0xb8774f,ac:0xe8e8ea,shoe:0x5a3a28},
 {i:6,skin:0x6b3d2f,hair:0x25252b,sh:0x3fae8a,pn:0x7a86c4,ac:0xf2f2f2,shoe:0x8a4a2a},
 {i:7,skin:0xefc59f,hair:0xefc59f,sh:0x2f9a6a,pn:0x4a5a7a,ac:0xe8e8ea,shoe:0x2a2a34},
 {i:8,skin:0xc97d56,hair:0x2c2c36,sh:0xc97d56,pn:0x6a5a4a,ac:0x4a3a2a,shoe:0x2a2a30,sleeveless:1},
 {i:9,skin:0xf3f0f0,hair:0x2a2a34,sh:0x1aa88e,pn:0x1aa88e,ac:0xc8344a,shoe:0x24242c},
 {i:10,skin:0xefc59f,hair:0xa85a34,sh:0x9468d8,pn:0x5a6090,ac:0xb87040,shoe:0x3a2a22},
 {i:11,skin:0xf4b8a0,hair:0xf4b8a0,sh:0xaec4f6,pn:0x7a82b8,ac:0x8a8ec8,shoe:0x2a2a34},
 {i:12,skin:0xe9b98f,hair:0x2a2a34,sh:0x2f3040,pn:0x34364a,ac:0xd0384a,shoe:0x1a1a22},
 {i:13,skin:0x2f9a6a,hair:0x25252a,sh:0x202a5a,pn:0x202a5a,ac:0xe8e8ea,shoe:0x14141c},
 {i:14,skin:0x1aa890,hair:0x4a2c24,sh:0x8a4a30,pn:0x17917d,ac:0xe8a020,shoe:0x5a3a2a},
 {i:15,skin:0x8a8eb4,hair:0x8a8eb4,sh:0x8a8eb4,pn:0x7a7ea4,ac:0xe0323a,shoe:0x3a3c52,rob:1},
 {i:16,skin:0x8a8eb4,hair:0x8a8eb4,sh:0x8a8eb4,pn:0x7a7ea4,ac:0x9a5ae0,shoe:0x3a3c52,rob:1},
 {i:17,skin:0xf3b02a,hair:0xf3b02a,sh:0xf3b02a,pn:0xf3b02a,ac:0x26262e,shoe:0x26262e,rob:2}];
const FPOOL={e:[12,13,14,15,16,17,8,3],a:[2,0,1,10,6,11,9,4],n:[7,11,4,5,9,10,1,6,0,2]};
function charSpec(role,ty,col,boss){const pool=FPOOL[role]||FPOOL.n;let i=pick(pool);if(boss)i=14;
 const b=CHS[i],sp=Object.assign({},b);
 if(role=='e'){sp.tc=0xff3b2a;if(!b.rob){sp.sh=boss?0xd4af37:col;sp.pn=0x2a2a32;sp.sleeveless=0}else{sp.ac=col}}
 else if(role=='a'){sp.tc=0x3df2a0;if(!b.rob){sp.sh=col;sp.pn=0x2a3248;sp.sleeveless=0}}
 else{if(!b.rob){sp.sh=pick([0xe8c8b8,0xb8c8e8,0xc8e0b8,0xe8d8a0,0xd0b0e0,0xf0f0f0,0x9ab0c8]);sp.pn=pick([0x4a5a7a,0x6a5a4a,0x3a3a44]);sp.sleeveless=0}}
 return sp}
const vmat=c=>mats['v'+c]||(mats['v'+c]=S.q==2?new THREE.MeshStandardMaterial({color:c,roughness:.84,metalness:.03}):new THREE.MeshLambertMaterial({color:c}));
const vmatM=c=>S.q==2?(mats['vm'+c]||(mats['vm'+c]=new THREE.MeshStandardMaterial({color:c,roughness:.42,metalness:.55}))):vmat(c);
function nearTex(cv){const t_=new THREE.CanvasTexture(cv);t_.magFilter=THREE.NearestFilter;t_.minFilter=THREE.NearestFilter;t_.generateMipmaps=false;t_.anisotropy=1;return t_}
const hex3=c=>'#'+c.toString(16).padStart(6,'0');
function headMats(sp){const key='hm'+sp.i+'_'+sp.skin+'_'+sp.hair+'_'+S.q;if(mats[key])return mats[key];
 const mk=map=>S.q==2?new THREE.MeshStandardMaterial({map,roughness:.9,metalness:sp.rob?.3:0}):new THREE.MeshLambertMaterial({map});
 const f=document.createElement('canvas');f.width=f.height=64;const x=f.getContext('2d');x.imageSmoothingEnabled=false;
 const im=RES.img['fc'+sp.i];
 if(im)x.drawImage(im,0,0,64,64);else{x.fillStyle=hex3(sp.skin);x.fillRect(0,0,64,64);x.fillStyle='#fff';x.fillRect(14,26,10,8);x.fillRect(40,26,10,8);x.fillStyle='#222';x.fillRect(18,28,5,6);x.fillRect(44,28,5,6)}
 const sd=document.createElement('canvas');sd.width=sd.height=16;const y=sd.getContext('2d');y.fillStyle=hex3(sp.skin);y.fillRect(0,0,16,16);y.fillStyle=hex3(sp.hair);y.fillRect(0,0,16,sp.hair===sp.skin?0:7);
 const bk=document.createElement('canvas');bk.width=bk.height=16;const z=bk.getContext('2d');z.fillStyle=hex3(sp.skin);z.fillRect(0,0,16,16);z.fillStyle=hex3(sp.hair);z.fillRect(0,0,16,sp.hair===sp.skin?0:13);
 const side=mk(nearTex(sd)),front=mk(nearTex(f)),back=mk(nearTex(bk));
 return mats[key]=[side,side,sp.rob?vmatM(sp.skin):vmat(sp.hair),vmat(sp.skin),front,back]}
function humanV(c,hc,gc,vc,sp){
 if(AST.ok){const HM=['human_soldier_bots_01','human_soldier_bots_02','human_soldier_bots_03','human_soldier_bots_04','human_soldier_bots_05','human_soldier_bots_06','human_soldier_bots_07','human_soldier_bots_08','human_soldier_bots_09','human_soldier_bots_10','male_characters_01','male_characters_02','male_characters_03','male_characters_04','male_characters_05','male_characters_06','male_characters_07','male_characters_08','male_characters_09','male_characters_10','female_characters_01','female_characters_02','female_characters_03','female_characters_04','female_characters_05','female_characters_06','female_characters_07','female_characters_08','female_characters_09','female_characters_10'];
  const g=AST.human(HM[((sp.i||0)*7+(sp.i||0)%5)%HM.length],{team:sp.tc,height:1.85,ci:sp.i||0});
  if(g){AST.attachWeapon(g,sp.rob?'weapons_realistic_05':'weapons_realistic_01',.86);return g}}
 const g=new THREE.Group(),rt=new THREE.Group(),bd=new THREE.Group(),hd=new THREE.Group(),gn=new THREE.Group(),rob=!!sp.rob,mt=rob?vmatM:vmat,M_=mt;
 const a=(geo,w,h,d,x,y,z,m,p,rx,rz)=>{const q=new THREE.Mesh(geo,m);q.scale.set(w,h,d);q.position.set(x,p?y:y-.9,z);if(rx)q.rotation.x=rx;if(rz)q.rotation.z=rz;(p||bd).add(q);if(S.q>0)q.castShadow=true;return q},
 ah=(geo,w,h,d,x,y,z,m)=>a(geo,w,h,d,x,y-1.6,z,m,hd),G1=(geo,w,h,d,x,y,z,m,rx)=>a(geo,w,h,d,x,y,z,m,gn,rx);
 g.add(rt);bd.position.y=.9;rt.add(bd);hd.position.y=.7;bd.add(hd);gn.position.y=-.9;bd.add(gn);
 const lL=new THREE.Group(),lR=new THREE.Group(),kL=new THREE.Group(),kR=new THREE.Group();
 lL.position.set(-.17,.88,0);lR.position.set(.17,.88,0);kL.position.y=kR.position.y=-.5;lL.add(kL);lR.add(kR);rt.add(lL,lR);
 for(const q of[[lL,kL],[lR,kR]]){a(GB,.27,.5,.29,0,-.25,0,mt(sp.pn),q[0]);a(GB,.25,.38,.27,0,-.19,0,mt(sp.pn),q[1]);a(GB,.27,.13,.4,0,-.335,.06,vmat(sp.shoe),q[1])}
 a(GB,.6,.15,.34,0,.87,0,mt(sp.pn));
 a(GB,.6,.62,.34,0,1.2,0,mt(sp.sh));
 a(GB,.62,.09,.36,0,.96,0,mt(sp.ac));
 if(rob){a(GB,.26,.26,.02,0,1.28,.175,MB(sp.ac));a(GB,.34,.07,.02,0,1.1,.175,MB(sp.ac))}
 else if(sp.i==2){a(GB,.1,.1,.02,.15,1.35,.175,MB(0xe0b020))}
 else if(sp.i==3){a(GB,.07,.34,.02,0,1.3,.175,MB(0xd02a3a));a(GB,.12,.16,.02,0,1.4,.175,MB(0xe8e8ea))}
 else if(sp.i==9){a(GB,.62,.1,.36,0,1.0,0,MB(0xc8344a))}
 if(sp.i==5||sp.i==0){a(GB,.12,.62,.36,.1,1.2,0,vmat(sp.ac),null,0,.5)}
 ah(GB,.2,.09,.2,0,1.535,0,vmat(sp.skin));
 ah(GB,.5,.5,.5,0,1.8,0,headMats(sp));
 if(!rob&&sp.hair!==sp.skin)ah(GB,.52,.06,.52,0,2.07,0,vmat(sp.hair));
 if(rob){ah(GB,.04,.2,.04,.1,2.14,0,vmatM(sp.ac));ah(SPH,.1,.1,.1,.1,2.26,0,MB(sp.ac))}
 else if(sp.rob===undefined&&sp.i==11){ah(GB,.1,.14,.5,.26,1.82,0,vmat(0x8a8ec8));ah(GB,.1,.14,.5,-.26,1.82,0,vmat(0x8a8ec8))}
 const aL=new THREE.Group(),aR=new THREE.Group();aL.position.set(-.4,.6,0);aR.position.set(.4,.6,0);bd.add(aL,aR);aL.rotation.x=aR.rotation.x=-1.25;
 const slv=sp.sleeveless?sp.skin:sp.sh,fa=rob?sp.sh:sp.skin;
 for(const r of[aL,aR]){a(GB,.21,.32,.23,0,-.16,0,mt(slv),r);a(GB,.18,.3,.2,0,-.45,0,mt(fa),r);if(sp.tc)a(GB,.235,.08,.255,0,-.08,0,MB(sp.tc),r);if(rob)a(GB,.19,.1,.21,0,-.58,0,vmat(0x3a3c52),r)}
 G1(GB,.08,.12,.58,.35,1.25,.4,MM(gc));G1(CY,.04,.4,.04,.35,1.27,.84,M(0x111111),Math.PI/2);G1(GB,.08,.15,.27,.35,1.22,.06,M(0x2a1f14));G1(GB,.06,.19,.08,.35,1.1,.4,M(0x222222));G1(GB,.05,.06,.14,.35,1.33,.38,M(0x111111));
 g.userData={lL,lR,kL,kR,rt,bd,hd,aL,aR,gn,ph:Math.random()*6.28,mv:0,rf:0,t:Math.random()*10,sd:Math.random()*6.28,pn:0,hit:0,free:false,vox:1,ci:sp.i};return g}

function human(c,hc,gc,vc,fem,sk){const sp=sk||CHS[(SK[S.sk]&&SK[S.sk].ch)||0];return humanV(c,hc,gc,vc,sp)}
function humanOld(c,hc,gc,vc,fem){
 const g=new THREE.Group(),rt=new THREE.Group(),bd=new THREE.Group(),hd=new THREE.Group(),gn=new THREE.Group(),hi=S.q>0,dk=0x2a2a30,
 a=(geo,w,h,d,x,y,z,mt,p,rx,rz)=>{const m=new THREE.Mesh(geo,mt);m.scale.set(w,h,d);m.position.set(x,p?y:y-.9,z);if(rx)m.rotation.x=rx;if(rz)m.rotation.z=rz;(p||bd).add(m);if(S.q>0)m.castShadow=true;return m},
 B=(w,h,d,x,y,z,col,p)=>a(GB,w,h,d,x,y,z,M(col),p),
 ah=(geo,w,h,d,x,y,z,mt)=>a(geo,w,h,d,x,y-1.6,z,mt,hd),Bh=(w,h,d,x,y,z,col)=>ah(GB,w,h,d,x,y,z,M(col)),
 G1=(geo,w,h,d,x,y,z,mt,rx)=>a(geo,w,h,d,x,y,z,mt,gn,rx),
 cm=CM(c),fc=FCM2(fem),glove=M(0x1b1b1d);
 g.add(rt);bd.position.y=.9;rt.add(bd);hd.position.y=.7;bd.add(hd);gn.position.y=-.9;bd.add(gn);
 const lL=new THREE.Group(),lR=new THREE.Group(),kL=new THREE.Group(),kR=new THREE.Group();
 lL.position.set(-.17,.88,0);lR.position.set(.17,.88,0);kL.position.y=kR.position.y=-.5;lL.add(kL);lR.add(kR);rt.add(lL,lR);
 for(const q of[[lL,kL],[lR,kR]]){const l=q[0],k=q[1];
  a(CY,.24,.5,.25,0,-.25,0,cm,l);a(CY,.185,.4,.195,0,-.19,0,M(dk),k);a(SPH,.19,.19,.19,0,0,0,cm,k);
  if(hi){B(.23,.14,.34,0,-.33,.045,0x141416,k);a(SPH,.2,.16,.2,0,-.01,.08,M(0x2b2f33),k);B(.19,.06,.2,0,-.28,.09,0x0e0e10,k)}else B(.22,.1,.3,0,-.34,.04,0x141416,k)}
 a(CT,.66,.72,.38,0,1.2,0,cm);
 if(hi){B(.7,.5,.42,0,1.27,0,0x30363a);B(.5,.34,.07,0,1.32,.23,0x20262a);B(.16,.17,.09,-.17,1.1,.25,0x2a2f33);B(.16,.17,.09,.17,1.1,.25,0x2a2f33);B(.12,.15,.08,0,1.08,.25,0x2a2f33);
  a(CY,.74,.1,.44,0,.9,0,M(0x1d1d1d));B(.1,.1,.06,0,.9,.23,0x8a7a4a);
  B(.46,.56,.22,0,1.26,-.31,0x2c3236);a(CY,.1,.4,.1,0,1.62,-.3,M(0x5a5a40),null,0,Math.PI/2);B(.36,.16,.1,0,1.0,-.36,0x262b2f);
  a(CY,.02,.5,.02,.17,1.75,-.34,M(0x111111));
  a(SPH,.2,.18,.2,-.4,1.52,0,cm);a(SPH,.2,.18,.2,.4,1.52,0,cm)}
 ah(CY,.13,.16,.13,0,1.58,0,fc);ah(SPH,.27,.32,.28,0,1.72,0,fc);
 ah(HEL,.37,.42,.39,0,1.78,0,MM(hc));
 if(hi){ah(CY,.4,.045,.42,0,1.77,0,MM(hc));Bh(.31,.1,.06,0,1.745,.145,0x0c0c0e);ah(GB,.27,.065,.03,0,1.745,.168,MB(vc||0x66ccff));Bh(.04,.12,.05,.13,1.8,.13,0x222226)}
 const aL=new THREE.Group(),aR=new THREE.Group();aL.position.set(-.4,.6,0);aR.position.set(.4,.6,0);bd.add(aL,aR);aL.rotation.x=aR.rotation.x=-1.25;
 for(const r of[aL,aR]){a(CY,.17,.6,.17,0,-.28,0,cm,r);if(hi){a(CY,.19,.14,.19,0,-.2,0,M(0x2b2f33),r);a(SPH,.16,.16,.16,0,-.62,0,glove,r)}}
 if(hi){G1(GB,.08,.12,.58,.35,1.25,.4,MM(gc));G1(CY,.04,.4,.04,.35,1.27,.84,M(0x111111),Math.PI/2);G1(GB,.08,.15,.27,.35,1.22,.06,M(0x2a1f14));G1(GB,.06,.19,.08,.35,1.1,.4,M(0x222222));G1(GB,.05,.06,.14,.35,1.33,.38,M(0x111111))}else G1(GB,.1,.12,.7,.35,1.25,.35,M(gc));
 if(!hi){const bs=new THREE.Mesh(new THREE.CircleGeometry(.55,14),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.35,depthWrite:false}));bs.rotation.x=-Math.PI/2;bs.position.y=.03;g.add(bs)}
 if(fem){rt.scale.set(.93,.965,.93);const hair=M(pick([0x2a1a12,0x5a3520,0x8a5a2a,0x1a1a1e,0xb8862e]));ah(SPH,.31,.34,.32,0,1.745,-.05,hair);ah(SPH,.16,.17,.16,0,1.64,-.28,hair);ah(SPH,.14,.3,.14,0,1.43,-.36,hair);ah(SPH,.11,.3,.11,0,1.16,-.33,hair)}
 g.userData={lL,lR,kL,kR,rt,bd,hd,aL,aR,gn,ph:Math.random()*6.28,mv:0,rf:0,t:Math.random()*10,sd:Math.random()*6.28,pn:0,hit:0,free:false};return g;
}
// Procedural gait: walk -> jog -> sprint blend (hip swing, knee flex, pelvis dip, torso lean/twist, counter-swinging arms, head stabilisation, footsteps)
function anim(m,spd,dt,force){
 const u=m.userData;if(!u.lL)return;
 if(u.v2d){S2D.animChar(u,spd,dt);return}
 const tmv=Math.min(1,spd/2.2),trf=clamp((spd-2.8)/4.6,0,1);
 if(force){u.mv=tmv;u.rf=trf}else{const k=Math.min(1,dt*9);u.mv+=(tmv-u.mv)*k;u.rf+=(trf-u.rf)*k}
 const mv=u.mv,rf=u.rf;u.t+=dt;u.ph+=spd*dt*(2.05-.55*rf);
 const pn=Math.floor(u.ph/Math.PI);if(pn!==u.pn){u.pn=pn;if(u.onstep&&mv>.35)u.onstep(rf)}
 const A=(.4+.34*rf)*mv,K=(.35+1.15*rf)*mv,s=Math.sin(u.ph),c=Math.cos(u.ph),lift=rf*mv*.35;
 u.lL.rotation.x=-s*A-lift*Math.max(0,c);u.lR.rotation.x=s*A-lift*Math.max(0,-c);
 u.kL.rotation.x=Math.max(0,c)*K+.06*mv;u.kR.rotation.x=Math.max(0,-c)*K+.06*mv;
 u.rt.position.y=-(1-Math.cos(A*Math.abs(s)))*.5;u.rt.position.x=Math.sin(u.ph)*.022*mv;
 u.bd.position.y=(u.glb?u.bdY:.9)+Math.sin(u.t*1.7)*.005*(1-mv*.6);
 let lean=(.04+.22*rf)*mv+Math.sin(u.t*1.5)*.006;
 if(u.hit>0){u.hit-=dt;lean-=Math.sin(Math.max(0,u.hit)/.22*Math.PI)*.45}
 u.bd.rotation.x=lean;u.bd.rotation.y=s*.13*mv*(.5+rf);u.bd.rotation.z=Math.sin(u.ph)*.035*mv;
 u.hd.rotation.x=-lean*.7+Math.cos(u.ph*2)*.025*mv;u.hd.rotation.y=-u.bd.rotation.y*.8+Math.sin(u.t*.6+u.sd)*.16*(1-mv);
 if(u.free){const sw=s*(.5+.5*rf)*mv;u.aL.rotation.x=sw;u.aR.rotation.x=-sw;u.aL.rotation.z=-.05;u.aR.rotation.z=.05}
 else{const w=.06*mv*(1+rf);u.aL.rotation.x=-1.25+Math.sin(u.ph*2)*w-rf*mv*.12;u.aR.rotation.x=-1.25+Math.cos(u.ph*2)*w*.7-rf*mv*.08}
 if(u.glb){u.aL.rotation.x+=1.25;u.aR.rotation.x+=1.25}
 u.ss=(u.ss||0)+(((u.swim?1:0)-(u.ss||0))*Math.min(1,dt*6));
 if(u.ss>.01){const ss=u.ss,an=u.t*(3+spd*1.2),k1=1-ss;u.bd.rotation.x=u.bd.rotation.x*k1+1.2*ss;u.lL.rotation.x=u.lL.rotation.x*k1+Math.sin(u.t*9)*.35*ss;u.lR.rotation.x=u.lR.rotation.x*k1-Math.sin(u.t*9)*.35*ss;u.kL.rotation.x*=k1;u.kR.rotation.x*=k1;u.aL.rotation.x=u.aL.rotation.x*k1+(Math.sin(an)*1.8-1.1)*ss;u.aR.rotation.x=u.aR.rotation.x*k1+(Math.sin(an+Math.PI)*1.8-1.1)*ss;u.hd.rotation.x=-.9*ss}
}


if(S.hq2!==2){S.hq2=2;S.q=2;S.sf=0;S.rq=Math.max(S.rq||0,1)}
SAFE=S.sf|0;
initGL();if(SAFE>0)safeApply(SAFE);initInput();tr();vol();applyUI();applyLay();loop();
/* ===== v48: cloud update channel =====
   every published build writes version.json on the server; the game reads it (no-store),
   compares it with BUILD and asks the player to move to the newest build. Inside the APK the
   check goes to the public site and the button opens the newest APK. */
const UPDN=+(/v(\d+)/.exec(BUILD)||[0,0])[1];
const UPDAPP=/game\.local$/.test(location.hostname);
const UPDORIGIN='https://iron-front-3d-enhanced-mobile-xr7ugm.freebuff.site/';
const UPDURL=(UPDAPP?UPDORIGIN:'')+'version.json';
const UPDLATEST='https://github.com/crypto4win1/iron-front-3d/releases/latest';
let UPD=null,UPDT=0,UPDSEEN=0;
function updBox(){let o=$('updO');if(o)return o;
 o=document.createElement('div');o.id='updO';
 o.innerHTML='<div id="updC"><b class="ut" id="updT"></b><small class="uv" id="updV"></small><p class="un" id="updN"></p><button id="updB" onclick="G.updGo()"></button><button id="updL" onclick="G.updLater()"></button></div>';
 document.body.appendChild(o);return o}
function updFill(){const ar=S.lang=='ar',j=UPD||{};$('updT').textContent=ar?'تحديث جديد متاح':'New update available';
 $('updV').textContent=(j.build||'')+' · '+(ar?'نسختك ':'you have ')+BUILD;
 $('updN').textContent=(j.notes&&(ar?j.notes.ar:j.notes.en))||(ar?'نزّل أحدث نسخة للحصول على آخر المزايا والإصلاحات.':'Download the newest build for the latest features and fixes.');
 $('updB').textContent=ar?'تحديث الآن':'Update now';$('updL').textContent=ar?'لاحقًا':'Later'}
function updShow(){UPDSEEN=1;const j=UPD||{},ar=S.lang=='ar';
 if(window.__IFUPD&&window.__IFUPD.show){window.__IFUPD.show(j.build||'',(j.notes&&(ar?j.notes.ar:j.notes.en))||'',j.apk||j.page);return}
 updFill();updBox().classList.add('on');snd&&snd('pk',.6)}
function updLater(){const o=$('updO');if(o)o.classList.remove('on');const n=$('vbn');if(n&&UPD){n.textContent=BUILD+' ⬆';n.style.color='#ff6a5a';n.title=(S.lang=='ar'?'تحديث متاح ':'update ready ')+(UPD.build||'')}}
async function updHard(){try{const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}catch(_){}
 try{const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(w=>w.unregister()))}catch(_){}
 location.replace(location.pathname+'?u='+Date.now())}
function updGo(){const j=UPD||{},apk=j.apk||j.page||UPDLATEST;
 try{if(window.IFApp&&window.IFApp.open){window.IFApp.open(apk);return}}catch(_){}
 if(UPDAPP){location.href=apk;return}
 updHard()}
async function updJSON(u,ms){const ctl=('AbortController'in window)?new AbortController():null;const tm=ctl?setTimeout(()=>{try{ctl.abort()}catch(_){}},ms||8000):0;
 try{const r=await fetch(u,{cache:'no-store',signal:ctl?ctl.signal:undefined});if(!r.ok)throw 0;return await r.json()}finally{if(tm)clearTimeout(tm)}}
async function updCheck(manual){const t=Date.now();if(!manual&&UPDT&&t-UPDT<60000)return;UPDT=t;
 /* primary manifest, then a cache-busted retry on the public origin, then the GitHub release tag */
 const src=[UPDURL+'?t='+t,UPDORIGIN+'version.json?t='+t+'&r=1'];
 for(const u of src){try{const j=await updJSON(u,9000);if(!j)continue;UPD=j;
  const nj=+(String(j.code||(/v(\d+)/.exec(j.build||'')||[0,0])[1]));
  if(nj>UPDN){updShow();return j}if(manual)updHard();return j}catch(_){}}
 try{const g=await updJSON('https://api.github.com/repos/crypto4win1/iron-front-3d/releases/latest',9000);
  const tn=+(/v(\d+)/.exec(g.tag_name||'')||[0,0])[1];
  if(tn>UPDN){UPD={build:g.tag_name,code:tn,apk:(g.assets&&g.assets[0]&&g.assets[0].browser_download_url)||UPDLATEST,
   notes:{ar:'نزّل أحدث نسخة من صفحة الإصدارات.',en:'Download the newest build from the releases page.'}};updShow();return UPD}}catch(_){}
 if(manual)updHard();return null}
G.updCheck=updCheck;G.updGo=updGo;G.updLater=updLater;G.updHard=updHard;
/* v40: build badge + force refresh (now routed through the cloud update check) */
try{(function(){var n=document.getElementById('vbn'),r=document.getElementById('vbr');if(n)n.textContent=BUILD;
 if(r)r.addEventListener('click',function(){updCheck(true)});
 updCheck();setTimeout(function(){updCheck()},1500);setInterval(function(){updCheck()},180000);
 document.addEventListener('visibilitychange',function(){if(!document.hidden)updCheck()})})()}catch(_){}
setInterval(()=>{const o=document.querySelector('.scr.on');if(o&&o.id=='wheel')wUpd()},1000);
/* v41: one wrapper so the forced-landscape rotation carries every fixed HUD layer with it */
try{const _v=document.createElement('div');_v.id='view';const _b=document.body;while(_b.firstChild)_v.appendChild(_b.firstChild);_b.appendChild(_v)}catch(_){}
window.__IF={vaultWin,fieldWheelTick,spinFieldWheel,climbNear,revivePlayer,reviveSquad,pDown,get FW(){return FWHEEL},perfHud,plogTxt,VER:BUILD,summonDrop,get DROPS(){return DROPCALL},get SQUADN(){return SQUADN},get PERFD(){return PERFINFO},get PLOG(){return plog},HUD:hudOn,hurt,interact,update,vehDmg,efire,human,anim,smokeAt,get APT(){return APT},get W(){return W},get APTD(){return APTD},get ST(){return state},get SMC(){return SMC},get PK(){return PK},get DB(){return DB},get HIDES(){return HIDES},get TOWERS(){return TOWERS},get LBX(){return LBX},get SQHOLD(){return SQHOLD},get CMB(){return CMB},get DUCK(){return DUCK},get LPFn(){return LPF},MUS,squadCmd,hitDir,dnum,kfAdd,rushCheck,get RUSH(){return P.rush},use4k,RESx:RES,VIL,villaUpd,mkSprVeh,sqLoot,sqTake,findT,facOf,get FACC(){return FACC},SQ,SPU,SC,sprAdd,sprFlush,squadUpd,tree,rock,decorate,villas,parkedCars,boatsDecor,camp,furnish,SPMESH:()=>SPMESH,paradeTick,addPK,CHS,SK,pkSprite,GPN,gunPing,applySky,get SKYo(){return SKY},dropSpot,assistPull,get ATG(){return P.atg},hFloor,get PM(){return P.mesh},aimNear,mkHorse,aliveE,objMet,fireR,get ZMS(){return ZMS},get HOLES(){return HOLES},get CVS(){return CVS},get GSP(){return GSP},get UG(){return UG},get HOUSES2(){return HOUSES},CAVES,MESAS,cvFloor,groundH,vehGround,get HILLS(){return HILLS},get PERF(){return PERFINFO},get MOLO(){return{MOLP,FIRES,WRECK,WSMK}},vehStep,throwMolotov,igniteFire,get FPS(){return Math.round(gv.n/Math.max(.001,gv.a))},doorsUpd,get ZNn(){return ZN},get MI(){return MI},chk,dmgE,spawnE,ZO,RSX,zoneUpd,zoneInit,showResults,lobby,get PP(){return PP},setPPF(v){PPF=v;ppSize()},get ML(){return ML},get SAFE(){return SAFE},setFB(v){FB=v},safeStep,mergeStatic,get RS(){return RS},R,get CHM(){return CHM},get CAM(){return cam},get TPS(){return tps},setTps(v){tps=v},get CO(){return CO},get HOUSES(){return HOUSES},openChute,get CAMY(){return CAMY},boxesAlong,los,collide,isFS,snd,BUF,swap,callDrop,garrison,aimAssist,get DQ(){return DQ},get LKT(){return LKT},get dscN(){return dscN},get CAM(){return cam},get SC(){return sc},P,I,S,RES,get VEH(){return VEH},get ES(){return ES},get AD(){return AD},inWater,inWaterBoat,startPara,enterVeh,nearVeh,exitVeh,respawnP,get WR(){return WR},get BRDG(){return BRDG},get BLAD(){return BLAD}};$('mm').addEventListener('pointerdown',e=>{if(edit)return;e.preventDefault();e.stopPropagation();ainit();G.openMap()});R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();try{save()}catch(_){}},false);R.domElement.addEventListener('webglcontextrestored',()=>{location.reload()},false);const bootGo=()=>{if(state=='splash'){try{buildWorld(S.map);if(SAFE>=2)convAll(SAFE>=3?'basic':'lambert')}catch(e){console.error(e)}state='menu';show('menu');tapGate()}};const bootReady=Promise.race([RES.init(),new Promise(r=>setTimeout(r,12000))]).catch(()=>{});
const bootRes=(window.S2D&&S2D.load)?(S2D.setQuality(S.q),Promise.race([S2D.load('sprites.json?v=25'),new Promise(r=>setTimeout(r,9000))]).catch(e=>{S2D.ok=0;console.warn('sprite pack failed',e)})):Promise.resolve();
Promise.all([bootReady,bootRes]).then(bootGo).catch(bootGo);

})();}catch(e){console.error('BOOT ERROR:',e);var ld=document.getElementById('ld');if(ld)ld.innerHTML='<div style="color:#ff5a5a;font-size:16px">⚠ خطأ:<br>'+e.message+'<br>افتح F12</div>';}};
