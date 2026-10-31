// === Language Toggle ===
(function () {
  const STORAGE_KEY = '4coders-lang';
  let currentLang = localStorage.getItem(STORAGE_KEY) || 'pt';

  const toggle = document.getElementById('langToggle');

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    toggle.textContent = lang === 'pt' ? 'EN' : 'PT';

    document.querySelectorAll('[data-pt][data-en]').forEach(function (el) {
      el.textContent = el.getAttribute('data-' + lang);
    });

    // Emit language change event for other components (like trader docs)
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: lang } }));
  }

  toggle.addEventListener('click', function () {
    applyLang(currentLang === 'pt' ? 'en' : 'pt');
  });

  applyLang(currentLang);

  // === Mobile menu ===
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('active');
      hamburger.classList.remove('active');
    });
  });

  // === Pronunciation ("Pronounced 'Lĕh-'nérd 'Skin-'nérd") ===
  // Browser speech synthesis, no audio files. Buttons carry data-say-pt /
  // data-say-en with a phonetic respelling; hidden when the API is missing.
  var synth = window.speechSynthesis;
  var sayButtons = document.querySelectorAll('.say__btn');
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') {
    sayButtons.forEach(function (b) { b.hidden = true; });
  } else {
    sayButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var pt = currentLang === 'pt';
        var text = btn.getAttribute(pt ? 'data-say-pt' : 'data-say-en');
        var lang = pt ? 'pt-BR' : 'en-US';
        synth.cancel();
        var u = new SpeechSynthesisUtterance(text);
        u.lang = lang;
        u.rate = 0.85;
        var voices = synth.getVoices();
        var voice = voices.filter(function (v) {
          return v.lang.replace('_', '-').toLowerCase() === lang.toLowerCase();
        })[0] || voices.filter(function (v) {
          return v.lang.toLowerCase().indexOf(lang.slice(0, 2)) === 0;
        })[0];
        if (voice) u.voice = voice;
        btn.classList.add('is-speaking');
        u.onend = u.onerror = function () { btn.classList.remove('is-speaking'); };
        synth.speak(u);
      });
    });
  }

  // === Sticky nav shadow ===
  var nav = document.getElementById('nav');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 10) {
      nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
    } else {
      nav.style.boxShadow = 'none';
    }
  });

  // === Smooth scroll offset for fixed nav ===
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        var offset = 80;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });
})();
