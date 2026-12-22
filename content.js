"use strict";
const E=(a,en,c,cat,link,extra)=>({...I(a,en,c,c,cat),link:link||'',...extra});
Object.assign(DEF.cols,{
downloads:[E('فري فاير','Free Fire','لعبة باتل رويال سريعة من Garena.','Mobile','https://ff.garena.com'),E('ماينكرافت','Minecraft','ابنِ واستكشف عالمك الخاص.','PC','https://www.minecraft.net'),E('روبلوكس','Roblox','آلاف الألعاب في تطبيق واحد.','Mobile','https://www.roblox.com/download'),E('Steam','Steam','متجر ألعاب الحاسوب.','PC','https://store.steampowered.com/about/'),E('Epic Games','Epic Games','ألعاب وعروض للحاسوب.','PC','https://store.epicgames.com/download'),E('OBS Studio','OBS Studio','برنامج مجاني للبث والتسجيل.','Tools','https://obsproject.com/download'),E('ديسكورد','Discord','محادثة صوتية مع فريقك.','Tools','https://discord.com/download')],
services:[E('تكبير العائلة','Family growth','أرسل طلبك من صفحة "طلبات خاصة" مع التفاصيل.','Family','requests.html'),E('تعاون وإعلانات','Collabs','للتعاون في المحتوى راسلنا.','General','contact.html'),E('مساعدة تقنية','Tech help','مشكلة في لعبة أو إعدادات؟ صفها لنا.','General','requests.html')],
events:[E('بطولة 1 ضد 1','1v1 cup','فكرة قيد التحضير، يُعلن الموعد هنا.','قريباً'),E('ليلة السكواد','Squad night','لعب جماعي مع المتابعين، الموعد لاحقاً.','قريباً'),E('تحدي رمضان','Ramadan challenge','تحديات خفيفة بعد الإفطار.','رمضان')],
news:[E('حسابات ومتجر العمولة','Accounts and shop','أنشئ حسابك واجمع العملات يومياً.','News','account.html'),E('14 خلفية متحركة','14 backgrounds','بدّلها بزر 🖼️ في الأعلى.','News'),E('الموقع صار تطبيقاً','Now an app','ثبّته من قائمة المتصفح.','News')],
guides:[E('تقليل التقطيع','Reduce lag','أغلق تطبيقات الخلفية، خفّض الرسوميات، واستعمل Wi-Fi قريباً من الراوتر.','Guide'),E('حماية حسابك','Secure account','كلمة سر مختلفة لكل موقع، وفعّل التحقق بخطوتين، ولا تشارك رمز التأكيد.','Guide'),E('بداية البث','Start streaming','ثبّت OBS، اختر 720p، واختبر الصوت قبل البث.','Guide'),E('تثبيت التطبيق','Install app','Chrome: القائمة ⋮ ثم تثبيت التطبيق. آيفون: المشاركة ثم إضافة إلى الشاشة الرئيسية.','Guide')],
gallery:[E('صاحب الموقع','Owner','TAREK GAMER DZ','Stream','',{img:'logo.png'})],
channels:['YouTube','TikTok','Discord','Facebook'].map(n=>E('قناتنا على '+n,n,'رابط القناة يُضاف قريباً.',n)),
store:[E('شارة داعم','Supporter','اطلبها عبر صفحة التواصل.','Plan','contact.html',{price:'حسب الطلب'}),E('تصميم شعار','Logo design','أرسل فكرتك وألوانك.','Design','requests.html',{price:'حسب الطلب'}),E('تصميم خلفية بث','Stream overlay','خلفية باسمك وألوانك.','Design','requests.html',{price:'حسب الطلب'})],
faq:[['كيف أحمّل؟','اضغط زر التحميل فيفتح الموقع الرسمي.'],['كيف أنشئ حساباً؟','من صفحة حسابي: اسم وكلمة سر من 6 أحرف.'],['كيف أجمع العملات؟','هدية يومية 50 من صفحة حسابي.'],['هل العملة بمال حقيقي؟','لا، هي للمتعة داخل الموقع فقط.'],['كيف أغيّر الخلفية؟','زر 🖼️ أو من الإعدادات.'],['كيف أثبّت التطبيق؟','من قائمة المتصفح اختر تثبيت التطبيق.']].map(([q,a])=>E(q,q,a)),
partners:[E('مكانك هنا','Your spot','مساحة متاحة لشريك جديد.','Partner','contact.html')]});

/* محتوى يعدله الأدمن: سطر لكل عنصر بصيغة عنوان|نص */
const X={ramadan:'دعاء الإفطار|ذهب الظمأ وابتلت العروق وثبت الأجر إن شاء الله\nالسحور|لا تتركه ولو بتمرات وماء\nالورد|جزء كل يوم يكفي لختمة في 30 يوماً\nالصحة|اشرب الماء بين الإفطار والسحور\nالصدقة|ولو بالقليل\nاللعب|بعد العبادة والواجبات، ولا تسهر على حساب الفجر',
anime:'ناروتو|نينجا يحلم بقيادة قريته\nون بيس|لوفي وطاقمه يبحثون عن الكنز\nهجوم العمالقة|البشر يقاتلون العمالقة خلف الأسوار\nقاتل الشياطين|تانجيرو يسعى لإنقاذ أخته\nهنتر × هنتر|غون يبحث عن والده\nالمحقق كونان|محقق في جسد طفل\nدراغون بول|غوكو ومعاركه لحماية الأرض\nهايكيو|فريق كرة طائرة يطارد القمة',
goods:GOODS.map(g=>g.join('|')).join('\n'),names:''};
const val=k=>(db.site.extra||{})[k]||X[k];
const rows=k=>val(k).split('\n').filter(x=>x.includes('|')).map(x=>x.split('|'));
const cards=k=>`<div class="grid">${rows(k).map(([a,b])=>panel(esc(a),`<p>${esc(b)}</p>`)).join('')}</div>`;
const oldA=PAGES.anime,oldR=PAGES.ramadan;
PAGES.ramadan=()=>oldR().split('<section')[0]+'<section'+oldR().split('<section')[1]+cards('ramadan');
PAGES.anime=()=>'<section'+oldA().split('<section')[1]+cards('anime');
T.a_content=['محتوى الصفحات','Pages content'];
const names={};for(const k in T)names[k]=T[k][0];
const b3=render;
render=()=>{for(const k in names)T[k][0]=names[k];rows('names').forEach(([k,v])=>{if(T[k])T[k][0]=v});
 GOODS.splice(0,GOODS.length,...rows('goods').map(([i,n,p])=>[i,esc(n),Math.max(0,parseInt(p)||0)]));b3();
 if(curRoute()==='admin'&&isAdmin&&adm.tab==='content')$('#view').insertAdjacentHTML('beforeend',panel('🛠️ محتوى الصفحات',[['ramadan','رمضان: عنوان|نص'],['anime','الأنمي: اسم|نبذة'],['goods','متجر العمولة: رمز|اسم|سعر'],['names','أسماء الأقسام: رمز|اسم (مثل store|متجري)']].map(([k,l])=>`<label>${l}</label><textarea data-ex="${k}">${esc(val(k))}</textarea>`).join('')+'<p><button class="btn" id="exs">حفظ</button></p>'))};
document.addEventListener('click',e=>{if(!e.target.closest('#exs')||!isAdmin)return;db.site.extra={};$$('[data-ex]').forEach(a=>db.site.extra[a.dataset.ex]=a.value);saveDB();toast('تم ✅');render()});
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
