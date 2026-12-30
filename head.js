/* Runs before the first paint: apply the saved theme and language so the page never changes after it appears */
(function(){
  const root=document.documentElement;
  root.classList.add('js');
  try{
    if(localStorage.getItem('theme')==='dark')root.dataset.theme='dark';
    if(localStorage.getItem('lang')==='en'){root.lang='en';root.dir='ltr'}
  }catch(_){}
})();
