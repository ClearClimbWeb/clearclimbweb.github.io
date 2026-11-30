(function () {
  var KB = [
    { k: 'price cost much pay charge rate $ cheap expensive afford quote starter growth plan plans package', a: 'Starter is $399 one time (up to 5 pages). Growth is $499 one time (up to 10 pages). An online store is a custom quote. No monthly bill.' },
    { k: 'long fast quick time week days live launch ready turnaround when', a: 'Most sites go live in about a week, once I have your photos and info.' },
    { k: 'include included get what 399 starter pages', a: 'Starter: up to 5 pages, works great on phones, basic Google setup, a contact form that really sends, a map, and 1 round of changes. Growth ($499) goes to 10 pages, custom look, service-area pages and 3 rounds of changes.' },
    { k: 'deposit payment pay owe own ownership upfront half', a: '50% to start, the rest before it goes live. You own the site once it is paid in full.' },
    { k: 'mockup sample preview example see try free demo before', a: 'Yes, I will make a free homepage mockup so you can see it before you decide anything. Tap "Free mockup" below, or text me your business name.' },
    { k: 'change changes edit update maintenance care monthly later after hours photos', a: 'Changes are free until you are happy at launch. After that, the optional care plan is $25 for any month you need changes. No contract.' },
    { k: 'store shop ecommerce sell products online checkout', a: 'Yes, I build online stores. Those are a custom quote after a quick 10 minute call, since every store is different.' },
    { k: 'guarantee customers calls leads ranking google seo results sales', a: 'Nobody honest can promise a number of customers. What I can do is build a fast, clear site with your phone number at the top and basic Google setup, so people find you and can call.' },
    { k: 'where location florida broward miami palm orlando tampa serve area', a: 'I am based in Florida and work with small businesses around the state. I can work with others by phone and email too.' },
    { k: 'who you evan owner about real person human ai bot', a: 'This chat is an automatic answer box, not a person. I am Evan, a one-person web designer in Florida. Call or text (954) 703-9683 and you get me.' },
    { k: 'contact call text phone email reach number', a: 'Call or text Evan at (954) 703-9683, or email reelhunter24@gmail.com. Replies are usually the same day.' },
    { k: 'domain hosting host cost renew', a: 'Hosting is set up for you. If you want your own .com name, I will help you pick and connect it. That name is bought by you at the registrar, usually around $12 a year.' }
  ];
  var CHIPS = ['How much does it cost?', 'How fast can it go live?', 'Can I see a free mockup?', 'What about changes later?'];
  var stop = 'whats what will get would could should a an the is are do you i me my to for of it can what how does be in on and or'.split(' ');
  function words(s) { return s.toLowerCase().replace(/[^a-z0-9$ ]/g, ' ').split(/\s+/).filter(function (w) { return w && stop.indexOf(w) < 0; }); }
  function answer(q) {
    var w = words(q), best = null, bs = 0;
    KB.forEach(function (e) {
      var ks = e.k.split(' '), s = 0;
      w.forEach(function (x) { ks.forEach(function (k) { if (k === x || k + 's' === x || x + 's' === k) s++; }); });
      if (s > bs) { bs = s; best = e; }
    });
    return bs ? best.a : null;
  }
  var css = '#cc-h{position:fixed;right:18px;bottom:18px;z-index:70;font:15px/1.45 system-ui,-apple-system,Segoe UI,sans-serif;color:#111}' +
    '#cc-h button{font:inherit;cursor:pointer}' +
    '#cc-t{background:#111;color:#fff;border:2px solid #111;border-radius:999px;padding:12px 20px;font-weight:700;box-shadow:0 6px 24px rgba(0,0,0,.18)}#cc-t:hover{background:#fff;color:#111}' +
    '#cc-p{display:none;position:absolute;right:0;bottom:56px;width:min(350px,calc(100vw - 36px));background:#fafaf8;border:2px solid #111;border-radius:6px;box-shadow:0 12px 40px rgba(0,0,0,.2);overflow:hidden}#cc-h.open #cc-p{display:block}' +
    '#cc-p header{background:#111;color:#fff;padding:12px 16px}#cc-p header b{display:block}#cc-p header span{font-size:13px;opacity:.8}' +
    '#cc-l{padding:12px 14px;height:min(300px,42vh);overflow:auto;display:flex;flex-direction:column;gap:8px}' +
    '.cm{max-width:88%;padding:9px 12px;border-radius:6px;font-size:14.5px;white-space:pre-wrap}.cm.b{background:#f0f0ec;border-left:3px solid #111;align-self:flex-start}.cm.u{background:#111;color:#fff;align-self:flex-end}' +
    '#cc-c{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px}#cc-c button{background:#fff;border:1px solid #111;border-radius:999px;padding:5px 11px;font-size:13px}' +
    '#cc-i{display:flex;gap:6px;padding:10px 14px;border-top:1px solid #e1e1dc;background:#fff}#cc-i input{flex:1;min-width:0;border:1px solid #bbb;border-radius:4px;padding:9px;font:inherit}#cc-i button{background:#111;color:#fff;border:0;border-radius:4px;padding:0 14px;font-weight:700}' +
    '#cc-f{display:flex;gap:6px;padding:0 14px 12px;background:#fff}#cc-f a{flex:1;text-align:center;text-decoration:none;font-weight:700;padding:8px 4px;border:2px solid #111;border-radius:4px;color:#111;font-size:13.5px}#cc-f a.p{background:#111;color:#fff}';
  var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
  var h = document.createElement('div'); h.id = 'cc-h';
  h.innerHTML = '<div id="cc-p" role="dialog" aria-label="Chat"><header><b>Ask a question</b><span>Instant answers. Not a person. Evan replies same day by call or text.</span></header><div id="cc-l" aria-live="polite"></div><div id="cc-c"></div><form id="cc-i"><input id="cc-q" type="text" placeholder="Type your question" aria-label="Type your question" autocomplete="off"><button>Ask</button></form><div id="cc-f"><a class="p" href="tel:+19547039683">Call Evan</a><a href="sms:+19547039683">Text</a><a href="#contact" id="cc-m">Free mockup</a></div></div><button id="cc-t" type="button" aria-expanded="false">Questions?</button>';
  document.body.appendChild(h);
  var L = h.querySelector('#cc-l'), t = h.querySelector('#cc-t'), q = h.querySelector('#cc-q'), C = h.querySelector('#cc-c');
  function add(c, x) { var d = document.createElement('div'); d.className = 'cm ' + c; d.textContent = x; L.appendChild(d); L.scrollTop = L.scrollHeight; }
  function ask(x) {
    add('u', x);
    setTimeout(function () { add('b', answer(x) || 'I do not have a good answer for that one. Text or call Evan at (954) 703-9683 and he will answer it himself, usually the same day.'); }, 350);
  }
  add('b', 'Hi. Ask me about prices, timing or what you get. I am an answer box, not a person.');
  CHIPS.forEach(function (c) { var b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.onclick = function () { ask(c); }; C.appendChild(b); });
  h.querySelector('#cc-i').onsubmit = function (e) { e.preventDefault(); var v = q.value.trim(); if (v) { q.value = ''; ask(v); } };
  t.onclick = function () { var o = h.classList.toggle('open'); t.setAttribute('aria-expanded', o); t.textContent = o ? 'Close' : 'Questions?'; if (o) q.focus(); };
  h.querySelector('#cc-m').onclick = function () { h.classList.remove('open'); t.textContent = 'Questions?'; };
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && h.classList.contains('open')) t.onclick(); });
})();
