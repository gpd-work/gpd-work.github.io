
const $=id=>document.getElementById(id);
if($('f')){
const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());
$('date').min=d.toISOString().slice(0,10);
const words=[[/flyer|banner|flag|poster/,2200,0],[/google|seo|company|profile|presentation/,3000,0],[/document|typ(e|ing)|prompt|ai tool/,1200,0],[/video|anim|jingle|advert|promo|motion|mock|packag/,4000,4500],[/design|logo|brand|web|social|graphic/,2200,0]];
let tag='';
function price(){
 const v=$('service').value.trim().toLowerCase();
 const o=[...$('list').options].find(x=>x.value.toLowerCase()===v);
 const w=o?[0,+o.dataset.price,+o.dataset.max]:words.find(x=>x[0].test(v));
 const q=Math.max(1,+$('qty').value||1);
 const f=n=>'₦'+n.toLocaleString('en-NG');
 tag=w?'#'+f(w[1])+(w[2]?' – '+f(w[2]):''):'';
 const t=w?f(w[1]*q)+(w[2]?' – '+f(w[2]*q):''):'To be agreed on WhatsApp';
 $('price').textContent=v?'Price: '+t+' '+tag:'';return t;
}
$('service').oninput=$('qty').oninput=price;
$('f').onsubmit=e=>{
 e.preventDefault();
 const m=`New order\nName: ${$('name').value}\nPhone: ${$('phone').value}\nService: ${$('service').value}\nQuantity: ${$('qty').value}\nDate needed: ${$('date').value}\nDetails: ${$('details').value}\nPrice: ${price()}\nTag: ${tag||'none'}`;
 location.href='https://wa.me/2347016455624?text='+encodeURIComponent(m);
};
}
if($('thanks')){
const bs=document.querySelectorAll('[data-r]');
function show(v){
 bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===v));
 if(!v)return;
 const a=document.createElement('a');
 a.className='button';a.textContent='Tell us on WhatsApp';
 a.href='https://wa.me/2347016455624?text='+encodeURIComponent(v==='like'?'I like your website':'I do not like your website because ');
 $('thanks').replaceChildren(a);
}
bs.forEach(b=>b.onclick=()=>{try{localStorage.setItem('r',b.dataset.r)}catch(e){}show(b.dataset.r)});
try{show(localStorage.getItem('r'))}catch(e){}
}
if($('t')){
$('t').onsubmit=e=>{
 e.preventDefault();
 const m='Training registration\n'+[...new FormData(e.target)].map(x=>x.join(': ')).join('\n');
 location.href='https://wa.me/2347016455624?text='+encodeURIComponent(m);
};
}
