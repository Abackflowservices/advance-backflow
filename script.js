const f=document.getElementById('inquiry'),s=f.querySelector('.form-status');
f.addEventListener('submit',async e=>{
  e.preventDefault();
  if(f.action.includes('YOUR_FORM_ID')){s.textContent='Preview only: connect a form service to receive requests.';return;}
  s.textContent='Sending...';
  try{
    const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
    if(r.ok){f.reset();s.textContent='Thank you. We will contact you within one business day.';}
    else s.textContent='Something went wrong. Please call us instead.';
  }catch{s.textContent='Something went wrong. Please call us instead.';}
});
