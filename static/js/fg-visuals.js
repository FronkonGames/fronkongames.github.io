/* Fronkon Games: visual layer behaviour. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    // 4. CRT power-on for the home hero, once per session.
    var hero = document.querySelector('.crt-screen--hero');
    if (hero && !reduceMotion) {
      try {
        if (!sessionStorage.getItem('fg-crt-on')) {
          hero.classList.add('fg-power-on');
          sessionStorage.setItem('fg-crt-on', '1');
        }
      } catch (e) { /* storage blocked */ }
    }

    // 3. Sticky buy bar.
    var bar = document.querySelector('.fg-buybar');
    if (bar) {
      var nav = document.querySelector('.fixed-top');
      var setTop = function () {
        if (nav) bar.style.setProperty('--fg-navbar-h', nav.getBoundingClientRect().height + 'px');
      };
      setTop();
      window.addEventListener('resize', setTop);
      var threshold = 480;
      var onScroll = function () {
        bar.classList.toggle('is-visible', window.scrollY > threshold);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // 1. Compare sliders.
    document.querySelectorAll('.fg-compare').forEach(function (cmp) {
      var range = cmp.querySelector('.fg-compare__range');
      if (!range) return;
      var update = function () { cmp.style.setProperty('--pos', range.value + '%'); };
      range.addEventListener('input', update);
      update();
    });

    // 6. Highlight the current section in the table of contents.
    var toc = document.querySelector('.toc-sidebar #TableOfContents');
    if (toc && 'IntersectionObserver' in window) {
      var links = {};
      toc.querySelectorAll('a[href^="#"]').forEach(function (a) {
        links[decodeURIComponent(a.getAttribute('href').slice(1))] = a;
      });
      var current = null;
      var setActive = function (id) {
        var a = links[id];
        if (!a || a === current) return;
        if (current) current.classList.remove('fg-active');
        a.classList.add('fg-active');
        current = a;
      };
      var headings = [];
      Object.keys(links).forEach(function (id) {
        var h = document.getElementById(id);
        if (h) headings.push(h);
      });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) setActive(e.target.id);
        });
      }, { rootMargin: '-15% 0px -75% 0px' });
      headings.forEach(function (h) { io.observe(h); });
    }

    // 9. Editor screenshots in a window frame.
    var editorPattern = /\/(editor_[^/]*|compatibility_mode[^/]*|effects\/[^/]+|advanced-[^/]*|color-[^/]*)$/i;
    document.querySelectorAll('img.img-fluid').forEach(function (img) {
      var src = img.getAttribute('src') || '';
      if (!editorPattern.test(src.split('?')[0])) return;
      var wrap = img.parentElement;
      if (!wrap || wrap.classList.contains('fg-window')) return;
      if (wrap.tagName === 'PICTURE') wrap = wrap.parentElement;
      if (wrap && wrap.children.length === 1) wrap.classList.add('fg-window');
    });

    // 8. Reveal cards on scroll (only those below the fold, to avoid a flash).
    if (!reduceMotion && 'IntersectionObserver' in window) {
      var revealIO = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.12 });
      var vh = window.innerHeight;
      document.querySelectorAll('.card').forEach(function (card) {
        if (card.getBoundingClientRect().top > vh) {
          card.classList.add('fg-reveal');
          revealIO.observe(card);
        }
      });
    }
  });
})();
