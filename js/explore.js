/* Explore: the whole shop as a full-screen 3D feed.
   Swipe up and down for the next design, left and right to change aisle
   (hoodies, knits, tees, posters, mugs). It plays by itself until you touch it.
   Opens at #explore. */
(function () {
  var start = function () {
    var A = window.shopAPI, esc = A.esc, money = A.money;
    var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var STEP = 5200; // ms per design when playing

    var AISLES = [
      { key: 'hoodie', name: 'Hoodies' }, { key: 'sweater', name: 'Knits' }, { key: 'tee', name: 'Tees' },
      { key: 'poster', name: 'Posters' }, { key: 'mug', name: 'Mugs' }
    ].map(function (a) { a.items = A.products.filter(function (p) { return (p.type || 'hoodie') === a.key; }); return a; })
      .filter(function (a) { return a.items.length; });

    var short = function (p) { return p.name.replace(/\s+(hoodie|tee|t-shirt|knit sweater|sweater|knit|poster|mug)$/i, ''); };
    var light = function (hex) { var n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) > 150; };
    // the headline fills the width: shorter names get bigger type
    var fit = function (t) {
      var words = t.split(/\s+/), longest = Math.max.apply(null, words.map(function (w) { return w.length; }));
      var byWord = 86 / (longest * .74), byLen = t.length <= 8 ? 24 : t.length <= 14 ? 19 : t.length <= 22 ? 15 : 12.5;
      return Math.min(byWord, byLen).toFixed(2);
    };
    var face = function (p, view) {
      if (p.photos) return '<img src="assets/p/cut/' + p.id + '.webp" alt="" draggable="false" decoding="async" loading="lazy">';
      return A.svg(p, view);
    };

    var slide = function (p, i) {
      var lt = light(p.body), turns = !p.photos && A.hasBack(p), t = short(p), sizes = A.sizesFor(p);
      return '<article class="ex-slide t-' + (p.type || 'hoodie') + ' ' + (lt ? 'is-light' : 'is-dark') + '" data-id="' + p.id + '" data-i="' + i + '" style="--tint:' + p.body + ';--accent:' + (p.ink2 || p.ink || '#FFD166') + ';--fs:' + fit(t) + '" aria-label="' + esc(p.name) + '">' +
        '<div class="ex-scene" aria-hidden="true"><div class="ex-floor"></div><div class="ex-glow"></div>' +
          '<p class="ex-head">' + esc(t) + '.</p>' +
          '<div class="ex-podium"><i></i></div>' +
          '<div class="ex-prod' + (turns ? ' turns' : '') + ' ex-' + (p.type || 'hoodie') + '"><div class="ex-spin">' +
            '<div class="ex-face">' + face(p, 'front') + '</div>' + (turns ? '<div class="ex-face ex-back">' + face(p, 'back') + '</div>' : '') +
          '</div></div>' +
        '</div>' +
        '<div class="ex-info">' +
          (p.badge ? '<span class="ex-badge">' + esc(p.badge) + '</span>' : '') +
          '<h2 class="ex-name">' + esc(p.name) + '</h2>' +
          '<p class="ex-blurb">' + esc(p.blurb) + '</p>' +
          '<div class="ex-buy">' +
            (sizes.length > 1 ? '<div class="ex-sizes" role="radiogroup" aria-label="Size">' + sizes.map(function (z) { return '<button type="button" role="radio" aria-checked="false" data-size="' + esc(z) + '">' + esc(A.sizeName(z)) + '</button>'; }).join('') + '</div>' : '') +
            '<button class="ex-add" type="button" data-one="' + (sizes.length > 1 ? '' : esc(sizes[0])) + '"><span>Add to bag</span><b>' + money(p.price) + '</b></button>' +
          '</div>' +
          '<a class="ex-more" href="#' + p.id + '">Full details</a>' +
          (turns ? '<span class="ex-turn">Tap the ' + (p.type === 'mug' ? 'mug' : 'design') + ' to turn it</span>' : '') +
        '</div>' +
      '</article>';
    };

    var root = document.createElement('div');
    root.className = 'ex'; root.id = 'explore'; root.hidden = true;
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Explore every design');
    root.innerHTML =
      '<div class="ex-top">' +
        '<div class="ex-tabs" role="tablist">' + AISLES.map(function (a, k) { return '<button type="button" role="tab" data-k="' + k + '">' + a.name + '</button>'; }).join('') + '</div>' +
        '<div class="ex-ctl">' +
          '<button class="ex-play" type="button" aria-label="Pause"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="i-pause" d="M6 4h3v12H6zM11 4h3v12h-3z"/><path class="i-play" d="M6 4l10 6-10 6z"/></svg></button>' +
          '<button class="ex-bag" type="button" aria-label="Open bag"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg><span class="ex-n"></span></button>' +
          '<button class="ex-close" type="button" aria-label="Close"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>' +
        '</div>' +
        '<div class="ex-prog"></div>' +
      '</div>' +
      '<div class="ex-x">' + AISLES.map(function (a, k) {
        return '<section class="ex-col" data-k="' + k + '" aria-label="' + a.name + '">' + a.items.map(slide).join('') + '</section>';
      }).join('') + '</div>' +
      '<div class="ex-hint" aria-hidden="true"><span class="ex-hint-v">Swipe up for the next design</span><span class="ex-hint-h">Swipe sideways for ' + AISLES.slice(1).map(function (a) { return a.name.toLowerCase(); }).join(', ') + '</span></div>';
    document.body.appendChild(root);

    var X = $('.ex-x', root), cols = $$('.ex-col', root), tabs = $$('.ex-tabs button', root), prog = $('.ex-prog', root);
    var playBtn = $('.ex-play', root);
    var k = 0, i = 0, timer = 0, rest = 0, paused = false, held = false, open = false, opener = null, cameByHash = false;

    var col = function () { return cols[k]; };
    var slides = function (c) { return $$('.ex-slide', c || col()); };
    var active = function () { return slides()[i]; };

    var drawProg = function () {
      var n = AISLES[k].items.length;
      prog.innerHTML = Array.apply(null, Array(n)).map(function (_, j) { return '<i class="' + (j < i ? 'done' : j === i ? 'now' : '') + '"><b></b></i>'; }).join('');
      prog.classList.toggle('many', n > 14);
    };
    var mark = function () {
      tabs.forEach(function (t, j) { t.setAttribute('aria-selected', j === k); });
      var on = active();
      $$('.ex-slide.on', root).forEach(function (s) { if (s !== on) s.classList.remove('on'); });
      if (on && !on.classList.contains('on')) {
        on.classList.add('on');
        // load the neighbours' pictures early
        [on.previousElementSibling, on.nextElementSibling].forEach(function (s) { if (s) $$('img', s).forEach(function (im) { im.loading = 'eager'; }); });
      }
      drawProg(); restartBar();
      var t = $('.ex-tabs [aria-selected="true"]', root); if (t) t.scrollIntoView({ block: 'nearest', inline: 'center' });
    };
    var restartBar = function () {
      var b = $('.now b', prog); if (!b) return;
      b.style.animation = 'none'; void b.offsetWidth; b.style.animation = '';
      b.style.animationDuration = STEP + 'ms';
      root.classList.toggle('stopped', paused || held || still);
    };

    // where are we? read it off the scroll positions
    var raf = 0;
    var read = function () {
      raf = 0;
      var nk = Math.round(X.scrollLeft / X.clientWidth); nk = Math.max(0, Math.min(cols.length - 1, nk));
      var c = cols[nk], ni = Math.round(c.scrollTop / c.clientHeight); ni = Math.max(0, Math.min(slides(c).length - 1, ni));
      if (nk !== k || ni !== i) { k = nk; i = ni; mark(); }
    };
    var onScroll = function () { if (!raf) raf = requestAnimationFrame(read); };
    X.addEventListener('scroll', onScroll, { passive: true });
    cols.forEach(function (c) { c.addEventListener('scroll', onScroll, { passive: true }); });

    var smooth = function () { return still ? 'auto' : 'smooth'; };
    var goTo = function (nk, ni) {
      nk = (nk + cols.length) % cols.length;
      var c = cols[nk], n = slides(c).length; ni = Math.max(0, Math.min(n - 1, ni));
      if (nk !== k) { c.scrollTo({ top: ni * c.clientHeight, behavior: 'auto' }); X.scrollTo({ left: nk * X.clientWidth, behavior: smooth() }); }
      else c.scrollTo({ top: ni * c.clientHeight, behavior: smooth() });
    };
    var next = function () {
      var n = slides().length;
      if (i < n - 1) goTo(k, i + 1); else goTo(k + 1, 0);
    };

    // autoplay, with a pause whenever someone is touching or reading
    var play = function () {
      clearInterval(timer); timer = 0;
      if (!open || paused || still) { restartBar(); return; }
      timer = setInterval(function () { if (!document.hidden && !held) next(); }, STEP);
      restartBar();
    };
    var touched = function () {
      held = true; clearTimeout(rest); clearInterval(timer); timer = 0; restartBar();
      rest = setTimeout(function () { held = false; play(); }, 7000);
    };
    ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach(function (ev) { root.addEventListener(ev, touched, { passive: true }); });
    var setPaused = function (v) {
      paused = v; playBtn.setAttribute('aria-label', v ? 'Play' : 'Pause'); root.classList.toggle('paused', v);
      if (!v) { held = false; clearTimeout(rest); }
      play();
    };
    playBtn.addEventListener('click', function () { setPaused(!paused); });

    // depth: the scene leans toward the pointer (or the phone's tilt)
    var lean = function (x, y) {
      var s = active(); if (!s) return;
      s.style.setProperty('--lx', x.toFixed(3)); s.style.setProperty('--ly', y.toFixed(3));
    };
    if (!still) {
      root.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') lean(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5); });
      addEventListener('deviceorientation', function (e) {
        if (!open || e.gamma == null) return;
        lean(Math.max(-1, Math.min(1, e.gamma / 30)) / 2, Math.max(-1, Math.min(1, (e.beta - 45) / 30)) / 2);
      });
    }

    // taps: turn, pick a size, add, go to the bag
    var flash = function (btn, html, ms) { var was = btn.dataset.was || (btn.dataset.was = btn.innerHTML); btn.innerHTML = html; clearTimeout(btn._t); btn._t = setTimeout(function () { btn.innerHTML = was; btn.classList.remove('added'); }, ms); };
    var bagN = function () { var n = A.count(); $('.ex-n', root).textContent = n || ''; root.classList.toggle('has-bag', n > 0); };
    root.addEventListener('click', function (e) {
      var t = e.target;
      var tab = t.closest('.ex-tabs button'); if (tab) return goTo(+tab.dataset.k, 0);
      if (t.closest('.ex-close')) return close();
      if (t.closest('.ex-bag')) return A.openBag();
      var s = t.closest('.ex-slide'); if (!s) return;
      var p = A.byId[s.dataset.id];
      var sz = t.closest('.ex-sizes button');
      if (sz) { $$('.ex-sizes button', s).forEach(function (b) { b.setAttribute('aria-checked', b === sz); }); s.classList.remove('need'); return; }
      var add = t.closest('.ex-add');
      if (add) {
        if (add.classList.contains('added')) return A.openBag();
        var pick = $('.ex-sizes [aria-checked="true"]', s), size = add.dataset.one || (pick && pick.dataset.size);
        if (!size) { s.classList.remove('need'); void s.offsetWidth; s.classList.add('need'); return; }
        A.add(p.id, size, 1); bagN();
        add.classList.add('added');
        var n = A.count(), b = A.bundle;
        flash(add, '<span>Added. View bag</span><b>' + (n === b.qty - 1 ? 'Add 1 more, save ' + b.percentOff + '%' : n >= b.qty ? b.percentOff + '% off applied' : '✓') + '</b>', 3200);
        return;
      }
      if (t.closest('.ex-more')) { held = false; return; }
      var prod = t.closest('.ex-prod.turns');
      if (prod) prod.classList.toggle('flip');
    });

    // keyboard: arrows move in both directions, space pauses
    root.addEventListener('keydown', function (e) {
      if (e.target.closest('input, textarea')) return;
      var d = { ArrowDown: [0, 1], ArrowUp: [0, -1], ArrowRight: [1, 0], ArrowLeft: [-1, 0], PageDown: [0, 1], PageUp: [0, -1] }[e.key];
      if (d) { e.preventDefault(); if (d[0]) goTo(k + d[0], 0); else goTo(k, i + d[1]); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); setPaused(!paused); }
    });

    var show = function (startId) {
      if (open) return;
      open = true; opener = document.activeElement;
      root.hidden = false; document.documentElement.classList.add('ex-lock');
      bagN();
      var nk = 0, ni = 0;
      if (startId) AISLES.forEach(function (a, ak) { a.items.forEach(function (p, pi) { if (p.id === startId) { nk = ak; ni = pi; } }); });
      requestAnimationFrame(function () {
        X.scrollLeft = nk * X.clientWidth; cols[nk].scrollTop = ni * cols[nk].clientHeight;
        k = nk; i = ni; mark(); root.classList.add('in');
        $('.ex-close', root).focus({ preventScroll: true });
        play();
        try { if (!localStorage.getItem('ex-hinted')) { root.classList.add('hinting'); setTimeout(function () { root.classList.remove('hinting'); }, 4200); localStorage.setItem('ex-hinted', '1'); } } catch (x) {}
      });
    };
    var hide = function () {
      if (!open) return;
      open = false; clearInterval(timer); clearTimeout(rest); timer = 0;
      root.classList.remove('in'); root.hidden = true; document.documentElement.classList.remove('ex-lock');
      if (opener && opener.focus) opener.focus({ preventScroll: true });
    };
    var close = function () {
      if (cameByHash) { cameByHash = false; history.back(); }
      else if (location.hash === '#explore') { try { history.replaceState(null, '', location.pathname + location.search); } catch (x) {} hide(); }
      else hide();
    };
    var fromHash = function (first) {
      if (location.hash === '#explore') { cameByHash = !first; show(); }
      else if (open) { var p = A.byId[location.hash.slice(1)]; hide(); if (p) cameByHash = false; }
    };
    addEventListener('hashchange', function () { fromHash(false); });
    fromHash(true);
    window.shopExplore = function (id) { show(id); };
    addEventListener('resize', function () { if (open) { X.scrollLeft = k * X.clientWidth; col().scrollTop = i * col().clientHeight; } });
  };
  if (window.shopAPI) start(); else document.addEventListener('shop:ready', start, { once: true });
})();
