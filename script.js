const f=document.getElementById('inquiry'),s=f.querySelector('.form-status');
const MSG={
  en:{prev:'Preview only: connect a form service to receive requests.',send:'Sending...',ok:'Thank you. We will contact you within one business day.',err:'Something went wrong. Please call us instead.',ph:'Street, city, ZIP',notes:'Water agency notice, past failures, access details'},
  tc:{prev:'僅為預覽：請連接表單服務以接收預約。',send:'傳送中…',ok:'謝謝您。我們會在一個工作日內與您聯絡。',err:'出現問題，請直接致電我們。',ph:'街道、城市、郵遞區號',notes:'供水機構通知、過往不合格記錄、出入方式等'},
  sc:{prev:'仅为预览：请连接表单服务以接收预约。',send:'发送中…',ok:'谢谢您。我们会在一个工作日内与您联系。',err:'出现问题，请直接致电我们。',ph:'街道、城市、邮政编码',notes:'供水机构通知、过往不合格记录、出入方式等'}
};
const HTML={en:'en',tc:'zh-Hant',sc:'zh-Hans'};
let lang='en';
function setLang(l,save=true){
  lang=l;document.documentElement.lang=HTML[l];document.documentElement.dataset.lang=l;
  document.querySelectorAll('[data-i18n]').forEach(el=>{const v=I18N[el.dataset.i18n];if(v)el.textContent=v[l];});
  document.querySelector('[name=address]').placeholder=MSG[l].ph;
  document.querySelector('[name=message]').placeholder=MSG[l].notes;
  document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));
  document.getElementById('site_language').value=l;
  const pl=document.getElementById('preferred_language');
  if(l==='tc'||l==='sc'){if(!pl.dataset.touched)pl.selectedIndex=1;}else if(!pl.dataset.touched)pl.selectedIndex=0;
  document.title=l==='en'?'Advance Backflow Services | Backflow Testing in Rowland Heights, CA':l==='tc'?'Advance Backflow Services｜羅蘭崗防回流檢測':'Advance Backflow Services｜罗兰岗防回流检测';
  if(save)try{localStorage.setItem('lang',l)}catch(e){}
}
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
document.getElementById('preferred_language').addEventListener('change',e=>e.target.dataset.touched=1);
let init='en';
try{init=localStorage.getItem('lang')||''}catch(e){}
if(!init){const n=(navigator.language||'').toLowerCase();init=/zh-(tw|hk|mo|hant)/.test(n)?'tc':n.startsWith('zh')?'sc':'en';}
setLang(init,false);
f.addEventListener('submit',async e=>{
  e.preventDefault();const m=MSG[lang];
  if(f.action.includes('YOUR_FORM_ID')){s.textContent=m.prev;return;}
  s.textContent=m.send;
  try{
    const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
    if(r.ok){f.reset();s.textContent=m.ok;}else s.textContent=m.err;
  }catch{s.textContent=m.err;}
});
