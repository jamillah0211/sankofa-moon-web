{
const M=[['February','a spring between stones'],['March','rain on water'],['April','a river through green hills'],['May','the moon in a well'],['June','a waterfall'],['July','a great wave'],['August','the tide on sand'],['September','a lake under mountains'],['October','mist over hills'],['November','a river that becomes many'],['December','night water']];
const w=document.getElementById('waters');w.innerHTML=M.map((m,i)=>`<figure><img src="/planner/m${i+2}.jpg" width="880" height="680" ${i>1?'loading="lazy"':''} alt="${m[0]}: ${m[1]}"></figure>`).join('');
const go=d=>w.scrollBy({left:d*(w.firstElementChild.offsetWidth+16),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
document.getElementById('prev').onclick=()=>go(-1);document.getElementById('next').onclick=()=>go(1);w.addEventListener('keydown',e=>{if(e.key=='ArrowRight'||e.key=='ArrowLeft'){e.preventDefault();go(e.key=='ArrowRight'?1:-1)}});
}
// THE SHOP: prices come from the server. Payment is Stripe's own page, nothing about the buyer passes through here
{
const SHOP='https://rjpbvtzgvcxojkugcifr.supabase.co/functions/v1/shop',K='sb_publishable_BC7XZELUbFlGXjXUr3Sbjw_qossXfA0',$=q=>document.querySelector(q),usd=n=>'$'+(n%100?(n/100).toFixed(2):n/100);
const ask=b=>fetch(SHOP,{method:'POST',headers:{'content-type':'application/json',apikey:K},body:JSON.stringify(b)}).then(async r=>r.ok?r.json():Promise.reject(r.status));
const k=/^#k=([0-9a-f-]{36})$/.exec(location.hash)?.[1]??null,all=[...document.querySelectorAll('[data-buy]')];let open=false;
all.forEach(b=>{b.disabled=true});
const show=x=>{open=x.open;const c=Object.fromEntries(x.items.map(i=>[i.id,i.cents]));
  document.querySelectorAll('[data-price]').forEach(e=>{if(c[e.dataset.price])e.textContent=usd(c[e.dataset.price])});
  const apart=c.way27s+6999;$('#apart').textContent=apart>c.way27y?`${usd(apart)} when bought apart. You save ${usd(apart-c.way27y)}.`:'';
  all.forEach(b=>{b.disabled=!open});$('#soon').hidden=$('#when').hidden=open;$('#early').hidden=!!x.launched;
  if(k){const m=$('#mine');m.hidden=false;m.textContent=open?'Your test link. The buttons work.':'This test link is closed. Open it in the care team tools, under Shop.'}};
const wrong=t=>{const o=$('#oops');o.textContent=t;o.hidden=false};
ask({look:1,k}).then(show,()=>wrong("The shop can't be reached right now. Check your connection and open the page again."));
all.forEach(b=>b.addEventListener('click',()=>{const t=b.textContent;$('#oops').hidden=true;all.forEach(x=>{x.disabled=true});b.textContent='Opening…';
  ask({buy:b.dataset.buy,k}).then(x=>{location.href=x.url},()=>{b.textContent=t;all.forEach(x=>{x.disabled=!open});wrong("That didn't work, and nothing was charged. Please try again, or write to hello@sankofamoon.com.")})}));
// Back from Stripe with the back button: the page may be the one from before, with its buttons still waiting
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
}
