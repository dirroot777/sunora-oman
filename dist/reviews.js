const origins=["https://nl.beautyofjoseon.com/products/relief-sun-rice-probiotics-spf50-pa-uk?variant=52419610673524","https://nl.beautyofjoseon.com/products/relief-sun-aqua-fresh-rice-b5-spf50-pa-uk","https://www.skin1004.com/products/hyalu-cica-water-fit-sun-serum-spf50-pa?country=GB"];
const stars=n=>`<span role="img" aria-label="${n} / 5" dir="ltr" class="stars"><span style="width:${n*20}%">★★★★★</span>★★★★★</span>`;
const count=n=>n.toLocaleString('en-US');
const safe=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const reviewCache={};
let ri,rows=[],subset=[],page=0,mode='photo',rating=0,order='recent',query='',activeReview=0,photoIndex=0;
const per=8;
const reviewPhoto=k=>'feedback/'+k+'.webp';
function reviewLink(i,mini=false){
 const r=reviewStats[i];
 return `<button class="score" data-act="reviews${i}">${stars(r.rating)} <span><bdi dir="ltr">${r.rating}/5</bdi> · ${count(r.count)} ${t('reviews','مراجعة')}</span> <bdi>${data[i].brand}</bdi></button>${mini?`<button class="miniroll" data-act="reviews${i}" aria-label="${t('View review photos','عرض صور المراجعات')}">${r.thumb.slice(0,4).map(k=>`<img loading="lazy" src="${reviewPhoto(k)}" alt="">`).join('')}<span>+${r.images-4}</span></button>`:''}`
}
async function openFeed(i,filter='photo'){
 const ready=mountFeed(i,filter);
 history.replaceState(null,'',location.pathname+location.search+'#reviews');
 await ready;
 if(ri===i&&location.hash==='#reviews')$('#reviews').scrollIntoView({behavior:'instant'})
}
function dateText(s){return new Date(s+'T12:00:00Z').toLocaleDateString(ar?'ar-OM':'en-GB',{day:'numeric',month:'short',year:'numeric'})}
function author(r){return r[2]?safe(r[2]):t('Anonymous','مجهول')}
async function mountFeed(i,filter='photo'){
 ri=i;mode=filter;rating=0;order='recent';query='';page=0;
 const el=$('#reviews'),stats=reviewStats[i],p=data[i];
 el.innerHTML=`<h2>${t('Product reviews','مراجعات المنتج')}</h2><p>${t('Loading reviews…','جارٍ تحميل المراجعات…')}</p>`;
 let list;
 try{
 list=reviewCache[i] ||= await fetch('feedback/'+i+'.json').then(r=>r.json());
 }catch(e){el.innerHTML=`<button class="line" data-act="retry">${t('Reload reviews','إعادة تحميل المراجعات')}</button>`;return}
 if(!el.isConnected||ri!==i)return;
 rows=list;
 const r5=rows.filter(v=>v[0]>=4).length;
 el.innerHTML=`<h2>${t('Product reviews','مراجعات المنتج')} · <bdi>${p.name}</bdi></h2>
 <div class="tabs">${data.map((v,j)=>`<button data-act="reviews${j}" aria-pressed="${i===j}">${v.name}</button>`).join('')}</div>
 <p class="source">${t('Originally published on','نُشرت أصلاً على')} <a class="line" href="${origins[i]}" target="_blank" rel="noopener noreferrer"><bdi>${p.brand}</bdi></a> · ${t('All sizes and packs. Reviews refer to the product, not SUNORA orders.','جميع الأحجام والعبوات. المراجعات تخصّ المنتج ولا توثّق طلبات من سونورا.')} <button class="line" data-act="policy5">${t('How we show reviews','منهجية عرض المراجعات')}</button></p>
 ${id!==i?`<button class="outline choose" data-act="select${i}">${t('Shop','اختاري')} ${p.name} · ${money(price(p))}</button>`:''}
 <div class="topfeed"><div><div class="overall"><strong>${stats.rating}</strong> ${stars(stats.rating)} <span>${count(stats.count)} ${t('reviews','مراجعة')}</span></div>
 ${[5,4,3,2,1].map(n=>{const hits=rows.filter(x=>x[0]===n).length;return `<button class="hist" data-rating="${n}" aria-pressed="false"><span>${n} ★</span><span class="meter"><i style="width:${100*hits/rows.length}%"></i></span><span>${count(hits)}</span></button>`}).join('')}</div>
 <div class="reviewWall"><div><strong>${Math.round(100*r5/rows.length)}%</strong> ${t('rated this SPF four or five stars','قيّموا هذا الواقي بأربع أو خمس نجوم')}</div>
 <div class="strip">${rows.map((r,j)=>r[5].length?j:-1).filter(j=>j>=0).slice(0,7).map((j,k)=>`<button data-image="${j},0" aria-label="${t('Review photo','صورة مراجعة')} ${k+1}"><img loading="lazy" src="${reviewPhoto(rows[j][5][0])}" alt="">${k===6?`<span>+${stats.images-7}</span>`:''}</button>`).join('')}</div>
 <small>${count(stats.images)} ${t('photos from','صورة من')} ${count(stats.photos)} ${t('reviews','مراجعة')}</small></div></div>
 <div class="source">${stats.incentives?count(stats.incentives)+' '+t('reviews marked as incentivized by the brand.','مراجعة تميّزها العلامة التجارية بأنها مقابل حافز.'):t('Incentive details were not provided by the brand.','لم تقدّم العلامة التجارية بيانات عن الحوافز.')} ${t('Updated 18 Dec 2026.','تحديث ١٨ ديسمبر ٢٠٢٦.')}</div>
 ${market(i)}
 <div class="feedtools">
 <button data-filter="photo" aria-pressed="true">${svg('camera',18)} ${t('With photos','بالصور')} (${stats.photos})</button>
 <button data-filter="all" aria-pressed="false">${t('All reviews','كل المراجعات')} (${count(stats.count)})</button>
 ${stats.video?`<button data-filter="video">${t('Video','فيديو')} (${stats.video})</button>`:''}
 ${rows.some(inArabic)?`<button data-filter="arabic">العربية (${rows.filter(inArabic).length})</button>`:''}
 <input id="findReview" type="search" aria-label="${t('Search reviews','بحث في المراجعات')}" placeholder="${t('Search reviews','بحث في المراجعات')}">
 <select id="sortReview" aria-label="${t('Sort reviews','ترتيب المراجعات')}"><option value="recent">${t('Newest first','الأحدث')}</option><option value="low">${t('Lowest rating','الأقل تقييماً')}</option><option value="high">${t('Highest rating','الأعلى تقييماً')}</option><option value="old">${t('Oldest first','الأقدم')}</option></select></div>
 <div id="feedstatus" aria-live="polite"></div><div id="reviewlist"></div><div id="pager"></div>`;
 $('#findReview').oninput=e=>{query=e.target.value.trim().toLowerCase();filterReviews()};
 $('#sortReview').onchange=e=>{order=e.target.value;filterReviews()};
 filterReviews()
}
function inArabic(r){return /[ء-ي]/.test(r[3]+r[4])}
function filterReviews(){
 page=0;
 document.querySelectorAll('[data-rating]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.rating===rating));
 document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.filter===mode));
 subset=rows.map((_,j)=>j).filter(j=>{const r=rows[j];return (!rating||rating===r[0])&&(mode==='all'||(mode==='photo'&&r[5].length)||(mode==='video'&&r[9].length)||(mode==='arabic'&&inArabic(r)))&&(!query||(r[3]+' '+r[4]).toLowerCase().includes(query))});
 if(order==='old')subset.reverse();
 if(order==='low'||order==='high')subset.sort((a,b)=>(rows[a][0]-rows[b][0])*(order==='low'?1:-1));
 feedPage()
}
function feedPage(){
 const start=page*per,stop=Math.min(start+per,subset.length),pages=Math.ceil(subset.length/per);
 $('#feedstatus').innerHTML=`${subset.length?`<bdi>${count(start+1)}–${count(stop)} / ${count(subset.length)}</bdi>`:t('No matching reviews','لا توجد مراجعات مطابقة')} ${rating?` · ${rating} ★`:''} ${rating||query||!subset.length?`<button class="line" data-reset>${t('Clear filters','إلغاء الفلاتر')}</button>`:''}`;
 $('#reviewlist').innerHTML=subset.slice(start,stop).map(j=>{
 const r=rows[j];
 return `<article class="entry"><div class="identity"><bdi>${author(r)}</bdi>${r[8]?`<small class="verified">${svg('check',14)}${t('Verified by brand','موثّق لدى العلامة')}</small>`:''}<div><img src="${pic(data[ri].card)}" loading="lazy" alt=""><span><bdi>${data[ri].name} ${safe(r[6])}</bdi><br>${data[ri].brand}</span></div>${r[7]?`<small>${t('Incentivized review','مراجعة مقابل حافز')}</small>`:''}</div>
 <div class="entrybody"><div>${stars(r[0])}<time>${dateText(r[1])}</time></div>${r[6]?`<small class="variant">${safe(r[6])}</small>`: ''}<strong dir="auto">${safe(r[3])}</strong><p dir="auto">${safe(r[4])}</p>
 ${r[9].length?`<div class="clips">${r[9].map(key=>`<video controls muted playsinline preload="none" src="feedback/${key}.mp4" poster="feedback/${key}.webp" aria-label="${t('Silent video from review','فيديو صامت من المراجعة')}"></video>`).join('')}</div>`:''}
 <div class="shots">${r[5].map((k,l)=>`<button data-image="${j},${l}" aria-label="${t('Enlarge photo','تكبير الصورة')} ${l+1}"><img loading="lazy" src="${reviewPhoto(k)}" alt=""></button>`).join('')}</div></div></article>`
 }).join('');
 const numbers=[...new Set([0,page-1,page,page+1,pages-1])].filter(n=>n>=0&&n<pages).sort((a,b)=>a-b);
 $('#pager').innerHTML=pages<=1?'':`<button data-page="${page-1}" ${!page?'disabled':''}>${t('Prev','السابق')}</button>${numbers.map((n,j)=>(j&&numbers[j-1]+1<n?'…':'')+`<button data-page="${n}" aria-current="${page===n?'page':'false'}">${n+1}</button>`).join('')}<button data-page="${page+1}" ${page+1>=pages?'disabled':''}>${t('Next','التالي')}</button>`
}
function lightbox(j,l){
 activeReview=j;photoIndex=l;
 const r=rows[j],box=$('#viewer');
 box.setAttribute('aria-label',t('Review photo','صورة المراجعة'));box.innerHTML=`<div class="viewhead"><span><bdi>${data[ri].name}</bdi> · ${author(r)}</span><button aria-label="${t('Close','إغلاق')}" data-exit>${svg('close')}</button></div><img class="viewimage" src="${reviewPhoto(r[5][l])}" alt="${t('Review photo','صورة مراجعة')}">
 <div class="controlbar" dir="ltr"><button data-move="-1" aria-label="${t('Previous photo','الصورة السابقة')}">${svg('prev')}</button><span>${stars(r[0])} · ${dateText(r[1])}</span><button data-move="1" aria-label="${t('Next photo','الصورة التالية')}">${svg('next')}</button></div>
 <p dir="auto">${safe(r[4])}</p><small>${data[ri].brand} ${r[7]?t(' · Incentivized review',' · مراجعة مقابل حافز'):''}</small>`;
 if(!box.open)box.showModal();
 box.scrollTop=0;box.querySelector('[data-exit]').focus({preventScroll:true})
}
function movePhoto(d){
 let j=activeReview,l=photoIndex+d;
 if(l>=rows[j][5].length||l<0){
 do {j=(j+d+rows.length)%rows.length} while(!rows[j][5].length);
 l=d>0?0:rows[j][5].length-1
 }
 lightbox(j,l)
}
document.addEventListener('keydown',e=>{if($('#viewer').open&&['ArrowLeft','ArrowRight'].includes(e.key))movePhoto(e.key==='ArrowLeft'?-1:1)});
document.addEventListener('click',e=>{
 if(e.target===$('#viewer')||e.target.closest('[data-exit]'))return $('#viewer').close();
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.image)return lightbox(...d.image.split(',').map(Number));
 if(d.move)return movePhoto(+d.move);
 if(d.filter){mode=d.filter;rating=0;query='';$('#findReview').value='';filterReviews()}
 if(d.rating){rating=rating===+d.rating?0:+d.rating;mode='all';filterReviews()}
 if('reset' in d){rating=0;mode='all';query='';$('#findReview').value='';filterReviews()}
 if('page' in d){page=+d.page;feedPage();$('.feedtools').scrollIntoView({behavior:'instant'})}
});
