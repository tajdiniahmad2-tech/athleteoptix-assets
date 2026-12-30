(function(){var d=document,r=d.querySelector('.sa');if(!r||r.dataset.ready)return;r.dataset.ready=1;
var b=d.currentScript.src.replace(/page[.]js.*$/,''),s=d.createElement('script');s.type='application/ld+json';s.text=JSON.stringify({"@context": "https://schema.org", "@graph": [{"@type": "Product", "@id": "https://athleteoptix.com/fa-splice#product", "name": "عینک آفتابی Splice", "description": "عینک آفتابی غیرهوشمند Splice با طراحی ورزشی، فریم منحنی جمع‌وجور و دو لنز مجزا در چهار ترکیب رنگ.", "url": "https://athleteoptix.com/fa-splice", "category": "عینک آفتابی", "image": ["%BASE%black-smoke.webp", "%BASE%gun-blue.webp", "%BASE%black-fire.webp", "%BASE%gun-fire.webp"]}, {"@type": "FAQPage", "inLanguage": "fa", "mainEntity": [{"@type": "Question", "name": "آیا Splice برای صورت‌های کوچک مناسب است؟", "acceptedAnswer": {"@type": "Answer", "text": "طبق توضیح تأمین‌کننده، این مدل برای صورت‌های کوچک تا متوسط پیشنهاد شده است."}}, {"@type": "Question", "name": "آیا برای پیاده‌روی روزمره مناسب است؟", "acceptedAnswer": {"@type": "Answer", "text": "این مدل طراحی اسپرت و جمع‌وجوری دارد و می‌توان آن را برای پیاده‌روی و استایل روزمره بررسی کرد."}}, {"@type": "Question", "name": "آیا برای کوهنوردی مناسب است؟", "acceptedAnswer": {"@type": "Answer", "text": "برای طبیعت‌گردی و مسیرهای سبک کوهپایه‌ای قابل بررسی است. برای کوهنوردی در ارتفاعات، برف و نور شدید، مشخصات حفاظتی لنز باید تأیید شود."}}, {"@type": "Question", "name": "چگونه قیمت و موجودی را دریافت کنم؟", "acceptedAnswer": {"@type": "Answer", "text": "فرم درخواست خرید را تکمیل کنید تا همکاران AthleteOptix با شما تماس بگیرند."}}]}]}).split('%BASE%').join(b);d.head.appendChild(s);
r.insertAdjacentHTML('beforeend','<dialog aria-label="تصویر بزرگ محصول"><div class="zv"><img src="data:," alt=""></div><div class="zb"><button type="button" data-n="-1">قبلی</button><button type="button" data-n="0">بستن</button><button type="button" data-n="1">بعدی</button></div></dialog>');
function $$(s){return [].slice.call(r.querySelectorAll(s))}
/* Events stay in dataLayer; nothing is sent anywhere until the owner adds an analytics tag. No personal data. */
function ev(n,x){window.dataLayer=window.dataLayer||[];window.dataLayer.push(Object.assign({event:n,product:'splice'},x||{}))}
/* This page has no English version: remove the language alternates the site code adds. */
function alt(){d.querySelectorAll('link[rel=alternate][hreflang]').forEach(function(x){x.remove()})}alt();new MutationObserver(alt).observe(d.head,{childList:true});
var Q=new URLSearchParams(location.search),started=false;
function form(){var b=r.querySelector('.fm'),id=b.dataset.form;if(!id||b.querySelector('iframe'))return;
var q=new URLSearchParams({product_name:'Splice',glasses_model:'Splice',product_sku:'SPLICE',page_language:'Persian',lead_page_source:'Persian Product Landing Page',phone:'+98',source_url:location.origin+location.pathname}),u=[];
Q.forEach(function(v,n){if(/^utm_[a-z]+$/.test(n)){q.set(n,v);u.push(n+'='+v)}});if(u.length)q.set('utm_parameters',u.join(' & '));
var f=d.createElement('iframe');f.id='inline-'+id;f.title='فرم درخواست خرید Splice';f.src='https://api.leadconnectorhq.com/widget/form/'+id+'?'+q.toString();b.appendChild(f);
/* The form host refuses some countries. The form reports when it has opened; without that report, say so instead of showing an empty box. */
var ok=false;function m(e){if(e.source===f.contentWindow&&e.origin==='https://api.leadconnectorhq.com'){ok=true;removeEventListener('message',m);var x=b.querySelector('.nf');if(x){x.remove();f.hidden=false}}}addEventListener('message',m);
setTimeout(function(){if(ok||b.querySelector('.nf'))return;f.hidden=true;b.insertAdjacentHTML('beforeend','<div class="nf" role="status"><b>فرم روی این اینترنت باز نشد</b><p>ممکن است اتصال ضعیف باشد یا سرویس فرم از این شبکه در دسترس نباشد.</p><button type="button">دوباره تلاش کن</button></div>');b.querySelector('.nf button').onclick=function(){removeEventListener('message',m);b.textContent='';form()};ev('form_unavailable')},9000)}
var g=r.querySelector('.gl'),th=$$('.th [data-i]'),dl=r.querySelector('dialog'),zv=dl.querySelector('.zv'),zi=zv.querySelector('img'),im=$$('.gz img'),n=0;
function show(k){n=(k+im.length)%im.length;zi.src=im[n].currentSrc||im[n].src;zi.alt=im[n].alt;zv.classList.remove('big')}
r.addEventListener('click',function(e){var a=e.target.closest('[data-cta]'),t=e.target.closest('[data-i]'),z=e.target.closest('[data-z]'),b=e.target.closest('[data-n]');
if(a)ev('cta_clicked',{placement:a.dataset.cta});
if(t)g.scrollTo({left:g.children[+t.dataset.i].offsetLeft-g.children[0].offsetLeft,behavior:'smooth'});
if(z&&dl.showModal){show(+z.dataset.z);dl.showModal();ev('gallery_zoom')}
if(b){if(b.dataset.n==='0')dl.close();else show(n+ +b.dataset.n)}
if(e.target===zi){zv.classList.toggle('big');if(zv.classList.contains('big')){zv.scrollTop=(zv.scrollHeight-zv.clientHeight)/2;zv.scrollLeft=-(zv.scrollWidth-zv.clientWidth)/2}}});
g.addEventListener('scroll',function(){var k=Math.round(Math.abs(g.scrollLeft)/(g.clientWidth||1));th.forEach(function(x,i){x.setAttribute('aria-pressed',i===k);if(i===k)r.querySelector('.shade').innerHTML=x.dataset.l})},{passive:true});
ev('product_view');
addEventListener('blur',function(){setTimeout(function(){var a=d.activeElement;if(!started&&a&&a.closest&&a.closest('.fm')){started=true;try{sessionStorage.setItem('splice_form','1')}catch(e){}ev('form_started')}},0)});
var fs=d.getElementById('inquiry'),h1=r.querySelector('[data-cta=hero]'),st=r.querySelector('.sticky'),seen=new Map();
if('IntersectionObserver' in window){new IntersectionObserver(function(l,o){if(l[0].isIntersecting){form();o.disconnect()}},{rootMargin:'900px'}).observe(fs);
var io=new IntersectionObserver(function(l){l.forEach(function(x){seen.set(x.target,x.isIntersecting)});st.hidden=!!(seen.get(fs)||seen.get(h1))});io.observe(fs);io.observe(h1)}else form();
})();
(function(){/* Weak connections: an image that failed is asked for again, up to four times. */
function go(i){var n=+(i.dataset.r||0);if(n>3||!/^http/.test(i.src))return;i.dataset.r=n+1;setTimeout(function(){var q=function(u){return u.split('?')[0]+'?r='+(n+1)},p=i.parentNode,s=p.tagName==='PICTURE'&&p.querySelector('source');if(s)s.srcset=q(s.srcset);i.src=q(i.src)},1500*(n+1))}
document.addEventListener('error',function(e){if(e.target.tagName==='IMG'&&e.target.closest('.ao,.bx'))go(e.target)},true);
document.querySelectorAll('.ao img,.bx img').forEach(function(i){if(i.complete&&!i.naturalWidth&&i.currentSrc)go(i)})})();
