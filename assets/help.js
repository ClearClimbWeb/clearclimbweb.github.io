(function () {
  var QA = [
    ['How much does a site cost?', 'Starter is $399 one time (up to 5 pages). Growth is $499 one time (up to 10 pages). Online stores are a custom quote. No monthly bill.'],
    ['How fast can it go live?', 'About a week once I have your photos and info.'],
    ['What do I get for $399?', 'Up to 5 pages, works great on phones, basic search setup, a contact form that really sends, a map, and 1 round of changes.'],
    ['How does payment work?', '50% to start, the rest before it goes live. You own the site once it is paid in full.'],
    ['Can I try before I pay?', 'Yes. I will make a free homepage mockup so you can see it first. Just ask.'],
    ['What if I want changes later?', 'Changes are free until you are happy at launch. After that, an optional $25 care plan covers a month of changes. No contract.']
  ];
  var css = '#cc-h{position:fixed;right:18px;bottom:18px;z-index:70;font:15px/1.45 system-ui,-apple-system,Segoe UI,sans-serif;color:#111}' +
    '#cc-h button{font:inherit;cursor:pointer}' +
    '#cc-t{background:#111;color:#fff;border:2px solid #111;border-radius:999px;padding:12px 20px;font-weight:700;box-shadow:0 6px 24px rgba(0,0,0,.18)}' +
    '#cc-t:hover{background:#fff;color:#111}' +
    '#cc-p{display:none;position:absolute;right:0;bottom:56px;width:min(340px,calc(100vw - 36px));background:#fafaf8;border:2px solid #111;border-radius:6px;box-shadow:0 12px 40px rgba(0,0,0,.2);overflow:hidden}' +
    '#cc-h.open #cc-p{display:block}' +
    '#cc-p header{background:#111;color:#fff;padding:14px 16px}#cc-p header b{display:block;font-size:16px}#cc-p header span{font-size:13px;opacity:.8}' +
    '#cc-b{padding:14px 16px;max-height:46vh;overflow:auto}' +
    '#cc-b .q{display:block;width:100%;text-align:left;background:#fff;border:1px solid #d9d9d3;border-radius:4px;padding:10px 12px;margin:0 0 8px;color:#111}' +
    '#cc-b .q:hover,#cc-b .q:focus-visible{border-color:#111}' +
    '#cc-b .a{background:#f0f0ec;border-left:3px solid #111;padding:10px 12px;margin:0 0 10px;font-size:14.5px}' +
    '#cc-f{display:flex;gap:8px;padding:12px 16px;border-top:1px solid #e1e1dc;background:#fff}' +
    '#cc-f a{flex:1;text-align:center;text-decoration:none;font-weight:700;padding:10px 8px;border:2px solid #111;border-radius:4px;color:#111;font-size:14px}' +
    '#cc-f a.p{background:#111;color:#fff}' +
    '@media (prefers-reduced-motion:no-preference){#cc-p{animation:ccin .18s ease-out}@keyframes ccin{from{opacity:0;transform:translateY(6px)}}}';
  var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
  var h = document.createElement('div'); h.id = 'cc-h';
  h.innerHTML = '<div id="cc-p" role="dialog" aria-label="Quick answers"><header><b>Quick answers</b><span>Or reach Evan directly. Replies are usually the same day.</span></header><div id="cc-b"></div><div id="cc-f"><a class="p" href="tel:+19547039683">Call Evan</a><a href="sms:+19547039683">Text</a><a href="#contact" id="cc-m">Free mockup</a></div><div style="padding:0 16px 14px;background:#fff"><button type="button" id="cc-ai" style="width:100%;padding:10px;border:2px dashed #111;background:#fff;border-radius:4px;font-weight:700">Ask anything (AI chat)</button></div></div><button id="cc-t" type="button" aria-expanded="false">Questions?</button>';
  document.body.appendChild(h);
  var b = h.querySelector('#cc-b'), t = h.querySelector('#cc-t');
  function list() {
    b.innerHTML = '';
    QA.forEach(function (x) {
      var q = document.createElement('button'); q.type = 'button'; q.className = 'q'; q.textContent = x[0];
      q.onclick = function () { b.innerHTML = ''; var a = document.createElement('div'); a.className = 'a'; a.textContent = x[1]; b.appendChild(a);
        var back = document.createElement('button'); back.type = 'button'; back.className = 'q'; back.textContent = 'More questions'; back.onclick = list; b.appendChild(back); back.focus(); };
      b.appendChild(q);
    });
  }
  list();
  t.onclick = function () { var o = h.classList.toggle('open'); t.setAttribute('aria-expanded', o); t.textContent = o ? 'Close' : 'Questions?'; };
  h.querySelector('#cc-m').onclick = function () { h.classList.remove('open'); t.textContent = 'Questions?'; };
  var aiLoaded = false;
  h.querySelector('#cc-ai').onclick = function () {
    var btn = this; btn.textContent = 'Loading chat...';
    function openIt() {
      h.classList.remove('open'); t.textContent = 'Questions?'; h.style.display = 'none';
      var n = 0, iv = setInterval(function () {
        var c = document.querySelector('#my-chat-widget-container button, #my-chat-widget-container [class*="launcher"], #my-chat-widget-container [class*="bubble"]');
        if (c) { c.click(); clearInterval(iv); } else if (++n > 40) { clearInterval(iv); h.style.display = ''; btn.textContent = 'Chat unavailable. Call or text Evan.'; }
      }, 250);
    }
    if (aiLoaded) return openIt();
    aiLoaded = true;
    var d = document.createElement('div'); d.id = 'my-chat-widget-container'; document.body.appendChild(d);
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://storage.googleapis.com/mychatbot-widget-assets/v1/style.css'; document.head.appendChild(l);
    var j = document.createElement('script'); j.src = 'https://storage.googleapis.com/mychatbot-widget-assets/v1/widget.js'; j.async = true;
    j.onload = function () {
      MyChatBot.mount('#my-chat-widget-container', { account_id: "9fd5c7e4-4a4f-44eb-ac74-d5fc33c3d401", widget_id: "main-site", api_url: 'https://api.mychatbot.app', assistant_name: "Ask Evan's site", color: "#141414", lang: 'en', ad_widget_title: '', ad_widget_description: '', ad_popup_messages: [] });
      openIt();
    };
    j.onerror = function () { aiLoaded = false; btn.textContent = 'Chat unavailable. Call or text Evan.'; };
    document.body.appendChild(j);
  };
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && h.classList.contains('open')) t.onclick(); });
})();
