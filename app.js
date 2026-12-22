"use strict";
/* ============ أدوات ============ */
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nl=s=>esc(s).replace(/\n/g,'<br>');
const safeUrl=u=>{u=String(u||'').trim();return /^(https?:|mailto:|tel:|#|\/|\.\/|[\w\-./]+$)/i.test(u)&&!/^javascript:/i.test(u)?u:'#'};
const uid=()=>Math.random().toString(36).slice(2,9);
const clone=o=>JSON.parse(JSON.stringify(o));
const ACC={blue:'#1d5fd1',red:'#b3132b',green:'#0f8a4b',yellow:'#a98500'};

/* ============ النصوص ============ */
const T={
home:['الرئيسية','Home'],downloads:['التحميلات','Downloads'],services:['الخدمات','Services'],events:['الفعاليات','Events'],
news:['الأخبار','News'],guides:['الشروحات','Guides'],gallery:['المعرض','Gallery'],channels:['قنواتي وروابطي','My Channels'],
store:['المتجر','Store'],faq:['الأسئلة الشائعة','FAQ'],about:['من نحن','About'],contact:['اتصل بنا','Contact'],
requests:['طلبات خاصة','Requests'],partners:['الشركاء','Partners'],rules:['القوانين','Rules'],settings:['إعدادات العرض','Display Settings'],
privacy:['الخصوصية','Privacy'],terms:['الشروط','Terms'],admin:['لوحة المالك','Owner Panel'],
tap:['اضغط للدخول','Tap to enter'],search:['ابحث...','Search...'],all:['الكل','All'],none:['لا توجد عناصر بعد','Nothing here yet'],
dl:['تحميل','Download'],buy:['اشتراك / شراء','Get it'],join:['شارك','Join'],open:['فتح','Open'],more:['عرض الكل','View all'],
latest:['أحدث التحميلات','Latest downloads'],upcoming:['فعاليات قادمة','Events'],sections:['أقسام الموقع','Sections'],follow:['تابعني','Follow me'],
name:['الاسم','Name'],yourc:['وسيلة التواصل (واتساب/بريد)','Contact (WhatsApp/email)'],type:['نوع الطلب','Request type'],msg:['رسالتك','Message'],send:['إرسال','Send'],
sent:['تم الإرسال ✅','Sent ✅'],notcfg:['لم يضبط المالك وسيلة الاستقبال بعد','Owner has not set a contact method yet'],fill:['املأ الحقول','Fill all fields'],
t_dl:['طلب رابط تحميل','Download request'],t_fam:['تكبير العائلة','Family growth'],t_col:['تعاون','Collaboration'],t_oth:['أخرى','Other'],
rights:['جميع الحقوق محفوظة','All rights reserved'],
s_look:['المظهر','Appearance'],s_mode:['وضع الألوان','Color mode'],dark:['داكن','Dark'],light:['فاتح','Light'],auto:['تلقائي (حسب الجهاز)','Auto (device)'],
s_acc:['لون التمييز','Accent color'],multi:['متعدد الألوان','Multicolor'],blue:['أزرق','Blue'],red:['أحمر','Red'],yellow:['أصفر','Yellow'],green:['أخضر','Green'],
s_font:['حجم الخط','Font size'],s_rad:['استدارة الحواف','Corner radius'],s_den:['كثافة العناصر','Density'],compact:['مدمج','Compact'],normal:['عادي','Normal'],cozy:['مريح','Cozy'],
s_bg:['الخلفية','Background'],particles:['أنمي متحرك','Animated anime'],grid:['شبكة متحركة','Moving grid'],off:['بدون','Off'],s_int:['كثافة الخلفية','Background intensity'],
s_anim:['الحركات والتأثيرات','Animations'],s_snd:['الصوت','Sound'],s_sfx:['أصوات النقر','Click sounds'],s_sfxv:['مستوى أصوات النقر','Click volume'],
s_mus:['موسيقى الخلفية','Background music'],s_musv:['مستوى الموسيقى','Music volume'],s_lang:['اللغة','Language'],s_reset:['إعادة الضبط','Reset'],
a_pass:['كلمة سر المالك','Owner password'],a_in:['دخول','Login'],a_bad:['كلمة السر خاطئة','Wrong password'],a_out:['خروج','Logout'],
a_items:['العناصر','Items'],a_site:['إعدادات الموقع','Site'],a_data:['البيانات','Data'],a_add:['إضافة','Add'],a_edit:['تعديل','Edit'],a_del:['حذف','Delete'],a_save:['حفظ','Save'],a_cancel:['إلغاء','Cancel'],
a_warn:['⚠️ الكلمة الافتراضية admin123 — غيّرها فوراً من تبويب إعدادات الموقع.','⚠️ Default password is admin123 — change it now in the Site tab.'],
a_exp:['تصدير data.json','Export data.json'],a_imp:['استيراد data.json','Import data.json'],a_rst:['حذف تعديلاتي المحلية','Clear my local edits'],
a_help:['التعديلات تُحفظ في متصفحك فقط. لتظهر للزوار: صدّر data.json وارفعه إلى مستودع GitHub بجانب index.html.','Edits are saved in your browser only. To show them to visitors: export data.json and upload it next to index.html on GitHub.'],
f_tar:['العنوان (عربي)','Title (Arabic)'],f_ten:['العنوان (إنجليزي)','Title (English)'],f_dar:['الوصف (عربي)','Description (Arabic)'],f_den:['الوصف (إنجليزي)','Description (English)'],
f_cat:['التصنيف','Category'],f_link:['الرابط','Link'],f_img:['رابط الصورة','Image URL'],f_price:['السعر','Price'],f_date:['التاريخ','Date'],
ok:['تم ✅','Done ✅'],sure:['متأكد؟','Are you sure?'],track:['المقطع الموسيقي','Music track'],a_slots:['الخانات','Slots'],a_music:['الموسيقى','Music'],a_bgs:['الخلفيات','Backgrounds']
};
const SITE_TXT=(id)=>db.site.pages[id];

/* ============ البيانات الافتراضية ============ */
const I=(a,b,c,l,e)=>({id:uid(),title:{ar:a,en:b},desc:{ar:c,en:l},cat:e||'',link:'',img:'',price:'',date:''});
const DEF={
site:{name:'TAREK GAMER DZ',logo:'logo.png',
 tagline:{ar:'عالم الألعاب في مكان واحد — تحميلات، خدمات، فعاليات وأكثر',en:'The gaming world in one place — downloads, services, events and more'},
 about:{ar:'أنا طارق، صانع محتوى في مجال الألعاب. هنا تجد روابط التحميل وخدمات تكبير العائلة والفعاليات وكل جديد.',en:'I am Tarek, a gaming content creator. Here you will find downloads, family growth services, events and everything new.'},
 whatsapp:'',email:'',formEndpoint:'',musicUrl:'',pass:'',
 social:[{n:'YouTube',u:'#'},{n:'TikTok',u:'#'},{n:'Discord',u:'#'},{n:'Facebook',u:'#'}],
 stats:[{ar:'مشترك',en:'Subscribers',v:'0'},{ar:'تحميل',en:'Downloads',v:'0'},{ar:'فعالية',en:'Events',v:'0'},{ar:'عضو',en:'Members',v:'0'}],
 pages:{
  rules:{ar:'1. الاحترام المتبادل بين الجميع.\n2. ممنوع السب والإساءة.\n3. ممنوع نشر روابط غير مسموحة.\n4. اتبع تعليمات المشرفين في الفعاليات.',en:'1. Respect everyone.\n2. No insults or abuse.\n3. No unauthorized links.\n4. Follow moderators during events.'},
  privacy:{ar:'نحترم خصوصيتك. لا نجمع بيانات شخصية على هذا الموقع، وتُحفظ إعداداتك في متصفحك فقط.',en:'We respect your privacy. This site collects no personal data; your settings stay in your browser only.'},
  terms:{ar:'باستخدامك الموقع فأنت توافق على قوانينه. الروابط الخارجية مسؤولية أصحابها.',en:'By using this site you agree to its rules. External links are the responsibility of their owners.'}}},
cols:{
 downloads:[I('لعبة تجريبية','Sample game','وصف قصير للعبة ورابط التحميل.','Short description and download link.','PC'),I('تطبيق مفيد','Useful app','وصف التطبيق.','App description.','Android')],
 services:[I('تكبير العائلة','Family growth','خدمة تكبير العائلة بطريقة آمنة ومنظمة.','Safe, organized family growth service.','Family'),I('خدمة أخرى','Another service','تفاصيل الخدمة.','Service details.','General')],
 events:[I('فعالية الأسبوع','Weekly event','انضم وشارك واربح جوائز.','Join and win prizes.','Live')],
 news:[I('أهلاً بكم في الموقع','Welcome to the site','انطلاق الموقع الجديد.','Our new site is live.','News')],
 guides:[I('شرح للمبتدئين','Beginner guide','خطوات مبسطة للبداية.','Simple steps to start.','Guide')],
 gallery:[I('لقطة من البث','Stream shot','','','Stream')],
 channels:[I('قناة يوتيوب','YouTube channel','قناتي الرئيسية.','My main channel.','YouTube'),I('سيرفر ديسكورد','Discord server','انضم لمجتمعنا.','Join our community.','Discord')],
 store:[I('اشتراك مميز','Premium plan','مزايا حصرية للأعضاء.','Exclusive member perks.','Plan')],
 faq:[I('كيف أحمّل؟','How do I download?','اضغط زر التحميل في بطاقة العنصر وسيفتح الرابط.','Press the download button on the card and the link opens.',''),I('كيف أطلب خدمة؟','How do I order a service?','من صفحة طلبات خاصة أو اتصل بنا.','Use the Requests or Contact page.','')],
 partners:[I('شريك 1','Partner 1','','','Partner')]
}};
DEF.cols.store[0].price='0 DA';
DEF.music=[{id:'m0',name:'Ambient (built-in)',url:''}];
DEF.bgs=[];
DEF.slots=[{id:'s0',page:'home',pos:'bottom',type:'text',tAr:'خانة خاصة بك',tEn:'Your own slot',bAr:'من لوحة المالك ثم تبويب الخانات يمكنك تغيير محتوى هذه الخانة أو إضافة خانات جديدة لأي صفحة.',bEn:'From the Owner Panel, Slots tab, you can edit this slot or add new ones to any page.',links:'',img:''}];
const COLM={downloads:['⬇️','dl'],services:['🛠️','open'],events:['🎉','join'],news:['📰','open'],guides:['🎓','open'],gallery:['🖼️','open'],channels:['📺','open'],store:['🛒','buy'],faq:['❓',''],partners:['🤝','open']};
const NAV=['home','downloads','services','events','news','guides','gallery','channels','store','faq','about','contact','requests','partners','rules','settings','privacy','terms','admin'];
const ICON={home:'🏠',about:'👤',contact:'✉️',requests:'📝',rules:'📜',settings:'⚙️',privacy:'🔒',terms:'📄',admin:'🔑'};
Object.keys(COLM).forEach(k=>ICON[k]=COLM[k][0]);

/* ============ الحالة ============ */
const PD={lang:'ar',mode:'dark',accent:'blue',font:100,rad:18,den:'normal',bg:'particles',bgInt:50,anim:true,sfx:true,sfxVol:60,music:true,musicVol:40,track:''};
let P=Object.assign({},PD,JSON.parse(localStorage.getItem('tg_p2')||'{}'));
if(matchMedia('(prefers-reduced-motion:reduce)').matches&&!localStorage.getItem('tg_p2'))P.anim=false;
let db=clone(DEF), isAdmin=sessionStorage.getItem('tg_adm')==='1', adm={tab:'items',col:'downloads',edit:null};
const savePrefs=()=>localStorage.setItem('tg_p2',JSON.stringify(P));
const saveDB=()=>localStorage.setItem('tg_db',JSON.stringify(db));
const t=k=>(T[k]||[k,k])[P.lang==='ar'?0:1];
const L=o=>o?(o[P.lang]||o.ar||o.en||''):'';
function mergeDB(x){const d=clone(DEF);if(!x)return d;d.site=Object.assign(d.site,x.site||{});d.site.pages=Object.assign(clone(DEF.site.pages),(x.site||{}).pages||{});d.cols=Object.assign(d.cols,x.cols||{});if(x.music)d.music=x.music;if(x.bgs)d.bgs=x.bgs;if(x.slots)d.slots=x.slots;return d}
async function loadDB(){let base=null;try{const r=await fetch('data.json',{cache:'no-cache'});if(r.ok)base=await r.json()}catch(e){}
 try{const ls=localStorage.getItem('tg_db');if(ls)base=JSON.parse(ls)}catch(e){}
 db=mergeDB(base)}
async function sha(s){if(window.crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('tgdz:'+s));return 's:'+[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
 let h=5381;for(const c of 'tgdz:'+s)h=(h*33^c.charCodeAt(0))>>>0;return 'c:'+h}
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),2400)}

/* ============ الصوت ============ */
let ac=null,mg=null,mTimer=null,aud=null;
function audio(){if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}
function sfx(k){if(!P.sfx)return;try{const a=audio(),o=a.createOscillator(),g=a.createGain(),n=a.currentTime;const f={tap:660,ok:880,err:180,nav:520}[k]||600;
 o.type=k==='err'?'sawtooth':'triangle';o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f*1.5,n+.08);
 g.gain.setValueAtTime(P.sfxVol/100*.25,n);g.gain.exponentialRampToValueAtTime(.001,n+.15);o.connect(g);g.connect(a.destination);o.start(n);o.stop(n+.16)}catch(e){}}
function stopMusic(){clearInterval(mTimer);mTimer=null;if(aud)aud.pause();if(mg){try{mg.disconnect()}catch(e){}}mg=null}
function startMusic(){stopMusic();if(!P.music)return;
 const tr=(db.music||[]).find(x=>x.id===P.track)||(db.music||[])[0];aud=aud||new Audio();aud.src=tr&&tr.url?safeUrl(tr.url):'music.mp3';aud.loop=true;aud.volume=P.musicVol/100;aud.play().catch(e=>{if(e.name==='NotSupportedError'&&P.music)synth()})}
function synth(){if(mg)return;
 try{const a=audio();mg=a.createGain();mg.gain.value=P.musicVol/100*.6;mg.connect(a.destination);
 const sc=[220,261.63,293.66,329.63,392,440,523.25,587.33];
 const note=()=>{if(!mg)return;const o=a.createOscillator(),g=a.createGain(),n=a.currentTime;o.type='sine';o.frequency.value=sc[Math.random()*sc.length|0]*(Math.random()<.2?.5:1);
  g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.25,n+.6);g.gain.exponentialRampToValueAtTime(.001,n+3.5);o.connect(g);g.connect(mg);o.start(n);o.stop(n+3.6)};
 note();mTimer=setInterval(note,900)}catch(e){}}
function musicVol(){if(mg)mg.gain.value=P.musicVol/100*.6;if(aud)aud.volume=P.musicVol/100}

/* ============ الخلفية ============ */
const cv=$('#bg'),cx=cv.getContext('2d');let W=0,H=0,pts=[],raf=0;
function initPts(){const n=Math.round(20+P.bgInt*.8);pts=Array.from({length:n},(_,i)=>({x:Math.random()*W,y:Math.random()*H,s:Math.random()*5+3,v:Math.random()*.7+.4,f:Math.random()*6,star:i%2}))}
function resize(){W=cv.width=innerWidth;H=cv.height=innerHeight;initPts()}
function draw(step){const c=ACC[P.accent]||ACC.blue,g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#03040a');g.addColorStop(1,c);cx.clearRect(0,0,W,H);cx.fillStyle=g;cx.fillRect(0,0,W,H);
 const m=Math.min(W,H)*.13,mx=W*.76,my=H*.2;cx.save();cx.shadowColor='#fff';cx.shadowBlur=50;cx.fillStyle='#f4efe2';cx.beginPath();cx.arc(mx,my,m,0,7);cx.fill();cx.restore();
 const hill=(y,a,col)=>{cx.fillStyle=col;cx.beginPath();cx.moveTo(0,H);for(let x=0;x<=W+20;x+=20)cx.lineTo(x,H*y+Math.sin(x/130+a)*H*.05);cx.lineTo(W,H);cx.fill()};
 hill(.76,1,'#0b0d1c');
 const tx=W*.2,ty=H*.66;cx.fillStyle='#05060d';cx.fillRect(tx,ty,9,H*.2);cx.fillRect(tx+70,ty,9,H*.2);cx.fillRect(tx-18,ty-8,115,11);cx.fillRect(tx-6,ty+18,91,7);
 hill(.86,3,'#05060d');
 for(const p of pts){if(p.star){cx.globalAlpha=.35+.35*Math.sin(p.f+=step?.02:0);cx.fillStyle='#fff';cx.fillRect(p.x,p.y*.6,2,2);continue}
  if(step){p.y+=p.v;p.f+=.02;p.x+=Math.sin(p.f)+.3;if(p.y>H){p.y=-10;p.x=Math.random()*W}if(p.x>W)p.x=0}
  cx.globalAlpha=.85;cx.fillStyle='#ffb7d0';cx.beginPath();cx.ellipse(p.x,p.y,p.s,p.s*.55,p.f,0,7);cx.fill()}
 cx.globalAlpha=1}
function loop(){raf=requestAnimationFrame(loop);draw(true)}
function bgApply(){cancelAnimationFrame(raf);cx.clearRect(0,0,W,H);let m=$('#bgm');if(m)m.remove();
 const cu=(db.bgs||[]).find(x=>x.id===P.bg);const mode=cu?'custom':(['particles','grid','off'].includes(P.bg)?P.bg:'particles');
 document.body.dataset.bg=mode;cv.style.display=mode==='particles'?'block':'none';
 if(cu){m=document.createElement('div');m.id='bgm';const u=safeUrl(cu.url);
  if(cu.type==='video')m.innerHTML='<video src="'+esc(u)+'" autoplay muted loop playsinline></video>';
  else if(cu.type==='gradient'){const c=String(cu.url||'').split(',').map(x=>x.trim()),ok=x=>/^#?\w+$/.test(x)?x:'#000';m.style.background='linear-gradient(135deg,'+ok(c[0])+','+ok(c[1]||c[0])+')'}
  else m.style.backgroundImage='url('+JSON.stringify(u)+')';
  document.body.insertBefore(m,cv)}
 if(mode==='particles'){initPts();if(P.anim)loop();else draw(false)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else bgApply()});
addEventListener('resize',()=>{resize();bgApply()});

/* ============ تطبيق الإعدادات ============ */
function applyPrefs(){const h=document.documentElement;
 const th=P.mode==='auto'?(matchMedia('(prefers-color-scheme:light)').matches?'light':'dark'):P.mode;h.dataset.theme=th;
 h.lang=P.lang;h.dir=P.lang==='ar'?'rtl':'ltr';h.style.setProperty('--fs',P.font+'%');h.style.setProperty('--rad',P.rad+'px');
 h.style.setProperty('--pad',{compact:.7,normal:1,cozy:1.4}[P.den]);
 if(!ACC[P.accent])P.accent='blue';h.dataset.c=P.accent;h.style.setProperty('--a',ACC[P.accent]);
 document.body.dataset.anim=P.anim?'on':'off';$('#bMus').style.opacity=P.music?1:.5;
 h.querySelector('meta[name=theme-color]')||0;bgApply();musicVol()}

/* ============ الهيكل العام ============ */
const logoHTML=(cls)=>{const s=safeUrl(db.site.logo);return `<img class="logo ${cls||''}" src="${esc(s)}" alt="logo" onerror="this.outerHTML='<span class=&quot;logo fb ${cls||''}&quot;>TG</span>'">`};
function shell(){document.title=(curRoute()==='home'?'':t(curRoute())+' | ')+db.site.name;$('#hLogo').innerHTML=logoHTML();$('#hName').textContent=db.site.name;if($('#splash')){$('#sLogo').innerHTML=logoHTML();$('#sName').textContent=db.site.name;$('#sHint').textContent=t('tap');}
 const cur=curRoute();
 $('#dn').innerHTML=['home','downloads','services','events','store','contact'].map(r=>`<a href="${U(r)}" class="${cur===r?'on':''}">${t(r)}</a>`).join('');
 $('#dPs').innerHTML=NAV.map(r=>`<a href="${U(r)}" class="${cur===r?'on':''}"><span>${ICON[r]||'📄'}</span>${t(r)}</a>`).join('');
 $('#bn').innerHTML=['home','downloads','store','events'].map(r=>`<a href="${U(r)}" class="${cur===r?'on':''}"><i>${ICON[r]}</i>${t(r)}</a>`).join('')+`<a href="#" id="bnMenu"><i>☰</i>${P.lang==='ar'?'المزيد':'More'}</a>`;
 $('#foot').innerHTML=`© ${new Date().getFullYear()} ${esc(db.site.name)} — ${t('rights')}`;
 $('#bLang').textContent=P.lang==='ar'?'EN':'ع'}
const U=p=>p==='home'?'index.html':p+'.html';
const curRoute=()=>{const r=document.body.dataset.page||'home';return NAV.includes(r)?r:'home'};

/* ============ الصفحات ============ */
function card(col,it){const ic=COLM[col][0],bt=COLM[col][1];let link=safeUrl(it.link);
 if(col==='store'&&(link==='#'||!it.link)&&db.site.whatsapp)link='https://wa.me/'+String(db.site.whatsapp).replace(/\D/g,'')+'?text='+encodeURIComponent((P.lang==='ar'?'أريد: ':'I want: ')+L(it.title));
 const has=link&&link!=='#';
 return `<article class="card">${it.img?`<img class="ci" loading="lazy" src="${esc(safeUrl(it.img))}" alt="" onerror="this.outerHTML='<div class=&quot;ph&quot;>${ic}</div>'">`:`<div class="ph">${ic}</div>`}
 <div class="cb">${it.cat?`<span class="tag">${esc(it.cat)}</span>`:''}<h3>${esc(L(it.title))}</h3>${L(it.desc)?`<p>${esc(L(it.desc))}</p>`:''}
 ${it.price?`<div class="price">${esc(it.price)}</div>`:''}${it.date?`<small style="color:var(--muted)">📅 ${esc(it.date)}</small>`:''}
 ${has&&bt?`<div class="row"><a class="btn sm" href="${esc(link)}" target="_blank" rel="noopener">${t(bt)}</a></div>`:''}</div></article>`}

function pageHead(r,sub){return `<div class="ph1"><h1>${ICON[r]||''} ${t(r)}</h1>${sub?`<p>${sub}</p>`:''}</div>`}

function vHome(){const s=db.site,c=db.cols;
 const tiles=['downloads','services','events','news','guides','gallery','channels','store'].map(r=>`<a class="card tile" href="${U(r)}"><i>${ICON[r]}</i>${t(r)}</a>`).join('');
 const soc=(s.social||[]).map(x=>`<a class="btn sec sm" href="${esc(safeUrl(x.u))}" target="_blank" rel="noopener">${esc(x.n)}</a>`).join('');
 return `<section class="hero">${logoHTML()}<h1>${esc(s.name)}</h1><p>${esc(L(s.tagline))}</p>
 <div class="row c"><a class="btn" href="downloads.html">⬇️ ${t('downloads')}</a><a class="btn sec" href="requests.html">📝 ${t('requests')}</a></div></section>
 <div class="stats">${(s.stats||[]).map(x=>`<div class="card stat"><b>${esc(x.v)}</b><span>${esc(P.lang==='ar'?x.ar:x.en)}</span></div>`).join('')}</div>
 <div class="sec-t"><h2>${t('sections')}</h2></div><div class="grid t">${tiles}</div>
 <div class="sec-t"><h2>${t('latest')}</h2><a class="btn sec sm" href="downloads.html">${t('more')}</a></div>
 <div class="grid">${(c.downloads||[]).slice(0,4).map(i=>card('downloads',i)).join('')||`<p>${t('none')}</p>`}</div>
 <div class="sec-t"><h2>${t('upcoming')}</h2><a class="btn sec sm" href="events.html">${t('more')}</a></div>
 <div class="grid">${(c.events||[]).slice(0,3).map(i=>card('events',i)).join('')||`<p>${t('none')}</p>`}</div>
 <div class="sec-t"><h2>${t('follow')}</h2></div><div class="row">${soc}</div>`}

let flt={q:'',cat:''};
function vCol(col){const items=db.cols[col]||[];
 if(col==='faq')return pageHead(col)+items.map(i=>`<details class="faq"><summary>${esc(L(i.title))}</summary><p>${nl(L(i.desc))}</p></details>`).join('')||t('none');
 const cats=[...new Set(items.map(i=>i.cat).filter(Boolean))];
 return pageHead(col)+`<div class="bar"><input type="search" id="q" placeholder="${t('search')}" value="${esc(flt.q)}"></div>
 ${cats.length?`<div class="bar"><div class="chips"><span class="chip ${!flt.cat?'on':''}" data-cat="">${t('all')}</span>${cats.map(c=>`<span class="chip ${flt.cat===c?'on':''}" data-cat="${esc(c)}">${esc(c)}</span>`).join('')}</div></div>`:''}
 <div class="grid" id="list"></div>`}
function fillList(col){const q=flt.q.toLowerCase();const l=(db.cols[col]||[]).filter(i=>(!flt.cat||i.cat===flt.cat)&&(!q||(L(i.title)+' '+L(i.desc)+' '+i.cat).toLowerCase().includes(q)));
 $('#list').innerHTML=l.map(i=>card(col,i)).join('')||`<p>${t('none')}</p>`}
function vText(r,txt){return pageHead(r)+`<div class="panel">${nl(txt)}</div>`}
function vAbout(){const s=db.site;return pageHead('about')+`<div class="panel" style="text-align:center">${logoHTML()}<h2 style="margin-top:12px">${esc(s.name)}</h2><p>${nl(L(s.about))}</p></div>`}
function formHTML(withType,r){return `<div class="panel"><form id="cf"><label>${t('name')}</label><input name="n" required maxlength="80">
 <label>${t('yourc')}</label><input name="c" required maxlength="120">
 ${withType?`<label>${t('type')}</label><select name="k"><option>${t('t_dl')}</option><option>${t('t_fam')}</option><option>${t('t_col')}</option><option>${t('t_oth')}</option></select>`:''}
 <label>${t('msg')}</label><textarea name="m" required maxlength="1500"></textarea><div style="margin-top:14px"><button class="btn" type="submit">${t('send')}</button></div></form></div>`}
async function sendForm(f){const d=Object.fromEntries(new FormData(f)),s=db.site;
 const text=`[${s.name}] ${d.k||''}\n${t('name')}: ${d.n}\n${t('yourc')}: ${d.c}\n${d.m}`;
 if(s.formEndpoint){try{const r=await fetch(safeUrl(s.formEndpoint),{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)});if(r.ok){toast(t('sent'));sfx('ok');f.reset();return}}catch(e){}}
 if(s.whatsapp){open('https://wa.me/'+String(s.whatsapp).replace(/\D/g,'')+'?text='+encodeURIComponent(text),'_blank');sfx('ok');return}
 if(s.email){location.href='mailto:'+s.email+'?subject='+encodeURIComponent(s.name)+'&body='+encodeURIComponent(text);return}
 sfx('err');toast(t('notcfg'))}
function vContact(){const s=db.site;return pageHead('contact')+formHTML(false)+`<div class="row">${s.whatsapp?`<a class="btn sec" target="_blank" rel="noopener" href="https://wa.me/${esc(String(s.whatsapp).replace(/\D/g,''))}">WhatsApp</a>`:''}${s.email?`<a class="btn sec" href="mailto:${esc(s.email)}">${esc(s.email)}</a>`:''}</div>`}

function vSettings(){
 const sel=(k,opts)=>`<select data-p="${k}">${opts.map(o=>`<option value="${o}" ${P[k]===o?'selected':''}>${t(o)}</option>`).join('')}</select>`;
 const rng=(k,mn,mx,st)=>`<input type="range" data-p="${k}" min="${mn}" max="${mx}" step="${st||1}" value="${P[k]}">`;
 const chk=k=>`<input type="checkbox" data-p="${k}" ${P[k]?'checked':''}>`;
 const row=(l,c)=>`<div class="sr"><div>${l}</div>${c}</div>`;
 return pageHead('settings')+`
 <div class="panel"><h3>${t('s_look')}</h3>${row(t('s_lang'),`<select data-p="lang"><option value="ar" ${P.lang==='ar'?'selected':''}>العربية</option><option value="en" ${P.lang==='en'?'selected':''}>English</option></select>`)}
 ${row(t('s_mode'),sel('mode',['dark','light','auto']))}${row(t('s_acc'),sel('accent',['blue','red','green','yellow']))}
 ${row(t('s_font'),rng('font',85,130,5))}${row(t('s_rad'),rng('rad',4,32))}${row(t('s_den'),sel('den',['compact','normal','cozy']))}</div>
 <div class="panel"><h3>${t('s_bg')}</h3>${row(t('s_bg'),`<select data-p="bg">${['particles','grid','off'].map(o=>`<option value="${o}" ${P.bg===o?'selected':''}>${t(o)}</option>`).join('')}${(db.bgs||[]).map(b=>`<option value="${esc(b.id)}" ${P.bg===b.id?'selected':''}>${esc(b.name)}</option>`).join('')}</select>`)}${row(t('s_int'),rng('bgInt',10,100,5))}${row(t('s_anim'),chk('anim'))}</div>
 <div class="panel"><h3>${t('s_snd')}</h3>${row(t('s_sfx'),chk('sfx'))}${row(t('s_sfxv'),rng('sfxVol',0,100,5))}${row(t('s_mus'),chk('music'))}${row(t('track'),`<select data-p="track">${(db.music||[]).map(m=>`<option value="${esc(m.id)}" ${P.track===m.id?'selected':''}>${esc(m.name)}</option>`).join('')}</select>`)}${row(t('s_musv'),rng('musicVol',0,100,5))}</div>
 <button class="btn dg" id="rstP">${t('s_reset')}</button>`}

/* ============ لوحة المالك ============ */
function vAdmin(){
 if(!isAdmin)return pageHead('admin')+`<div class="panel"><form id="lf"><label>${t('a_pass')}</label><input type="password" name="p" autocomplete="current-password" required><div style="margin-top:14px"><button class="btn" type="submit">${t('a_in')}</button></div></form></div>`;
 const tabs=['items','slots','music','bgs','site','content','data'].map(k=>`<span class="chip ${adm.tab===k?'on':''}" data-tab="${k}">${t('a_'+k)}</span>`).join('');
 let body='';
 if(adm.tab==='items')body=admItems();else if(['slots','music','bgs'].includes(adm.tab))body=admGen(adm.tab);else if(adm.tab==='site')body=admSite();else if(adm.tab==='content')body='';else body=`<div class="panel"><p>${t('a_help')}</p><div class="row"><button class="btn" id="exp">${t('a_exp')}</button><button class="btn sec" id="imp">${t('a_imp')}</button><button class="btn dg" id="rstD">${t('a_rst')}</button></div><input type="file" id="impf" accept=".json" hidden></div>`;
 return pageHead('admin')+(db.site.pass?'':`<div class="panel" style="border-color:var(--yellow)">${t('a_warn')}</div>`)+`<div class="bar"><div class="chips">${tabs}</div><button class="btn dg sm" id="out">${t('a_out')}</button></div>`+body}
function admItems(){const cols=Object.keys(COLM);
 let h=`<div class="bar"><select id="acol">${cols.map(c=>`<option value="${c}" ${adm.col===c?'selected':''}>${t(c)}</option>`).join('')}</select><button class="btn" id="aadd">＋ ${t('a_add')}</button></div>`;
 if(adm.edit){const it=adm.edit.id?db.cols[adm.col].find(x=>x.id===adm.edit.id):{title:{},desc:{}};const f=(k,l,v,ta)=>`<label>${t(l)}</label>${ta?`<textarea name="${k}">${esc(v||'')}</textarea>`:`<input name="${k}" value="${esc(v||'')}">`}`;
  h+=`<div class="panel"><form id="af">${f('tAr','f_tar',it.title.ar)}${f('tEn','f_ten',it.title.en)}${f('dAr','f_dar',it.desc.ar,1)}${f('dEn','f_den',it.desc.en,1)}${f('cat','f_cat',it.cat)}${f('link','f_link',it.link)}${f('img','f_img',it.img)}${f('price','f_price',it.price)}${f('date','f_date',it.date)}
  <div class="row" style="margin-top:14px"><button class="btn" type="submit">${t('a_save')}</button><button class="btn sec" type="button" id="acan">${t('a_cancel')}</button></div></form></div>`}
 h+=(db.cols[adm.col]||[]).map(i=>`<div class="panel row" style="justify-content:space-between"><b>${esc(L(i.title))}</b><span class="row"><button class="btn sec sm" data-ed="${i.id}">${t('a_edit')}</button><button class="btn dg sm" data-dl="${i.id}">${t('a_del')}</button></span></div>`).join('');
 return h}
function admSite(){const s=db.site,g=(k,l,v)=>`<label>${l}</label><input name="${k}" value="${esc(v||'')}">`,ta=(k,l,v,h)=>`<label>${l}</label><textarea name="${k}" style="min-height:${h||90}px">${esc(v||'')}</textarea>`;
 return `<div class="panel"><form id="sf">${g('name',t('name'),s.name)}${g('logo','Logo (logo.png / URL)',s.logo)}${g('tagAr','Tagline AR',s.tagline.ar)}${g('tagEn','Tagline EN',s.tagline.en)}
 ${ta('abAr','About AR',s.about.ar)}${ta('abEn','About EN',s.about.en)}${g('whatsapp','WhatsApp (213xxxxxxxxx)',s.whatsapp)}${g('email','Email',s.email)}
 ${g('formEndpoint','Formspree endpoint (optional)',s.formEndpoint)}
 ${ta('social','Social: Name|URL (one per line)',(s.social||[]).map(x=>x.n+'|'+x.u).join('\n'))}
 ${ta('stats','Stats: AR|EN|value (one per line)',(s.stats||[]).map(x=>x.ar+'|'+x.en+'|'+x.v).join('\n'))}
 ${['rules','privacy','terms'].map(k=>ta(k+'Ar',k+' AR',s.pages[k].ar,70)+ta(k+'En',k+' EN',s.pages[k].en,70)).join('')}
 ${g('np','New password / كلمة سر جديدة','')}
 <div style="margin-top:14px"><button class="btn" type="submit">${t('a_save')}</button></div></form></div>`}

const FIELDS={
 music:[['name','Name'],['url','Audio URL (mp3/ogg) — empty = built-in ambient']],
 bgs:[['name','Name'],['type','Type','sel',['image','video','gradient']],['url','Image/video URL — or for gradient: #000000,#2f7bff']],
 slots:[['page','Page','sel',NAV],['pos','Position','sel',['top','bottom']],['type','Type','sel',['text','links','image']],['tAr','Title AR'],['tEn','Title EN'],['bAr','Body AR','ta'],['bEn','Body EN','ta'],['links','Links: Name|URL (one per line)','ta'],['img','Image URL']]};
function admGen(k){const F=FIELDS[k],list=db[k]||[];let h=`<div class="bar"><button class="btn" id="gadd">＋ ${t('a_add')}</button></div>`;
 if(adm.edit){const it=adm.edit.id?(list.find(x=>x.id===adm.edit.id)||{}):{};
  h+=`<div class="panel"><form id="gf">${F.map(([n,l,ty,o])=>`<label>${l}</label>`+(ty==='sel'?`<select name="${n}">${o.map(v=>`<option ${it[n]===v?'selected':''}>${v}</option>`).join('')}</select>`:ty==='ta'?`<textarea name="${n}">${esc(it[n]||'')}</textarea>`:`<input name="${n}" value="${esc(it[n]||'')}">`)).join('')}
  <div class="row" style="margin-top:14px"><button class="btn" type="submit">${t('a_save')}</button><button class="btn sec" type="button" id="gcan">${t('a_cancel')}</button></div></form></div>`}
 return h+list.map(i=>`<div class="panel row" style="justify-content:space-between"><b>${esc(i.name||((i.page||'')+' · '+(i.tAr||i.tEn||'')))}</b><span class="row"><button class="btn sec sm" data-ge="${i.id}">${t('a_edit')}</button><button class="btn dg sm" data-gd="${i.id}">${t('a_del')}</button></span></div>`).join('')}
function slotsHTML(r,pos){return (db.slots||[]).filter(s=>s.page===r&&(s.pos||'bottom')===pos).map(s=>{const ar=P.lang==='ar',ti=ar?(s.tAr||s.tEn):(s.tEn||s.tAr),bo=ar?(s.bAr||s.bEn):(s.bEn||s.bAr);let inner='';
 if(s.type==='links')inner=`<div class="row">${String(s.links||'').split('\n').map(x=>x.trim()).filter(Boolean).map(x=>{const p=x.split('|');return `<a class="btn sec sm" target="_blank" rel="noopener" href="${esc(safeUrl(p[1]))}">${esc(p[0])}</a>`}).join('')}</div>`;
 if(s.type==='image'&&s.img)inner=`<img src="${esc(safeUrl(s.img))}" alt="" loading="lazy" style="width:100%;border-radius:var(--rad);margin-top:8px">`;
 return `<section class="panel slot">${ti?`<h3>${esc(ti)}</h3>`:''}${bo?`<p>${nl(bo)}</p>`:''}${inner}</section>`}).join('')}

/* ============ الموجّه ============ */
function render(){const r=curRoute();let h='';
 if(r==='home')h=vHome();else if(COLM[r])h=vCol(r);else if(r==='about')h=vAbout();else if(r==='contact')h=vContact();else if(r==='requests')h=pageHead('requests')+formHTML(true);
 else if(r==='settings')h=vSettings();else if(r==='admin')h=vAdmin();else if(['rules','privacy','terms'].includes(r))h=vText(r,L(db.site.pages[r]));
 $('#view').innerHTML=slotsHTML(r,'top')+h+slotsHTML(r,'bottom');shell();if(COLM[r]&&r!=='faq')fillList(r);scrollTo(0,0)}

/* ============ الأحداث ============ */
addEventListener('hashchange',()=>{flt={q:'',cat:''};adm.edit=null;$('#drawer').classList.remove('open');sfx('nav');render()});
document.addEventListener('click',e=>{const el=e.target.closest('a,button,.chip,.card,summary');if(el)sfx('tap');
 if(e.target.closest('#bnMenu')){e.preventDefault();$('#drawer').classList.add('open')}
 if(e.target.closest('#bMenu'))$('#drawer').classList.add('open');
 if(e.target.closest('#dOv')||e.target.closest('#dPs a'))$('#drawer').classList.remove('open');
 const r=curRoute();const ch=e.target.closest('.chip[data-cat]');if(ch){flt.cat=ch.dataset.cat;$$('.chip[data-cat]').forEach(c=>c.classList.toggle('on',c===ch));fillList(r)}
 const tb=e.target.closest('[data-tab]');if(tb){adm.tab=tb.dataset.tab;adm.edit=null;render()}
 if(e.target.closest('#out')){isAdmin=false;sessionStorage.removeItem('tg_adm');render()}
 if(e.target.closest('#aadd')){adm.edit={id:null};render()}
 if(e.target.closest('#acan')){adm.edit=null;render()}
 if(e.target.closest('#gadd')){adm.edit={id:null};render()}
 if(e.target.closest('#gcan')){adm.edit=null;render()}
 const ge=e.target.closest('[data-ge]');if(ge){adm.edit={id:ge.dataset.ge};render()}
 const gd=e.target.closest('[data-gd]');if(gd&&confirm(t('sure'))){db[adm.tab]=db[adm.tab].filter(x=>x.id!==gd.dataset.gd);saveDB();toast(t('ok'));applyPrefs();render()}
 const ed=e.target.closest('[data-ed]');if(ed){adm.edit={id:ed.dataset.ed};render()}
 const dl=e.target.closest('[data-dl]');if(dl&&confirm(t('sure'))){db.cols[adm.col]=db.cols[adm.col].filter(x=>x.id!==dl.dataset.dl);saveDB();toast(t('ok'));render()}
 if(e.target.closest('#exp')){const b=new Blob([JSON.stringify(db,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='data.json';a.click()}
 if(e.target.closest('#imp'))$('#impf').click();
 if(e.target.closest('#rstD')&&confirm(t('sure'))){localStorage.removeItem('tg_db');location.reload()}
 if(e.target.closest('#rstP')){P=Object.assign({},PD);savePrefs();applyPrefs();render()}});
document.addEventListener('input',e=>{if(e.target.id==='q'){flt.q=e.target.value;fillList(curRoute())}
 const k=e.target.dataset.p;if(k){let v=e.target.type==='checkbox'?e.target.checked:(e.target.type==='range'?+e.target.value:e.target.value);P[k]=v;savePrefs();
  if(k==='music'||k==='track'){P.music?startMusic():stopMusic()}applyPrefs();if(k==='lang'||k==='mode'&&false)render();}});
document.addEventListener('change',e=>{if(e.target.id==='acol'){adm.col=e.target.value;adm.edit=null;render()}
 if(e.target.id==='impf'){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{db=mergeDB(JSON.parse(r.result));saveDB();toast(t('ok'));render()}catch(x){toast('JSON error')}};r.readAsText(f)}});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target;
 if(f.id==='cf')sendForm(f);
 if(f.id==='lf'){const p=f.p.value;const ok=db.site.pass?(await sha(p))===db.site.pass:p==='admin123';if(ok){isAdmin=true;sessionStorage.setItem('tg_adm','1');sfx('ok');render()}else{sfx('err');toast(t('a_bad'))}}
 if(f.id==='af'){const d=Object.fromEntries(new FormData(f));const it={id:adm.edit.id||uid(),title:{ar:d.tAr,en:d.tEn},desc:{ar:d.dAr,en:d.dEn},cat:d.cat,link:d.link,img:d.img,price:d.price,date:d.date};
  const l=db.cols[adm.col]=db.cols[adm.col]||[];const ix=l.findIndex(x=>x.id===it.id);if(ix>=0)l[ix]=it;else l.unshift(it);saveDB();adm.edit=null;toast(t('ok'));render()}
 if(f.id==='gf'){const d=Object.fromEntries(new FormData(f));d.id=adm.edit.id||uid();const l=db[adm.tab]=db[adm.tab]||[];const ix=l.findIndex(x=>x.id===d.id);if(ix>=0)l[ix]=d;else l.push(d);saveDB();adm.edit=null;toast(t('ok'));applyPrefs();render()}
 if(f.id==='sf'){const d=Object.fromEntries(new FormData(f)),s=db.site;
  s.name=d.name||s.name;s.logo=d.logo;s.tagline={ar:d.tagAr,en:d.tagEn};s.about={ar:d.abAr,en:d.abEn};s.whatsapp=d.whatsapp;s.email=d.email;s.formEndpoint=d.formEndpoint;s.musicUrl=d.musicUrl;
  s.social=d.social.split('\n').map(x=>x.trim()).filter(Boolean).map(x=>{const p=x.split('|');return{n:p[0],u:p[1]||'#'}});
  s.stats=d.stats.split('\n').map(x=>x.trim()).filter(Boolean).map(x=>{const p=x.split('|');return{ar:p[0],en:p[1]||p[0],v:p[2]||'0'}});
  ['rules','privacy','terms'].forEach(k=>s.pages[k]={ar:d[k+'Ar'],en:d[k+'En']});
  if(d.np&&d.np.trim())s.pass=await sha(d.np.trim());saveDB();toast(t('ok'));render()}});
$('#bLang').onclick=()=>{P.lang=P.lang==='ar'?'en':'ar';savePrefs();applyPrefs();render()};
$('#bMus').onclick=()=>{P.music=(P.music&&!mg&&(!aud||aud.paused))?true:!P.music;savePrefs();P.music?startMusic():stopMusic();applyPrefs();toast(P.music?'🎵 ON':'🎵 OFF')};
$('#splash').onclick=()=>{$('#splash').classList.add('out');sfx('ok');if(P.music)startMusic();setTimeout(()=>$('#splash').remove(),600)};
matchMedia('(prefers-color-scheme:light)').addEventListener&&matchMedia('(prefers-color-scheme:light)').addEventListener('change',()=>{if(P.mode==='auto')applyPrefs()});

$('#bCol').onclick=()=>{const k=Object.keys(ACC);P.accent=k[(k.indexOf(P.accent)+1)%4];savePrefs();applyPrefs();if(curRoute()==='settings')render()};
if(sessionStorage.getItem('tg_in')){$('#splash').remove();addEventListener('pointerdown',e=>{if(!e.target.closest('#bMus'))startMusic()},{once:true})}else $('#splash').addEventListener('click',()=>sessionStorage.setItem('tg_in','1'));
/* ============ تشغيل ============ */
addEventListener('DOMContentLoaded',async()=>{await loadDB();resize();applyPrefs();render()});
