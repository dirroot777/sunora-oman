const $=q=>document.querySelector(q), root=$('#site'), panel=$('#panel');
const data=[
 {slug:'relief-sun',brand:'Beauty of Joseon',name:'Relief Sun',sub:'Rice + Niacinamide',base:6600,pics:['rice1','rice8','rice9','rice16'],card:'rice1',
 desc:['Love the feel of your morning moisturiser? This rice cream leaves a soft glow under makeup or on bare skin.','تحبّين ملمس مرطّبكِ الصباحي؟ يمنحكِ واقي الأرز الكريمي إشراقة ناعمة مع المكياج أو بدونه.'],
 feel:['Creamy & dewy','كريمي ولمعته ندية'],fit:['For normal to dry skin','للبشرة العادية إلى الجافة'],
 details:['Rice extract and niacinamide in a cushioning cream. Choose this if you like a moisturiser feel and a luminous finish.','مستخلص الأرز والنياسيناميد في كريم غني وناعم. اختاريه إذا كنتِ تفضّلين ملمس المرطّب ولمسة مضيئة.']},
 {slug:'aqua-fresh',brand:'Beauty of Joseon',name:'Aqua-Fresh',sub:'Rice + B5',base:7000,pics:['aqua1','aqua12','aqua14','aqua16'],card:'aqua1',
 desc:['Prefer a lighter layer? Rice water and vitamin B5 give this fast-absorbing lotion a fresh, barely there feel.','تفضّلين قواماً أخف؟ جرّبي لوشن ماء الأرز وفيتامين ب٥ سريع الامتصاص بلمسته الخفيفة والمنعشة.'],
 feel:['Light & fresh','خفيف ومنعش'],fit:['For combination to oily skin','للبشرة المختلطة إلى الدهنية'],
 details:['Relief Sun Aqua-Fresh pairs rice water with panthenol (vitamin B5). Its fluid texture feels lighter than the original Relief Sun cream.','يجمع أكوا فريش بين ماء الأرز والبانثينول (فيتامين ب٥). قوامه السائل أخف من كريم ريليف صن الأصلي.']},
 {slug:'water-fit',brand:'SKIN1004',name:'Water-Fit',sub:'Hyalu-Cica Sun Serum',base:6900,pics:['cica1','cica21','cica36','cica26'],card:'cica1',
 desc:['If you love a serum, try this silky SPF. A pump delivers a light layer of centella and hyaluronic acid.','إذا كنتِ تحبّين السيروم، جرّبي هذا الواقي الحريري بمضخّة سهلة الاستخدام وتركيبة خفيفة من السنتيلا وحمض الهيالورونيك.'],
 feel:['Silky serum','سيروم حريري'],fit:['With a pump dispenser','مع مضخّة سهلة الاستخدام'],
 details:['Madagascar Centella Hyalu-Cica Water-Fit Sun Serum combines centella with hyaluronic acid. The pump dispenses a light, smooth serum.','يجمع سيروم هيالو سيكا ووتر فيت بين السنتيلا من مدغشقر وحمض الهيالورونيك. توزّع المضخّة السيروم بقوامه الناعم والخفيف.']}
];
const paths={
 search:'M16.5 16.5 22 22M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
 gift:'M3 9h18v4H3z M5 13v9h14v-9M12 9v13M12 9C10 1 4 1 5 6q.4 3 7 3ZM12 9c2-8 8-8 7-3q-.4 3-7 3Z',
 camera:'M3 6h4l2-3h6l2 3h4q1 0 1 1v13H2V7q0-1 1-1ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
 bag:'M4 7.5h16l1 14H3l1-14Z M8 9V6a4 4 0 0 1 8 0v3',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
 menu:'M2 7h20M2 16h20',close:'M5 5l14 14M19 5 5 19',next:'m9 5 7 7-7 7',prev:'m15 5-7 7 7 7',
 truck:'M2 17V5h13v12H9m-6 0H2m13-9h4l3 5v4h-1m-6 0h1m-7 1a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0m12 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M15 13h7',
 sun:'M17.5 12a5.5 5.5 0 1 1-11 0 5.5 5.5 0 1 1 11 0ZM12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1',
 drop:'M12 1C9 6 4.5 10 4.5 15a7.5 7.5 0 0 0 15 0C19.5 10 15 6 12 1ZM8 15q0 3.2 3.3 4',
 feather:'m2 22 14-14M5 19l.4-6.3 9-9a5 5 0 0 1 7 7l-4 4h-4l1.5 2-2.4 2Zm4-4v-4',
 flower:'M12 19Q2 20 1 10q8 0 11 9Zm0 0q10 1 11-9-8 0-11 9ZM7 11Q7 7 12 2q5 5 5 9M6 22q3 0 6-3 3 3 6 3',
 check:'m4 12 5 5L20 6',plus:'M4 12h16M12 4v16',minus:'M4 12h16',down:'m6 9 6 6 6-6'
};
const svg=(k,size=22)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
const logo='<a class="logo" dir="ltr" href="./" data-act="home">SUNORA</a>';
let ar=false, id=0, slide=0, qty=1, cart=null, pick=-1, gift=0;
const t=(en,arab)=>ar?arab:en, tr=a=>t(...a), pic=k=>'img/'+k+'.webp', product=()=>data[id],money=n=>`<bdi dir="ltr">${n/1000} OMR</bdi>`;
const off=(p,n=1)=>n===1?p.base*4/10:p.base,price=(p,n=1)=>n*p.base-off(p,n);
const gifts=['COSRX Snail 96','Dr. Althea 345','Beauty of Joseon Dynasty Cream'];
const giftName=i=>i===-1?t('No sample','بدون عيّنة'):'<bdi>'+gifts[i]+'</bdi>';
function readBtn(i){return `<button class="photolink" data-act="reviews${i}"><span>${svg('camera',18)} ${reviewStats[i].photos} ${t('photo reviews','مراجعة بالصور')}</span><span class="minis">${reviewStats[i].thumb.slice(0,4).map(k=>`<img src="${reviewPhoto(k)}" alt="" loading="lazy">`).join('')}</span></button>`}
function sampleChoices(selected){
 return `<div class="samplegrid">${gifts.map((g,i)=>`<button type="button" class="sample" data-act="sample${i}" aria-pressed="${selected===i}"><img src="img/sample${i}.webp" alt=""><bdi>${g}</bdi>${selected===i?svg('check',18):''}</button>`).join('')}</div>
 <button class="skip" type="button" data-act="sample3" aria-pressed="${selected===-1}">${selected===-1?svg('check',16):''}${t('Skip the gift','بدون هدية')}</button>
 <div class="hint">${t('One free sample per order. Pictures show the full-size products for reference. Sample sizes are pending confirmation.','عيّنة مجانية واحدة لكل طلب. الصور للمنتجات بالحجم الكامل للتوضيح. أحجام العيّنات بانتظار التأكيد.')}</div>`
}
function chooseGift(selected){
 show(t('Choose a gift','اختاري هديّتكِ'),`<p>${t('Try something new with your SPF. Pick a skincare sample at no extra cost.','جرّبي منتجاً جديداً مع واقي الشمس. اختاري عيّنة عناية مجانية.')}</p><div class="samples">${sampleChoices(selected)}</div><button class="primary" data-act="confirmgift">${t('Confirm selection','تأكيد الاختيار')}</button>`)
}
function buyLabel(p,n){return `${t('Add to bag','أضيفي للحقيبة')}${n>1?' × '+n:''} · ${money(price(p,n))}`}
function giftLabel(){return `${svg('gift',19)}${gift===-1?t('Choose a free sample','اختاري عيّنة مجانية'):t('Free sample','عيّنة مجانية')+' · '+giftName(gift)} ${svg('down',16)}`}
const iconBtn=(cmd,k,label)=>`<button data-act="${cmd}" aria-label="${label}" class="icon">${svg(k)}</button>`;
function nav(){return `<a href="#shop">${t('Compare SPF','قارني الواقيات')}</a><button data-act="quiz">${t('Find my SPF','اختاري واقيكِ')}</button><a href="#ritual">${t('How to use','طريقة الاستخدام')}</a><a href="#reviews">${t('Reviews','المراجعات')}</a><a href="#faq">${t('FAQ','الأسئلة الشائعة')}</a>`}
function step(n,b=''){return `<div class="step" dir="ltr"><button data-act="${b}minus" ${n<=1?'disabled':''} aria-label="${t('Decrease quantity','تقليل الكمية')}">${svg('minus',17)}</button><output>${n}</output><button data-act="${b}plus" ${n>=10?'disabled':''} aria-label="${t('Increase quantity','زيادة الكمية')}">${svg('plus',17)}</button></div>`}
function readURL(){
 const q=new URLSearchParams(location.search);
 ar=q.has('lang')?q.get('lang')==='ar':navigator.language.startsWith('ar');const found=data.findIndex(p=>p.slug===q.get('spf'));onHome=found<0;id=Math.max(0,found);qty=!onHome&&q.get('pack')==='2'?2:1;slide=qty===2&&id<2?2:0;render()
}
function updateURL(hash=''){
 const u=new URL(location.href);
 if(onHome)u.searchParams.delete('spf');else u.searchParams.set('spf',product().slug);
 if(!onHome&&qty===2)u.searchParams.set('pack','2');else u.searchParams.delete('pack');
 u.searchParams.set('lang',ar?'ar':'en');u.hash=hash;history.pushState(null,'',u);
}
function select(i,n=1,hash=''){
 panel.close();onHome=false;id=i;qty=n;slide=n===2&&i<2?2:0;updateURL(hash);render();
 window.scrollTo({top:0,behavior:'instant'});sticky()
}
function goHome(){
 panel.close();onHome=true;id=0;qty=1;banner=0;updateURL();render();window.scrollTo({top:0,behavior:'instant'})
}
function gallery(){
 const p=product();
 $('.scene').innerHTML=`<div class="thumbs">${p.pics.map((v,j)=>`<button data-act="slide${j}" aria-label="${t('Photo','صورة')} ${j+1}" aria-pressed="${slide===j}"><img src="${pic(v)}" alt=""></button>`).join('')}</div>
 <div class="mainpic"><img class="visual" fetchpriority="high" src="${pic(p.pics[slide])}" alt="${p.brand} ${p.name} · ${slide+1}"><div class="arrows" dir="ltr">${iconBtn('prev','prev',t('Previous photo','الصورة السابقة'))}<span>${slide+1} / 4</span>${iconBtn('next','next',t('Next photo','الصورة التالية'))}</div></div>
 <div class="watchrow"><button data-act="watch${id}"><div><img src="${clipFile(id)}.webp" alt="">${watchIcon}</div><span>${clipTitle(id)} · 0:12<small>${t('Arabic captions','ترجمة عربية')} · ${p.brand}</small></span></button>${readBtn(id)}</div>`;
}
function packButtons(){
 const p=product();
 return [1,2].map(n=>`<button data-act="pack${n}" aria-pressed="${qty===n}"><b>${t(n===1?'1 tube':'2 tubes',n===1?'عبوة':'عبوتان')} · ${money(price(p,n))}</b><span>${n===1?t('Save 40%','خصم ٤٠٪'):money(p.base/2)+' '+t('each','للواحدة')}</span></button>`).join('')
}
const video=(n,auto=false)=>`<video playsinline ${auto?'muted loop autoplay':''} preload="none" controls poster="img/film${n}.webp" src="img/film${n}.mp4" aria-label="${t('Relief Sun demonstration','تجربة ريليف صن')} ${n+1}"></video>`;
function editorial(){
 const p=product(),pair=[
 [['Rice extract','مستخلص الأرز','Rice extract gives the cream its moisturising feel.','يمنح مستخلص الأرز الكريم ملمسه المرطّب.'],['Niacinamide','النياسيناميد','A form of vitamin B3 used in this daily cream.','أحد أشكال فيتامين ب٣ في تركيبة الكريم اليومي.']],
 [['Rice water','ماء الأرز','Rice water is part of the lightweight Aqua-Fresh base.','يدخل ماء الأرز في تركيبة أكوا فريش الخفيفة.'],['Panthenol','البانثينول','Also known as provitamin B5, panthenol helps retain moisture.','يساعد البانثينول، المعروف ببروفيتامين ب٥، في الاحتفاظ بالرطوبة.']],
 [['Centella asiatica','السنتيلا الآسيوية','The botanical extract in the Hyalu-Cica blend.','مستخلص نباتي يدخل في مزيج هيالو سيكا.'],['Hyaluronic acid','حمض الهيالورونيك','A water-binding ingredient for a hydrating serum texture.','مكوّن يجذب الماء ليمنح السيروم قوامه المرطّب.']]
 ][id];
 const figs=[['rice12','rice13','rice14'],['aqua12','aqua16','aqua19'],['cica21','cica36','cica26']][id];
 return `<section class="chapter"><div><h2>${t('What It Does','فوائد المنتج')}</h2><h3>${t('Your Everyday SPF','واقي الشمس اليومي')}</h3><p>${tr(p.details)}</p>
 <h3>${t('The Finish','اللمسة النهائية')}</h3><p>${[t('A soft sheen on bare skin. Let the cream settle before layering your favourite makeup.','لمعة ناعمة على البشرة. اتركي الكريم يستقر قبل وضع المكياج.'),t('A lighter alternative to the original cream for those who prefer a more natural finish.','بديل أخف من الكريم الأصلي لمن تفضّل لمسة طبيعية.'),t('A smooth, hydrated finish with a hint of dew. The pump lets you dispense a little at a time.','لمسة ناعمة وندية مع مضخّة تتيح لكِ توزيع القليل في كل مرة.')][id]}</p></div><img loading="lazy" src="${pic(['rice11','aqua16','cica31'][id])}" alt="${p.name}"></section>
 <div class="rounds">${[[t('Daily UV Defense','حماية يومية'),t('SPF 50+ PA++++ for your morning routine.','حماية بدرجة SPF 50+ PA++++ لروتينكِ الصباحي.')],[t('Texture','القوام'),tr(p.feel)],[t('Everyday Wear','للاستخدام اليومي'),tr(p.fit)]].map(([title,desc],j)=>`<div><img loading="lazy" src="${pic(figs[j])}" alt=""><h3>${title}</h3><p>${desc}</p></div>`).join('')}</div>
 <section class="chapter ingredients" id="ingredients"><img loading="lazy" src="${pic(['rice15','aqua19','cica36'][id])}" alt="${p.sub}"><div><h2>${t('Key Ingredients','المكوّنات الرئيسية')}</h2>${pair.map(([a,b,c,d])=>faq(t(a,b),t(c,d))).join('')}<a class="line" href="${origins[id]}" target="_blank" rel="noopener noreferrer">${t('Full ingredient list at','المكوّنات الكاملة لدى')} ${p.brand}</a></div></section>
 <section id="ritual" class="use"><img src="${pic(['rice16','aqua16','cica26'][id])}" loading="lazy" alt="${p.name}">${id===0?video(0):`<img loading="lazy" src="${pic(figs[id===1?0:1])}" alt="${p.sub}">`}<div><h3>${t('How to use','طريقة الاستخدام')}</h3><p>${t('Apply generously and evenly to your face, ears and neck as the last step of your morning skincare routine. Allow it to settle before makeup.','وزّعي كمية وفيرة بالتساوي على الوجه والأذنين والرقبة كخطوة أخيرة في روتينكِ الصباحي. اتركيه يستقر قبل المكياج.')}</p>
 <h3>${t('In the sun','تحت الشمس')}</h3><p>${t('Reapply at least every two hours outdoors. Choose a water-resistant sunscreen for swimming or sweating. Follow the directions on your packaging.','جدّدي الواقي كل ساعتين على الأقل في الخارج. اختاري واقياً مقاوماً للماء عند السباحة أو التعرّق واتّبعي تعليمات العبوة.')}</p><small>${t('SUNORA editorial team · 18 Dec 2026','فريق تحرير سونورا · ١٨ ديسمبر ٢٠٢٦')}<br>${external('https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen',t('Application guide · AAD','إرشادات الاستخدام · AAD'))}</small></div></section>`
}
function faq(q,a){return `<details><summary>${q}${svg('plus',20)}</summary><p>${a}</p></details>`}
function priceLine(p){
 return `${money(price(p,qty))}<del>${money(p.base*qty)}</del><button data-act="terms" class="tag">${qty===1?t('40% OFF','خصم 40٪'):qty===2?t('50% OFF','خصم 50٪'):t('Duo offer','عرض الثنائي')}</button><span class="save">${t('You save','وفّرتِ')} ${money(off(p,qty))}</span>`
}
function render(){
 lastSearch=location.search;
 let p=product();
 document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';
 document.body.classList.toggle('home',onHome);
 if(onHome)return renderHome();
 document.title='SUNORA · '+p.brand+' '+p.name+' SPF50+ | '+t('Oman','عُمان');
 root.innerHTML=`
 <div id="top" class="promo"><button data-act="terms">${svg('sun',17)} ${t('40% off first SPF','خصم 40٪ لأول عبوة')} <i></i> ${t('Free sample','عيّنة مجانية')} <i></i> ${t('Free Oman delivery','توصيل مجاني بعُمان')}</button></div>
 <header>${iconBtn('menu','menu',t('Menu','القائمة'))}
 <nav><a href="#shop">${t('Compare SPF','قارني الواقيات')}</a><button data-act="quiz">${t('Find my SPF','اختاري واقيكِ')}</button><a href="#ingredients">${t('Ingredients','المكوّنات')}</a></nav>
 ${logo}
 <div class="headright"><nav><a href="#ritual">${t('How to use','الاستخدام')}</a><a href="#reviews">${t('Reviews','المراجعات')}</a><a href="#faq">${t('FAQ','الأسئلة')}</a></nav>
 <div class="tools"><button class="lang" data-act="lang">${svg('globe',19)} <span lang="${ar?'en':'ar'}">${t('العربية','English')}</span></button>
 <button class="bag" aria-label="${t('Shopping bag','حقيبة التسوق')}" data-act="bag">${svg('bag',23)}<small>${cart?.qty||0}</small></button></div></div></header>
 <main>
 <section class="pdp">
 <div class="scene"></div>
 <div class="info">
 <div class="brandname"><bdi>${p.brand}</bdi> <span></span> <bdi>50 mL</bdi></div><h1 dir="ltr">${['Relief Sun: Rice + Niacinamide','Relief Sun Aqua-Fresh: Rice + B5','Hyalu-Cica Water-Fit Sun Serum'][id]} <span>SPF50+ PA++++</span></h1>
 ${reviewLink(id)}
 <div class="price">${priceLine(p)}</div>
 <div class="tags">${[[t('Smoothing','تنعيم'),t('Creamy','كريمي'),t('Hydrating','ترطيب')],[t('Fresh','منعش'),t('Lightweight','خفيف'),t('Fast absorbing','سريع الامتصاص')],[t('Serum','سيروم'),t('Silky','حريري'),t('Hydrating','ترطيب')]][id].map(x=>`<span>${x}</span>`).join('')}</div>
 <p>${tr(p.desc)} ${tr(p.fit)}.</p>
 <div class="choice"><div class="choicehead"><b>${t('First order','الطلب الأول')}</b><button class="line" data-act="terms">${t('Offer details','تفاصيل العرض')}</button></div><div class="packs">${packButtons()}</div><div class="extra"></div></div>
 <p class="rules">${t('Choose 40% off one or two for the price of one. Offers cannot be combined.','اختاري خصم ٤٠٪ لعبوة أو عبوتين بسعر واحدة. لا يمكن الجمع بين العرضين.')}</p>
 <div class="actions"><button class="primary" data-act="buy">${svg('bag',20)} ${buyLabel(p,qty)}</button></div>
 <div class="bonus"><button data-act="gift" class="giftLink">${giftLabel()}</button></div>
  <div class="benefits">${[['sun','UVA + UVB','حماية UVA وUVB'],['drop','Hydrating','مرطّب'],['feather','Lightweight','قوام خفيف'],['flower','Made in Korea','صنع في كوريا'],['gift','Free sample','عيّنة مجانية'],['truck','Free delivery','توصيل مجاني']].map(([k,a,b])=>`<div>${svg(k,18)}${t(a,b)}</div>`).join('')}</div>
 ${trust()}
 </div>
 </section>
  <section id="shop" class="block">
 <div class="label">${t('Choose your texture','اختاري القوام')}</div>
 <h2>${t('Compare Products','قارني بين المنتجات')}</h2>
 <p>${t('Three textures, all SPF 50+ PA++++.','ثلاثة قوامات، كلّها بدرجة حماية SPF 50+ PA++++.') } <button class="line" data-act="quiz">${t('Help me choose','ساعديني في الاختيار')}</button></p>
 <div class="grid">${data.map((v,i)=>`<article><a href="?spf=${v.slug}&lang=${ar?'ar':'en'}" data-act="select${i}"><div class="photo"><img loading="lazy" src="${pic(v.card)}" alt="${v.name}">${id===i?`<span>${t('Selected','اختياركِ')}</span>`:''}</div><div class="label">${v.brand}</div><h3>${v.name}</h3></a><p>${tr(v.feel)} · ${tr(v.fit)}</p>${reviewLink(i)}<details><summary>${t('Formula & finish','التركيبة والملمس')}${svg('plus',18)}</summary><p>${tr(v.details)}</p></details>${readBtn(i)}<button class="outline" data-act="select${i}">${t('View product','عرض المنتج')} · ${money(price(v))}</button></article>`).join('')}</div>
 <p class="fine">${t('Preview prices include 40% off your first SPF, a free sample and delivery in Oman.','تشمل أسعار المعاينة خصماً بنسبة 40٪ على أول عبوة وعيّنة مجانية والتوصيل في عُمان.')} <button data-act="terms" class="line">${t('Offer details','تفاصيل العرض')}</button></p>
 </section>
 <section id="stories"><div><h2>${t('See it on skin','شاهدي التجارب')}</h2><p>${t('Two application videos and a photo review, edited by SUNORA with Arabic captions.','فيديوهان للتطبيق ومراجعة بالصور، بمونتاج سونورا وترجمة عربية.')}</p></div><div class="reels">${data.map((_,i)=>reel(i)).join('')}</div></section>
 ${editorial()}
 <section id="faq" class="questions"><div class="movies">${id===0?[1,2,3].map(n=>video(n)).join(''):p.pics.slice(1).map(k=>`<img loading="lazy" src="${pic(k)}" alt="${p.name}">`).join('')}</div><div><h2>${t('FAQ','الأسئلة الشائعة')}</h2>
 ${faq(t('Which texture should I choose?','أي قوام أختار؟'),t('For a creamy glow, try Relief Sun. For a lighter fluid, choose Aqua-Fresh. If you like a pump and a silky serum, try Water-Fit.','لإشراقة كريمية اختاري ريليف صن. لقوام أخف جرّبي أكوا فريش. وإذا كنتِ تفضّلين السيروم الحريري بمضخة فاختاري ووتر فيت.'))}
 ${faq(t('Is Rice + Probiotics the same as Rice + Niacinamide?','هل تغيّر اسم ريليف صن؟'),t('Beauty of Joseon updated the name of the original Relief Sun from Rice + Probiotics to Rice + Niacinamide. Aqua-Fresh is a separate formula. Always check the ingredient list on your packaging.','غيّرت بيوتي أوف جوسون اسم ريليف صن الأصلي من الأرز والبروبيوتيك إلى الأرز والنياسيناميد. أكوا فريش تركيبة أخرى. راجعي قائمة المكوّنات على العبوة.'))}
 ${faq(t('How does the first-order offer work?','كيف يعمل عرض الطلب الأول؟'),terms())}
 ${faq(t('Can I place an order now?','هل يمكنني الطلب الآن؟'),demo())}</div></section>
 <section id="reviews"></section>
 </main>
 <footer><div>${logo}<p>${t('Korean sun care · Oman','واقيات شمس كورية · عُمان')}</p><small>${t('Store preview · No live sales','معاينة المتجر · البيع غير مفعّل')}</small></div><div><h3>${t('Customer care','خدمة العملاء')}</h3>${[3,1,2].map(policyButton).join('')}</div><div><h3>${t('About SUNORA','عن سونورا')}</h3>${[0,4,5].map(policyButton).join('')}</div></footer>
 <div class="sticky"><div><bdi>${p.name}</bdi><small>${money(price(p,qty))}</small></div><button class="primary" data-act="buy">${svg('bag',19)}${t('Add to bag','أضيفي للحقيبة')}</button></div>`;
 gallery();sticky();measure('view_item');mountFeed(id).then(()=>{if(!onHome&&location.hash&&ri===id)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})});
}
function terms(){return t('First order only. Choose one SPF at 40% off or two of the same SPF for the price of one. Offers do not stack. Further tubes are full price. One optional free sample and free delivery within Oman per order. This preview uses provisional prices, gifts and delivery terms.','لطلبكِ الأول فقط. اختاري عبوة بخصم 40٪ أو عبوتين من النوع نفسه بسعر واحدة. لا يُجمع العرضان. العبوات الإضافية بالسعر العادي. يشمل الطلب عيّنة مجانية اختيارية وتوصيلاً مجانياً داخل عُمان. الأسعار والهدايا وشروط التوصيل تجريبية.') }
function demo(){return t('This is a demo. No payment is collected and no order is sent. Please use sample details only.','هذه نسخة تجريبية. لن يتم خصم أي مبلغ أو إرسال طلب. استخدمي بيانات تجريبية فقط.')}
function show(title,html){
 panel.innerHTML=`<div class="sheet"><div class="hd"><h2 id="modal-heading">${title}</h2>${iconBtn('close','close',t('Close','إغلاق'))}</div>${html}</div>`;
 if(!panel.open)panel.showModal();panel.scrollTop=0;panel.querySelector('.icon').focus({preventScroll:true})
}
function quiz(){
 const v=data[pick];
 show(t('Find my SPF','اختاري واقيكِ'),`<p>${t('How do you like sunscreen to feel on your skin?','أي ملمس تفضّلين لواقي الشمس على بشرتكِ؟')}</p>
 ${data.map((d,i)=>`<button class="option" aria-pressed="${pick===i}" data-act="pick${i}">${svg(['drop','feather','flower'][i])}${tr(d.feel)}${pick===i?svg('check'):''}</button>`).join('')}
 ${v?`<div class="item"><img src="${pic(v.card)}" alt=""><div><div class="label">${v.brand}</div><h3>${v.name}</h3>${money(price(v))}</div></div><p>${tr(v.details)}</p><button class="primary" data-act="select${pick}">${t('Choose','اختاري')} <bdi>${v.name}</bdi></button>`:''}`)
}
function bag(){
 const d=data[cart?.id],q=cart?.qty;
 if(!cart)return show(t('Your bag','حقيبتكِ'),`<p>${t('Your bag is empty. Choose a sunscreen to get started.','حقيبتكِ فارغة. اختاري واقي شمس للبدء.')}</p><a class="primary" href="#shop">${t('Compare SPF','قارني الواقيات')}</a>`);
 show(t('Checkout','إتمام الطلب'),`
 <p class="notice">${demo()}</p><div class="item"><img src="${pic(d.card)}" alt=""><div><div class="label">${d.brand}</div><h3>${d.name}</h3><bdi>${d.sub} · 50 ml</bdi><div class="spread">${step(q,'cart')}<button class="line" data-act="remove">${t('Remove','إزالة')}</button></div></div></div>
 ${q===1?`<div class="duo"><strong>${t('One for home, one for your bag','عبوة للبيت وأخرى لحقيبتكِ')}</strong><p>${t('Add the same SPF for','أضيفي العبوة نفسها مقابل')} ${money(d.base-price(d))}. ${t('The pair costs','سعر العبوتين')} ${money(price(d,2))}.</p><button class="line" data-act="cartplus">${t('Add a second tube','أضيفي عبوة ثانية')}</button></div>`:''}
 <details class="cartgift"><summary>${svg('gift',19)}<span>${cart.gift===-1?t('Choose a free sample','اختاري عيّنة مجانية'):giftName(cart.gift)+' · '+t('Free','مجاناً')}</span>${svg('down',18)}</summary><div class="samples">${sampleChoices(cart.gift)}</div></details>
 <div class="bill"><div>${t('Subtotal','المجموع الفرعي')}${money(q*d.base)}</div><div>${q===1?t('40% off first SPF','خصم 40٪ لأول عبوة'):t('Two for one','عبوتان بسعر واحدة')}<span dir="ltr">− ${money(off(d,q))}</span></div><div>${t('Oman delivery','التوصيل داخل عُمان')}<span>${t('Free','مجاناً')}</span></div><div>${t('Total','الإجمالي')}${money(price(d,q))}</div></div>
 <div class="trust">${[1,2,4].map(i=>`<details><summary>${policies()[i][0]}${svg('plus',16)}</summary>${policies()[i][1]}</details>`).join('')}</div>
 <form id="pay-form" method="dialog" autocomplete="off" novalidate>
  <div class="spread"><strong>${t('Delivery in Oman','التوصيل في عُمان')}</strong><button class="line" type="button" data-example>${t('Use example details','استخدمي بيانات تجريبية')}</button></div>
  <div class="pay-grid">
   <label>${t('First name','الاسم الأول')}<input dir="auto" name="billing_first_name" maxlength="50" required></label>
   <label>${t('Last name','اسم العائلة')}<input dir="auto" name="billing_last_name" maxlength="60" required></label>
   <label class="wide">${t('Email','البريد الإلكتروني')}<input name="billing_email" type="email" dir="ltr" maxlength="254" inputmode="email" autocapitalize="none" required></label>
   <label class="wide">${t('Mobile number (optional)','رقم الهاتف (اختياري)')}<input name="billing_phone" dir="ltr" type="tel" maxlength="24" placeholder="+968 0000 0000"></label>
   <label class="wide">${t('Street and building','الشارع والمبنى')}<input name="billing_address_1" dir="auto" maxlength="160" required></label>
   <label>${t('City','المدينة')}<input name="billing_city" dir="auto" maxlength="80" required></label>
   <label>${t('Postcode','الرمز البريدي')}<input name="billing_postcode" dir="ltr" inputmode="numeric" maxlength="3" required></label>
   <input type="hidden" name="billing_country" value="OM">
  </div>
  <p role="alert" class="pay-error" id="pay-error"></p>
  <button class="primary" data-pay type="submit">${t('Review payment','مراجعة الدفع')} · ${money(price(d,q))}</button>
 </form>
 <section id="pay-review" hidden tabindex="-1" aria-labelledby="pay-heading">
  <h3 id="pay-heading">${t('Payment preview','معاينة الدفع')}</h3>
  <p class="fine">${t('Test reference','رقم التجربة')} <bdi data-reference></bdi></p>
  <div class="spread"><strong>${t('Total','الإجمالي')}</strong><strong>${money(price(d,q))}</strong></div>
  <p class="notice">${t('Online payment is not active. No money has been taken and no order has been sent.','الدفع الإلكتروني غير مفعّل. لم يتم خصم أي مبلغ أو إرسال أي طلب.')}</p>
  <nav class="return-links" aria-label="${t('Test return pages','اختبار صفحات العودة')}">
   <a class="line" href="/order/success#demo">${t('Simulate success','محاكاة نجاح الدفع')}</a>
   <a class="line" href="/order/failed">${t('Failed payment','تعذّر الدفع')}</a>
   <a class="line" href="/order/back">${t('Cancel and return','إلغاء وعودة')}</a>
  </nav>
  <button type="button" class="primary" data-edit>${t('Edit details','تعديل البيانات')}</button>
  <button type="button" class="line more" data-act="close">${t('Back to the store','العودة إلى المتجر')}</button>
 </section>`)
}
function sync(){ $('.bag small').textContent=cart?.qty||(onHome?'':0) }
function sticky(){
 if(onHome)return;
 const bar=$('.sticky'),button=bar.querySelector('button'),pos=$('.actions').getBoundingClientRect();
 const before=pos.bottom>innerHeight+10;
 bar.classList.toggle('on',before||pos.bottom<0);
 const action=before?'offers':'buy';
 if(button.dataset.act!==action){
  button.dataset.act=action;
  button.innerHTML=before?t('Choose offer','اختاري العرض')+svg('down',18):svg('bag',18)+t('Add to bag','أضيفي للحقيبة')
 }
}
window.addEventListener('scroll',sticky,{passive:true});
let lastSearch=location.search;
window.addEventListener('popstate',()=>{if(returnPage)return showPaymentReturn(returnPage[1],lastSelection());panel.close();if(location.search!==lastSearch)readURL()});
document.addEventListener('play',e=>document.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()}),true);
window.addEventListener('resize',sticky);
panel.addEventListener('close',()=>{if(!panel.open)panel.innerHTML=''});
document.addEventListener('click',e=>{
 if(e.target===panel)panel.close();
 const anchor=e.target.closest('a[href^="#"]');if(anchor){panel.close();if(anchor.hash==='#reviews'&&ri!==id){e.preventDefault();openFeed(id)}}
 let el=e.target.closest('[data-act]');if(!el)return;
 e.preventDefault();let a=el.dataset.act,k=Number(a.slice(-1));
 if(a==='home')return goHome();
 if(onHome){a=handleHome(a,k);if(!a)return}
 if(a.startsWith('policy'))return policyOpen(k);
 if(a==='copy'){
  const field=$('#draft');field.focus();field.select();
  navigator.clipboard?.writeText(field.value).then(()=>$('#copied').textContent=t('Copied','تم النسخ')).catch(()=>{});
  $('#copied').textContent=t('Question selected. Use Copy if prompted.','تم تحديد السؤال. اختاري النسخ عند الحاجة.');return
 }
 if(a.startsWith('watch')){measure('watch_review',k,1);return story(k)}
 if(a.startsWith('select'))return select(k);
 if(a.startsWith('pick')){pick=k;quiz();return}
 if(a==='offers')return $('.choice').scrollIntoView({block:'center'});
 if(a==='lang'){ar=!ar;if(cart)saveSelection();panel.close();updateURL();render();window.scrollTo({top:0,behavior:'instant'});sticky();return}
 if(a==='menu')return show(t('Menu','القائمة'),`<nav>${nav()}</nav>`);
 if(a==='close')return panel.close();
 if(a==='terms')return show(t('First-order offer','عرض الطلب الأول'),`<p>${terms()}</p><p class="notice">${demo()}</p><button data-act="close" class="primary">${t('Got it','حسناً')}</button>`);
 if(a==='quiz'){pick=-1;return quiz()}
 if(a.startsWith('reviews')){panel.close();measure('read_reviews',k,1);return openFeed(k,el.classList.contains('photolink')?'photo':'all')}
 if(a==='retry')return mountFeed(ri);
 if(a.startsWith('pack')){qty=k;measure('select_offer');slide=qty===2&&id<2?2:0;gallery();refreshPrice();return}
 if(a==='gift'){pick=gift;return chooseGift(gift)}
 if(a.startsWith('sample')){
   const v=k===3?-1:k;
   if($('.cartgift')){
    cart.gift=v;saveSelection();gift=v;if($('.giftLink'))$('.giftLink').innerHTML=giftLabel();
    $('.cartgift summary span').innerHTML=v===-1?t('Choose a free sample','اختاري عيّنة مجانية'):giftName(v)+' · '+t('Free','مجاناً')
   }else pick=v;
   $('.samples').innerHTML=sampleChoices(v);return;
 }
 if(a==='confirmgift'){gift=pick;if(cart){cart.gift=gift;saveSelection()}if($('.giftLink'))$('.giftLink').innerHTML=giftLabel();panel.close();return}
 if(a==='buy'){
  if(cart&&cart.id!==id)return show(t('Change sunscreen?','تغيير الواقي؟'),`<p>${t('This offer is for one formula. Replace','العرض لتركيبة واحدة. هل تستبدلين')} ${data[cart.id].name} × ${cart.qty} ${t('with','بـ')} ${product().name} × ${qty}?</p><button class="primary" data-act="replace">${t('Replace & continue','استبدال ومتابعة')}</button><button class="line more" data-act="bag">${t('Keep current bag','الاحتفاظ بالحقيبة الحالية')}</button>`);
  a='replace'
 }
 if(a==='replace'){measure('add_to_cart');cart={id,qty,gift};saveSelection();sync();return bag()}
 if(a==='bag')return bag();
 if(a==='remove'){cart=null;saveSelection();sync();return bag()}
 if(a==='cartminus'||a==='cartplus'){
 const draft = new FormData(panel.querySelector('#pay-form'));
 cart.qty+=a==='cartplus'?1:-1;saveSelection();if(!onHome&&cart.id===id){qty=cart.qty;slide=qty===2&&id<2?2:0;gallery();refreshPrice()}sync();bag();panel.querySelectorAll('#pay-form input:not([type=hidden])').forEach(i=>i.value=draft.get(i.name)||'');return
 }
 if(a==='plus'||a==='minus'){
 qty+=a==='plus'?1:-1;refreshPrice();return
 }
 function refreshPrice(){
 const u=new URL(location.href);
 if(qty===2)u.searchParams.set('pack','2');else u.searchParams.delete('pack');
 history.replaceState(null,'',u);lastSearch=location.search;
 $('.actions .primary').innerHTML=svg('bag',20)+buyLabel(product(),qty);
 const p=product();$('.sticky small').innerHTML=money(price(p,qty));
 $('.packs').innerHTML=packButtons();$('.extra').innerHTML=qty>2?t('Selected','المحدد')+' · '+qty+' × 50 mL · '+t('Extra tubes at regular price','العبوات الإضافية بالسعر العادي'):'';
 $('.price').innerHTML=priceLine(p);return
 }
 if(a==='prev'||a==='next'||a.startsWith('slide')){slide=a.startsWith('slide')?k:(slide+(a==='next'?1:3))%4;gallery();if(e.detail===0)document.querySelector('[data-act="'+a+'"]').focus({preventScroll:true})}
});
let start;
root.addEventListener('touchstart',e=>{start=e.target.closest('.scene')?e.touches[0]:null},{passive:true});
root.addEventListener('touchend',e=>{if(!start)return;let dx=e.changedTouches[0].clientX-start.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-start.clientY)){slide=(slide+(dx<0?1:3))%4;gallery()}start=null},{passive:true});
// A browser return is a navigation event, never a verified payment.
const returnPage = /^\/order\/(success|failed|back)(?:\/index\.html|\/)?$/.exec(location.pathname);
const bagKey='sunora.checkout.v1';
function saveSelection(reference) {
 try {
  if (!cart) {sessionStorage.removeItem(bagKey);return}
  const {id,qty,gift}=cart;
  sessionStorage.setItem(bagKey,JSON.stringify({id,qty,gift,ar,reference,at:Date.now()}));
 } catch (_) { /* Private browsing may disable storage. */ }
}
function lastSelection(){
 try {
  const saved=JSON.parse(sessionStorage.getItem(bagKey));
  if(!saved)return null;
  const age=Date.now()-saved.at;
  if(!Number.isFinite(age)||age<0||age>30*60*1000||
     !Number.isInteger(saved.id)||!data[saved.id]||!Number.isInteger(saved.qty)||saved.qty<1||saved.qty>10||
     !Number.isInteger(saved.gift)||saved.gift< -1||saved.gift>=gifts.length||
     typeof saved.ar!=='boolean'||(saved.reference!==undefined&&
       (typeof saved.reference!=='string'||!/^TEST-\d{13}-\d{6}$/.test(saved.reference)))) {
   sessionStorage.removeItem(bagKey);return null
  }
  return saved;
 }catch(_){return null}
}
function showPaymentReturn(kind,saved){
 const query=new URLSearchParams(location.search);
 const chosen=query.get('lang');
 ar=chosen==='ar'||(chosen!=='en'&&(saved?saved.ar:navigator.language.startsWith('ar')));
 const lang=ar?'ar':'en',home='/?lang='+lang;
 // Don't echo, persist or take payment status from provider query parameters.
 const demoSuccess=kind==='success'&&saved?.reference&&location.hash==='#demo';
 const demoHash=demoSuccess?'#demo':'';
 const clean=location.pathname+(['en','ar'].includes(chosen)?'?lang='+lang:'')+demoHash;
 if(location.search||location.hash)history.replaceState(null,'',clean);
 const messages={
  success:[
   t('Payment confirmation pending','بانتظار تأكيد الدفع'),
   t('Thank you for returning to SUNORA. We haven’t received confirmation of payment. Please don’t pay again while you check the transaction.','شكرًا لعودتكِ إلى سونورا. لم نتلقَّ تأكيد الدفع بعد. يُرجى عدم تكرار الدفع أثناء التحقق من العملية.'),
   'M12 7v5l3 2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0'
  ],
  failed:[
   t('Payment not completed','لم يكتمل الدفع'),
   t('We couldn’t confirm this payment. If a charge appears in your banking app, check its status before trying again.','تعذّر تأكيد الدفع. إذا ظهر خصم في تطبيق البنك، تحققي من حالة العملية قبل إعادة المحاولة.'),
   'M12 7v6m0 4v-.2M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0'
  ],
  back:[
   t('Back to SUNORA','عودًا إلى سونورا'),
   saved?t('Your selection is still in your bag. Review the items or continue shopping whenever you’re ready.','لا تزال اختياراتكِ في الحقيبة. راجعي المنتجات أو تابعي التسوّق متى شئتِ.'):
         t('You’ve left checkout. Browse our sun care collection to start a new bag.','غادرتِ صفحة الدفع. تصفّحي مجموعة واقيات الشمس لاختيار منتجاتكِ.'),
   paths.bag
  ]
 };
 const [title,copy,shape]=demoSuccess?[
  t('Test payment successful','نجحت تجربة الدفع'),
  t('Your checkout test is complete. No money was taken and no order will be shipped.','اكتملت تجربة الدفع. لم يُخصم أي مبلغ ولن يُشحن أي طلب.'),
  'M7 12l3 3 7-7M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0'
 ]:messages[kind];
 document.documentElement.lang=lang;document.documentElement.dir=ar?'rtl':'ltr';
 document.title=title+' · SUNORA';
 document.body.className='return-screen';
 const product=saved&&data[saved.id];
 const summary=product?`<div class="return-item">
   <img src="/${pic(product.card)}" alt="">
   <div><bdi>${product.brand}</bdi><strong><bdi>${product.name} × ${saved.qty}</bdi></strong>
   <small>${giftName(saved.gift)}</small></div>
   <strong>${money(price(product,saved.qty))}</strong>
  </div>`:'';
 const canResume=saved&&kind!=='success';
 root.innerHTML=`<header><a href="${home}" dir="ltr" class="logo">SUNORA</a>
  <a class="lang" lang="${ar?'en':'ar'}" href="/order/${kind}?lang=${ar?'en':'ar'}${demoHash}">${svg('globe',17)}${t('العربية','English')}</a></header>
  <main class="return-view" aria-labelledby="return-title">
   <div class="return-photo"><img src="/img/arch-mobile.webp" alt=""></div>
   <div class="return-copy">
    <div class="return-label"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${shape}"/></svg>
    ${t('Checkout preview','معاينة إتمام الطلب')}</div>
    <h1 id="return-title">${title}</h1>
    <p>${copy}</p>
    ${summary}
    <p class="return-info">${saved?.reference?t('Test reference','رقم التجربة')+' <bdi>'+saved.reference+'</bdi><br>':''}${demoSuccess?'':t('Demo only. SUNORA does not take payments or place orders in this preview.','هذه معاينة تجريبية فقط. لا تستقبل سونورا مدفوعات أو طلبات في هذه النسخة.')}</p>
    <a class="primary" href="${home+(canResume?'#bag':kind==='success'?'':'#shop')}">${canResume?t('Return to bag','العودة إلى الحقيبة'):kind==='success'?t('Back to SUNORA','العودة إلى سونورا'):t('Shop sun care','تسوّقي واقيات الشمس')}</a>
    ${canResume?`<a class="line" href="${home}#shop">${t('Continue shopping','متابعة التسوّق')}</a>`:''}
   </div>
  </main>`;
}
function startStore(){
 const saved=lastSelection();
 if(returnPage)return showPaymentReturn(returnPage[1],saved);
 if(saved) {
  cart={id:saved.id,qty:saved.qty,gift:saved.gift};
  gift=saved.gift;
 }
 readURL();
 if(location.hash==='#bag'){
  history.replaceState(null,'',location.pathname+location.search);
  bag();
 }
}
startStore();
