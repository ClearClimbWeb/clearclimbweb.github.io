/* Lawn mowing price calculator. Pure maths first (testable in node), page wiring after. */
var WEEKS_PER_MONTH = 52 / 12;

function mowPrice(v) {
  var site = v.onsite / 60, out = (v.onsite + v.drive) / 60;
  var labor = v.crew * out * v.wage * (1 + v.burden / 100);
  var equip = v.equip * site;
  var over = v.overhead / (v.hours * WEEKS_PER_MONTH) * out;
  var cost = labor + equip + over + v.extra;
  var exact = cost / (1 - v.margin / 100);
  // Shave float noise so an exact $50 doesn't round up to $51.
  var price = Math.ceil(Math.round(exact * 100) / 100);
  return { labor: labor, equip: equip, over: over, cost: cost, exact: exact, price: price, profit: price - cost,
    weekly: price * WEEKS_PER_MONTH, biweekly: price * WEEKS_PER_MONTH / 2 };
}

function mowProblem(v) {
  for (var k in v) if (k !== 'current' && (!isFinite(v[k]) || v[k] < 0)) return 'Fill in every box with a number that is zero or more.';
  if (v.crew < 1) return 'The crew needs at least one person.';
  if (v.hours <= 0) return 'Put in how many hours the crew is out each week.';
  if (v.margin > 90) return 'Use a profit of 90% or less.';
  if (v.onsite + v.drive <= 0) return 'Put in the time this yard takes.';
  return '';
}

if (typeof module !== 'undefined') module.exports = { mowPrice: mowPrice, mowProblem: mowProblem };

if (typeof document !== 'undefined') (function () {
  var $ = function (id) { return document.getElementById(id); };
  var ids = ['onsite', 'drive', 'extra', 'crew', 'wage', 'burden', 'equip', 'overhead', 'hours', 'margin', 'current'];
  var money = function (n) { return (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var whole = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };

  var q = new URLSearchParams(location.search);
  ids.forEach(function (id) { var s = q.get(id); if (s !== null && s !== '' && isFinite(s)) $(id).value = s; });

  function run() {
    var v = {};
    ids.forEach(function (id) { v[id] = $(id).value === '' ? NaN : Number($(id).value); });
    var bad = mowProblem(v);
    $('err').hidden = !bad; $('err').textContent = bad;
    $('copy').disabled = !!bad;
    if (bad) {
      $('price').textContent = $('bar').textContent = '–'; $('exact').textContent = ''; $('now').hidden = true;
      ['labor', 'equip', 'over', 'extra', 'cost', 'profit', 'week', 'bi'].forEach(function (k) { $('d-' + k).textContent = '–'; });
      return;
    }
    var r = mowPrice(v);
    $('price').textContent = $('bar').textContent = whole(r.price);
    $('exact').textContent = money(r.exact) + ' before rounding up';
    $('d-labor').textContent = money(r.labor); $('d-equip').textContent = money(r.equip);
    $('d-over').textContent = money(r.over); $('d-extra').textContent = money(v.extra);
    $('d-cost').textContent = money(r.cost); $('d-profit').textContent = money(r.profit);
    $('d-week').textContent = whole(r.weekly); $('d-bi').textContent = whole(r.biweekly);
    var show = v.current > 0; $('now').hidden = !show;
    if (show) {
      var keep = v.current - r.cost, pct = Math.round(Math.abs(keep) / v.current * 100);
      $('now').textContent = keep < 0
        ? 'At ' + money(v.current) + ' you lose ' + money(-keep) + ' every time you cut this yard.'
        : 'At ' + money(v.current) + ' you keep ' + money(keep) + ' a cut, which is ' + pct + '%.';
    }
  }
  $('calc').addEventListener('input', run);
  $('copy').addEventListener('click', function () {
    var p = new URLSearchParams();
    ids.forEach(function (id) { if ($(id).value !== '') p.set(id, $(id).value); });
    var link = location.origin + location.pathname + '?' + p, b = this;
    var done = function () { b.textContent = 'Link copied'; setTimeout(function () { b.textContent = 'Copy link with my numbers'; }, 2500); };
    if (navigator.clipboard) navigator.clipboard.writeText(link).then(done, function () { prompt('Copy this link:', link); });
    else prompt('Copy this link:', link);
  });
  run();
})();
