(function(){var d=document,r=d.querySelector('.bx'),K={"teal": {"en": "Turquoise / Lime, Gold Lens"}, "sky": {"en": "Light Blue / Clear, Blue Lens"}, "smoke": {"en": "Smoke Grey / Clear, Brown Lens"}, "blue": {"en": "Cobalt Blue / Grey, Blue Lens"}, "pink": {"en": "Black / Pink, Smoke Lens"}, "none": {"en": "Undecided"} };if(!r)return;
function $$(s){return [].slice.call(r.querySelectorAll(s))}
/* Events stay in dataLayer; nothing is sent anywhere until the owner adds an analytics tag. No personal data. */
function ev(n,x){window.dataLayer=window.dataLayer||[];window.dataLayer.push(Object.assign({event:n,product:'frogskins-hybrid',color:pickd},x||{}))}
/* This page has no English version: remove the language alternates the site code adds. */
function alt(){d.querySelectorAll('link[rel=alternate][hreflang]').forEach(function(x){x.remove()})}alt();new MutationObserver(alt).observe(d.head,{childList:true});
var Q=new URLSearchParams(location.search),near=false,started=false,pickd='none';
/* Optional specs come from the GHL Custom Value frogskins_specs; a row shows only after the owner replaces its "-". */
var raw=r.querySelector('.raw').textContent,sv={};raw.split('|').forEach(function(x){var i=x.indexOf(':');if(i>0)sv[x.slice(0,i).trim()]=x.slice(i+1).trim()});
$$('tr[data-v]').forEach(function(t){var v=sv[t.dataset.v];if(v&&v!=='-'){t.querySelector('td').textContent=v;t.hidden=false} });
function form(){var b=r.querySelector('.fm'),id=b.dataset.form;if(!id||!near)return;
var q=new URLSearchParams();q.set('product_name','Frogskins Hybrid');q.set('product_sku','OO9289');q.set('product_number','06');q.set('selected_color',K[pickd].en);q.set('page_language','Persian');q.set('lead_page_source','Persian Product Landing Page');q.set('phone','+98');q.set('source_url',location.origin+location.pathname);
var u=[];Q.forEach(function(v,n){if(/^utm_[a-z]+$/.test(n)){q.set(n,v);u.push(n+'='+v)} });if(u.length)q.set('utm_parameters',u.join(' & '));
var f=b.querySelector('iframe');if(!f){f=d.createElement('iframe');f.id='inline-'+id;f.title='فرم درخواست خرید Frogskins Hybrid';b.appendChild(f)}
var s='https://api.leadconnectorhq.com/widget/form/'+id+'?'+q.toString();if(f.getAttribute('src')!==s)f.setAttribute('src',s)}
/* The gallery starts on black and pink (the hero colour), but no colour is recorded until the customer picks one. */
function pick(c,user){pickd=c;if(c!=='none')r.dataset.color=c;var g=r.dataset.color;$$('[data-c]').forEach(function(n){n.hidden=n.dataset.c!==g});
$$('.sw input').forEach(function(i){i.checked=i.value===(i.name==='c3'?c:g)});try{sessionStorage.setItem('frogskins_color',c)}catch(e){}form();if(user)ev('color_selected')}
r.addEventListener('change',function(e){if(e.target.matches('.sw input'))pick(e.target.value,true)});
r.addEventListener('click',function(e){var a=e.target.closest('[data-cta]');if(a)ev('cta_clicked',{placement:a.dataset.cta});
/* Clicking the colour that is already shown counts as a choice too. */
var i=e.target.closest('.sw input');if(i&&i.value!==pickd)pick(i.value,true)});
var q0=Q.get('color');pick(q0&&K[q0]?q0:'none');ev('product_view');
addEventListener('blur',function(){setTimeout(function(){var a=d.activeElement;if(!started&&a&&a.closest&&a.closest('.fm')){started=true;ev('form_started')} },0)});
var fs=d.getElementById('inquiry'),h1=r.querySelector('[data-cta=hero]'),st=r.querySelector('.sticky'),seen=new Map();
if('IntersectionObserver' in window){new IntersectionObserver(function(l,o){if(l[0].isIntersecting){near=true;form();o.disconnect()} },{rootMargin:'900px'}).observe(fs);
var io=new IntersectionObserver(function(l){l.forEach(function(x){seen.set(x.target,x.isIntersecting)});st.hidden=!!(seen.get(fs)||seen.get(h1))});io.observe(fs);io.observe(h1)}else{near=true;form()}
})();
(function(){/* Weak connections: an image that failed is asked for again, up to four times. */
function go(i){var n=+(i.dataset.r||0);if(n>3||!/^http/.test(i.src))return;i.dataset.r=n+1;setTimeout(function(){var q=function(u){return u.split('?')[0]+'?r='+(n+1)},p=i.parentNode,s=p.tagName==='PICTURE'&&p.querySelector('source');if(s)s.srcset=q(s.srcset);i.src=q(i.src)},1500*(n+1))}
document.addEventListener('error',function(e){if(e.target.tagName==='IMG'&&e.target.closest('.ao,.bx'))go(e.target)},true);
document.querySelectorAll('.ao img,.bx img').forEach(function(i){if(i.complete&&!i.naturalWidth&&i.currentSrc)go(i)})})();
