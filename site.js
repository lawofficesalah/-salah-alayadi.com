/* Shared by every page: theme button, language button, copyright year */
const root=document.documentElement;
function save(key,value){try{localStorage.setItem(key,value)}catch(_){}}

document.getElementById('themeBtn').addEventListener('click',()=>{
  const dark=root.dataset.theme!=='dark';
  if(dark)root.dataset.theme='dark';else delete root.dataset.theme;
  save('theme',dark?'dark':'light');
});

/* Texts that CSS cannot switch: placeholders, select options, aria-label and title */
function translateAttributes(){
  const ar=root.lang==='ar';
  document.querySelectorAll('[data-ph-ar]').forEach(el=>{el.placeholder=ar?el.dataset.phAr:el.dataset.phEn});
  document.querySelectorAll('option[data-ar]').forEach(el=>{el.textContent=ar?el.dataset.ar:el.dataset.en});
  document.querySelectorAll('[data-al-ar]').forEach(el=>{
    const v=ar?el.dataset.alAr:el.dataset.alEn;
    ['aria-label','title'].forEach(a=>{if(el.hasAttribute(a))el.setAttribute(a,v)});
  });
}
if(root.lang!=='ar')translateAttributes();
document.getElementById('langBtn').addEventListener('click',()=>{
  const ar=root.lang!=='ar';
  root.lang=ar?'ar':'en';
  root.dir=ar?'rtl':'ltr';
  save('lang',root.lang);
  translateAttributes();
});

document.querySelectorAll('.cyear').forEach(el=>{el.textContent=new Date().getFullYear()});
