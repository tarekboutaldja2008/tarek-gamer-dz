"use strict";
(()=>{
const box=(h,b)=>`<section class="panel"><h3>${h}</h3>${b}</section>`;
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const put=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const APP='https://tarekboutaldja2008.github.io/tarek-gamer-dz/index.html';
T.tools=['البحث والأدوات','Search & tools'];ICON.tools='🔍';NAV.push('tools');

/* خلفيات أغنى، مع حد 30 إطاراً لتقليل اللاغ */
SC.aurora='🌌 شفق';SC.sunset='🌇 غروب';
const base=draw;let last=0,t0=0;
draw=step=>{if(step){const n=performance.now();if(document.hidden||n-last<32)return;last=n;t0++}
 base(step);const s=P.scene;
 if(s==='aurora'){cx.fillStyle='#02040c';cx.fillRect(0,0,W,H);['#2effa8','#4bb8ff','#b266ff'].forEach((c,j)=>{cx.globalAlpha=.16;cx.fillStyle=c;for(let x=0;x<W;x+=14){const y=H*(.18+j*.09)+Math.sin(x/110+t0/40+j*2)*50;cx.fillRect(x,y,12,H*.22+Math.sin(x/50+t0/25)*30)}});cx.globalAlpha=1}
 if(s==='sunset'){const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#14062b');g.addColorStop(.55,'#d9366b');g.addColorStop(.6,'#0a0414');cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.fillStyle='#ffb347';cx.beginPath();cx.arc(W/2,H*.57,Math.min(W,H)*.2,Math.PI,0);cx.fill();cx.strokeStyle='#ff4fd8';cx.lineWidth=1;cx.beginPath();for(let i=-8;i<=8;i++){cx.moveTo(W/2,H*.6);cx.lineTo(W/2+i*W/5,H)}for(let i=0;i<9;i++){const y=H*.6+((i+(t0%30)/30)/9)**2*H*.4;cx.moveTo(0,y);cx.lineTo(W,y)}cx.stroke()}
 if(['aurora','stars','rain','snow','storm'].includes(s)){[[.84,'#0a0f22',.15],[.91,'#04060f',.4]].forEach(([h,c,v])=>{cx.fillStyle=c;cx.beginPath();cx.moveTo(0,H);for(let x=0;x<=W+24;x+=24)cx.lineTo(x,H*h+Math.sin((x+t0*v)/70)*22+Math.sin((x+t0*v)/23)*7);cx.lineTo(W,H);cx.fill()});
  const m=t0%180;if(m<22){cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.moveTo(W*.9-m*14,H*.08+m*6);cx.lineTo(W*.9-m*14+50,H*.08+m*6-21);cx.stroke()}}};

/* أوقات الصلاة */
const times=async()=>{const el=$('#pray');if(!el)return;try{const d=await(await fetch('https://api.aladhan.com/v1/timingsByCity?city='+encodeURIComponent(get('tg_city','Algiers'))+'&country=Algeria&method=19')).json(),x=d.data.timings;
 el.innerHTML=[['Imsak','الإمساك'],['Fajr','الفجر'],['Dhuhr','الظهر'],['Asr','العصر'],['Maghrib','المغرب'],['Isha','العشاء']].map(([k,n])=>`<div class="sr"><div>${n}</div><b>${esc(x[k])}</b></div>`).join('')}catch(e){el.textContent='تعذر جلب المواقيت، تحقق من الإنترنت واسم المدينة.'}};

const found=q=>NAV.filter(n=>n!=='home'&&n!=='admin').map(n=>[n,t(n),JSON.stringify((db.cols||{})[n]||'')]).filter(a=>(a[1]+a[2]).toLowerCase().includes(q.toLowerCase())).map(a=>`<a class="btn sm" href="${U(a[0])}">${esc(a[1])}</a>`).join('')||'لا توجد نتائج';
const older=render;let all=false;
render=()=>{older();const r=curRoute(),v=$('#view');
 if(r==='home'){const fav=get('tg_fav',[]),main=[...new Set([...fav,'downloads','news','anime','ramadan','store','account'])].slice(0,6),g=$('.grid.t');
  if(g){g.querySelectorAll('.tile').forEach(a=>{const i=main.indexOf((a.getAttribute('href')||'').replace('.html',''));a.hidden=!all&&i<0;a.style.order=i<0?9:i});g.insertAdjacentHTML('afterend',`<p class="row"><button class="btn" id="more">${all?'عرض أقل':'كل الأقسام'}</button><a class="btn" href="tools.html">🔍 بحث وأدوات</a></p>`)}
  $$('[data-sc]').forEach(b=>b.closest('.panel')?.remove());$('#clk')?.closest('.panel').remove()}
 if(r==='tools'){v.innerHTML=pageHead(r)+box('بحث في كل الأقسام','<input id="gq" placeholder="اكتب كلمة..."><div class="row" id="res"></div>')+box('⭐ المفضلة (تظهر أولاً)',`<div class="row">${NAV.filter(n=>!['home','admin','tools'].includes(n)).map(n=>`<button class="btn sm ${get('tg_fav',[]).includes(n)?'sel':''}" data-fav="${n}">${t(n)}</button>`).join('')}</div>`)+box('شارك التطبيق','<div id="qr"></div><p><button class="btn" id="share">مشاركة الرابط</button></p>');const q=qrcode(0,'M');q.addData(APP);q.make();$('#qr').innerHTML=q.createImgTag(5,10)}
 if(r==='ramadan'){v.insertAdjacentHTML('beforeend',box('🕒 مواقيت الصلاة',`<input id="city" value="${esc(get('tg_city','Algiers'))}" placeholder="المدينة بالإنجليزية"><div id="pray">جار التحميل...</div>`));times()}
 if(r==='anime'){const l=get('tg_watch',[]);v.insertAdjacentHTML('beforeend',box('قائمتي',`<input id="an" placeholder="اسم الأنمي"><p><button class="btn sm" id="addan">أضف للمشاهدة</button></p>`+l.map((a,i)=>`<div class="sr"><div>${a.d?'✅ ':''}${esc(a.n)}</div><span><button class="btn sm" data-w="${i}">${a.d?'لم أشاهد':'شاهدت'}</button> <button class="btn sm" data-del="${i}">حذف</button></span></div>`).join('')))}
 if(r==='media')v.insertAdjacentHTML('beforeend',box('قائمة التشغيل','<button class="btn" id="next">الأغنية التالية</button>'))};
document.addEventListener('input',e=>{if(e.target.id==='gq')$('#res').innerHTML=found(e.target.value)});
document.addEventListener('change',e=>{if(e.target.id==='city'){put('tg_city',e.target.value.trim());times()}});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,w=get('tg_watch',[]);
 if(b.id==='more'){all=!all;render()}
 if(d.fav){const f=get('tg_fav',[]);put('tg_fav',f.includes(d.fav)?f.filter(x=>x!==d.fav):[d.fav,...f].slice(0,6));render()}
 if(b.id==='addan'&&$('#an').value.trim()){w.push({n:$('#an').value.trim()});put('tg_watch',w);render()}
 if(d.w!==undefined){w[d.w].d=!w[d.w].d;put('tg_watch',w);render()}
 if(d.del!==undefined){w.splice(d.del,1);put('tg_watch',w);render()}
 if(b.id==='next'){const s=files.filter(f=>f.kind==='audio');if(!s.length)return toast('أضف أغانيك أولاً');P.song=s[(s.findIndex(f=>f.id===P.song)+1)%s.length].id;P.music=true;savePrefs();startMusic();toast('🎵')}
 if(b.id==='share'){try{if(navigator.share)await navigator.share({title:'TAREK GAMER DZ',url:APP});else{await navigator.clipboard.writeText(APP);toast('تم نسخ الرابط')}}catch(x){}}});
})();
