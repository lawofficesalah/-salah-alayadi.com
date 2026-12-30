/* Homepage only (after site.js) */
/* Navbar */
const hdr=document.getElementById('hdr');
const navAs=document.querySelectorAll('.na');
const sections=document.querySelectorAll('#home,#about,#video-sec,#services,#faq,#booking,#contact');
function onScroll(){
  hdr.classList.toggle('sc',window.scrollY>60);
  let cur='home';
  sections.forEach(s=>{if(window.scrollY>=s.offsetTop-140)cur=s.id});
  navAs.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));
}
window.addEventListener('scroll',onScroll);
onScroll();

/* Hero BG parallax load */
window.addEventListener('load',()=>document.querySelector('.hero').classList.add('loaded'));

/* Mobile menu */
const mm=document.getElementById('mmenu');
document.getElementById('ham').addEventListener('click',()=>mm.classList.add('open'));
document.getElementById('mmx').addEventListener('click',()=>mm.classList.remove('open'));
document.querySelectorAll('.ml').forEach(l=>l.addEventListener('click',()=>mm.classList.remove('open')));

/* Smooth scroll */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const t=document.querySelector(a.getAttribute('href'));
    if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}
  });
});

/* Counters */
function countUp(el){
  const target=+el.dataset.target,suffix=el.dataset.suffix||'';
  let c=0;const step=Math.ceil(target/55);
  const id=setInterval(()=>{c=Math.min(c+step,target);el.textContent=c+suffix;if(c>=target)clearInterval(id);},22);
}
const cObs=new IntersectionObserver(e=>{e.forEach(x=>{if(x.isIntersecting){countUp(x.target);cObs.unobserve(x.target);}});},{threshold:.5});
document.querySelectorAll('.ctr .n[data-target]').forEach(el=>cObs.observe(el));

/* Scroll reveal: what is already on screen when the page opens shows at once, the rest fades in on scroll */
let firstPass=true;
const rvObs=new IntersectionObserver(entries=>{
  entries.forEach(x=>{
    if(!x.isIntersecting)return;
    if(firstPass)x.target.style.transition='none';
    x.target.classList.add('in');
    rvObs.unobserve(x.target);
  });
  if(firstPass){
    firstPass=false;
    requestAnimationFrame(()=>requestAnimationFrame(()=>entries.forEach(x=>{x.target.style.transition=''})));
  }
},{threshold:.07});
document.querySelectorAll('.rv').forEach(el=>rvObs.observe(el));

/* Service tabs */
document.querySelectorAll('.stab').forEach(tab=>{
  tab.addEventListener('click',()=>{
    document.querySelectorAll('.stab').forEach(t=>t.classList.remove('on'));
    tab.classList.add('on');
    const f=tab.dataset.filter;
    document.querySelectorAll('.svc-card').forEach(c=>{
      c.classList.toggle('hidden',f!=='all'&&!c.dataset.cat.includes(f));
    });
  });
});

/* Service card click expand */
document.querySelectorAll('.svc-card').forEach(card=>{
  card.addEventListener('click',e=>{if(!e.target.closest('a'))card.classList.toggle('active')});
});

/* FAQ */
document.querySelectorAll('.faq-q').forEach(q=>q.addEventListener('click',()=>{
  const item=q.closest('.faq-item'),was=item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(i=>i.classList.remove('open'));
  if(!was)item.classList.add('open');
}));

/* About slideshow: next image every 4s */
(function(){
  const slides=document.querySelectorAll('.ab-slide');
  const dots=document.querySelectorAll('.ab-dot');
  let cur=0,timer;
  function goTo(n){
    slides[cur].classList.remove('active');
    dots[cur].classList.remove('on');
    cur=(n+slides.length)%slides.length;
    slides[cur].classList.add('active');
    dots[cur].classList.add('on');
  }
  function startTimer(){timer=setInterval(()=>goTo(cur+1),4000)}
  function resetTimer(){clearInterval(timer);startTimer()}
  dots.forEach(d=>d.addEventListener('click',()=>{goTo(+d.dataset.i);resetTimer()}));
  startTimer();
})();

/* Booking Form → WhatsApp */
document.getElementById('bkForm').addEventListener('submit',function(e){
  e.preventDefault();
  const name=document.getElementById('bkName').value.trim();
  const phone=document.getElementById('bkPhone').value.trim();
  const msg=document.getElementById('bkMsg').value.trim();
  const isAr=root.lang==='ar';
  const typeSelect=document.getElementById('bkType');
  const type=typeSelect.value?typeSelect.selectedOptions[0].textContent:(isAr?'غير محدد':'Not specified');
  if(!name||!phone){
    alert(isAr?'يرجى إدخال الاسم ورقم الجوال على الأقل.':'Please enter your name and phone number.');
    return;
  }
  const txt=isAr
    ?`السلام عليكم،\n\n📋 *طلب استشارة قانونية*\n\n👤 الاسم: ${name}\n📞 الجوال: ${phone}\n⚖️ نوع الاستشارة: ${type}${msg?'\n📝 ملخص: '+msg:''}\n\nأرجو التواصل لتحديد الموعد المناسب. شكراً.`
    :`Hello,\n\n📋 *Legal Consultation Request*\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n⚖️ Type: ${type}${msg?'\n📝 Details: '+msg:''}\n\nPlease contact me to schedule an appointment. Thank you.`;
  window.open('https://wa.me/966560064478?text='+encodeURIComponent(txt),'_blank');
});

/* Video — autoplay muted, sound toggle */
const vid=document.getElementById('officeVideo');
const soundIco=document.getElementById('soundIco');
document.getElementById('soundBtn').addEventListener('click',()=>{
  vid.muted=!vid.muted;
  soundIco.className=vid.muted?'fas fa-volume-xmark':'fas fa-volume-high';
});
/* defer loading/playing the video until its section is actually visible, to avoid wasting bandwidth on page load */
const vidObs=new IntersectionObserver(e=>{e.forEach(x=>{if(x.isIntersecting){vid.play().catch(()=>{});vidObs.unobserve(x.target);}});},{threshold:.25});
vidObs.observe(vid);

/* Draggable floating action buttons — each icon moves independently, free repositioning during the visit, always resets to its default corner spot on reload/new visit (no saved position) */
(function(){
  const clamp=(v,min,max)=>Math.min(Math.max(v,min),max);

  function makeDraggable(el){
    const place=(left,top)=>{
      el.style.left=clamp(left,4,window.innerWidth-el.offsetWidth-4)+'px';
      el.style.top=clamp(top,4,window.innerHeight-el.offsetHeight-4)+'px';
    };
    let sx=0,sy=0,startLeft=0,startTop=0,dragging=false,moved=false;

    el.addEventListener('pointerdown',e=>{
      if(e.pointerType==='mouse'&&e.button!==0) return;
      e.preventDefault();
      const r=el.getBoundingClientRect();
      sx=e.clientX;sy=e.clientY;startLeft=r.left;startTop=r.top;
      dragging=true;moved=false;
      el.setPointerCapture(e.pointerId);
    });

    el.addEventListener('pointermove',e=>{
      if(!dragging) return;
      const dx=e.clientX-sx,dy=e.clientY-sy;
      if(!moved&&Math.hypot(dx,dy)>6){
        moved=true;
        el.classList.add('dragging');
        el.style.position='fixed';el.style.zIndex='998';
        el.style.right='';el.style.bottom='';
        el.style.left=startLeft+'px';el.style.top=startTop+'px';
      }
      if(moved)place(startLeft+dx,startTop+dy);
    });

    function endDrag(e){
      if(!dragging) return;
      dragging=false;
      el.classList.remove('dragging');
      if(moved){
        const block=ev=>{ev.preventDefault();ev.stopPropagation();};
        el.addEventListener('click',block,{once:true,capture:true});
      }
      try{el.releasePointerCapture(e.pointerId);}catch(_){}
    }
    el.addEventListener('pointerup',endDrag);
    el.addEventListener('pointercancel',endDrag);

    window.addEventListener('resize',()=>{
      if(el.style.left)place(parseFloat(el.style.left),parseFloat(el.style.top));
    });
  }

  document.querySelectorAll('.fbtn').forEach(makeDraggable);
})();
