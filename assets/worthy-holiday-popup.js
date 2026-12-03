/* Worthy group Christmas popup 2026-27 (v2: short, bright, illustrated).
   One component for worthy.nz, worthyproducts.nz and dutchrusk.co.nz; each
   site passes its own copy and colours. No libraries. Shows once per visitor
   between cfg.start and cfg.end (NZ time), never on cart / checkout / account
   / login / admin paths, 2.5 s after the page has finished loading. */
(function () {
  'use strict';

  var CSS = [
    '.why{--bg:#fff4dc;--glow:#fde3a7;--a:#b13924;--b:#fdb714;--c:#66270f;--rib:#fff7e6;--tree:#2e6b46;--tree2:#3f8a5c;--star:#fdb714;--snow:#ffffff;',
    '--ink:#2b211a;--head:#b13924;--pill:#b13924;--pill-ink:#fff;--btn:#66270f;--btn-ink:#fff;--hf:inherit;--bf:inherit;--r:18px;--br:999px;',
    'position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:20px;font-family:var(--bf)}',
    '.why__scrim{display:block!important;position:absolute;top:0;right:0;bottom:0;left:0;background:rgba(15,15,25,.5);opacity:0;transition:opacity .3s ease}',
    '.why__card{position:relative;display:grid;grid-template-columns:320px 1fr;width:100%;max-width:800px;background:#fff;color:var(--ink);border-radius:var(--r);overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.3);opacity:0;transform:translateY(14px) scale(.98);transition:opacity .3s ease,transform .35s cubic-bezier(.2,.8,.2,1)}',
    '.why.is-open .why__scrim{opacity:1}.why.is-open .why__card{opacity:1;transform:none}',
    '.why__art{position:relative;background:var(--bg);min-height:380px}',
    '.why__art--photo{background-color:#e0102f;background-size:cover;background-repeat:no-repeat}.why__art--photo::after{display:none}','.why__art-script{position:absolute;top:30px;left:0;right:0;margin:0;text-align:center;font-family:"Great Vibes","Brush Script MT",cursive;font-size:60px;line-height:.9;color:#fff;text-shadow:0 2px 14px rgba(120,0,10,.25)}','.why__script--m{display:none}','.why__band{position:absolute;left:0;right:0;top:0;height:6px;display:flex;z-index:4}.why__band i{flex:1}','.why__logo{display:block;height:44px;width:auto;max-width:200px;margin:0 0 20px;object-fit:contain;object-position:left center}','.why__art-script span{display:block;margin-top:12px;font-family:var(--bf);font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;text-shadow:none}','.why__art svg{position:absolute;inset:0;z-index:1;width:100%;height:100%;display:block}','.why__art::after{content:"";position:absolute;left:0;right:0;bottom:0;height:22px;background:var(--snow)}',
    '.why__main{padding:40px 40px 34px;display:flex;flex-direction:column;justify-content:center}',
    '.why__script{margin:0 0 2px;font-family:"Great Vibes","Brush Script MT",cursive;font-size:34px;line-height:1;color:var(--sc,var(--a));font-weight:400}',
    '.why__title{margin:0 0 14px;font-family:var(--hf);font-size:30px;line-height:1.12;font-weight:700;color:var(--head);letter-spacing:-.015em}',
    '.why__lead{display:inline-block;align-self:flex-start;margin:0 0 18px;padding:8px 16px;border-radius:var(--br);background:var(--pill);color:var(--pill-ink);font-size:13px;font-weight:700;letter-spacing:.03em;text-transform:uppercase}',
    '.why__msg{margin:0 0 22px;font-size:16px;line-height:1.5;color:var(--ink)}',
    '.why__dates{display:flex;flex-wrap:wrap;align-items:center;gap:10px 20px;margin:0 0 26px}',
    '.why__d{display:flex;align-items:center;gap:9px}',
    '.why__dl{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--pill)}',
    '.why__dv{display:inline-block;padding:7px 15px;border-radius:999px;background:var(--pill);color:var(--pill-ink);font-size:14px;font-weight:700;letter-spacing:.02em;white-space:nowrap}',
    '.why__btn{align-self:flex-start;cursor:pointer;border:0;border-radius:var(--br);background:var(--btn);color:var(--btn-ink);font:inherit;font-weight:700;font-size:15px;padding:13px 30px;min-height:46px;transition:transform .15s ease,filter .15s ease}',
    '.why__btn:hover{transform:translateY(-1px);filter:brightness(1.1)}',
    '.why__x{position:absolute;top:12px;right:12px;z-index:3;width:40px;height:40px;border:0;border-radius:50%;background:#fff;color:var(--ink);box-shadow:0 2px 10px rgba(0,0,0,.15);cursor:pointer;display:flex;align-items:center;justify-content:center}',
    '.why :focus-visible{outline:3px solid var(--b);outline-offset:2px}',
    '.why__sway{transform-origin:50% 0;animation:whySway 4.5s ease-in-out infinite}',
    '.why__sway.d2{animation-delay:-1.5s;animation-duration:5.2s}.why__sway.d3{animation-delay:-3s;animation-duration:4s}',
    '.why__tw{animation:whyTw 2.6s ease-in-out infinite}.why__tw.d2{animation-delay:-.9s}.why__tw.d3{animation-delay:-1.7s}',
    '@keyframes whySway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}',
    '@keyframes whyTw{0%,100%{opacity:1}50%{opacity:.25}}',
    '@media (max-width:640px){.why{align-items:flex-end;padding:0}',
    '.why__card{grid-template-columns:1fr;max-height:92vh;overflow:auto;border-radius:var(--r) var(--r) 0 0;transform:translateY(40px)}',
    '.why__art{min-height:0;height:210px}.why__art--photo{background-position:50% 92%!important}.why__art--photo .why__art-script{display:none}.why__script--m{display:block}.why__logo{height:34px;margin-bottom:12px}.why__art-script{top:20px;font-size:46px}.why__art-script span{margin-top:8px;font-size:11px}',
    '.why__main{padding:22px 22px calc(22px + env(safe-area-inset-bottom))}',
    '.why__script{font-size:28px}.why__title{font-size:24px;margin-bottom:12px}.why__lead{font-size:12px;margin-bottom:14px}',
    '.why__msg{font-size:15px;margin-bottom:16px}.why__dates{margin-bottom:18px}.why__dates{gap:10px 14px}.why__dv{font-size:13px;padding:6px 12px}',
    '.why__btn{align-self:stretch;width:100%}}',
    '@media (prefers-reduced-motion:reduce){.why__scrim,.why__card{transition:none}.why__sway,.why__tw{animation:none}}'
  ].join('');

  /* Hand-built scene: hanging baubles, a pine tree, a stack of wrapped gifts
     and snow. Every colour is a CSS variable so each brand recolours it. */
  function bauble(x, len, r, fill, band, cls) {
    return '<g class="why__sway ' + cls + '" style="transform-origin:' + x + 'px 0">' +
      '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + len + '" stroke="var(--c)" stroke-opacity=".35" stroke-width="1.5"/>' +
      '<rect x="' + (x - 5) + '" y="' + (len - 2) + '" width="10" height="8" rx="2" fill="var(--star)"/>' +
      '<circle cx="' + x + '" cy="' + (len + 6 + r) + '" r="' + r + '" fill="' + fill + '"/>' +
      '<path d="M' + (x - r) + ' ' + (len + 6 + r) + 'q' + r + ' ' + (r * 0.45) + ' ' + (2 * r) + ' 0" fill="none" stroke="' + band + '" stroke-width="' + (r * 0.22) + '" stroke-linecap="round"/>' +
      '<circle cx="' + (x - r * 0.38) + '" cy="' + (len + 6 + r * 0.6) + '" r="' + (r * 0.2) + '" fill="#fff" fill-opacity=".55"/></g>';
  }
  function spark(x, y, s, cls) {
    return '<path class="why__tw ' + cls + '" d="M' + x + ' ' + (y - s) + 'L' + (x + s * 0.28) + ' ' + (y - s * 0.28) + 'L' + (x + s) + ' ' + y + 'L' + (x + s * 0.28) + ' ' + (y + s * 0.28) + 'L' + x + ' ' + (y + s) + 'L' + (x - s * 0.28) + ' ' + (y + s * 0.28) + 'L' + (x - s) + ' ' + y + 'L' + (x - s * 0.28) + ' ' + (y - s * 0.28) + 'Z" fill="var(--star)"/>';
  }
  var ART = '<svg viewBox="0 50 300 350" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">' +
    '<circle cx="150" cy="250" r="150" fill="var(--glow)"/>' +
    spark(44, 150, 9, '') + spark(258, 132, 7, 'd2') + spark(236, 210, 5, 'd3') + spark(30, 238, 5, 'd2') + spark(120, 120, 5, 'd3') +
    '<g fill="var(--snow)" fill-opacity=".8"><circle cx="70" cy="200" r="2.5"/><circle cx="205" cy="170" r="2"/><circle cx="270" cy="260" r="2.5"/><circle cx="96" cy="140" r="1.8"/><circle cx="180" cy="230" r="1.6"/><circle cx="20" cy="190" r="2"/></g>' +
    bauble(58, 46, 17, 'var(--a)', 'var(--b)', '') + bauble(150, 78, 21, 'var(--b)', 'var(--a)', 'd2') + bauble(238, 34, 15, 'var(--c)', 'var(--b)', 'd3') +
    /* tree */
    '<g><rect x="222" y="352" width="14" height="22" fill="var(--c)"/>' +
    '<path d="M229 214l40 66h-16l30 44h-18l26 36h-124l26-36h-18l30-44h-16z" fill="var(--tree)"/>' +
    '<path d="M229 214l40 66h-16l30 44h-18l26 36h-62z" fill="var(--tree2)"/>' +
    '<circle cx="214" cy="292" r="4" fill="var(--a)"/><circle cx="246" cy="318" r="4" fill="var(--b)"/><circle cx="208" cy="344" r="4" fill="var(--b)"/><circle cx="256" cy="350" r="4" fill="var(--a)"/><circle cx="234" cy="268" r="3.5" fill="var(--rib)"/>' +
    '<path d="M229 196l4.2 8.6 9.4 1.4-6.8 6.6 1.6 9.4-8.4-4.4-8.4 4.4 1.6-9.4-6.8-6.6 9.4-1.4z" fill="var(--star)"/></g>' +
    /* gifts */
    '<g><rect x="34" y="300" width="128" height="76" rx="4" fill="var(--a)"/><rect x="30" y="290" width="136" height="18" rx="3" fill="var(--a)"/><rect x="30" y="303" width="136" height="5" fill="#000" fill-opacity=".12"/>' +
    '<rect x="90" y="290" width="16" height="86" fill="var(--rib)"/>' +
    '<rect x="62" y="240" width="80" height="52" rx="3" fill="var(--b)"/><rect x="58" y="232" width="88" height="14" rx="3" fill="var(--b)"/><rect x="58" y="242" width="88" height="4" fill="#000" fill-opacity=".1"/>' +
    '<rect x="94" y="232" width="14" height="60" fill="var(--a)"/>' +
    '<path d="M101 232c-14-22-38-16-30-4 6 8 22 6 30 4z" fill="var(--a)"/><path d="M101 232c14-22 38-16 30-4-6 8-22 6-30 4z" fill="var(--a)"/><circle cx="101" cy="231" r="6" fill="var(--c)"/>' +
    '<rect x="164" y="330" width="50" height="46" rx="3" fill="var(--c)"/><rect x="161" y="322" width="56" height="12" rx="3" fill="var(--c)"/><rect x="183" y="322" width="10" height="54" fill="var(--b)"/>' +
    '<path d="M188 322c-8-14-24-10-18-2 4 5 13 4 18 2zM188 322c8-14 24-10 18-2-4 5-13 4-18 2z" fill="var(--b)"/></g>' +
    '<rect x="0" y="374" width="300" height="26" fill="var(--snow)"/><path d="M0 374q40-10 80 0t80 0 80 0 60-4v8H0z" fill="var(--snow)"/>' +
    '</svg>';

  var X = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function markup(c) {
    var dates = (c.dates || []).map(function (d) {
      return '<div class="why__d"><span class="why__dl">' + esc(d.label) + '</span><span class="why__dv">' + esc(d.value) + '</span></div>';
    }).join('');
    return '<div class="why__scrim" data-why-close></div>' +
      '<div class="why__card" role="dialog" aria-modal="true" aria-labelledby="why-title" aria-describedby="why-msg">' +
      '<button type="button" class="why__x" data-why-close aria-label="Close">' + X + '</button>' +
      (c.stripes ? '<div class="why__band" aria-hidden="true">' + c.stripes.map(function (k) { return '<i style="background:' + esc(k) + '"></i>'; }).join('') + '</div>' : '') +
      (c.photo ? '<div class="why__art why__art--photo" style="background-image:url(' + esc(c.photo) + ');background-position:' + esc(c.photoPos || 'center') + '"><p class="why__art-script" aria-hidden="true">' + esc(c.script || 'Merry Christmas') + '<span>and a Happy New Year</span></p></div>' : '<div class="why__art">' + ART + '</div>') +
      '<div class="why__main">' + (c.logo ? '<img class="why__logo" src="' + esc(c.logo) + '" alt="' + esc(c.logoAlt || '') + '" height="44">' : '') + (c.photo ? '<p class="why__script why__script--m">' + esc(c.script || 'Merry Christmas') + '</p>' : '<p class="why__script">' + esc(c.script || 'Merry Christmas') + '</p>') +
      '<h2 class="why__title" id="why-title">' + esc(c.title) + '</h2>' +
      (c.lead ? '<p class="why__lead">' + esc(c.lead) + '</p>' : '') +
      '<p class="why__msg" id="why-msg">' + esc(c.message) + '</p>' +
      '<div class="why__dates">' + dates + '</div>' +
      '<button type="button" class="why__btn" data-why-close>' + esc(c.button || 'Got it') + '</button></div></div>';
  }

  function loadFont() {
    if (document.getElementById('why-font')) return;
    var l = document.createElement('link'); l.id = 'why-font'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap&text=MeryChistaHpNwYSnG%27';
    document.head.appendChild(l);
  }
  function injectCss() {
    if (document.getElementById('why-css')) return;
    var s = document.createElement('style'); s.id = 'why-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }

  function open(c, opts) {
    opts = opts || {};
    injectCss(); loadFont();
    var root = document.createElement('div');
    root.className = 'why'; root.innerHTML = markup(c);
    for (var k in (c.theme || {})) root.style.setProperty('--' + k, c.theme[k]);
    document.body.appendChild(root);
    var card = root.querySelector('.why__card');
    var lastFocus = document.activeElement;
    var prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('is-open'); }); });
    if (!opts.noFocus) root.querySelector('.why__btn').focus({ preventScroll: true });

    function close() {
      store(c.key, String(Date.now()));
      root.classList.remove('is-open');
      document.removeEventListener('keydown', onKey, true);
      document.documentElement.style.overflow = prevOverflow;
      setTimeout(function () { root.remove(); }, 320);
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = card.querySelectorAll('button,a[href]'), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    root.addEventListener('click', function (e) { if (e.target.closest('[data-why-close]')) close(); });
    document.addEventListener('keydown', onKey, true);
    return root;
  }

  /* Shown again every cfg.everyDays (default 7) after the visitor closes it.
     Stores the close time; an old '1' value counts as closed now. */
  var DAY = 864e5;
  function closedRecently(c) {
    var v = store(c.key);
    if (!v) return false;
    var t = +v;
    if (!t || t < 1e12) { store(c.key, String(Date.now())); return true; }
    return Date.now() - t < (c.everyDays || 7) * DAY;
  }

  function shouldShow(c) {
    var now = Date.now();
    if (now < Date.parse(c.start) || now > Date.parse(c.end)) return false;
    if (closedRecently(c)) return false;
    var p = location.pathname.toLowerCase();
    var skip = c.skipPaths || ['/cart', '/checkout', '/account', '/login', '/challenge', '/password', '/my-account', '/wp-admin', '/wp-login'];
    for (var i = 0; i < skip.length; i++) if (p.indexOf(skip[i]) !== -1) return false;
    if (/[?&](elementor-preview|preview_theme_id|design_mode)=/.test(location.search)) return false;
    if (window.Shopify && window.Shopify.designMode) return false;
    return true;
  }

  function init(c) {
    if (!shouldShow(c)) return;
    var go = function () { setTimeout(function () { if (shouldShow(c)) open(c); }, c.delay || 2500); };
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
  }

  window.WorthyHolidayPopup = { init: init, open: open };
})();

if (window.WHY_CFG) window.WorthyHolidayPopup.init(window.WHY_CFG);
