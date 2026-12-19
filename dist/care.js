const clips = ['Relief-Sun','Aqua-Fresh','Hyalu-Cica'];
const clipFile=i=>'img/SUNORA-'+clips[i]+'-AR';
const clipTitle=i=>i===2?t('Photo review','مراجعة بالصور'):t('Video review','مراجعة بالفيديو');
const watchIcon='<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><circle fill="#fff" cx="14" cy="14" r="14"/><path fill="#191714" d="M11 8.5v11L20 14Z"/></svg>';
const external=(url,label)=>`<a class="line" href="${url}" target="_blank" rel="noreferrer">${label} ↗</a>`;
function story(i){
 const p=data[i],file=clipFile(i);
 show(clipTitle(i),`<div class="film"><video controls playsinline autoplay preload="metadata" poster="${file}.webp" src="${file}.mp4" aria-label="${p.name}"></video></div>
 <p class="fine">${t('SUNORA edit with Arabic captions. Source','مونتاج سونورا بترجمة عربية. المصدر')} · ${external(origins[i],p.brand)} · ${['23.02.2026','04.12.2026','20.12.2024'][i]}</p>
 <p>${[t('The reviewer describes a gentle, very light texture that absorbs quickly.','يصف التقييم قوامًا لطيفًا وخفيفًا جدًا تمتصّه البشرة بسرعة.'),t('The reviewer with combination skin calls this her favourite sunscreen from Beauty of Joseon.','تصف صاحبة البشرة المختلطة هذا الواقي بأنه المفضّل لديها من بيوتي أوف جوسون.'),t('A photo review of the 50 ml serum. The reviewer liked the lotion texture and non-sticky finish.','مراجعة مصوّرة لسيروم ٥٠ مل. أعجب صاحب المراجعة بقوام اللوشن والملمس غير اللزج.')][i]}</p>
 <button class="primary" data-act="${id===i?'buy':'select'+i}">${id===i?buyLabel(p,qty):t('View product','عرض المنتج')+' · '+p.name}</button>
 <button class="line more" data-act="reviews${i}">${t('Read product reviews','اقرئي مراجعات المنتج')}</button>`);
}
function reel(i){
 return `<button class="preview" data-act="watch${i}"><div><img src="${clipFile(i)}.webp" loading="lazy" alt="">${watchIcon}<small>0:12</small></div><bdi>${data[i].name}</bdi><span>${clipTitle(i)}</span></button>`
}
function market(i){
 if(i===2)return '';
 const link=i?'https://www.trendyol.sa/beauty-of-joseon/relief-sun-aqua-fresh-rice-b5-spf-50-pa-50-ml-p-856992229/reviews?boutiqueId=61&merchantId=1250754':'https://www.trendyol.sa/en/beauty-of-joseon/beauty-of-joseon-rice-probiotic-sunscreen-cream-50ml-p-267748711/reviews?boutiqueId=61&merchantId=1250754';
 return `<details class="market"><summary>${t('More photo reviews from Saudi Arabia','مراجعات مصوّرة من السعودية')} · Trendyol ${svg('plus',18)}</summary>
 <p>${t('Separate from the brand rating above. Select “Local reviews” and “Reviews with images” on Trendyol Saudi Arabia to see these photos.','لا تدخل هذه المراجعات في تقييم العلامة التجارية. اختاري «التعليقات المحلية» و«تعليقات مع صور» في ترينديول السعودية لرؤية الصور.')}</p>
 ${(i?[
 ['14.04.2025','Beauty World - Saudi','One reviewer liked the cream.','أعجب أحد المشترين بالكريم.'],
 ['16.11.2025','Yoreta Out let','A buyer reported that the package arrived open.','ذكر أحد المشترين أن العبوة وصلت مفتوحة.']
 ]:[
 ['26.04.2025','hey glow','A first-time buyer found the texture neither sticky nor greasy.','عند التجربة الأولى، بدا القوام خفيفًا من دون لزوجة أو إحساس دهني.'],
 ['20.03.2025','hey glow','The reviewer liked the hydration on their third use.','أعجب صاحب التقييم بالترطيب عند الاستخدام للمرة الثالثة.']
 ]).map(([date,seller,e,a])=>`<p>${t(e,a)} <small>${t('Summary','ملخّص')} · <bdi>${seller} · ${date}</bdi></small></p>`).join('')}
 ${external(link,t('View photos on Trendyol','شاهدي الصور على ترينديول'))}</details>`;
}
function policies(){
 return [
 [t('Seller & registration','بيانات البائع والتسجيل'),`<p>${t('SUNORA is a preview of a Korean sun care store for Oman. Seller details are pending verification.','سونورا معاينة لمتجر عناية كورية في عُمان. بيانات البائع بانتظار التحقق.')}</p>
 <dl><dt>${t('Registered seller','الاسم التجاري المسجّل')}</dt><dd>${t('SUNORA · example name','سونورا · اسم توضيحي')}</dd>
 <dt>${t('Commercial registration','رقم السجل التجاري')}</dt><dd>CR · ————</dd>
 <dt>${t('E-commerce licence','ترخيص التجارة الإلكترونية')}</dt><dd>${t('Pending documentation','بانتظار المستندات')}</dd>
 <dt>${t('Business address','عنوان النشاط')}</dt><dd>${t('Muscat, Oman · example','مسقط، عُمان · مثال')}</dd></dl>
 <p>${external('https://maroof.om/',t('Explore the Maroof Oman store directory','تصفّحي دليل متاجر معروف عُمان'))}</p>
 <p>${t('A SUNORA listing has not been verified.','لم يُتحقق من وجود سونورا في الدليل.')}</p>
 <p>${t('Registration and licence numbers will link to the corresponding official records once supplied.','ستُربط أرقام السجل والترخيص بالسجلات الرسمية عند توافرها.')}</p>`],
 [t('Delivery in Oman','التوصيل داخل عُمان'),`<h3>${t('Free standard delivery','توصيل عادي مجاني')}</h3><p>${t('In this example, first orders ship free. Allow 1–2 business days for Muscat and 2–4 for other governorates after confirmation. The courier sends a tracking link by SMS.','في هذا المثال، التوصيل مجاني للطلب الأول. يستغرق التوصيل من يوم إلى يومي عمل في مسقط ومن يومين إلى أربعة في باقي المحافظات بعد التأكيد. تصلكِ رسالة نصية برابط التتبّع.')}</p><p>${terms()}</p>`],
 [t('Returns & refunds','الإرجاع واسترداد المبلغ'),`<h3>${t('Changed your mind?','غيّرتِ رأيكِ؟')}</h3><p>${t('Example policy for unopened skincare. Contact support within 14 days of delivery with the order number. Keep the seal and packaging intact. Support confirms any return shipping cost before collection.','مثال لسياسة إرجاع مستحضرات العناية غير المفتوحة. تواصلي مع الدعم خلال ١٤ يومًا من الاستلام مع رقم الطلب. حافظي على الختم والغلاف. يؤكّد الدعم أي تكلفة للإرجاع قبل الاستلام.')}</p>
 <h3>${t('Wrong or damaged item','منتج خاطئ أو تالف')}</h3><p>${t('Send a photo of the item and packaging. In this example, we cover collection and offer a replacement or refund, even if the seal arrived broken. Approved refunds are issued to the original payment method within 5 business days.','أرسلي صورة للمنتج والغلاف. في هذا المثال نتحمّل تكاليف الاستلام ونوفّر الاستبدال أو الاسترداد حتى إذا وصل الختم تالفًا. نعيد المبلغ إلى وسيلة الدفع الأصلية خلال ٥ أيام عمل بعد الموافقة.')}</p>`],
 [t('Contact & support','التواصل والدعم'),`<h3>${t('How can we help?','كيف يمكننا مساعدتكِ؟')}</h3><p>${t('Example support hours in Oman · Sunday to Thursday, 9 am–6 pm. These contact details are placeholders.','مثال لأوقات الدعم بتوقيت عُمان · الأحد إلى الخميس من ٩ صباحًا حتى ٦ مساءً. بيانات التواصل للتوضيح فقط.')}</p>
 <dl><dt>WhatsApp</dt><dd dir="ltr">+968 •••• ••••</dd><dt>${t('Email','البريد الإلكتروني')}</dt><dd>care@sunora.example</dd></dl>
 <label for="draft">${t('Prepare a product question','حضّري سؤالًا عن المنتج')}</label>
 <textarea id="draft" rows="4" maxlength="400">${t('Hello, is','مرحبًا، هل يتوفر')} ${product().brand} ${product().name} 50 mL ${t('available for delivery in Oman?','للتوصيل داخل عُمان؟')}</textarea><button class="primary" data-act="copy">${t('Copy question','انسخي السؤال')}</button><p aria-live="polite" id="copied"></p><p class="fine">${t('Copy only. No message is sent.','للنسخ فقط. لن تُرسل أي رسالة.')}</p>`],
 [t('Privacy','الخصوصية'),`<p>${t('The SUNORA preview uses the details you enter only to demonstrate checkout in this tab. The form does not send your name, phone or address to a seller. Use the example details only.','تستخدم معاينة سونورا البيانات في علامة التبويب هذه لتجربة إتمام الطلب فقط. لا يرسل النموذج اسمكِ أو هاتفكِ أو عنوانكِ للبائع. استخدمي البيانات التجريبية فقط.')}</p>
 <p>${t('This tab keeps your product, quantity, sample, language and test reference for up to 30 minutes. Billing fields are not saved. Product interactions are recorded in page memory without form fields. No advertising tags are connected. External links open sites with their own privacy policies.','تحتفظ علامة التبويب بالمنتج والكمية والعيّنة واللغة ورقم التجربة لمدة تصل إلى ٣٠ دقيقة. لا تُحفظ بيانات الفوترة. تُسجّل التفاعلات في ذاكرة الصفحة دون حقول النموذج. لا توجد أدوات تتبّع إعلانية متصلة. للروابط الخارجية سياسات خصوصية خاصة بها.')}</p>`],
 [t('About the reviews','عن المراجعات'),`<p>${t('SUNORA compiled these reviews on 18 December 2026 from the brands’ product pages. Each score is the arithmetic mean of all published ratings in the snapshot across pack sizes, rounded to one decimal place. Photo and video filters do not change it.','جمعت سونورا المراجعات من صفحات العلامات التجارية في ١٨ ديسمبر ٢٠٢٦. كل تقييم هو المتوسط الحسابي لجميع التقييمات في العينة بكل الأحجام، مقرّب إلى منزلة عشرية واحدة. لا تغيّره فلاتر الصور والفيديو.')}</p>
 <p>${t('Verification and incentives are labelled when supplied by the brand. Missing information is not proof that no reward was given. Media is selected for relevance and privacy. Review videos in the list play without sound.','نعرض علامات التحقق والحوافز عند توافرها من العلامة التجارية. غياب المعلومات لا ينفي وجود حافز. اخترنا الوسائط وفق الصلة والخصوصية. تُعرض فيديوهات القائمة بلا صوت.')}</p>
 ${data.map((p,i)=>`<p>${external(origins[i],p.brand+' · '+p.name)}</p>`).join('')}`]
 ]
}
function policyOpen(i){
 const [title,content]=policies()[i];
 show(title,`${i<4?`<p class="notice">${t('Store preview · Example only. Sales and support are not live.','معاينة المتجر · مثال توضيحي فقط. البيع والدعم غير مفعّلين.')}</p>`:''}${content}${i<3?`<button class="line" data-act="policy3">${t('Contact support','التواصل مع الدعم')}</button>`:''}`)
}
function policyButton(i){return `<button data-act="policy${i}">${policies()[i][0]}</button>`}
function trust(){return `<div class="trust">${[1,2,3,0].map(i=>policyButton(i)).join('')}</div><p class="previewnote">${t('Store preview · Sample prices and policies. Checkout is a demo.','معاينة المتجر · الأسعار والسياسات توضيحية وإتمام الطلب تجريبي.')}</p>`}
function measure(event,ix=id,n=qty){
 (window.dataLayer ||= []).push({event,sku:data[ix].slug,quantity:n,language:ar?'ar':'en',currency:'OMR',value:price(data[ix],n)/1000,preview:true});
}
