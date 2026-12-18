(function () {
  'use strict';

  var root = document.documentElement;
  var TITLES = {
    ar: 'Code Line | استوديو برمجة وتصميم',
    en: 'Code Line | Web & Software Studio'
  };

  /* ---------- Language ---------- */
  var langBtn = document.getElementById('langBtn');
  var langCode = langBtn ? langBtn.querySelector('.lang-code') : null;

  function storedLang() {
    try { return localStorage.getItem('codeline-lang'); } catch (e) { return null; }
  }
  function saveLang(v) {
    try { localStorage.setItem('codeline-lang', v); } catch (e) {}
  }

  function applyLang(lang, writeUrl) {
    lang = lang === 'en' ? 'en' : 'ar';
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.title = TITLES[lang];
    if (langCode) langCode.textContent = lang === 'ar' ? 'EN' : 'AR';
    if (langBtn) langBtn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل للعربية');

    // placeholders + select options
    document.querySelectorAll('[data-ph-en]').forEach(function (el) {
      el.setAttribute('placeholder', el.getAttribute('data-ph-' + lang));
    });
    document.querySelectorAll('[data-opt-en]').forEach(function (el) {
      el.textContent = el.getAttribute('data-opt-' + lang);
    });

    // keep open FAQ heights correct for the new text length
    document.querySelectorAll('.faq-item.is-open').forEach(function (item) {
      var panel = item.querySelector('.faq-a');
      if (panel) panel.style.height = panel.scrollHeight + 'px';
    });

    if (writeUrl && window.history && history.replaceState) {
      var url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url.toString());
    }
    saveLang(lang);
  }

  var initial = new URL(window.location.href).searchParams.get('lang') || storedLang() || 'ar';
  applyLang(initial, true);

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLang(root.getAttribute('data-lang') === 'ar' ? 'en' : 'ar', true);
    });
  }

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Header shadow ---------- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  revealEls.forEach(function (el, i) {
    el.style.setProperty('--d', ((i % 4) * 70) + 'ms');
  });

  var revealObserver = null;
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Counters ---------- */
  function runCount(el) {
    var target = parseFloat(el.getAttribute('data-target')) || 0;
    var duration = 1400;
    var start = null;
    function tick(now) {
      if (start === null) start = now;
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  }
  var counters = Array.prototype.slice.call(document.querySelectorAll('.count'));
  if ('IntersectionObserver' in window) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          runCount(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { countObserver.observe(el); });
  } else {
    counters.forEach(function (el) { el.textContent = el.getAttribute('data-target'); });
  }

  /* ---------- Services rows ---------- */
  var svcRows = Array.prototype.slice.call(document.querySelectorAll('.svc-row'));
  function activate(row) {
    svcRows.forEach(function (r) { r.classList.toggle('is-active', r === row); });
  }
  svcRows.forEach(function (row) {
    row.addEventListener('mouseenter', function () { activate(row); });
    row.addEventListener('click', function () { activate(row); });
    row.addEventListener('focusin', function () { activate(row); });
  });

  /* ---------- FAQ accordion ---------- */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  function openItem(item) {
    var panel = item.querySelector('.faq-a');
    var btn = item.querySelector('.faq-q');
    item.classList.add('is-open');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    if (panel) panel.style.height = panel.scrollHeight + 'px';
  }
  function closeItem(item) {
    var panel = item.querySelector('.faq-a');
    var btn = item.querySelector('.faq-q');
    item.classList.remove('is-open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (panel) panel.style.height = '0px';
  }
  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    var panel = item.querySelector('.faq-a');
    if (panel) panel.style.height = item.classList.contains('is-open') ? 'auto' : '0px';
    if (item.classList.contains('is-open') && panel) {
      requestAnimationFrame(function () { panel.style.height = panel.scrollHeight + 'px'; });
    }
    if (btn) {
      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('is-open');
        faqItems.forEach(function (other) { if (other !== item) closeItem(other); });
        if (isOpen) closeItem(item); else openItem(item);
      });
    }
  });
  window.addEventListener('resize', function () {
    document.querySelectorAll('.faq-item.is-open .faq-a').forEach(function (panel) {
      panel.style.height = panel.scrollHeight + 'px';
    });
  });

  /* ---------- Contact form ---------- */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lang = root.getAttribute('data-lang');
      var name = (form.elements.name.value || '').trim();
      var type = form.elements.type.value || '';
      var message = (form.elements.message.value || '').trim();
      if (!name || !message) {
        if (note) note.textContent = lang === 'ar' ? 'اكتب اسمك ورسالتك الأول.' : 'Add your name and a message first.';
        return;
      }
      var subject = lang === 'ar' ? 'مشروع جديد من ' + name : 'New project from ' + name;
      var body = (lang === 'ar' ? 'الاسم: ' : 'Name: ') + name + '\n' +
                 (lang === 'ar' ? 'نوع المشروع: ' : 'Project type: ') + type + '\n\n' + message;
      if (note) note.textContent = lang === 'ar' ? 'بنفتح برنامج الإيميل عشان تبعت الرسالة.' : 'Opening your email app to send it.';
      window.location.href = 'mailto:mohamedabdelhaleam13@gmail.com?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }
})();
