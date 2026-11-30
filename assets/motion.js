/* Clear Climb Web motion layer. Runs only when .m is set (no reduced-motion preference). */
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('m') || !window.gsap || !window.ScrollTrigger) { root.classList.remove('m'); return; }
  gsap.registerPlugin(ScrollTrigger);
  var q = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Split the headline into masked words (underline words keep their mark) */
  var h1 = document.querySelector('.hero h1');
  function split(node, marked) {
    q(':scope > *', node); // no-op, keeps older engines honest
    Array.prototype.slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (t) {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
          var w = document.createElement('span'); w.className = 'w';
          var i = document.createElement('span'); i.className = 'wi' + (marked ? ' mk' : '');
          i.textContent = t; w.appendChild(i); frag.appendChild(w);
        });
        node.replaceChild(frag, n);
      } else if (n.nodeType === 1) {
        var span = n; var isMark = span.classList.contains('mark');
        if (isMark) span.classList.add('mark-off');
        split(span, isMark || marked);
      }
    });
  }
  split(h1, false);
  root.classList.add('m-ready');

  /* Hero entrance */
  var tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.1 });
  tl.fromTo('.hero .label', { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.6 }, 0)
    .fromTo('.hero h1 .wi', { yPercent: 115 }, { yPercent: 0, duration: 0.9, stagger: 0.055 }, 0.05)
    .to('.hero h1 .wi.mk', { '--u': '100%', duration: 0.7, stagger: 0.08, ease: 'power2.inOut' }, 0.75)
    .fromTo('.hero .lede', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8 }, 0.55)
    .fromTo('.hero-actions', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8 }, 0.7)
    .fromTo('.hero-art .browser', { opacity: 0, y: 70, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 1.1 }, 0.35)
    .fromTo('.hero-art .phone', { opacity: 0, y: 110, rotate: 5 }, { opacity: 1, y: 0, rotate: 0, duration: 1.1, ease: 'back.out(1.3)' }, 0.75)
    .fromTo('.hero-art .caption', { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.3)
    .fromTo('.stats', { '--line': 0 }, { '--line': 1, duration: 1, ease: 'power2.inOut' }, 0.9)
    .fromTo('.stats div', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, 1.0);

  /* Hero art drifts at two speeds as you scroll */
  gsap.to('.hero-art .phone', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: '.hero-art', start: 'top 70%', end: 'bottom top', scrub: 0.6 } });
  gsap.to('.hero-art .browser', { yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.hero-art', start: 'top 70%', end: 'bottom top', scrub: 0.6 } });

  /* Reveal everything else once, as it enters view */
  ScrollTrigger.batch(q('[data-reveal]'), {
    start: 'top 88%', once: true,
    onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.09, overwrite: true }); }
  });

  /* Sample sites: the screen wipes open, the image settles */
  q('.project .browser').forEach(function (b) {
    var img = b.querySelector('.screen img');
    gsap.fromTo(b, { clipPath: 'inset(0 0 100% 0 round 10px)' }, { clipPath: 'inset(0 0 0% 0 round 10px)', duration: 1.1, ease: 'power3.inOut', scrollTrigger: { trigger: b, start: 'top 85%', once: true } });
    gsap.fromTo(img, { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: b, start: 'top 90%', end: 'bottom 30%', scrub: 0.6 } });
  });

  /* Thin progress line at the top of the page */
  var bar = document.createElement('div'); bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
  gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();

/* Hero art tilts toward the pointer (mouse and trackpad only) */
(function () {
  var root = document.documentElement, art = document.querySelector('.hero-art');
  if (!art || !root.classList.contains('m') || !window.gsap || !matchMedia('(pointer: fine)').matches) return;
  art.classList.add('tilt');
  gsap.set(art, { transformPerspective: 1100 });
  gsap.set(art.querySelector('.phone'), { z: 70 });
  var rx = gsap.quickTo(art, 'rotationX', { duration: 0.6, ease: 'power3.out' });
  var ry = gsap.quickTo(art, 'rotationY', { duration: 0.6, ease: 'power3.out' });
  document.querySelector('.hero').addEventListener('pointermove', function (e) {
    var r = art.getBoundingClientRect();
    var x = (e.clientX - (r.left + r.width / 2)) / innerWidth, y = (e.clientY - (r.top + r.height / 2)) / innerHeight;
    ry(Math.max(-9, Math.min(9, x * 22))); rx(Math.max(-7, Math.min(7, -y * 16)));
  });
  document.querySelector('.hero').addEventListener('pointerleave', function () { rx(0); ry(0); });
})();
