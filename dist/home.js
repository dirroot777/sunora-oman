let onHome=true, banner=0, texture=0, filmFocus=2;
function productPath(i,n=1){
 return '?spf='+data[i].slug+'&lang='+(ar?'ar':'en')+(n===2?'&pack=2':'')
}
const storeLink=(i,n=1)=>`href="${productPath(i,n)}" data-act="${n===1?'select':'duo'}${i}"`;
function homeNav(){
 return [`<a href="#shop">${t('Shop SPF','تسوّقي الواقي')}</a><a href="#sets">${t('Save with duos','عرض الثنائي')}</a><a href="#textures">${t('Find my SPF','اختاري واقيكِ')}</a>`,
 `<a href="#community">${t('Reviews','التجارب')}</a><a href="#botanicals">${t('Ingredients','المكوّنات')}</a><a href="#ourstory">${t('About','عنّا')}</a>`]
}
function homeHeader(){
 const navs=homeNav();
 return `<div class="topnote" id="top"><button data-act="terms">${t('Free delivery in Oman & a free sample with your first order','توصيل مجاني في عُمان وعيّنة مجانية مع طلبكِ الأول')}</button></div>
 <div class="billboard"><header>${iconBtn('menu','menu',t('Menu','القائمة'))}
 <nav>${navs[0]}</nav>${logo}
 <div class="headright"><nav>${navs[1]}</nav><div class="tools"><button class="lang" data-act="lang" lang="${ar?'en':'ar'}">${t('العربية','EN')}</button>
 ${iconBtn('search','search',t('Search','بحث'))}<button class="bag" data-act="bag" aria-label="${t('Shopping bag','حقيبة التسوق')}">${svg('bag',22)}<small>${cart?.qty||''}</small></button></div></div>
 </header><div class="campaign" aria-live="polite"></div><div class="bannersteps" dir="ltr">${[0,1,2,3].map(i=>`<button data-act="banner${i}" aria-label="${t('Slide','الشريحة')} ${i+1}"></button>`).join('')}</div></div>`
}
function paintBanner(){
 const b=banner;
 const pics=['arch','sun','aqua16','cica26'];
 const headings=[t('Your Daily Sun Ritual','طقسكِ اليومي للحماية من الشمس'),t('A Soft, Dewy Glow','إشراقة ندية وناعمة'),t('A Lighter Touch','لمسة أخفّ على البشرة'),t('Sun Care in a Serum','حماية الشمس بقوام السيروم')];
 const subs=[t('Three Korean SPF 50+ formulas. Find your favourite texture.','ثلاث تركيبات كورية بدرجة حماية SPF 50+ لتختاري القوام الذي تحبّينه.'),t('Relief Sun · A rice cream with niacinamide.','ريليف صن · كريم الأرز مع النياسيناميد.'),t('Aqua-Fresh · Rice water and vitamin B5.','أكوا فريش · ماء الأرز وفيتامين ب٥.'),t('SKIN1004 · A silky blend of centella and hyaluronic acid.','سكين ١٠٠٤ · مزيج حريري من السنتيلا وحمض الهيالورونيك.')];
 const area=$('.campaign');
 area.setAttribute('data-slide',b);
 area.innerHTML=`<picture>${!b?'<source media="(max-width:700px)" srcset="img/arch-mobile.webp">':''}<img fetchpriority="high" src="${pic(pics[b])}" alt="${b?data[b-1].name:'Relief Sun, Aqua-Fresh & Water-Fit'}"></picture>
 <div class="campaignText"><h1>${headings[b]}</h1><p>${subs[b]}</p>
 <a class="paperBtn" ${b?storeLink(b-1):'href="#shop"'}>${b?t('Shop now','تسوّقي الآن'):t('Shop sun care','تسوّقي المجموعة')}</a></div>`;
 document.querySelectorAll('.bannersteps button').forEach((x,j)=>x.setAttribute('aria-pressed',b===j))
}
function homeCard(i,n=1){
 const p=data[i],r=reviewStats[i],title=p.name+(n===2?' Duo':'');
 return `<article class="sku">
 <div class="packshot"><a ${storeLink(i,n)}><img src="${pic(n===2?'rice9':p.card)}" alt="${p.brand} · ${title}"></a>
 <button class="quick" data-act="quick${n}${i}" aria-label="${t('Add to bag','أضيفي للحقيبة')} · ${title}">${svg('bag',19)}</button></div>
 <button class="skuScore" data-act="reviews${i}" title="${p.brand}">${stars(r.rating)} <bdi>${r.rating}</bdi> <span>(${count(r.count)} ${t('reviews','مراجعة')})</span></button>
 <a class="skuBody" ${storeLink(i,n)}><h3 dir="ltr">${title}</h3><p><bdi>${p.sub}</bdi> · <bdi>${n===2?'2 × ':''}50 mL</bdi></p>
 <div class="savings"><span>${t('Save','وفّري')} ${n===2?'50%':'40%'}</span><del>${money(n*p.base)}</del><strong>${money(price(p,n))}</strong></div></a></article>`
}
const homeFilms=[
 ['aqua41_0',1,1],['rice2725_0',0,1],['aqua59_1',1,0],['rice2573_1',0,1],['aqua30_0',1,1],['rice1252_2',0,0],['aqua4_0',1,1]
];
function community(){
 return `<section id="community"><h2>${t('Loved by the Community','تجارب من مجتمع العناية بالبشرة')}</h2>
 <div class="filmline" dir="ltr">${homeFilms.map(([key,i,inc],j)=>`<article dir="${ar?'rtl':'ltr'}">
 <button class="portrait" data-act="play${j}" aria-label="${t('Watch review','شاهدي التجربة')} · ${data[i].name} ${j+1}"><img loading="lazy" alt="" src="${key==='aqua59_1'?clipFile(1)+'.webp':'feedback/'+key+'.webp'}">${watchIcon}</button>
 <div class="filmshop"><a ${storeLink(i)}><img loading="lazy" alt="" src="${pic(data[i].card)}"><span><bdi>${data[i].name}</bdi> · 50 mL<br>${money(price(data[i]))}</span></a>
 <small>Beauty of Joseon · ${inc?t('Incentivized review','مراجعة بحافز'):t('Video review','مراجعة بالفيديو')}</small>
 <button data-act="quick1${i}">${t('Add to bag','أضيفي للحقيبة')}</button></div></article>`).join('')}</div>
 <div class="reelArrows" dir="ltr">${iconBtn('filmback','prev',t('Previous review','التجربة السابقة'))}${iconBtn('filmnext','next',t('Next review','التجربة التالية'))}</div></section>`
}
function playReview(j){
 const [key,i,inc]=homeFilms[j],p=data[i];
 show(p.name,`<div class="film"><video playsinline controls autoplay muted preload="metadata" src="feedback/${key}.mp4" poster="feedback/${key}.webp"></video></div>
 <p class="fine">${t('Silent review video from','فيديو مراجعة صامت من')} ${external(origins[i],p.brand)}${inc?t(' · Incentivized review',' · مراجعة بحافز'):''}</p>
 <button class="primary" data-act="quick1${i}">${buyLabel(p,1)}</button><button data-act="reviews${i}" class="more line">${t('Read all reviews','جميع المراجعات')}</button>`)
}
function centerFilm(instant=false){
 const track=$('.filmline');if(!track)return;
 const list=[...track.children],target=list[filmFocus];
 list.forEach((x,k)=>x.classList.toggle('raised',k===filmFocus));
 track.scrollTo({left:target.offsetLeft+target.offsetWidth/2-track.clientWidth/2,behavior:instant?'instant':'smooth'})
}
function setupFilms(){
 centerFilm(true);
 const track=$('.filmline');
 track.addEventListener('scrollend',()=>{
 const middle=track.scrollLeft+track.clientWidth/2;
 const distances=[...track.children].map(c=>Math.abs(c.offsetLeft+c.offsetWidth/2-middle));
 filmFocus=distances.indexOf(Math.min(...distances));
 [...track.children].forEach((c,i)=>c.classList.toggle('raised',i===filmFocus))
 })
}
function paintTextures(){
 const p=data[texture];
 const choices=[t('Cream','كريم'),t('Fluid','لوشن خفيف'),t('Serum','سيروم')];
 $('.texturePick').innerHTML=`<div class="packline" dir="ltr">${iconBtn('texprev','prev',t('Previous texture','القوام السابق'))}
 ${[-1,0,1].map(m=>{const i=(texture+m+3)%3;return `<button aria-pressed="${i===texture}" class="tube" data-act="tex${i}" aria-label="${data[i].name}"><img loading="lazy" class="tube${i}" src="${pic(data[i].card)}" alt=""></button>`}).join('')}${iconBtn('texnext','next',t('Next texture','القوام التالي'))}</div>
 <div class="texTabs">${choices.map((s,i)=>`<button aria-pressed="${i===texture}" data-act="tex${i}"><i></i>${s}</button>`).join('')}</div>
 <div aria-live="polite"><h3 dir="ltr">${p.brand} · ${p.name}</h3><p>${tr(p.feel)} · ${tr(p.fit)}</p>
 <button class="primary" data-act="quick1${texture}">${buyLabel(p,1)}</button>
 <a class="line" ${storeLink(texture)}>${t('View product details','تفاصيل المنتج')}</a></div>`
}
function homeSearch(){
 show(t('Search sun care','ابحثي عن واقي الشمس'),`<input id="homelook" autocomplete="off" type="search" aria-label="${t('Search products','بحث المنتجات')}" placeholder="${t('Try rice, B5 or serum','جرّبي الأرز أو سيروم')}"><div id="hits"></div>`);
 const input=$('#homelook');
 input.oninput=()=>{
 const q=input.value.toLowerCase().trim();
 $('#hits').innerHTML=data.map((d,i)=>[d.brand,d.name,d.sub,d.details,d.fit,d.feel,'SPF50+ SPF 50+ sunscreen واقي شمس', ['جوسون ريليف صن rice probiotics','جوسون أكوا فريش','سكين ١٠٠٤ ووتر فيت'][i]].join(' ').toLowerCase().includes(q)?`<a class="item" ${storeLink(i)}><img src="${pic(d.card)}" alt=""><div><small>${d.brand}</small><h3>${d.name}</h3>${money(price(d))}</div></a>`:'').join('')||`<p>${t('No match. Try another ingredient.','لا توجد نتيجة. جرّبي مكوّنًا آخر.')}</p>`
 };input.oninput();input.focus()
}
function homeBottom(){
 const features=[['rice15','Rice','الأرز',0],['aqua19','Rice Water','ماء الأرز',1],['cica36','Hyaluronic Acid','حمض الهيالورونيك',2],['rice8','Niacinamide','النياسيناميد',0],['aqua16','Panthenol','البانثينول',1]];
 return `<section id="textures"><h2>${t('Find Your SPF Texture','اختاري قوام واقي الشمس')}</h2><p>${t('Three textures, all SPF 50+ PA++++.','ثلاثة قوامات بحماية SPF 50+ PA++++.')}</p><div class="texturePick"></div></section>
 <section class="sampleBanner"><img src="img/present.webp" alt="" loading="lazy"><div><small>${t('With your first order','مع طلبكِ الأول')}</small><h2>${t('A Little Extra for Your Routine','هدية صغيرة لروتينكِ')}</h2><p>${t('Choose one free skincare sample to try with your SPF.','اختاري عيّنة عناية مجانية لتجربتها مع واقي الشمس.')}</p><button class="giftLink paperBtn" data-act="gift">${giftLabel()}</button></div></section>
 <section id="botanicals"><h2>${t('Explore the Ingredients','اكتشفي المكوّنات')}</h2><div class="plants">${features.map(([img,en,arab,i])=>`<a href="${productPath(i)}#ingredients" data-act="ingredient${i}"><img loading="lazy" src="${pic(img)}" alt=""><span>${t(en,arab)}</span></a>`).join('')}</div></section>
 <section class="diary"><h2>${t('The SUNORA Edit','مختارات سونورا')}</h2><div>${[['rice13',0],['rice14',0],['cica31',2],['aqua16',1],['rice11',0],['cica21',2]].map(([img,i])=>`<a ${storeLink(i)}><img loading="lazy" src="${pic(img)}" alt="${data[i].name}"></a>`).join('')}</div></section>
 <section id="ourstory"><div><h2>SUNORA</h2><p>${t('Korean sun care for everyday life in Oman.','عناية كورية للحماية من الشمس كل يوم في عُمان.')}</p>
 <a href="#botanicals">${svg('flower',20)}${t('Discover our ingredients','اكتشفي المكوّنات')}${svg('plus',16)}</a>
 <button data-act="quiz">${svg('sun',20)}${t('Take the skin quiz','اختبار اختيار الواقي')}${svg('plus',16)}</button>
 <div class="storiesMini">${[['rice12',0,t('How to layer your SPF','ترتيب وضع واقي الشمس')],['aqua12',1,t('Cream or fluid?','كريم أم لوشن؟')]].map(([img,i,label])=>`<a data-act="guide${i}" href="${productPath(i)}#${i?'shop':'ritual'}"><img loading="lazy" src="${pic(img)}" alt=""><strong>${label}</strong><span class="line">${t('Read more','المزيد')}</span></a>`).join('')}</div></div><img loading="lazy" src="img/campaign.webp" alt="${t('SUNORA sun care campaign','حملة سونورا للعناية بالبشرة')}"></section>
 <footer><div><h3>${t('Visit SUNORA','اكتشفي سونورا')}</h3><p>${t('Your first order includes a sample and free delivery in Oman.','طلبكِ الأول يشمل عيّنة وتوصيلًا مجانيًا في عُمان.')}</p><button data-act="terms" class="line">${t('First-order terms','شروط العرض')}</button><small>${t('Store preview · No live sales','معاينة المتجر · البيع غير مفعّل')}</small></div>
 <div><h3>${t('Menu','القائمة')}</h3><a href="#shop">${t('Shop SPF','المجموعة')}</a><a href="#textures">${t('Find my SPF','اختاري واقيكِ')}</a>${[1,2,4].map(policyButton).join('')}</div>
 <div><h3>${t('Contact','التواصل')}</h3>${[3,0,5].map(policyButton).join('')}<button data-act="lang">${t('العربية','English')}</button></div></footer>`
}
function showDuos(){
 show(t('Two for the price of one','عبوتان بسعر واحدة'),`<p>${t('Choose two identical 50 mL tubes. This first-order offer replaces the single-tube discount.','اختاري عبوتين من النوع نفسه بحجم ٥٠ مل. يحل هذا العرض للطلب الأول محلّ خصم العبوة الواحدة.')}</p>${data.map((p,i)=>`<button class="item pickduo" data-act="duo${i}"><img src="${pic(i===2?p.card:p.pics[2])}" alt=""><div><small>${p.brand}</small><h3>${p.name} × 2</h3><b>${money(p.base)}</b> · ${money(p.base/2)} ${t('each','للواحدة')}</div>${svg(ar?'prev':'next',18)}</button>`).join('')}`)
}
function handleHome(a,k){
 if(a==='search')return homeSearch();
 if(a==='menu')return show(t('Menu','القائمة'),`<nav>${homeNav().join('')}<button data-act="quiz">${t('Skin quiz','اختبار البشرة')}</button>${policyButton(3)}</nav>`);
 if(a==='duos')return showDuos();
 if(a.startsWith('duo'))return select(k,2);
 if(a.startsWith('banner')){banner=k;paintBanner();return}
 if(a.startsWith('play')){measure('watch_review',homeFilms[k][1],1);return playReview(k)}
 if(a.startsWith('film')){filmFocus=(filmFocus+(a==='filmnext'?1:-1)+homeFilms.length)%homeFilms.length;centerFilm();return}
 if(a.startsWith('tex')){
 texture=Number.isInteger(k)?k:(texture+(a==='texnext'?1:2))%3;paintTextures();return
 }
 if(a.startsWith('reviews')||a.startsWith('ingredient')||a.startsWith('guide')){
 const hash=a.startsWith('reviews')?'reviews':a.startsWith('ingredient')?'ingredients':k===1?'shop':'ritual';
 select(k,1,hash);return
 }
 if(a.startsWith('quick')){id=k;qty=Number(a.slice(-2,-1));return 'buy'}
 return a
}
function renderHome(){
 document.title=t('SUNORA · Korean Sun Care in Oman','سونورا · واقيات شمس كورية في عُمان');
 root.innerHTML=homeHeader()+`<main>
 <section id="shop"><h2>${t('Shop Sun Care','مجموعة واقيات الشمس')}</h2>
 <div class="shelf">${[0,1,2].map(i=>homeCard(i)).join('')}${homeCard(0,2)}</div>
 <button class="termline" data-act="terms">${t('First order only · Choose 40% off one tube or two for the price of one.','للطلب الأول فقط · اختاري خصم ٤٠٪ على عبوة أو عبوتين بسعر واحدة.')}</button></section>
 <section id="sets"><div><small>${t('First-order offer','عرض الطلب الأول')}</small><h2>${t('One for Home, One for Your Bag','عبوة للمنزل وأخرى لحقيبتكِ')}</h2><strong>${t('Two SPF tubes for the price of one','عبوتان بسعر واحدة')}</strong>
 <button data-act="duos" class="paperBtn">${t('Shop duos','اختاري الثنائي')}</button></div>
 <a ${storeLink(0,2)}><img src="img/rice14.webp" alt="Beauty of Joseon Relief Sun" loading="lazy"><img src="img/rice11.webp" alt="Rice + Niacinamide" loading="lazy"></a></section>
 ${community()}${homeBottom()}`;
 paintBanner();paintTextures();setupFilms();
 let sx,sy;
 const hero=$('.campaign');
 hero.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
 hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-sy)){banner=(banner+(dx<0?1:3))%4;paintBanner()}},{passive:true});
 if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'}))
}
