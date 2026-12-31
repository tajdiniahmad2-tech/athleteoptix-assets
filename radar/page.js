(function(){var d=document,r=d.querySelector('.rp');if(!r)return;
function $$(s){return [].slice.call(r.querySelectorAll(s))}
/* Events stay in dataLayer; nothing is sent anywhere until the owner adds an analytics tag. No personal data. */
function ev(n,x){window.dataLayer=window.dataLayer||[];window.dataLayer.push(Object.assign({event:n,product:'radar-plate'},x||{}))}
/* This page has no English version: remove the language alternates the site code adds. */
function alt(){d.querySelectorAll('link[rel=alternate][hreflang]').forEach(function(x){x.remove()})}alt();new MutationObserver(alt).observe(d.head,{childList:true});
var Q=new URLSearchParams(location.search),started=false;
function form(){var b=r.querySelector('.fm'),id=b.dataset.form;if(!id||b.querySelector('iframe'))return;
var q=new URLSearchParams({product_name:'Radar Plate',glasses_model:'Radar Plate',product_sku:'RADAR-PLATE',selected_color:'Black / Smoke',page_language:'Persian',lead_page_source:'Product Landing Page',phone:'+98',source_url:location.origin+location.pathname}),u=[];
Q.forEach(function(v,n){if(/^utm_[a-z]+$/.test(n)){q.set(n,v);u.push(n+'='+v)}});if(u.length)q.set('utm_parameters',u.join(' & '));
var f=d.createElement('iframe');f.id='inline-'+id;f.title='فرم درخواست تماس Radar Plate';f.src='https://api.leadconnectorhq.com/widget/form/'+id+'?'+q.toString();b.appendChild(f)}
var g=r.querySelector('.gl'),th=$$('.th [data-i]'),dl=r.querySelector('dialog'),zv=dl.querySelector('.zv'),zi=zv.querySelector('img'),im=$$('.gz img'),n=0;
function show(k){n=(k+im.length)%im.length;zi.src=im[n].currentSrc||im[n].src;zi.alt=im[n].alt;zv.classList.remove('big')}
r.addEventListener('click',function(e){var a=e.target.closest('[data-cta]'),t=e.target.closest('[data-i]'),z=e.target.closest('[data-z]'),b=e.target.closest('[data-n]');
if(a)ev('cta_clicked',{placement:a.dataset.cta});
if(t)g.children[+t.dataset.i].scrollIntoView({block:'nearest',inline:'start',behavior:'smooth'});
if(z&&dl.showModal){show(+z.dataset.z);dl.showModal();ev('gallery_zoom')}
if(b){if(b.dataset.n==='0')dl.close();else show(n+ +b.dataset.n)}
if(e.target===zi){zv.classList.toggle('big');if(zv.classList.contains('big')){zv.scrollTop=(zv.scrollHeight-zv.clientHeight)/2;zv.scrollLeft=-(zv.scrollWidth-zv.clientWidth)/2}}});
g.addEventListener('scroll',function(){var k=Math.round(Math.abs(g.scrollLeft)/(g.clientWidth||1));th.forEach(function(x,i){x.setAttribute('aria-pressed',i===k)})},{passive:true});
ev('product_view');
/* Thumbnails reuse the gallery images, so each embedded image is in the page only once. */
th.forEach(function(t,i){t.querySelector('img').src=im[i].currentSrc||im[i].src});
addEventListener('blur',function(){setTimeout(function(){var a=d.activeElement;if(!started&&a&&a.closest&&a.closest('.fm')){started=true;try{sessionStorage.setItem('rp_form','1')}catch(e){}ev('form_started')}},0)});
var fs=d.getElementById('inquiry'),h1=r.querySelector('[data-cta=hero]'),st=r.querySelector('.sticky'),seen=new Map();
if('IntersectionObserver' in window){new IntersectionObserver(function(l,o){if(l[0].isIntersecting){form();o.disconnect()}},{rootMargin:'900px'}).observe(fs);
var io=new IntersectionObserver(function(l){l.forEach(function(x){seen.set(x.target,x.isIntersecting)});st.hidden=!!(seen.get(fs)||seen.get(h1))});io.observe(fs);io.observe(h1)}else form();
})();
(function(){/* Weak connections: an image that failed is asked for again, up to four times. */
function go(i){var n=+(i.dataset.r||0);if(n>3||!/^http/.test(i.src))return;i.dataset.r=n+1;setTimeout(function(){var q=function(u){return u.split('?')[0]+'?r='+(n+1)},p=i.parentNode,s=p.tagName==='PICTURE'&&p.querySelector('source');if(s)s.srcset=q(s.srcset);i.src=q(i.src)},1500*(n+1))}
document.addEventListener('error',function(e){if(e.target.tagName==='IMG'&&e.target.closest('.ao,.bx'))go(e.target)},true);
document.querySelectorAll('.ao img,.bx img').forEach(function(i){if(i.complete&&!i.naturalWidth&&i.currentSrc)go(i)})})();
