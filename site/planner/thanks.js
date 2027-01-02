// After the payment: the files, the code and how to use them. The order number stands behind the #, so no server log ever has it
const SHOP='https://rjpbvtzgvcxojkugcifr.supabase.co/functions/v1/shop',K='sb_publishable_BC7XZELUbFlGXjXUr3Sbjw_qossXfA0',$=q=>document.querySelector(q);
const id=/^#o=([0-9a-f-]{36})$/.exec(location.hash)?.[1],say=(h,t)=>{$('#hi').textContent=h;$('#sub').textContent=t},mail='Write to hello@sankofamoon.com and we will help.';
const LABEL=n=>/stickers to print/.test(n)?'Download the stickers to print':/\.zip$/.test(n)?'Download the stickers for your tablet':'Download the planner';
const copy=(b,t)=>{const was=b.textContent,done=x=>{b.textContent=x;setTimeout(()=>{b.textContent=was},2500)};(navigator.clipboard?.writeText(t)??Promise.reject()).then(()=>done('Copied'),()=>done('Please copy it by hand'))};
const show=x=>{say("It's yours. Thank you.",x.title);$('#test').hidden=!x.test;
  $('#files').replaceChildren(...x.files.map(f=>{const a=document.createElement('a');a.className='btn';a.textContent=f.url?LABEL(f.name):'A file is missing. '+mail;if(f.url)a.href=f.url;return a}));
  document.querySelectorAll('.st').forEach(e=>{e.hidden=x.files.length<2});
  $('#code').textContent=x.code.match(/^PL|.{4}/g).join(' ');$('#gives').textContent=(x.days===365?'1 year':x.days+' days')+' of Plus in the Sankofa Moon app'+(x.used?'. This code has been used.':'');
  $('#when').textContent=x.launched?'':"You're in early. Open the app with the button and make your account: everything in Plus is open to you now. The app opens to everyone on Thursday, February 11, 2027. Use your code after that, and your days start then.";
  $('#app').href='https://app.sankofamoon.com/#code='+x.code;
  $('#copy').onclick=e=>copy(e.target,x.code);$('#keep').onclick=e=>copy(e.target,location.href);$('#all').hidden=false};
const look=async n=>{let x;try{const r=await fetch(SHOP,{method:'POST',headers:{'content-type':'application/json',apikey:K},body:JSON.stringify({order:id})});if(r.status===404)return say("We can't find this order",'Open the link in your receipt once more. '+mail);if(!r.ok)throw 0;x=await r.json()}catch{x=null}
  if(x?.paid)return show(x);if(x?.back)return say('This order was paid back','The downloads are closed, and your money is on its way. '+mail);
  if(n<12){setTimeout(()=>look(n+1),2500);return}
  x?say('Your payment is still on its way','Some banks take longer. Open this page again later, and your files will be here.'):say("We can't reach the shop right now",'Nothing is lost. Check your connection and open this page again.')};
id?look(0):say('Your files wait behind your own link','Open the link in the receipt that Stripe emailed you. '+mail);
