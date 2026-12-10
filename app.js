(function(){
  var LANG_KEY = 'xavrix_docs_lang';
  var lang = localStorage.getItem(LANG_KEY) || 'en';

  function applyLang(l){
    lang = l;
    localStorage.setItem(LANG_KEY, l);
    document.documentElement.lang = l;
    document.querySelectorAll('.lang-btn').forEach(function(b){
      b.classList.toggle('active', b.dataset.lang === l);
    });
    document.querySelectorAll('[data-en]').forEach(function(el){
      var v = l === 'tr' ? el.dataset.tr : el.dataset.en;
      if (v !== undefined) el.textContent = v;
    });
    var input = document.getElementById('searchInput');
    var ph = l === 'tr' ? input.dataset.trPh : input.dataset.enPh;
    if (ph) input.placeholder = ph;
  }

  document.querySelectorAll('.lang-btn').forEach(function(b){
    b.addEventListener('click', function(){ applyLang(b.dataset.lang); });
  });

  // ---- sidebar nav + scroll spy ----
  var navItems = Array.prototype.slice.call(document.querySelectorAll('.nav-item'));
  navItems.forEach(function(btn){
    btn.addEventListener('click', function(){
      var key = btn.dataset.key;
      var el = document.getElementById('cat-' + key);
      if (el) el.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  var sections = Array.prototype.slice.call(document.querySelectorAll('.cat-section, .hero'));
  function setActiveNav(key){
    navItems.forEach(function(b){ b.classList.toggle('active', b.dataset.key === key); });
  }
  var spyTicking = false;
  function onScroll(){
    if (spyTicking) return;
    spyTicking = true;
    requestAnimationFrame(function(){
      var pos = window.scrollY + 90;
      var current = 'home';
      sections.forEach(function(sec){
        if (sec.offsetTop <= pos) current = sec.id.replace('cat-', '');
      });
      setActiveNav(current);
      spyTicking = false;
    });
  }
  window.addEventListener('scroll', onScroll, {passive:true});

  // ---- copy to clipboard ----
  document.querySelectorAll('.copy-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var text = btn.dataset.copy;
      navigator.clipboard && navigator.clipboard.writeText(text).catch(function(){});
      btn.classList.add('copied');
      var original = btn.innerHTML;
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 13l4 4L19 7"/></svg>';
      setTimeout(function(){
        btn.innerHTML = original;
        btn.classList.remove('copied');
      }, 1200);
    });
  });

  // ---- search/filter ----
  var input = document.getElementById('searchInput');
  var noResults = document.getElementById('noResults');
  var rows = Array.prototype.slice.call(document.querySelectorAll('.cmd-row'));
  var groupHeads = Array.prototype.slice.call(document.querySelectorAll('.group-head'));
  var catSections = Array.prototype.slice.call(document.querySelectorAll('.cat-section'));
  var hero = document.querySelector('.hero');

  function filter(){
    var q = input.value.trim().toLowerCase();
    if (!q){
      rows.forEach(function(r){ r.classList.remove('hidden'); });
      groupHeads.forEach(function(g){ g.classList.remove('hidden'); });
      catSections.forEach(function(c){ c.classList.remove('hidden'); });
      noResults.hidden = true;
      hero.style.display = '';
      return;
    }
    hero.style.display = 'none';
    var anyVisible = false;
    catSections.forEach(function(sec){
      var sectionHasMatch = false;
      // walk direct children in order, pairing group-heads with their following cmd-list
      var children = Array.prototype.slice.call(sec.querySelectorAll('.group-head, .cmd-row'));
      var lastGroupHead = null;
      var groupHasMatch = false;
      function flushGroup(){
        if (lastGroupHead) lastGroupHead.classList.toggle('hidden', !groupHasMatch);
      }
      children.forEach(function(el){
        if (el.classList.contains('group-head')){
          flushGroup();
          lastGroupHead = el;
          groupHasMatch = false;
        } else {
          var match = el.dataset.search.indexOf(q) !== -1;
          el.classList.toggle('hidden', !match);
          if (match){ groupHasMatch = true; sectionHasMatch = true; }
        }
      });
      flushGroup();
      sec.classList.toggle('hidden', !sectionHasMatch);
      if (sectionHasMatch) anyVisible = true;
    });
    noResults.hidden = anyVisible;
  }
  input.addEventListener('input', filter);

  // focus search with "/"
  document.addEventListener('keydown', function(e){
    if (e.key === '/' && document.activeElement !== input){
      e.preventDefault();
      input.focus();
    }
    if (e.key === 'Escape' && document.activeElement === input){
      input.value = '';
      filter();
      input.blur();
    }
  });

  applyLang(lang);
})();
