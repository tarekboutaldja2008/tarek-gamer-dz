"use strict";
const SC={anime:'🌸 أنمي',rain:'🌧️ مطر',snow:'❄️ ثلج',stars:'✨ فضاء',fire:'🔥 جمر',fight:'⚔️ قتال',cars:'🏎️ سيارات',matrix:'💻 ماتريكس',bubbles:'🫧 أعماق',works:'🎆 ألعاب نارية',storm:'⛈️ عاصفة',sea:'🌊 بحر',ramadan:'🏮 رمضان',city:'🌃 مدينة'};
const NEW={scene:'anime',speed:100,fire:true,sparks:true,glow:100,clock:true};
Object.assign(PD,NEW);for(const k in NEW)if(P[k]===undefined)P[k]=NEW[k];
Object.assign(T,{account:['حسابي','Account'],shop:['متجر العمولة','Coin shop'],ramadan:['رمضان','Ramadan'],anime:['الأنمي','Anime']});
Object.assign(ICON,{account:'👤',shop:'🪙',ramadan:'🌙',anime:'🍥'});NAV.push('account','shop','ramadan','anime');
DEF.site.stats=[{ar:'خلفية متحركة',en:'Backgrounds',v:'14'},{ar:'ألوان',en:'Colors',v:'4'},{ar:'قسم',en:'Sections',v:'23'}];
DEF.cols.gallery[0].desc={ar:'أجمل لحظات البث.',en:'Best stream moments.'};
DEF.cols.partners[0].desc={ar:'مكان متاح لشريك جديد، تواصل معنا.',en:'Open partner spot, contact us.'};

/* الخلفيات */
initPts=()=>{const n=Math.round(30+P.bgInt*1.4);pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,s:Math.random()*4+2,v:Math.random()+.5,f:Math.random()*6}))};
let tk=0;
const dot=(x,y,r,c)=>{cx.fillStyle=c;cx.beginPath();cx.arc(x,y,Math.max(.1,r),0,7);cx.fill()};
const line=(a,c,w)=>{cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();a.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.stroke()};
const box=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(x,y,w,h)};
draw=step=>{const s=P.scene,k=step?P.speed/100:0,c=ACC[P.accent];tk+=k;
 const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#02030a');g.addColorStop(1,c);box(0,0,W,H,g);
 const move=(dx,dy)=>{for(const p of pts){p.x=(p.x+dx(p)*k+W)%W;p.y=(p.y+dy(p)*k+H)%H}};
 if(s==='rain'||s==='storm'){move(()=>2,p=>p.v*14);pts.forEach(p=>line([[p.x,p.y],[p.x-3,p.y-18]],'#9cc8ff88',1.5));
  if(s==='storm'&&tk%160<5){box(0,0,W,H,'#ffffff22');let x=W*.6;line(Array.from({length:8},(_,i)=>[x+=Math.sin(i*9+(tk/160|0))*45,i*H/12]),'#fff',3)}}
 else if(s==='snow'){move(p=>Math.sin(p.f+tk/40),p=>p.v);pts.forEach(p=>dot(p.x,p.y,p.s*.7,'#fff'))}
 else if(s==='stars'){move(p=>-p.v*.6,()=>0);pts.forEach(p=>dot(p.x,p.y,p.s*.35,'#fff'))}
 else if(s==='fire'){move(p=>Math.sin(p.f+tk/30),p=>-p.v*2.5);pts.forEach(p=>dot(p.x,p.y,p.s*p.y/H,p.v>1?'#ffb000':'#ff4b1f'))}
 else if(s==='bubbles'){move(p=>Math.sin(p.f+tk/50)*.5,p=>-p.v);pts.forEach(p=>{cx.strokeStyle='#bdf';cx.beginPath();cx.arc(p.x,p.y,p.s*2,0,7);cx.stroke()})}
 else if(s==='matrix'){move(()=>0,p=>p.v*5);cx.font='15px monospace';pts.forEach(p=>{for(let i=0;i<7;i++){cx.fillStyle=`rgba(90,255,140,${1-i/7})`;cx.fillText((p.s*i*7|0)%10,p.x,p.y-i*16)}})}
 else if(s==='works'){for(let b=0;b<4;b++){const a=(tk+b*37)%150,x=W*(.15+b*.23),y=H*(.2+(b%2)*.2);for(let i=0;i<28;i++)dot(x+Math.cos(i*.224)*a*1.3,y+Math.sin(i*.224)*a*1.3+a*a/300,3*(1-a/150),['#ff4b6e','#ffd23f','#4be3ff','#8f6bff'][b])}}
 else if(s==='sea'){for(let j=0;j<4;j++){const a=[];for(let x=0;x<=W+20;x+=20)a.push([x,H*(.55+j*.12)+Math.sin(x/90+tk/30+j*2)*18]);line(a,'#8fd8ffaa',4)}dot(W*.7,H*.25,45,'#ffe9b0')}
 else if(s==='cars'){box(0,H*.68,W,H*.32,'#090a10');for(let x=-(tk*9%90);x<W;x+=90)box(x,H*.82,45,5,'#ddd');
  ['#e22','#fc0','#2af'].forEach((col,i)=>{const x=(tk*(4+i*2)+i*230)%(W+200)-100,y=H*(.7+i*.08);box(x,y,100,22,col);box(x+22,y-16,50,17,col);dot(x+20,y+23,11,'#000');dot(x+80,y+23,11,'#000');box(x+98,y+5,8,7,'#ffc')})}
 else if(s==='fight'){const y=H*.75,hit=Math.abs(Math.sin(tk/18));box(0,y+60,W,H,'#05050a');[-1,1].forEach(d=>{const x=W/2+d*(90-hit*45);dot(x,y-55,14,'#000');line([[x,y-42],[x,y+10],[x-22,y+60]],'#000',8);line([[x,y+10],[x+22,y+60]],'#000',8);line([[x,y-30],[x-d*(20+hit*30),y-30]],'#000',7);line([[x-d*(20+hit*30),y-30],[x-d*(50+hit*40),y-85]],d<0?'#4be3ff':'#ff5a36',4)});
  if(hit>.9)for(let i=0;i<14;i++)line([[W/2,y-55],[W/2+Math.cos(i)*50,y-55+Math.sin(i)*50]],'#ffd23f',2)}
 else if(s==='ramadan'){dot(W*.75,H*.18,50,'#ffe7a0');dot(W*.75+22,H*.18-10,46,'#070a1c');for(let i=0;i<6;i++){const x=W*(i+.5)/6+Math.sin(tk/45+i)*10,y=70+(i%3)*45;line([[x,0],[x,y]],'#c9a44c',2);box(x-13,y,26,36,'#ffb52e');box(x-16,y-5,32,7,'#8a5a10')}pts.forEach(p=>dot(p.x,p.y*.7,1.2,'#fff'))}
 else if(s==='city'){for(let i=0,x=0;x<W;i++,x+=62){const h=H*(.2+(i*37%10)/28);box(x,H-h,56,h,'#06070d');for(let y=H-h+10;y<H;y+=22)for(let q=8;q<50;q+=16)if((i*7+q+(y|0))%5<2)box(x+q,y,6,9,'#ffd66b')}}
 else{dot(W*.76,H*.2,Math.min(W,H)*.12,'#f4efe2');box(W*.15,H*.68,9,H*.3,'#05060d');box(W*.15+70,H*.68,9,H*.3,'#05060d');box(W*.15-18,H*.67,115,11,'#05060d');move(p=>Math.sin(p.f+=.02*k)+.4,p=>p.v);pts.forEach(p=>{cx.fillStyle='#ffb7d0';cx.beginPath();cx.ellipse(p.x,p.y,p.s,p.s/2,p.f,0,7);cx.fill()})}};

/* الحسابات والعملة: أرقام صحيحة، حفظ واحد لكل عملية، لا رصيد سالب ولا شراء مكرر */
const users=()=>{try{return JSON.parse(localStorage.getItem('tg_users'))||{}}catch(e){return{}}};
const me=()=>{const n=sessionStorage.getItem('tg_u'),u=users();return n&&Object.hasOwn(u,n)?{n,...u[n]}:null};
const tx=fn=>{const run=()=>{const u=users(),n=sessionStorage.getItem('tg_u');if(!n||!Object.hasOwn(u,n))return toast('سجّل الدخول أولاً');const m=fn(u[n]);if(m)return toast(m);localStorage.setItem('tg_users',JSON.stringify(u));toast('تم ✅');render()};
 navigator.locks?navigator.locks.request('tg_tx',run):run()};
const GOODS=[['gold','👑 إطار ذهبي للشعار',300],['flame','🔥 لقب الأسطورة النارية',200],['vip','💎 شارة VIP',500],['ninja','🥷 شارة النينجا',150],['racer','🏎️ شارة المتسابق',150],['moon','🌙 شارة رمضان',100]];
const panel=(h,b)=>`<section class="panel"><h3>${h}</h3>${b}</section>`;
const btn=(a,x)=>`<button class="btn sm" data-x="${a}">${x}</button>`;
const link=(n,u)=>`<a class="btn sm" target="_blank" rel="noopener" href="${u}">${n}</a>`;
const PAGES={
account(){const u=me();if(!u)return panel('دخول أو إنشاء حساب',`<label>الاسم</label><input id="un" maxlength="20"><label>كلمة السر (6 أحرف على الأقل)</label><input id="pw" type="password"><p class="row">${btn('in','دخول')}${btn('up','إنشاء حساب')}</p><small>الحساب يُحفظ في هذا الجهاز فقط. لا تستعمل كلمة سر تستعملها في مكان آخر.</small>`);
 return panel('👤 '+esc(u.n),`<p>الرصيد: <b>${u.bal}</b> 🪙</p><p>${GOODS.filter(g=>u.own.includes(g[0])).map(g=>g[1]).join('، ')||'لم تشترِ شارات بعد، زر متجر العمولة.'}</p><div class="row">${btn('daily','🎁 هدية اليوم +50')}${btn('out','خروج')}</div>`)+panel('سجل العمليات',u.log.map(l=>`<p>${esc(l)}</p>`).join(''))},
shop(){const u=me();return panel('رصيدك',u?`<b>${u.bal}</b> 🪙`:'<a class="btn sm" href="account.html">سجّل الدخول للشراء</a>')+`<div class="grid t">${GOODS.map(([id,n,p])=>`<div class="card tile"><h3>${n}</h3><p>${p} 🪙</p>${u&&u.own.includes(id)?'✅ تملكه':btn('buy:'+id,'شراء')}</div>`).join('')}</div>`},
ramadan(){const d=Math.ceil((new Date(2027,1,8)-Date.now())/864e5);return panel('🌙 العد التنازلي',`<p>${d>0?`باقي حوالي <b>${d}</b> يوماً على رمضان 1448 (حوالي 8 فيفري 2027، حسب رؤية الهلال).`:'رمضان مبارك!'}</p>`)+panel('دعاء الإفطار','<p>ذهب الظمأ وابتلت العروق وثبت الأجر إن شاء الله.</p>')+panel('برنامج مقترح','<p>الفجر: سحور وصلاة وورد قرآن.<br>النهار: عمل أو دراسة وذكر.<br>المغرب: إفطار وصلاة.<br>الليل: تراويح ثم وقت للعائلة.</p>')+panel('ختم القرآن','<p>جزء واحد كل يوم يكفي لختمة في 30 يوماً، أي حوالي 4 صفحات بعد كل صلاة.</p>')},
anime(){const l=[['ناروتو','نينجا صغير يحلم بأن يصبح قائد قريته.'],['ون بيس','لوفي وطاقمه يبحثون عن الكنز الأسطوري.'],['هجوم العمالقة','البشر يقاتلون العمالقة خلف الأسوار.'],['قاتل الشياطين','تانجيرو يسعى لإنقاذ أخته.'],['هنتر × هنتر','غون يبحث عن والده.'],['المحقق كونان','محقق ذكي في جسد طفل.']];
 return panel('شاهد من المصادر الرسمية',`<div class="row">${link('Crunchyroll','https://www.crunchyroll.com')}${link('Netflix','https://www.netflix.com')}${link('Muse Asia','https://www.youtube.com/@MuseAsia')}</div><small>التوفر يختلف حسب البلد.</small>`)+`<div class="grid">${l.map(a=>panel(a[0],`<p>${a[1]}</p>`)).join('')}</div>`}};
const base=render;
render=()=>{base();const r=curRoute();if(PAGES[r])$('#view').innerHTML=pageHead(r)+PAGES[r]();
 if(r==='home')$('.grid.t').insertAdjacentHTML('beforeend',['account','shop','ramadan','anime'].map(x=>`<a class="card tile" href="${x}.html"><i>${ICON[x]}</i>${t(x)}</a>`).join(''));
 if(r==='home')$('#view').insertAdjacentHTML('beforeend',panel('👁️ زياراتك من هذا الجهاز',`<b>${localStorage.getItem('tg_views')}</b>`)+panel('🕒 الساعة','<b id="clk"></b>'));
 if(r==='settings'){const chk=(k,l)=>`<div class="sr"><div>${l}</div><input type="checkbox" data-p="${k}" ${P[k]?'checked':''}></div>`,rg=(k,l,a,b)=>`<div class="sr"><div>${l}</div><input type="range" data-p="${k}" min="${a}" max="${b}" value="${P[k]}"></div>`;
  $('#view').insertAdjacentHTML('afterbegin',panel('🔥 إعدادات خارقة',`<div class="sr"><div>المشهد المتحرك</div><select data-p="scene">${Object.entries(SC).map(([k,v])=>`<option value="${k}" ${P.scene===k?'selected':''}>${v}</option>`).join('')}</select></div>`+rg('speed','سرعة الخلفية',20,250)+rg('glow','قوة إضاءة الحواف',0,250)+chk('fire','عناوين نارية')+chk('sparks','شرارات عند اللمس')+chk('clock','إظهار الساعة')))}
 fx()};
const fx=()=>{const u=me(),b=document.body;b.classList.toggle('fire',!!P.fire);b.classList.toggle('gold',!!u&&u.own.includes('gold'));document.documentElement.style.setProperty('--gl',P.glow/100);const c=$('#clk');if(c){c.textContent=new Date().toLocaleTimeString('ar-DZ');c.closest('.panel').hidden=!P.clock}};
setInterval(fx,1000);
if(!sessionStorage.getItem('tg_v')){sessionStorage.setItem('tg_v',1);localStorage.setItem('tg_views',(+localStorage.getItem('tg_views')||0)+1)}
document.addEventListener('click',async e=>{const a=e.target.closest('[data-x]')?.dataset.x;if(!a)return;const today=new Date().toLocaleDateString('en-CA');
 if(a==='in'||a==='up'){const n=$('#un').value.trim(),p=$('#pw').value;if(!n||p.length<6||n==='__proto__')return toast('اكتب اسماً وكلمة سر من 6 أحرف');const h=await sha(n+':'+p),u=users(),has=Object.hasOwn(u,n);
  if(a==='up'){if(has)return toast('الاسم مستعمل');u[n]={h,bal:100,own:[],log:[today+' هدية التسجيل +100'],daily:''};localStorage.setItem('tg_users',JSON.stringify(u))}else if(!has||u[n].h!==h)return toast('الاسم أو كلمة السر خطأ');
  sessionStorage.setItem('tg_u',n);render()}
 if(a==='out'){sessionStorage.removeItem('tg_u');render()}
 if(a==='daily')tx(u=>{if(u.daily>=today)return 'أخذت هدية اليوم';u.daily=today;u.bal+=50;u.log.unshift(today+' هدية يومية +50')});
 if(a.startsWith('buy:'))tx(u=>{const g=GOODS.find(x=>x[0]===a.slice(4));if(u.own.includes(g[0]))return 'تملكه بالفعل';if(u.bal<g[2])return 'رصيدك غير كافٍ';u.bal-=g[2];u.own.push(g[0]);u.log.unshift(today+' '+g[1]+' -'+g[2])})});
addEventListener('pointerdown',e=>{if(!P.sparks||!P.anim)return;for(let i=0;i<8;i++){const d=document.createElement('i');d.className='spk';d.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;--x:${Math.cos(i*.8)*45}px;--y:${Math.sin(i*.8)*45}px`;document.body.append(d);setTimeout(()=>d.remove(),600)}});

/* كل الأقسام خانات قابلة للضغط في أعلى الرئيسية + عدّاد زوار عام */
const COUNT='https://abacus.jasoncameron.dev/';
let visits='…';
const showVisits=()=>{const e=$('#gv');if(e)e.textContent=visits};
const prevRender=render;
render=()=>{prevRender();if(curRoute()!=='home')return;
 const grid=$('.grid.t'),title=grid.previousElementSibling,hero=$('.hero');
 grid.innerHTML=NAV.filter(x=>x!=='home'&&x!=='admin').map(x=>`<a class="card tile" href="${U(x)}"><i>${ICON[x]||'📄'}</i>${t(x)}</a>`).join('');
 hero.after(title,grid);
 const old=$('#clk').closest('.panel').previousElementSibling;
 old.innerHTML='<h3>👁️ زوار الموقع</h3><b id="gv"></b>';showVisits()};
(async()=>{if(!/^https?:$/.test(location.protocol)||/^(localhost|127\.)/.test(location.hostname)){visits='يظهر بعد النشر على الإنترنت';return showVisits()}
 try{const counted=sessionStorage.getItem('tg_g');const r=await fetch(COUNT+(counted?'get':'hit')+'/tarek-gamer-dz/visits-7f3a9c');if(!r.ok)throw 0;visits=(await r.json()).value;sessionStorage.setItem('tg_g','1')}catch(e){visits='العدّاد غير متاح حالياً'}showVisits()})();

/* أغانيّ وملفاتي (من الجهاز أو برابط) */
Object.assign(T,{media:['أغانيّ وخلفياتي','My media']});ICON.media='📁';NAV.push('media');
const idb=(mode,fn)=>new Promise((ok,no)=>{const o=indexedDB.open('tg_files',1);o.onupgradeneeded=()=>o.result.createObjectStore('f',{keyPath:'id'});o.onerror=no;o.onsuccess=()=>{const x=o.result.transaction('f',mode),q=fn(x.objectStore('f'));x.oncomplete=()=>ok(q.result);x.onabort=x.onerror=no}});
let files=[];const src=f=>f.url||(f.obj=f.obj||URL.createObjectURL(f.blob));
const load=async()=>{try{files=await idb('readonly',s=>s.getAll())}catch(e){files=[]}};
const useBg=()=>{$('#ubg')?.remove();const f=files.find(x=>x.id===P.ubg);cv.style.visibility=f?'hidden':'';if(!f)return;const e=document.createElement(f.kind==='video'?'video':'img');e.id='ubg';if(f.kind==='video')Object.assign(e,{muted:true,loop:true,autoplay:true,playsInline:true});e.src=src(f);document.body.prepend(e)};
const oldMusic=startMusic;
startMusic=()=>{const f=files.find(x=>x.id===P.song);if(!f)return oldMusic();stopMusic();if(!P.music)return;aud=aud||new Audio();aud.src=src(f);aud.loop=true;aud.volume=P.musicVol/100;aud.play().catch(()=>{})};
PAGES.media=()=>panel('📱 من الجهاز','<input type="file" id="up" accept="audio/*,video/*,image/*">')+panel('🔗 برابط مباشر','<input id="lk" placeholder="https://... .mp3 / .mp4 / .jpg"><p><button class="btn sm" data-m="add">إضافة</button></p>')+panel('ملفاتي',(files.map(f=>`<div class="sr"><div>${f.kind==='audio'?'🎵':'🖼️'} ${esc(f.name)}</div><button class="btn sm" data-m="use:${f.id}">تشغيل</button><button class="btn sm" data-m="del:${f.id}">حذف</button></div>`).join('')||'<p>أضف أول أغنية أو خلفية من الأعلى.</p>')+'<p><button class="btn sm" data-m="reset">العودة للافتراضي</button></p>');
const add=async o=>{try{await idb('readwrite',s=>s.put({id:uid(),...o}));await load();render();toast('تمت الإضافة ✅')}catch(e){toast('تعذر الحفظ، ربما الملف كبير')}};
document.addEventListener('change',e=>{if(e.target.id!=='up')return;const b=e.target.files[0];if(b)add({name:b.name,kind:b.type.split('/')[0],blob:b})});
document.addEventListener('click',async e=>{const a=e.target.closest('[data-m]')?.dataset.m;if(!a)return;const [c,id]=a.split(':'),f=files.find(x=>x.id===id);
 if(c==='add'){const u=$('#lk').value.trim();if(!/^https?:\/\//i.test(u))return toast('ضع رابطاً يبدأ بـ https');return add({name:u.split('/').pop()||u,url:u,kind:/\.(mp3|ogg|wav|m4a)(\?|$)/i.test(u)?'audio':/\.(mp4|webm)(\?|$)/i.test(u)?'video':'image'})}
 if(c==='use'&&f){if(f.kind==='audio'){P.song=id;P.music=true;startMusic()}else{P.ubg=id;useBg()}}
 if(c==='del'){await idb('readwrite',s=>s.delete(id));await load();useBg();render()}
 if(c==='reset'){P.song=P.ubg='';useBg();startMusic()}
 savePrefs()});

/* تبديل الخلفية، العداد العام، وحماية الخانات */
const setScene=k=>{P.scene=k;P.ubg='';savePrefs();useBg();initPts();draw(false);if(curRoute()==='settings')render();toast(SC[k])};
const b2=render;
render=()=>{b2();if(curRoute()!=='home')return;
 $('.grid.t').insertAdjacentHTML('beforeend',`<a class="card tile" href="media.html"><i>📁</i>${t('media')}</a>`);
 const id=location.host+'/'+location.pathname.split('/')[1];
 $('#view').insertAdjacentHTML('beforeend',panel('🖼️ اختر الخلفية',`<div class="row">${Object.entries(SC).map(([k,v])=>`<button class="btn sm" data-sc="${k}">${v}</button>`).join('')}</div>`)+panel('🌍 زوار الموقع',location.host?`<img alt="عداد الزوار" src="https://hits.sh/${esc(id)}.svg?label=visits">`:'<p>يظهر العداد العام بعد النشر على GitHub.</p>'))};
document.addEventListener('click',async e=>{const s=e.target.closest('[data-sc]');if(s)return setScene(s.dataset.sc);
 const a=e.target.closest('a[href$=".html"]');if(!a||e.ctrlKey||e.metaKey)return;e.preventDefault();go(a.getAttribute('href'),true)});
const go=(h,push)=>{const n=h.split('/').pop().replace('.html','');document.body.dataset.page=!n||n==='index'?'home':n;if(push)history.pushState(null,'',h);$('#drawer').classList.remove('open');render();scrollTo(0,0)};
addEventListener('popstate',()=>go(location.pathname,false));
let hit;
const b4=render;render=()=>{b4();const i=$('img[src*="hits.sh"]');if(i){if(hit)i.replaceWith(hit);else hit=i}};
$('#bBg').onclick=()=>{const k=Object.keys(SC);setScene(k[(k.indexOf(P.scene)+1)%k.length])};
addEventListener('DOMContentLoaded',async()=>{await load();useBg()});
