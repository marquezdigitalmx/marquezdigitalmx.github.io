(function(){
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero entrance
  requestAnimationFrame(() => document.body.classList.add('loaded'));

  // Particles
  const box = document.getElementById('particles');
  if(box && !reduce){
    for(let i=0;i<28;i++){
      const p=document.createElement('i'), s=2+Math.random()*4;
      p.style.cssText=`left:${Math.random()*100}%;top:${20+Math.random()*80}%;width:${s}px;height:${s}px;opacity:${(.15+Math.random()*.5).toFixed(2)};animation-duration:${8+Math.random()*12}s;animation-delay:-${Math.random()*12}s`;
      box.appendChild(p);
    }
  }

  // Nav: background on scroll + mobile menu
  const nav=document.getElementById('nav'), burger=document.getElementById('burger'), wa=document.querySelector('.wa-float');
  const onScroll=()=>{
    nav.classList.toggle('scrolled', window.scrollY>40);
    wa.classList.toggle('show', window.scrollY>window.innerHeight*.6);
  };
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  const setMenu=open=>{nav.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);document.body.style.overflow=open?'hidden':'';};
  burger.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
  document.querySelectorAll('#links a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));

  // Reveal on scroll
  const els=document.querySelectorAll('.reveal');
  if(reduce || !('IntersectionObserver' in window)){ els.forEach(e=>e.classList.add('in')); }
  else{
    const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.15,rootMargin:'0px 0px -40px 0px'});
    els.forEach(e=>io.observe(e));
  }

  // Count-up stats
  const counts=document.querySelectorAll('.count');
  const runCount=el=>{
    const to=+el.dataset.to, dur=1600, t0=performance.now();
    const step=t=>{const k=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-k,3); el.textContent=Math.round(to*e); if(k<1) requestAnimationFrame(step);};
    requestAnimationFrame(step);
  };
  if(reduce || !('IntersectionObserver' in window)){ counts.forEach(c=>c.textContent=c.dataset.to); }
  else{
    const co=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ runCount(e.target); co.unobserve(e.target);} }),{threshold:.6});
    counts.forEach(c=>co.observe(c));
  }

  // Reels: load and play only while visible
  const reels=document.querySelectorAll('.reel video');
  if('IntersectionObserver' in window){
    const ro=new IntersectionObserver(es=>es.forEach(e=>{
      const v=e.target;
      if(e.isIntersecting){ if(!v.src) v.src=v.dataset.src; if(!reduce) v.play().catch(()=>{}); }
      else v.pause();
    }),{threshold:.35});
    reels.forEach(v=>ro.observe(v));
  } else reels.forEach(v=>v.src=v.dataset.src);

  // Videos con botón de play (resumen 2026 y caso Lend): solo uno suena a la vez
  const players=[...document.querySelectorAll('.player')];
  players.forEach(player=>{
    const vid=player.querySelector('video'), btn=player.querySelector('.play');
    btn.addEventListener('click',()=>{ vid.preload='auto'; vid.play(); });
    vid.addEventListener('play',()=>{ player.classList.add('playing'); players.forEach(o=>{ if(o!==player) o.querySelector('video').pause(); }); });
    vid.addEventListener('pause',()=>{ if(vid.currentTime===0) player.classList.remove('playing'); });
  });

  // Form -> WhatsApp
  document.getElementById('waForm').addEventListener('submit',ev=>{
    ev.preventDefault();
    const v=id=>document.getElementById(id).value.trim();
    let text='Hola, quiero cotizar un proyecto.';
    if(v('f-name')) text+=` Soy ${v('f-name')}.`;
    if(v('f-business')) text+=` Marca/negocio: ${v('f-business')}.`;
    if(v('f-message')) text+=` ${v('f-message')}`;
    window.open(`https://wa.me/525543192379?text=${encodeURIComponent(text)}`,'_blank','noopener');
  });

  // Fotografía de set: aparición escalonada + lightbox
  const phs=document.querySelectorAll('.ph');
  if(reduce || !('IntersectionObserver' in window)){ phs.forEach(p=>p.classList.add('in')); }
  else{
    const po=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ const i=[...phs].indexOf(e.target); e.target.style.transitionDelay=(i%3)*0.1+'s'; e.target.classList.add('in'); po.unobserve(e.target);} }),{threshold:.15});
    phs.forEach(p=>po.observe(p));
  }
  const lb=document.getElementById('lightbox'), lbImg=document.getElementById('lbImg');
  phs.forEach(p=>p.addEventListener('click',()=>{
    const img=p.querySelector('img'); lbImg.src=p.dataset.full; lbImg.alt=img.alt;
    if(lb.showModal) lb.showModal(); else window.open(p.dataset.full,'_blank');
  }));
  document.getElementById('lbClose').addEventListener('click',()=>lb.close());
  lb.addEventListener('click',e=>{ if(e.target===lb) lb.close(); });

  // Casino Vegas: activar / silenciar sonido (solo uno con sonido a la vez)
  document.querySelectorAll('.snd').forEach(btn=>btn.addEventListener('click',()=>{
    const v=btn.parentElement.querySelector('video');
    const turnOn=v.muted;
    document.querySelectorAll('.snd').forEach(b=>{ const o=b.parentElement.querySelector('video'); o.muted=true; b.classList.remove('unmuted'); b.setAttribute('aria-label','Activar sonido'); });
    if(turnOn){ if(!v.src) v.src=v.dataset.src; v.muted=false; v.play().catch(()=>{}); btn.classList.add('unmuted'); btn.setAttribute('aria-label','Silenciar'); }
  }));
})();
