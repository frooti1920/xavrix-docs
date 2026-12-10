(function(){
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typeof gsap === 'undefined' || reduceMotion) return;

  gsap.registerPlugin(ScrollTrigger);

  // ---- hero intro ----
  var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('.hero-logo', { opacity: 0, scale: 0.75, rotate: -8, duration: 0.9 })
    .from('.hero h1', { opacity: 0, y: 24, duration: 0.7 }, '-=0.5')
    .from('.hero-tag', { opacity: 0, y: 14, duration: 0.6 }, '-=0.35')
    .from('.stat', { opacity: 0, y: 14, stagger: 0.08, duration: 0.5 }, '-=0.3')
    .from('.hero-note', { opacity: 0, duration: 0.5 }, '-=0.2')
    .from('.nav-item', { opacity: 0, x: -14, stagger: 0.025, duration: 0.4 }, '-=0.8');

  // ---- animated stat counters ----
  document.querySelectorAll('.stat-num').forEach(function(el){
    var raw = el.textContent.trim();
    var num = parseInt(raw.replace(/[^\d]/g, ''), 10);
    if (!num) return; // skip the comma "prefix" stat
    var obj = { v: 0 };
    gsap.to(obj, {
      v: num, duration: 1.3, delay: 0.5, ease: 'power2.out',
      onUpdate: function(){ el.textContent = Math.round(obj.v); }
    });
  });

  // ---- category sections reveal on scroll ----
  document.querySelectorAll('.cat-section').forEach(function(sec){
    gsap.from(sec.querySelector('.cat-head'), {
      opacity: 0, y: 30, duration: 0.6, ease: 'power2.out',
      scrollTrigger: { trigger: sec, start: 'top 82%', once: true }
    });
    var rows = sec.querySelectorAll('.cmd-list');
    rows.forEach(function(list, i){
      gsap.from(list, {
        opacity: 0, y: 24, duration: 0.5, ease: 'power2.out',
        scrollTrigger: { trigger: list, start: 'top 90%', once: true },
        delay: Math.min(i * 0.04, 0.2)
      });
    });
    sec.querySelectorAll('.group-head').forEach(function(gh){
      gsap.from(gh, {
        opacity: 0, x: -10, duration: 0.4, ease: 'power2.out',
        scrollTrigger: { trigger: gh, start: 'top 92%', once: true }
      });
    });
  });

  // ---- subtle icon lift on category-header hover ----
  document.querySelectorAll('.cat-icon-lg').forEach(function(icon){
    icon.closest('.cat-head') && icon.closest('.cat-head').addEventListener('mouseenter', function(){
      gsap.to(icon, { scale: 1.12, rotate: -4, duration: 0.3, ease: 'back.out(2)' });
    });
    icon.closest('.cat-head') && icon.closest('.cat-head').addEventListener('mouseleave', function(){
      gsap.to(icon, { scale: 1, rotate: 0, duration: 0.3, ease: 'power2.out' });
    });
  });

  // ---- sidebar nav click: tiny pulse ----
  document.querySelectorAll('.nav-item').forEach(function(btn){
    btn.addEventListener('click', function(){
      gsap.fromTo(btn, { scale: 0.96 }, { scale: 1, duration: 0.3, ease: 'back.out(3)' });
    });
  });

  // ---- re-run reveal for search results that un-hide later ----
  var searchInput = document.getElementById('searchInput');
  if (searchInput){
    searchInput.addEventListener('input', function(){
      gsap.utils.toArray('.cmd-row:not(.hidden)').forEach(function(row){
        gsap.fromTo(row, { opacity: 0.4 }, { opacity: 1, duration: 0.25 });
      });
    });
  }
})();
