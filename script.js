// ==========================================================================
// KHUSNI ACADEMY · MATEMATIKA SMA — script.js
// Mesin bilingual ID/EN + KaTeX, tema terang/gelap, Kamus Istilah 72 entri,
// navigasi & scrollspy, 6 Laboratorium Matematika Interaktif (Bab 1: Akar,
// Eksponen, Dualitas; Bab 2: AP vs GP, S_∞ & Bola Memantul, Sigma & Teleskopik),
// Kuis 4 Tingkat, serta OSN Study Planner, Arena Pembuktian, dan Checklist.
// ==========================================================================

'use strict';

/* ---------- Penyimpanan Aman (localStorage) ---------- */
const KAStore = (() => {
  let ok = false;
  try {
    const k = '__kam_test__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    ok = true;
  } catch (e) { ok = false; }
  return {
    ok,
    get(key, fallback) {
      if (!ok) return fallback;
      try {
        const v = window.localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set(key, val) {
      if (!ok) return;
      try { window.localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
    },
    getRaw(key, fallback) {
      if (!ok) return fallback;
      try {
        const v = window.localStorage.getItem(key);
        return v === null ? fallback : v;
      } catch (e) { return fallback; }
    },
    setRaw(key, val) {
      if (!ok) return;
      try { window.localStorage.setItem(key, String(val)); } catch (e) {}
    }
  };
})();

const REDUCE_MOTION = !!(window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches);

function isEn() {
  return document.documentElement.getAttribute('data-bahasa') === 'en';
}

function fmtNum(val, decimals = 2) {
  if (!Number.isFinite(val)) return '—';
  const s = Number(val.toFixed(decimals)).toString();
  return isEn() ? s : s.replace('.', ',');
}

/* ---------- Render KaTeX Aman ---------- */
function renderMath(target) {
  const el = target || document.body;
  if (!el) return;
  if (typeof window.renderMathInElement === 'function') {
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false,
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
      });
    } catch (e) {}
  }
}

function initKatex() {
  let tries = 0;
  const attempt = () => {
    if (typeof window.renderMathInElement === 'function') {
      renderMath(document.body);
    } else if (tries < 40) {
      tries++;
      setTimeout(attempt, 90);
    }
  };
  attempt();
}

/* ---------- Bootstrapping ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initBahasa();
  initTema();
  initNavToggle();
  initNavMenu();
  initNavScrolled();
  initScrollProgress();
  initBackToTop();
  initScrollReveal();
  initCountUp();
  initScrollSpy();
  initGradeTabs();
  initGedanken();
  initRevealToggles();
  initFilterGroups();
  initQuizEngine();
  initSurdLab();
  initExpModelLab();
  initExpLogDualityLab();
  initApGpLab();
  initInfSeriesLab();
  initSigmaLab();
  initOsnPlanner();
  initOsnArena();
  initChecklist();
  initVideoTheater();
  initLiteYouTube();
  initGlosarium();
  initKatex();
});

/* ==========================================================================
   1. MESIN BILINGUAL (ID <-> EN)
   ========================================================================== */
function initBahasa() {
  const dict = window.KA_I18N_EN || {};
  const metaEn = window.KA_PAGE_META_EN || {};
  const pageId = document.body.getAttribute('data-page') || 'index';
  const origTitle = document.title;
  const descEl = document.querySelector('meta[name="description"]');
  const origDesc = descEl ? descEl.getAttribute('content') : '';

  // Rekam sumber mentah Bahasa Indonesia SEBELUM KaTeX memodifikasi DOM
  const i18nNodes = Array.from(document.querySelectorAll('[data-i18n]'));
  i18nNodes.forEach(el => { el._kaIdHtml = el.innerHTML; });

  const ariaNodes = Array.from(document.querySelectorAll('[data-i18n-aria]'));
  ariaNodes.forEach(el => { el._kaIdAria = el.getAttribute('aria-label') || ''; });

  const textNodes = Array.from(document.querySelectorAll('[data-i18n-text]'));
  textNodes.forEach(el => { el._kaIdText = el.textContent; });

  const btns = Array.from(document.querySelectorAll('.lang-btn'));

  function applyLang(lang, pushUrl) {
    const en = lang === 'en';
    document.documentElement.lang = en ? 'en' : 'id';
    document.documentElement.setAttribute('data-bahasa', en ? 'en' : 'id');
    KAStore.setRaw('kam-bahasa', en ? 'en' : 'id');

    i18nNodes.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (en && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      } else if (!en && el._kaIdHtml !== undefined) {
        el.innerHTML = el._kaIdHtml;
      }
    });

    ariaNodes.forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (en && dict[key]) el.setAttribute('aria-label', dict[key]);
      else if (!en) el.setAttribute('aria-label', el._kaIdAria || '');
    });

    textNodes.forEach(el => {
      const key = el.getAttribute('data-i18n-text');
      if (en && dict[key]) el.textContent = dict[key];
      else if (!en) el.textContent = el._kaIdText || '';
    });

    if (en && metaEn[pageId]) {
      document.title = metaEn[pageId].title;
      if (descEl) descEl.setAttribute('content', metaEn[pageId].desc);
    } else {
      document.title = origTitle;
      if (descEl) descEl.setAttribute('content', origDesc);
    }

    btns.forEach(btn => {
      btn.setAttribute('aria-label', en ? 'Ganti ke Bahasa Indonesia' : 'Switch to English');
      btn.querySelectorAll('[data-bahasa]').forEach(sp => {
        sp.classList.toggle('aktif', sp.getAttribute('data-bahasa') === (en ? 'en' : 'id'));
      });
    });

    if (pushUrl && window.history && window.history.replaceState) {
      try {
        const url = new URL(window.location.href);
        if (en) url.searchParams.set('lang', 'en');
        else url.searchParams.delete('lang');
        window.history.replaceState(null, '', url.toString());
      } catch (e) {}
    }

    document.documentElement.classList.remove('i18n-pending');
    window.dispatchEvent(new CustomEvent('ka:langchange', { detail: { lang: en ? 'en' : 'id' } }));
    renderMath(document.body);
  }

  window.KASetLang = lang => applyLang(lang, true);

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      applyLang(isEn() ? 'id' : 'en', true);
    });
  });

  const qLang = new URLSearchParams(window.location.search).get('lang');
  const saved = qLang === 'en' || qLang === 'id' ? qLang : KAStore.getRaw('kam-bahasa', 'id');
  applyLang(saved === 'en' ? 'en' : 'id', false);
}

/* ==========================================================================
   2. TEMA TERANG / GELAP
   ========================================================================== */
function initTema() {
  const btns = Array.from(document.querySelectorAll('.tema-btn'));
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  function sync(dark) {
    if (dark) document.documentElement.setAttribute('data-tema', 'gelap');
    else document.documentElement.removeAttribute('data-tema');
    KAStore.setRaw('kam-tema', dark ? 'gelap' : 'terang');
    if (metaTheme) metaTheme.setAttribute('content', dark ? '#0d131e' : '#faf8f3');
    btns.forEach(b => {
      b.setAttribute('aria-pressed', String(dark));
      b.setAttribute('aria-label', dark
        ? (isEn() ? 'Switch to light mode' : 'Aktifkan tema terang')
        : (isEn() ? 'Switch to dark mode' : 'Aktifkan tema gelap'));
    });
    window.dispatchEvent(new CustomEvent('ka:themechange', { detail: { dark } }));
  }

  const initDark = document.documentElement.getAttribute('data-tema') === 'gelap';
  sync(initDark);

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      sync(document.documentElement.getAttribute('data-tema') !== 'gelap');
    });
  });
}

/* ==========================================================================
   3. NAVIGASI, SCROLL PROGRESS, BACK TO TOP, REVEAL, COUNT-UP, SCROLLSPY
   ========================================================================== */
function initNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  const close = () => {
    links.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

function initNavMenu() {
  const drops = Array.from(document.querySelectorAll('.nav-drop'));
  if (!drops.length) return;
  const setOpen = (d, on) => {
    d.classList.toggle('open', on);
    const b = d.querySelector('.nav-drop-btn');
    if (b) b.setAttribute('aria-expanded', String(on));
  };
  drops.forEach(drop => {
    const btn = drop.querySelector('.nav-drop-btn');
    if (!btn) return;
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const willOpen = !drop.classList.contains('open');
      drops.forEach(d => setOpen(d, false));
      setOpen(drop, willOpen);
    });
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-drop')) drops.forEach(d => setOpen(d, false));
  });
}

function initNavScrolled() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 14);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress i');
  if (!bar) return;
  const update = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    bar.style.width = pct.toFixed(1) + '%';
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initBackToTop() {
  const btn = document.querySelector('.back-top');
  if (!btn) return;
  const toggle = () => btn.classList.toggle('show', window.scrollY > 460);
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initScrollReveal() {
  const els = Array.from(document.querySelectorAll('.reveal'));
  if (!els.length) return;
  if (REDUCE_MOTION || typeof IntersectionObserver === 'undefined') {
    els.forEach(el => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  els.forEach(el => io.observe(el));
}

function initCountUp() {
  const nums = Array.from(document.querySelectorAll('.stat-num[data-count]'));
  if (!nums.length || REDUCE_MOTION || typeof IntersectionObserver === 'undefined') return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      io.unobserve(el);
      const target = parseInt(el.dataset.count, 10) || 0;
      const suffix = el.dataset.suffix || '';
      const dur = 750;
      const start = performance.now();
      const step = now => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.3 });
  nums.forEach(n => io.observe(n));
}

function initScrollSpy() {
  const nav = document.querySelector('.lesson-nav');
  if (!nav) return;
  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (!sections.length) return;
  const update = () => {
    let activeIdx = 0;
    const y = window.scrollY + 135;
    sections.forEach((sec, i) => {
      if (sec.offsetTop <= y) activeIdx = i;
    });
    links.forEach((a, i) => a.classList.toggle('active', i === activeIdx));
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ==========================================================================
   4. TAB KELAS, EKSPERIMEN INTUISI, BEDAH SOAL, & FILTER
   ========================================================================== */
function initGradeTabs() {
  const wrap = document.querySelector('[data-grade-tabs]');
  if (!wrap) return;
  const tabs = Array.from(wrap.querySelectorAll('[data-grade]'));
  const panels = Array.from(document.querySelectorAll('[data-grade-panel]'));
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const g = tab.dataset.grade;
      tabs.forEach(t => t.classList.toggle('active', t === tab));
      panels.forEach(p => {
        const on = p.dataset.gradePanel === g;
        p.classList.toggle('active', on);
        if (on) renderMath(p);
      });
    });
  });
}

function initGedanken() {
  document.querySelectorAll('[data-gedanken-group]').forEach(group => {
    const tabs = Array.from(group.querySelectorAll('.gedanken-tab'));
    const panels = Array.from(group.querySelectorAll('.gedanken-panel'));
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.target;
        tabs.forEach(t => t.classList.toggle('active', t === tab));
        panels.forEach(p => {
          const on = p.dataset.panel === target;
          p.classList.toggle('active', on);
          if (on) renderMath(p);
        });
      });
    });
    group.querySelectorAll('.gedanken-reveal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const ans = btn.nextElementSibling;
        if (!ans) return;
        const willShow = ans.hidden;
        ans.hidden = !willShow;
        btn.setAttribute('aria-expanded', String(willShow));
        if (willShow) renderMath(ans);
      });
    });
  });
}

function initRevealToggles() {
  document.querySelectorAll('.reveal-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const box = btn.nextElementSibling;
      if (!box) return;
      const willShow = box.hidden;
      box.hidden = !willShow;
      btn.setAttribute('aria-expanded', String(willShow));
      if (willShow) renderMath(box);
    });
  });
}

function initFilterGroups() {
  document.querySelectorAll('[data-filter-group]').forEach(bar => {
    const groupId = bar.getAttribute('data-filter-group');
    const list = document.getElementById(groupId + '-list');
    if (!list) return;
    const btns = Array.from(bar.querySelectorAll('[data-filter]'));
    const items = Array.from(list.children);
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const f = btn.dataset.filter;
        btns.forEach(b => b.classList.toggle('active', b === btn));
        items.forEach(it => {
          const show = f === 'all' || it.dataset.cat === f;
          it.style.display = show ? '' : 'none';
        });
      });
    });
  });
}

/* ==========================================================================
   5. MESIN KUIS BERTINGKAT (PERSISTED IN LOCALSTORAGE + BILINGUAL SAFE)
   ========================================================================== */
function initQuizEngine() {
  const STORE_KEY = 'kam-quiz-answers-v1';
  let saved = KAStore.get(STORE_KEY, {});
  if (!saved || typeof saved !== 'object') saved = {};

  function applyCardState(card) {
    const qid = card.dataset.qid;
    const ans = card.dataset.answer;
    const chosen = saved[qid];
    const opts = Array.from(card.querySelectorAll('.quiz-option'));
    const fb = card.querySelector('.quiz-feedback');
    const en = isEn();

    opts.forEach(btn => {
      btn.classList.remove('is-correct', 'is-wrong');
      btn.disabled = false;
    });
    if (fb) {
      fb.hidden = true;
      fb.classList.remove('ok', 'no');
    }

    if (!chosen) return;

    const isRight = chosen === ans;
    opts.forEach(btn => {
      const opt = btn.dataset.option;
      btn.disabled = true;
      if (opt === ans) btn.classList.add('is-correct');
      else if (opt === chosen && !isRight) btn.classList.add('is-wrong');
    });

    if (fb) {
      fb.hidden = false;
      fb.classList.add(isRight ? 'ok' : 'no');
      const st = fb.querySelector('.fb-status');
      if (st) {
        st.textContent = isRight
          ? (en ? 'Correct! ' : 'Benar! ')
          : (en ? 'Not quite. ' : 'Belum tepat. ');
      }
      renderMath(fb);
    }
  }

  function updatePanelMeta(panel) {
    const cards = Array.from(panel.querySelectorAll('.quiz-card'));
    const total = cards.length;
    let answered = 0, correct = 0;
    cards.forEach(c => {
      const ch = saved[c.dataset.qid];
      if (ch) {
        answered++;
        if (ch === c.dataset.answer) correct++;
      }
    });
    const scoreEl = panel.querySelector('[data-score-val]');
    const barEl = panel.querySelector('[data-prog-bar]');
    const doneEl = panel.querySelector('.tier-complete');
    if (scoreEl) scoreEl.textContent = correct + ' / ' + total;
    if (barEl) barEl.style.width = (total ? (answered / total) * 100 : 0) + '%';
    if (doneEl) {
      doneEl.hidden = answered < total;
      const fin = doneEl.querySelector('[data-final]');
      if (fin) fin.textContent = correct + ' / ' + total;
    }
  }

  // Bind semua kartu soal
  const allCards = Array.from(document.querySelectorAll('.quiz-card[data-qid]'));
  allCards.forEach(card => {
    card.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        if (saved[card.dataset.qid]) return;
        saved[card.dataset.qid] = btn.dataset.option;
        KAStore.set(STORE_KEY, saved);
        applyCardState(card);
        const panel = card.closest('.tier-panel');
        if (panel) updatePanelMeta(panel);
      });
    });
    applyCardState(card);
  });

  // Bind tab & reset pada arena bertingkat
  document.querySelectorAll('.quiz-arena').forEach(arena => {
    const tabs = Array.from(arena.querySelectorAll('.tier-tab'));
    const panels = Array.from(arena.querySelectorAll('.tier-panel'));

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const tier = tab.dataset.tier;
        tabs.forEach(t => t.classList.toggle('active', t === tab));
        panels.forEach(p => {
          const on = p.dataset.tierPanel === tier;
          p.classList.toggle('active', on);
          if (on) renderMath(p);
        });
      });
    });

    panels.forEach(panel => {
      updatePanelMeta(panel);
      const resetBtn = panel.querySelector('[data-tier-reset]');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          panel.querySelectorAll('.quiz-card[data-qid]').forEach(c => {
            delete saved[c.dataset.qid];
            applyCardState(c);
          });
          KAStore.set(STORE_KEY, saved);
          updatePanelMeta(panel);
        });
      }
    });
  });

  // Sinkronkan status jawaban saat bahasa berganti
  window.addEventListener('ka:langchange', () => {
    allCards.forEach(applyCardState);
    document.querySelectorAll('.tier-panel').forEach(updatePanelMeta);
  });
}

/* ==========================================================================
   6. HELPER KANVAS HiDPI + PALET TEMA AKTIF
   ========================================================================== */
function getThemeColors() {
  const cs = getComputedStyle(document.documentElement);
  const g = name => cs.getPropertyValue(name).trim();
  return {
    bg: g('--ink-raised') || '#ffffff',
    paper: g('--ink') || '#faf8f3',
    grid: g('--ink-line-soft') || '#ece6d9',
    axis: g('--garis-kuat') || '#bdb7a8',
    text: g('--chalk') || '#141923',
    mute: g('--chalk-mute') || '#677080',
    signal: g('--signal') || '#162d4c',
    medal: g('--medal') || '#9a7118',
    claret: g('--claret') || '#7c2d40',
    green: g('--tier-mudah') || '#1c7448'
  };
}

function setupCanvas(canvas, w, h) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.width = '100%';
  canvas.style.maxWidth = w + 'px';
  canvas.style.aspectRatio = w + ' / ' + h;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

/* ==========================================================================
   7. LAB 01: EKSPLORATOR BENTUK AKAR & RASIONALISASI SEKAWAN
   ========================================================================== */
function initSurdLab() {
  const mount = document.getElementById('mount-surd');
  if (!mount) return;

  let mode = 'simplify'; // 'simplify' | 'rationalise'
  let N = 72;
  let cVal = 6, pVal = 3, qVal = 5, signVal = -1; // c / (p + sign*sqrt(q))

  function factorize(n) {
    const factors = [];
    let rem = n;
    for (let d = 2; d * d <= rem; d++) {
      while (rem % d === 0) {
        factors.push(d);
        rem /= d;
      }
    }
    if (rem > 1) factors.push(rem);
    let k = 1, m = 1;
    const counts = {};
    factors.forEach(f => { counts[f] = (counts[f] || 0) + 1; });
    Object.keys(counts).forEach(f => {
      const prime = Number(f);
      const cnt = counts[f];
      k *= Math.pow(prime, Math.floor(cnt / 2));
      if (cnt % 2 === 1) m *= prime;
    });
    return { factors, k, m };
  }

  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = a % b; a = b; b = t; }
    return a || 1;
  }

  function render() {
    const en = isEn();
    if (mode === 'simplify') {
      const { factors, k, m } = factorize(N);
      const isRational = m === 1;
      const simplifiedLatex = isRational
        ? `${k}`
        : (k === 1 ? `\\sqrt{${m}}` : `${k}\\sqrt{${m}}`);
      const factorStr = factors.join(' \\times ');

      const stepLatex = isRational
        ? `\\sqrt{${N}} = \\sqrt{${factorStr}} = \\sqrt{${k}^2} = ${k}`
        : (k === 1
          ? `\\sqrt{${N}} = \\sqrt{${factorStr}} \\quad (${en ? '\\text{already in simplest surd form}' : '\\text{sudah bentuk akar paling sederhana}'})`
          : `\\sqrt{${N}} = \\sqrt{${factorStr}} = \\sqrt{${k * k} \\times ${m}} = ${simplifiedLatex}`);

      mount.innerHTML = `
        <div class="lab-subtabs">
          <button type="button" class="lab-subtab active" data-sub="simplify">${en ? '1. Surd Simplifier (√N)' : '1. Penyederhana Akar (√N)'}</button>
          <button type="button" class="lab-subtab" data-sub="rationalise">${en ? '2. Conjugate Rationaliser' : '2. Rasionalisasi Sekawan'}</button>
        </div>
        <div class="preset-row">
          ${[12, 48, 72, 75, 108, 144, 180, 200].map(v =>
            `<button type="button" class="preset-btn ${N === v ? 'active' : ''}" data-n="${v}">√${v}</button>`
          ).join('')}
        </div>
        <div class="lab-grid">
          <div class="widget-canvas-wrap">
            <canvas class="widget-canvas" id="surd-canvas"></canvas>
          </div>
          <div class="lab-controls">
            <div class="ctrl-group">
              <div class="ctrl-top">
                <span class="ctrl-label">${en ? 'Radicand N' : 'Bilangan dalam akar (N)'}</span>
                <span class="ctrl-val">N = ${N}</span>
              </div>
              <input type="range" class="ctrl-range" id="surd-n-slider" min="2" max="240" step="1" value="${N}">
            </div>
            <div class="readout">
              <div><span>${en ? 'Exact Form' : 'Bentuk Eksak'}</span><strong id="surd-exact">$${simplifiedLatex}$</strong></div>
              <div><span>${en ? 'Decimal Approx.' : 'Nilai Desimal'}</span><strong>${fmtNum(Math.sqrt(N), 4)}</strong></div>
              <div><span>${en ? 'Largest Square' : 'Kuadrat Terbesar'}</span><strong class="gold">${k * k} = ${k}²</strong></div>
              <div><span>${en ? 'Classification' : 'Jenis Bilangan'}</span><strong>${isRational ? (en ? 'Rational (∈ ℚ)' : 'Rasional (∈ ℚ)') : (en ? 'Irrational Surd' : 'Bentuk Akar (Irasional)')}</strong></div>
            </div>
          </div>
        </div>
        <div class="lab-steps">
          <div class="lab-steps-title">${en ? 'Step-by-Step Algebraic Reduction' : 'Langkah Penyederhanaan Aljabar'}</div>
          <div>
            $$${stepLatex}$$
          </div>
        </div>
      `;

      drawSurdSquare(N, k, m, en);
      const sl = document.getElementById('surd-n-slider');
      if (sl) sl.addEventListener('input', e => { N = parseInt(e.target.value, 10); render(); });
      mount.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => { N = parseInt(b.dataset.n, 10); render(); }));
    } else {
      // Rationalise mode: c / (p + sign*sqrt(q))
      const qChoices = [2, 3, 5, 6, 7, 10, 11];
      if (pVal * pVal === qVal) pVal = pVal + 1;
      const denom = pVal * pVal - qVal;
      const absDenom = Math.abs(denom);
      const g = gcd(cVal, absDenom);
      const numFactor = cVal / g;
      const denFactor = absDenom / g;
      const signSym = signVal > 0 ? '+' : '-';
      const conjSym = signVal > 0 ? '-' : '+';

      let finalExpr;
      if (denom > 0) {
        const inner = `${pVal} ${conjSym} \\sqrt{${qVal}}`;
        const top = numFactor === 1 ? inner : `${numFactor}(${inner})`;
        finalExpr = denFactor === 1 ? top : `\\dfrac{${top}}{${denFactor}}`;
      } else if (signVal > 0) {
        const inner = `\\sqrt{${qVal}} - ${pVal}`;
        const top = numFactor === 1 ? inner : `${numFactor}(${inner})`;
        finalExpr = denFactor === 1 ? top : `\\dfrac{${top}}{${denFactor}}`;
      } else {
        const inner = `${pVal} + \\sqrt{${qVal}}`;
        const top = numFactor === 1 ? `-(${inner})` : `-${numFactor}(${inner})`;
        finalExpr = denFactor === 1 ? top : `\\dfrac{${top}}{${denFactor}}`;
      }

      const numericVal = cVal / (pVal + signVal * Math.sqrt(qVal));

      mount.innerHTML = `
        <div class="lab-subtabs">
          <button type="button" class="lab-subtab" data-sub="simplify">${en ? '1. Surd Simplifier (√N)' : '1. Penyederhana Akar (√N)'}</button>
          <button type="button" class="lab-subtab active" data-sub="rationalise">${en ? '2. Conjugate Rationaliser' : '2. Rasionalisasi Sekawan'}</button>
        </div>
        <div class="grid-2" style="gap:1rem; margin-bottom:1rem;">
          <div class="ctrl-group">
            <div class="ctrl-top"><span class="ctrl-label">${en ? 'Numerator c' : 'Pembilang c'}</span><span class="ctrl-val">c = ${cVal}</span></div>
            <input type="range" class="ctrl-range" id="rat-c" min="1" max="12" step="1" value="${cVal}">
            <div class="ctrl-top" style="margin-top:0.75rem;"><span class="ctrl-label">${en ? 'Integer p' : 'Bilangan p'}</span><span class="ctrl-val">p = ${pVal}</span></div>
            <input type="range" class="ctrl-range" id="rat-p" min="1" max="7" step="1" value="${pVal}">
          </div>
          <div class="ctrl-group">
            <div class="ctrl-top"><span class="ctrl-label">${en ? 'Sign & Surd √q' : 'Tanda & Akar √q'}</span><span class="ctrl-val">${pVal} ${signSym} √${qVal}</span></div>
            <div class="preset-row" style="margin-bottom:0.65rem;">
              <button type="button" class="preset-btn ${signVal < 0 ? 'active' : ''}" data-sgn="-1">p &minus; &radic;q</button>
              <button type="button" class="preset-btn ${signVal > 0 ? 'active' : ''}" data-sgn="1">p + &radic;q</button>
            </div>
            <div class="preset-row" style="margin-bottom:0;">
              ${qChoices.map(q => `<button type="button" class="preset-btn ${qVal === q ? 'active' : ''}" data-q="${q}">&radic;${q}</button>`).join('')}
            </div>
          </div>
        </div>
        <div class="lab-steps" style="margin-top:0;">
          <div class="lab-steps-title">${en ? 'Conjugate Multiplication Proof' : 'Langkah Rasionalisasi dengan Sekawan'}</div>
          <div>
            $$\\frac{${cVal}}{${pVal} ${signSym} \\sqrt{${qVal}}} \\times \\frac{${pVal} ${conjSym} \\sqrt{${qVal}}}{${pVal} ${conjSym} \\sqrt{${qVal}}} = \\frac{${cVal}(${pVal} ${conjSym} \\sqrt{${qVal}})}{${pVal}^2 - ${qVal}} = \\frac{${cVal}(${pVal} ${conjSym} \\sqrt{${qVal}})}{${denom}} = ${finalExpr}$$
          </div>
          <p style="margin-top:0.5rem;font-size:0.88rem;color:var(--chalk-mute);">
            ${en ? 'Decimal verification (before = after):' : 'Verifikasi desimal (sebelum = sesudah):'} <strong>${fmtNum(numericVal, 5)}</strong>
          </p>
        </div>
      `;

      document.getElementById('rat-c').addEventListener('input', e => { cVal = parseInt(e.target.value, 10); render(); });
      document.getElementById('rat-p').addEventListener('input', e => { pVal = parseInt(e.target.value, 10); render(); });
      mount.querySelectorAll('[data-sgn]').forEach(b => b.addEventListener('click', () => { signVal = parseInt(b.dataset.sgn, 10); render(); }));
      mount.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => { qVal = parseInt(b.dataset.q, 10); render(); }));
    }

    mount.querySelectorAll('[data-sub]').forEach(b => {
      b.addEventListener('click', () => { mode = b.dataset.sub; render(); });
    });
    renderMath(mount);
  }

  function drawSurdSquare(n, k, m, en) {
    const canvas = document.getElementById('surd-canvas');
    if (!canvas) return;
    const W = 440, H = 260;
    const ctx = setupCanvas(canvas, W, H);
    const C = getThemeColors();

    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, W, H);

    const side = 162;
    const sx = (W - side) / 2;
    const sy = 42;

    // Latar persegi luas N
    ctx.fillStyle = m === 1 ? 'rgba(28, 116, 72, 0.12)' : 'rgba(22, 45, 76, 0.08)';
    ctx.strokeStyle = C.signal;
    ctx.lineWidth = 2;
    ctx.fillRect(sx, sy, side, side);
    ctx.strokeRect(sx, sy, side, side);

    // Bagi persegi menjadi k x k sub-persegi masing-masing luas m
    if (k > 1 && k <= 16) {
      ctx.strokeStyle = C.medal;
      ctx.lineWidth = 1.1;
      const cell = side / k;
      for (let i = 1; i < k; i++) {
        ctx.beginPath();
        ctx.moveTo(sx + i * cell, sy);
        ctx.lineTo(sx + i * cell, sy + side);
        ctx.moveTo(sx, sy + i * cell);
        ctx.lineTo(sx + side, sy + i * cell);
        ctx.stroke();
      }
      // Sorot 1 ubin satuan seluas m
      ctx.fillStyle = 'rgba(154, 113, 24, 0.24)';
      ctx.fillRect(sx, sy, cell, cell);
      if (cell >= 26) {
        ctx.fillStyle = C.medal;
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(m), sx + cell / 2, sy + cell / 2);
      }
    }

    // Label atas (sisi)
    ctx.fillStyle = C.signal;
    ctx.font = '700 13px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    const sideLabel = m === 1 ? `${k}` : (k === 1 ? `√${m}` : `${k}√${m}`);
    ctx.fillText((en ? 'Side = ' : 'Sisi = ') + `√${n} = ${sideLabel}`, W / 2, sy - 14);

    // Label bawah (luas)
    ctx.fillStyle = C.mute;
    ctx.font = '600 11.5px "JetBrains Mono", monospace';
    const areaDesc = m === 1
      ? (en ? `Area = ${n} (${k}×${k} unit squares)` : `Luas = ${n} (${k}×${k} persegi satuan)`)
      : (en ? `Area = ${n} = (${k}×${k}) tiles of area ${m}` : `Luas = ${n} = (${k}×${k}) ubin seluas ${m}`);
    ctx.fillText(areaDesc, W / 2, sy + side + 26);
  }

  render();
  window.addEventListener('ka:langchange', render);
  window.addEventListener('ka:themechange', render);
}

/* ==========================================================================
   8. LAB 02: LABORATORIUM PERTUMBUHAN & PELURUHAN EKSPONENSIAL
   ========================================================================== */
function initExpModelLab() {
  const mount = document.getElementById('mount-expmodel');
  if (!mount) return;

  const PRESETS = {
    bakteri: { n0: 100, a: 2.0, tMax: 6, t: 3, unitId: 'jam', unitEn: 'hr', valId: 'sel', valEn: 'cells' },
    bunga: { n0: 10, a: 1.15, tMax: 15, t: 8, unitId: 'tahun', unitEn: 'yr', valId: 'jt', valEn: 'M' },
    karbon: { n0: 160, a: 0.5, tMax: 6, t: 3, unitId: 'periode', unitEn: 'half-lives', valId: 'g', valEn: 'g' },
    aset: { n0: 200, a: 0.85, tMax: 12, t: 5, unitId: 'tahun', unitEn: 'yr', valId: 'jt', valEn: 'M' },
    euler: { n0: 1, a: 2.72, tMax: 4, t: 2, unitId: 't', unitEn: 't', valId: 'unit', valEn: 'units' }
  };

  let curPreset = 'bakteri';
  let n0 = PRESETS.bakteri.n0;
  let a = PRESETS.bakteri.a;
  let tMax = PRESETS.bakteri.tMax;
  let tVal = PRESETS.bakteri.t;

  function applyPreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    curPreset = key;
    n0 = p.n0; a = p.a; tMax = p.tMax; tVal = p.t;
    buildUI();
  }

  function buildUI() {
    const en = isEn();
    const p = PRESETS[curPreset] || PRESETS.bakteri;
    const labels = en
      ? { bakteri: 'Bacteria (a=2)', bunga: 'Compound Interest', karbon: 'Carbon-14 Decay', aset: 'Depreciation', euler: 'Natural eˣ' }
      : { bakteri: 'Bakteri (a=2)', bunga: 'Bunga Majemuk', karbon: 'Peluruhan C-14', aset: 'Penyusutan Aset', euler: 'Fungsi Alami eˣ' };

    mount.innerHTML = `
      <div class="preset-row">
        ${Object.keys(PRESETS).map(k =>
          `<button type="button" class="preset-btn ${curPreset === k ? 'active' : ''}" data-preset="${k}">${labels[k]}</button>`
        ).join('')}
      </div>
      <div class="lab-grid">
        <div class="widget-canvas-wrap">
          <canvas class="widget-canvas" id="expmodel-canvas"></canvas>
        </div>
        <div class="lab-controls">
          <div class="ctrl-group">
            <div class="ctrl-top"><span class="ctrl-label">${en ? 'Initial Value N₀' : 'Nilai Awal N₀'}</span><span class="ctrl-val" id="em-n0-v">${n0}</span></div>
            <input type="range" class="ctrl-range" id="em-n0" min="1" max="250" step="1" value="${n0}">
          </div>
          <div class="ctrl-group">
            <div class="ctrl-top"><span class="ctrl-label">${en ? 'Base / Growth Factor a' : 'Basis / Faktor a'}</span><span class="ctrl-val" id="em-a-v">${fmtNum(a, 2)}</span></div>
            <input type="range" class="ctrl-range" id="em-a" min="0.25" max="3.00" step="0.05" value="${a}">
          </div>
          <div class="ctrl-group">
            <div class="ctrl-top"><span class="ctrl-label">${en ? 'Inspect Time t' : 'Amati Waktu t'}</span><span class="ctrl-val" id="em-t-v">${fmtNum(tVal, 1)} ${en ? p.unitEn : p.unitId}</span></div>
            <input type="range" class="ctrl-range" id="em-t" min="0" max="${tMax}" step="0.1" value="${tVal}">
          </div>
        </div>
      </div>
      <div class="readout cols-3" id="em-readout"></div>
    `;

    mount.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => applyPreset(b.dataset.preset)));
    document.getElementById('em-n0').addEventListener('input', e => { n0 = parseFloat(e.target.value); draw(); });
    document.getElementById('em-a').addEventListener('input', e => { a = parseFloat(e.target.value); draw(); });
    document.getElementById('em-t').addEventListener('input', e => { tVal = parseFloat(e.target.value); draw(); });
    draw();
  }

  function draw() {
    const en = isEn();
    const p = PRESETS[curPreset] || PRESETS.bakteri;
    const unit = en ? p.unitEn : p.unitId;
    const vUnit = en ? p.valEn : p.valId;

    const elN0 = document.getElementById('em-n0-v');
    const elA = document.getElementById('em-a-v');
    const elT = document.getElementById('em-t-v');
    if (elN0) elN0.textContent = `${n0} ${vUnit}`;
    if (elA) elA.textContent = fmtNum(a, 2);
    if (elT) elT.textContent = `${fmtNum(tVal, 1)} ${unit}`;

    const valAtT = n0 * Math.pow(a, tVal);
    const isGrowth = a > 1.001;
    const isDecay = a < 0.999;
    const charTime = isGrowth
      ? Math.log(2) / Math.log(a)
      : (isDecay ? Math.log(2) / Math.abs(Math.log(a)) : Infinity);

    const ro = document.getElementById('em-readout');
    if (ro) {
      ro.innerHTML = `
        <div><span>${en ? 'Model Equation' : 'Persamaan Model'}</span><strong>f(t) = ${n0} · (${fmtNum(a, 2)})ᵗ</strong></div>
        <div><span>${en ? 'Value at t = ' + fmtNum(tVal, 1) : 'Nilai pada t = ' + fmtNum(tVal, 1)}</span><strong class="gold">${fmtNum(valAtT, 2)} ${vUnit}</strong></div>
        <div><span>${isGrowth ? (en ? 'Doubling Time (T₂)' : 'Waktu Ganda (T₂)') : (isDecay ? (en ? 'Half-Life (T₁/₂)' : 'Waktu Paruh (T₁/₂)') : (en ? 'Behavior' : 'Sifat'))}</span>
          <strong>${Number.isFinite(charTime) ? fmtNum(charTime, 2) + ' ' + unit : (en ? 'Constant (a = 1)' : 'Konstan (a = 1)')}</strong>
        </div>
      `;
    }

    const canvas = document.getElementById('expmodel-canvas');
    if (!canvas) return;
    const W = 500, H = 300;
    const ctx = setupCanvas(canvas, W, H);
    const C = getThemeColors();

    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, W, H);

    const pad = { l: 54, r: 22, t: 24, b: 38 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;

    const maxEnd = Math.max(n0, n0 * Math.pow(a, tMax));
    const yMax = Math.max(maxEnd * 1.12, n0 * 1.25, 5);

    const tx = t => pad.l + (t / tMax) * pw;
    const ty = y => pad.t + ph - Math.min(1.05, y / yMax) * ph;

    // Grid
    ctx.strokeStyle = C.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = pad.t + (ph * i) / 4;
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
      const yv = yMax * (1 - i / 4);
      ctx.fillStyle = C.mute;
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(yv >= 1000 ? yv.toExponential(1) : fmtNum(yv, yMax < 10 ? 1 : 0), pad.l - 7, y + 3.5);
    }

    // Sumbu
    ctx.strokeStyle = C.axis;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t); ctx.lineTo(pad.l, pad.t + ph);
    ctx.lineTo(W - pad.r, pad.t + ph);
    ctx.stroke();

    // Ticks t
    ctx.fillStyle = C.mute;
    ctx.textAlign = 'center';
    const steps = Math.min(6, tMax);
    for (let i = 0; i <= steps; i++) {
      const tv = (tMax * i) / steps;
      ctx.fillText(fmtNum(tv, 0), tx(tv), H - 18);
    }
    ctx.fillText(en ? `Time t (${unit})` : `Waktu t (${unit})`, pad.l + pw / 2, H - 4);

    // Arsiran halus hingga tVal
    ctx.beginPath();
    ctx.moveTo(tx(0), ty(0));
    const samples = 120;
    for (let i = 0; i <= samples; i++) {
      const tt = (tVal * i) / samples;
      ctx.lineTo(tx(tt), ty(n0 * Math.pow(a, tt)));
    }
    ctx.lineTo(tx(tVal), ty(0));
    ctx.closePath();
    ctx.fillStyle = isDecay ? 'rgba(154, 113, 24, 0.12)' : 'rgba(22, 45, 76, 0.11)';
    ctx.fill();

    // Kurva utama
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const tt = (tMax * i) / 160;
      const px = tx(tt), py = ty(n0 * Math.pow(a, tt));
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = isDecay ? C.medal : C.signal;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Garis putus-putus & titik probe (tVal, valAtT)
    const px = tx(tVal), py = ty(valAtT);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = C.claret;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(px, ty(0)); ctx.lineTo(px, py); ctx.lineTo(pad.l, py);
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(px, py, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = C.claret;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = C.bg;
    ctx.stroke();

    // Label asimtot y = 0
    ctx.fillStyle = C.mute;
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(en ? 'Asymptote y = 0' : 'Asimtot y = 0', W - pad.r - 4, pad.t + ph - 6);
  }

  buildUI();
  window.addEventListener('ka:langchange', buildUI);
  window.addEventListener('ka:themechange', draw);
}

/* ==========================================================================
   9. LAB 03 (SIGNATURE): DUALITAS GRAFIK y = a^x & y = log_a(x)
   ========================================================================== */
function initExpLogDualityLab() {
  const mount = document.getElementById('mount-duality');
  if (!mount) return;

  let baseA = 2.0;
  let x0 = 1.0;

  function safeBase(val) {
    if (Math.abs(val - 1.0) < 0.04) return val >= 1 ? 1.1 : 0.9;
    return val;
  }

  function findFixedPoint(a) {
    // Untuk 0 < a < 1, a^x = x punya tepat satu akar di (0, 1)
    if (a >= 1) return null;
    let lo = 0, hi = 1;
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      if (Math.pow(a, mid) > mid) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }

  function buildUI() {
    const en = isEn();
    const presets = [
      { a: 2.0, label: 'a = 2' },
      { a: 2.72, label: 'a = e (2.72)' },
      { a: 3.5, label: 'a = 3.5' },
      { a: 0.5, label: en ? 'a = 0.5 (Decay)' : 'a = 0,5 (Turun)' },
      { a: 0.3, label: 'a = 0.3' }
    ];

    mount.innerHTML = `
      <div class="preset-row">
        ${presets.map(pr =>
          `<button type="button" class="preset-btn ${Math.abs(baseA - pr.a) < 0.03 ? 'active' : ''}" data-base="${pr.a}">${pr.label}</button>`
        ).join('')}
      </div>
      <div class="lab-grid">
        <div class="widget-canvas-wrap">
          <canvas class="widget-canvas" id="duality-canvas"></canvas>
        </div>
        <div class="lab-controls">
          <div class="ctrl-group">
            <div class="ctrl-top"><span class="ctrl-label">${en ? 'Base a (a > 0, a ≠ 1)' : 'Basis a (a > 0, a ≠ 1)'}</span><span class="ctrl-val" id="du-a-v">a = ${fmtNum(baseA, 2)}</span></div>
            <input type="range" class="ctrl-range" id="du-a" min="0.25" max="4.00" step="0.05" value="${baseA}">
          </div>
          <div class="ctrl-group">
            <div class="ctrl-top"><span class="ctrl-label">${en ? 'Probe Exponent x₀' : 'Titik Uji x₀'}</span><span class="ctrl-val" id="du-x-v">x₀ = ${fmtNum(x0, 2)}</span></div>
            <input type="range" class="ctrl-range" id="du-x" min="-1.8" max="2.4" step="0.1" value="${x0}">
          </div>
          <div class="readout" id="du-readout"></div>
        </div>
      </div>
    `;

    mount.querySelectorAll('[data-base]').forEach(b => {
      b.addEventListener('click', () => {
        baseA = parseFloat(b.dataset.base);
        buildUI();
      });
    });
    document.getElementById('du-a').addEventListener('input', e => {
      baseA = safeBase(parseFloat(e.target.value));
      draw();
    });
    document.getElementById('du-x').addEventListener('input', e => {
      x0 = parseFloat(e.target.value);
      draw();
    });
    draw();
  }

  function draw() {
    const en = isEn();
    const a = safeBase(baseA);
    const y0 = Math.pow(a, x0);
    const fp = findFixedPoint(a);

    const av = document.getElementById('du-a-v');
    const xv = document.getElementById('du-x-v');
    if (av) av.textContent = 'a = ' + fmtNum(a, 2);
    if (xv) xv.textContent = 'x₀ = ' + fmtNum(x0, 2);

    const ro = document.getElementById('du-readout');
    if (ro) {
      ro.innerHTML = `
        <div><span>${en ? 'On y = aˣ' : 'Pada y = aˣ'}</span><strong>P(${fmtNum(x0, 2)}, ${fmtNum(y0, 2)})</strong></div>
        <div><span>${en ? 'Mirror on y = logₐx' : 'Cermin y = logₐx'}</span><strong class="gold">P'(${fmtNum(y0, 2)}, ${fmtNum(x0, 2)})</strong></div>
        <div><span>${en ? 'Asymptotes' : 'Asimtot'}</span><strong>y = 0 &harr; x = 0</strong></div>
        <div><span>${fp ? (en ? 'Intersection on y=x' : 'Titik Potong y=x') : (en ? 'Monotonicity' : 'Kemonotonan')}</span>
          <strong class="gold">${fp ? `(${fmtNum(fp, 2)}, ${fmtNum(fp, 2)})` : (en ? 'Strictly Rising' : 'Monoton Naik')}</strong>
        </div>
      `;
    }

    const canvas = document.getElementById('duality-canvas');
    if (!canvas) return;
    const S = 420;
    const ctx = setupCanvas(canvas, S, S);
    const C = getThemeColors();

    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, S, S);

    // Koordinat persegi [-3.5, 6.5] x [-3.5, 6.5] agar kemiringan y=x TEPAT 45 derajat!
    const minC = -3.5, maxC = 6.5, span = maxC - minC;
    const pad = 26;
    const plot = S - 2 * pad;
    const px = x => pad + ((x - minC) / span) * plot;
    const py = y => pad + plot - ((y - minC) / span) * plot;

    // Grid integer
    ctx.strokeStyle = C.grid;
    ctx.lineWidth = 1;
    for (let v = -3; v <= 6; v++) {
      ctx.beginPath(); ctx.moveTo(px(v), pad); ctx.lineTo(px(v), S - pad); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pad, py(v)); ctx.lineTo(S - pad, py(v)); ctx.stroke();
    }

    // Sumbu x & y
    ctx.strokeStyle = C.axis;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(pad, py(0)); ctx.lineTo(S - pad, py(0));
    ctx.moveTo(px(0), pad); ctx.lineTo(px(0), S - pad);
    ctx.stroke();

    // Label angka sumbu
    ctx.fillStyle = C.mute;
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    for (let v = -2; v <= 6; v += 2) {
      if (v === 0) continue;
      ctx.fillText(String(v), px(v), py(0) + 14);
      ctx.fillText(String(v), px(0) - 13, py(v) + 3.5);
    }

    // Garis cermin y = x
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = C.mute;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(px(minC), py(minC));
    ctx.lineTo(px(maxC), py(maxC));
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = C.mute;
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillText('y = x', px(5.6), py(5.9));

    // Clip kurva ke kotak plot
    ctx.save();
    ctx.beginPath();
    ctx.rect(pad, pad, plot, plot);
    ctx.clip();

    // Kurva y = a^x
    ctx.beginPath();
    let started = false;
    for (let i = 0; i <= 260; i++) {
      const x = minC + (span * i) / 260;
      const y = Math.pow(a, x);
      if (y > maxC + 2 || y < minC - 2) { started = false; continue; }
      if (!started) { ctx.moveTo(px(x), py(y)); started = true; }
      else ctx.lineTo(px(x), py(y));
    }
    ctx.strokeStyle = C.signal;
    ctx.lineWidth = 2.7;
    ctx.stroke();

    // Kurva y = log_a(x)
    const lnA = Math.log(a);
    ctx.beginPath();
    started = false;
    for (let i = 1; i <= 320; i++) {
      const x = 0.015 + ((maxC - 0.015) * i) / 320;
      const y = Math.log(x) / lnA;
      if (y > maxC + 2 || y < minC - 2) { started = false; continue; }
      if (!started) { ctx.moveTo(px(x), py(y)); started = true; }
      else ctx.lineTo(px(x), py(y));
    }
    ctx.strokeStyle = C.medal;
    ctx.lineWidth = 2.7;
    ctx.stroke();

    // Segmen refleksi tegak lurus P <-> P'
    if (y0 <= maxC + 1 && y0 >= minC - 1) {
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = C.claret;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(px(x0), py(y0));
      ctx.lineTo(px(y0), py(x0));
      ctx.stroke();
      ctx.restore();

      const mid = (x0 + y0) / 2;
      ctx.beginPath();
      ctx.arc(px(mid), py(mid), 3.2, 0, Math.PI * 2);
      ctx.fillStyle = C.claret;
      ctx.fill();

      // Titik P
      ctx.beginPath();
      ctx.arc(px(x0), py(y0), 5.5, 0, Math.PI * 2);
      ctx.fillStyle = C.signal;
      ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = C.bg; ctx.stroke();

      // Titik P'
      ctx.beginPath();
      ctx.arc(px(y0), py(x0), 5.5, 0, Math.PI * 2);
      ctx.fillStyle = C.medal;
      ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = C.bg; ctx.stroke();
    }

    // Titik tetap (0,1) dan (1,0)
    ctx.beginPath(); ctx.arc(px(0), py(1), 3.8, 0, Math.PI * 2); ctx.fillStyle = C.signal; ctx.fill();
    ctx.beginPath(); ctx.arc(px(1), py(0), 3.8, 0, Math.PI * 2); ctx.fillStyle = C.medal; ctx.fill();

    // Jika 0 < a < 1, sorot titik potong pada y = x
    if (fp !== null) {
      ctx.beginPath();
      ctx.arc(px(fp), py(fp), 5, 0, Math.PI * 2);
      ctx.fillStyle = C.green;
      ctx.fill();
      ctx.lineWidth = 1.8; ctx.strokeStyle = C.bg; ctx.stroke();
    }

    ctx.restore();

    // Legenda sudut kiri atas
    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = C.signal;
    ctx.fillText(`— y = ${fmtNum(a, 2)}ˣ`, pad + 8, pad + 16);
    ctx.fillStyle = C.medal;
    ctx.fillText(`— y = log(${fmtNum(a, 2)}, x)`, pad + 8, pad + 32);
  }

  buildUI();
  window.addEventListener('ka:langchange', buildUI);
  window.addEventListener('ka:themechange', draw);
}

/* ==========================================================================
   10. PERENCANA JADWAL OSN MATEMATIKA (osn.html)
   ========================================================================== */
function initOsnPlanner() {
  const host = document.getElementById('osn-planner-host');
  if (!host) return;
  const out = host.querySelector('[data-planner-out]');
  if (!out) return;

  const PLANS = {
    pemula: {
      ratio: [45, 40, 15],
      topicsId: 'Eksponen & Logaritma (Bab 1), polinomial & Teorema Vieta, keterbagian & modulo dasar, pengejaran sudut, serta Prinsip Sarang Merpati.',
      topicsEn: 'Exponents & Logarithms (Ch. 1), polynomials & Vieta, basic divisibility & modulo, angle chasing, and the Pigeonhole Principle.',
      booksId: ['AoPS Volume 1: The Basics', 'The Art and Craft of Problem Solving (Paul Zeitz)', 'Arsip Soal OSN-K 5 Tahun Terakhir'],
      booksEn: ['AoPS Volume 1: The Basics', 'The Art and Craft of Problem Solving (Paul Zeitz)', 'Past 5 Years of OSN-K Papers'],
      trapId: 'Jangan langsung melompat ke soal IMO atau ketaksamaan berat sebelum lancar aljabar dasar dan pembuktian sederhana.',
      trapEn: 'Don’t jump straight into IMO problems or heavy inequalities before mastering foundational algebra and clean basic proofs.'
    },
    osnk: {
      ratio: [30, 55, 15],
      topicsId: 'Kecepatan & akurasi 4 pilar (Aljabar, Teori Bilangan, Geometri, Kombinatorika) format isian singkat, Fermat-Euler, Kuasa Titik, dan pencacahan.',
      topicsEn: 'Speed & accuracy across all 4 pillars (A, NT, G, C) in short-answer format, Fermat–Euler, Power of a Point, and counting.',
      booksId: ['AoPS Volume 2: and Beyond', 'Arsip OSN-K (10 tahun terakhir) & Kontes KTOM', '104 Number Theory Problems (Bab Awal)'],
      booksEn: ['AoPS Volume 2: and Beyond', 'Past 10 Years OSN-K Papers & Monthly KTOM', '104 Number Theory Problems (Intro Chapters)'],
      trapId: 'Di OSN-K tidak ada nilai parsial — satu salah hitung kecil membuat skor nol. Biasakan mengecek jawaban dengan kasus kecil!',
      trapEn: 'OSN-K gives zero partial credit — a tiny arithmetic slip costs the whole problem. Always sanity-check answers with small cases!'
    },
    osnp: {
      ratio: [25, 55, 20],
      topicsId: 'Transisi ke uraian pembuktian: segiempat tali busur & Ceva-Menelaus, ketaksamaan AM-GM/Cauchy, Diophantine, serta Invarian & Ekstremal.',
      topicsEn: 'Transitioning to written proofs: cyclic quads & Ceva–Menelaus, AM–GM/Cauchy inequalities, Diophantines, and Invariants/Extremal.',
      booksId: ['Euclidean Geometry in Mathematical Olympiads (Evan Chen)', '104 Number Theory Problems (Andreescu)', 'Arsip Uraian OSN-P & Pembahasan KTOM'],
      booksEn: ['Euclidean Geometry in Mathematical Olympiads (Evan Chen)', '104 Number Theory Problems (Andreescu)', 'Past OSN-P Proof Papers & KTOM Solutions'],
      trapId: 'Jangan hanya menulis ide kasar di soal uraian OSN-P; juri menilai kelengkapan kasus, syarat kesamaan, dan ketelitian implikasi.',
      trapEn: 'Never leave rough sketches on OSN-P proof questions; graders check edge cases, equality conditions, and logical completeness.'
    },
    nasional: {
      ratio: [15, 60, 25],
      topicsId: 'Persamaan fungsional lanjut, Lifting The Exponent (LTE), homoteti & konfigurasi orthocenter, teori graf, serta simulasi 2 hari × 4 jam.',
      topicsEn: 'Advanced functional equations, Lifting The Exponent (LTE), homothety & orthocenter geometry, graph theory, and full 2×4hr mocks.',
      booksId: ['Problem-Solving Strategies (Arthur Engel)', 'Secrets in Inequalities (Pham Kim Hung)', 'Handout Evan Chen (OTIS) & IMO Shortlist'],
      booksEn: ['Problem-Solving Strategies (Arthur Engel)', 'Secrets in Inequalities (Pham Kim Hung)', 'Evan Chen’s OTIS Handouts & IMO Shortlist'],
      trapId: 'Jangan mengabaikan satu pilar terlemahmu — di OSN Nasional, menuntaskan 1 soal ekstra di pilar terlemah sering jadi penentu medali Emas.',
      trapEn: 'Never neglect your weakest pillar — at Nationals, solving one extra problem in your weakest area often separates Gold from Silver.'
    }
  };

  let stage = 'pemula';
  let mins = 120;

  host.querySelectorAll('[data-stage]').forEach(btn => {
    btn.addEventListener('click', () => {
      stage = btn.dataset.stage;
      host.querySelectorAll('[data-stage]').forEach(b => b.classList.toggle('active', b === btn));
      render();
    });
  });

  host.querySelectorAll('[data-mins]').forEach(btn => {
    btn.addEventListener('click', () => {
      mins = parseInt(btn.dataset.mins, 10) || 120;
      host.querySelectorAll('[data-mins]').forEach(b => b.classList.toggle('active', b === btn));
      render();
    });
  });

  function render() {
    const en = isEn();
    const p = PLANS[stage] || PLANS.pemula;
    const mTeori = Math.round((mins * p.ratio[0]) / 100);
    const mSoal = Math.round((mins * p.ratio[1]) / 100);
    const mJurnal = mins - mTeori - mSoal;
    const hrs = fmtNum(mins / 60, 1) + (en ? ' hr/day' : ' jam/hari');
    const simHrs = mins >= 180 ? (en ? '3.5–4 hours' : '3,5–4 jam') : (en ? '2–2.5 hours' : '2–2,5 jam');
    const books = en ? p.booksEn : p.booksId;

    out.innerHTML = `
      <div class="planner-ratio-bar" aria-hidden="true">
        <i style="width:${p.ratio[0]}%;background:var(--signal)"></i>
        <i style="width:${p.ratio[1]}%;background:var(--medal)"></i>
        <i style="width:${p.ratio[2]}%;background:var(--claret)"></i>
      </div>
      <div class="planner-ratio-legend">
        <span><strong style="color:var(--signal)">${p.ratio[0]}% ${en ? 'Theory &amp; Theorems' : 'Teori &amp; Teorema'}</strong> (~${mTeori} ${en ? 'min' : 'mnt'})</span>
        <span><strong style="color:var(--medal)">${p.ratio[1]}% ${en ? 'Independent Struggle' : 'Bergulat Soal Mandiri'}</strong> (~${mSoal} ${en ? 'min' : 'mnt'})</span>
        <span><strong style="color:var(--claret)">${p.ratio[2]}% ${en ? 'Proof Writing &amp; Journal' : 'Tulis Bukti &amp; Jurnal'}</strong> (~${mJurnal} ${en ? 'min' : 'mnt'})</span>
      </div>
      <div class="planner-grid">
        <div class="planner-box">
          <span class="pl-tag">${en ? 'Syllabus Priority' : 'Prioritas Materi'}</span>
          <h4>${en ? 'Core Focus' : 'Fokus 4 Pilar'}</h4>
          <p>${en ? p.topicsEn : p.topicsId}</p>
        </div>
        <div class="planner-box">
          <span class="pl-tag">${en ? 'Weekly Rhythm' : 'Ritme Pekanan'} (${hrs})</span>
          <h4>${en ? 'Execution Routine' : 'Pola Latihan'}</h4>
          <ul>
            ${en
              ? `<li><strong>Mon–Fri:</strong> ${mTeori} min studying theorems + ${mSoal} min solving 2–3 problems (45-min no-peek rule) + ${mJurnal} min writing clean proofs.</li>
                 <li><strong>Saturday:</strong> Timed ${simHrs} mock session (KTOM or past OSN paper).</li>
                 <li><strong>Sunday:</strong> Update your <em>Proof Journal</em> &amp; rest well.</li>`
              : `<li><strong>Sen–Jum:</strong> ${mTeori} mnt pelajari teorema + ${mSoal} mnt bergulat 2–3 soal (aturan tahan 45 mnt) + ${mJurnal} mnt tulis ulang bukti rapi.</li>
                 <li><strong>Sabtu:</strong> Simulasi berwaktu ${simHrs} (arsip OSN / KTOM).</li>
                 <li><strong>Minggu:</strong> Catat gagasan kunci ke <em>Proof Journal</em> &amp; istirahat.</li>`}
          </ul>
        </div>
        <div class="planner-box">
          <span class="pl-tag">${en ? 'Book Pairing &amp; Tip' : 'Pasangan Buku &amp; Catatan'}</span>
          <h4>${en ? 'Recommended Books' : 'Pegangan Utama'}</h4>
          <ul>${books.map(b => `<li>${b}</li>`).join('')}</ul>
          <p style="margin-top:0.65rem;font-size:0.84rem;color:var(--claret);"><strong>${en ? 'Avoid:' : 'Hindari:'}</strong> ${en ? p.trapEn : p.trapId}</p>
        </div>
      </div>
    `;
  }

  render();
  window.addEventListener('ka:langchange', render);
}

/* ==========================================================================
   11. ARENA SOAL PEMBUKTIAN OSN (PROGRESSIVE HINTS + MASTERY STORAGE)
   ========================================================================== */
function initOsnArena() {
  const list = document.getElementById('osn-arena-list');
  if (!list) return;
  const STORE_KEY = 'kam-osn-mastered-v1';
  let mastered = KAStore.get(STORE_KEY, {});
  if (!mastered || typeof mastered !== 'object') mastered = {};

  const cards = Array.from(list.querySelectorAll('.osn-problem-card[data-pid]'));
  const countEl = document.getElementById('osn-master-count');
  const barEl = document.getElementById('osn-master-bar');

  function syncMastery() {
    const en = isEn();
    let done = 0;
    cards.forEach(card => {
      const on = !!mastered[card.dataset.pid];
      if (on) done++;
      card.classList.toggle('mastered', on);
      const btn = card.querySelector('[data-master-toggle]');
      if (btn) {
        btn.innerHTML = on
          ? (en ? '&#9745; Mastered' : '&#9745; Sudah Kuasai')
          : (en ? '&#9744; Mark Mastered' : '&#9744; Tandai Kuasai');
      }
    });
    if (countEl) countEl.textContent = done + ' / ' + cards.length;
    if (barEl) barEl.style.width = (cards.length ? (done / cards.length) * 100 : 0) + '%';
  }

  cards.forEach(card => {
    const mBtn = card.querySelector('[data-master-toggle]');
    if (mBtn) {
      mBtn.addEventListener('click', () => {
        const pid = card.dataset.pid;
        mastered[pid] = !mastered[pid];
        KAStore.set(STORE_KEY, mastered);
        syncMastery();
      });
    }

    card.querySelectorAll('[data-reveal-target]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.revealTarget;
        const box = card.querySelector(`[data-box="${target}"]`);
        if (!box) return;
        const show = box.hidden;
        box.hidden = !show;
        btn.setAttribute('aria-expanded', String(show));
        if (show) renderMath(box);
      });
    });
  });

  syncMastery();
  window.addEventListener('ka:langchange', syncMastery);
}

/* ==========================================================================
   12. CHECKLIST KESIAPAN OSN (12 ITEM AUTO-SAVED)
   ========================================================================== */
function initChecklist() {
  const wrap = document.getElementById('osn-checklist');
  if (!wrap) return;
  const STORE_KEY = 'kam-osn-checklist-v1';
  let state = KAStore.get(STORE_KEY, {});
  if (!state || typeof state !== 'object') state = {};

  const boxes = Array.from(wrap.querySelectorAll('input[data-ck]'));
  const countEl = document.getElementById('ck-count');
  const barEl = document.getElementById('ck-bar');

  function sync() {
    let done = 0;
    boxes.forEach(cb => {
      const checked = !!state[cb.dataset.ck];
      cb.checked = checked;
      cb.closest('.check-item').classList.toggle('checked', checked);
      if (checked) done++;
    });
    if (countEl) countEl.textContent = done + ' / ' + boxes.length;
    if (barEl) barEl.style.width = (boxes.length ? (done / boxes.length) * 100 : 0) + '%';
  }

  boxes.forEach(cb => {
    cb.addEventListener('change', () => {
      state[cb.dataset.ck] = cb.checked;
      KAStore.set(STORE_KEY, state);
      sync();
    });
  });
  sync();
}

/* ==========================================================================
   13. KAMUS ISTILAH MATEMATIKA BILINGUAL (DRAWER 72 ENTRIES)
   ========================================================================== */
function initGlosarium() {
  const triggers = Array.from(document.querySelectorAll('.glos-btn'));
  const items = window.KA_GLOSARIUM || [];
  if (!triggers.length || !items.length) return;

  const overlay = document.createElement('div');
  overlay.className = 'glos-overlay';
  const drawer = document.createElement('aside');
  drawer.className = 'glos-drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');
  document.body.appendChild(overlay);
  document.body.appendChild(drawer);

  let curCat = 'all';
  let query = '';

  const CATS = [
    { id: 'all', idLbl: 'Semua', enLbl: 'All' },
    { id: 'eksponen', idLbl: 'Eksponen', enLbl: 'Indices' },
    { id: 'akar', idLbl: 'Bentuk Akar', enLbl: 'Surds' },
    { id: 'fungsi', idLbl: 'Fungsi', enLbl: 'Functions' },
    { id: 'logaritma', idLbl: 'Logaritma', enLbl: 'Logarithms' },
    { id: 'barisan', idLbl: 'Barisan & Deret', enLbl: 'Sequences' },
    { id: 'cambridge', idLbl: 'Cambridge', enLbl: 'Cambridge' },
    { id: 'osn', idLbl: 'OSN MTK', enLbl: 'OSN Math' }
  ];

  function renderDrawer() {
    const en = isEn();
    const q = query.trim().toLowerCase();
    const filtered = items.filter(it => {
      if (curCat !== 'all' && it.cat !== curCat) return false;
      if (!q) return true;
      return (it.id + ' ' + it.en + ' ' + it.sym + ' ' + it.noteId + ' ' + it.noteEn).toLowerCase().includes(q);
    });

    drawer.innerHTML = `
      <div class="glos-head">
        <h3>${en ? 'Math Glossary (ID &harr; EN)' : 'Kamus Istilah MTK (ID &harr; EN)'}</h3>
        <div class="glos-head-actions">
          <button type="button" class="glos-switch-btn" id="glos-lang-swap">${en ? 'Switch to ID' : 'Switch to EN'}</button>
          <button type="button" class="glos-close" id="glos-close" aria-label="Close">&times;</button>
        </div>
      </div>
      <p class="glos-sub">${en
        ? 'Side-by-side Indonesian National Curriculum, Cambridge (IGCSE/AS), and OSN Olympiad terminology.'
        : 'Padanan istilah Kurikulum Nasional, Cambridge (IGCSE/AS Level), dan OSN Matematika secara berdampingan.'}</p>
      <div class="glos-search-wrap">
        <svg class="glos-search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        <input type="search" class="glos-search" id="glos-search" value="${query.replace(/"/g, '&quot;')}" placeholder="${en ? 'Search e.g. surd, asymptote, pigeonhole...' : 'Cari mis. bentuk akar, asimtot, sekawan, modulo...'}">
      </div>
      <div class="glos-cats">
        ${CATS.map(c => `<button type="button" class="glos-cat ${curCat === c.id ? 'active' : ''}" data-gcat="${c.id}">${en ? c.enLbl : c.idLbl}</button>`).join('')}
      </div>
      <div class="glos-meta">${filtered.length} / ${items.length} ${en ? 'terms shown' : 'istilah ditampilkan'}</div>
      <div class="glos-list">
        ${filtered.length ? filtered.map(it => `
          <div class="glos-item">
            <div class="glos-pair">
              <div class="glos-term"><span class="glos-badge">${en ? 'EN' : 'ID'}</span><strong>${en ? it.en : it.id}</strong></div>
              <div class="glos-term alt"><span class="glos-badge alt">${en ? 'ID' : 'EN'}</span><span>${en ? it.id : it.en}</span></div>
            </div>
            <div class="glos-foot">
              <p class="glos-note">${en ? it.noteEn : it.noteId}</p>
              <span class="glos-sym">${it.sym}</span>
            </div>
          </div>
        `).join('') : `<div class="glos-empty">${en ? 'No matching mathematical terms found.' : 'Tidak ada istilah matematika yang cocok.'}</div>`}
      </div>
    `;

    const closeBtn = document.getElementById('glos-close');
    if (closeBtn) closeBtn.addEventListener('click', close);
    const swapBtn = document.getElementById('glos-lang-swap');
    if (swapBtn) swapBtn.addEventListener('click', () => { if (window.KASetLang) window.KASetLang(isEn() ? 'id' : 'en'); });
    const searchEl = document.getElementById('glos-search');
    if (searchEl) {
      searchEl.addEventListener('input', e => {
        query = e.target.value;
        const pos = searchEl.selectionStart;
        renderDrawer();
        const nextInput = document.getElementById('glos-search');
        if (nextInput) { nextInput.focus(); nextInput.setSelectionRange(pos, pos); }
      });
    }
    drawer.querySelectorAll('[data-gcat]').forEach(b => {
      b.addEventListener('click', () => { curCat = b.dataset.gcat; renderDrawer(); });
    });
  }

  function open() {
    renderDrawer();
    overlay.classList.add('open');
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
    const inp = document.getElementById('glos-search');
    if (inp) setTimeout(() => inp.focus(), 120);
  }
  function close() {
    overlay.classList.remove('open');
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  }

  triggers.forEach(t => t.addEventListener('click', open));
  overlay.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('open')) close(); });
  window.addEventListener('ka:langchange', () => { if (drawer.classList.contains('open')) renderDrawer(); });
}

/* ==========================================================================
   14. TEATER VIDEO PENJELASAN BILINGUAL (CUSTOM CAPTION ID / EN / DUAL)
   ========================================================================== */
function initVideoTheater() {
  const theater = document.querySelector('[data-video-theater]');
  if (!theater) return;
  const video = document.getElementById('bab1-video');
  const stage = theater.querySelector('.vt-stage');
  const capBox = document.getElementById('vt-caption-box');
  const chapWrap = document.getElementById('vt-chapters');
  const trToggle = document.getElementById('vt-transcript-toggle');
  const trList = document.getElementById('vt-transcript-list');
  if (!video || !stage || !capBox) return;

  const PREF_KEY = 'kam-video-cap-v1';
  const pref = Object.assign({ mode: 'dual', pos: 'panel', size: 'md' }, KAStore.get(PREF_KEY, {}));

  let data = null;
  let activeCueId = -1;
  let activeSceneId = -1;

  function fmtMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  function syncNativeTracks(isFullscreen) {
    const tracks = video.textTracks;
    if (!tracks) return;
    for (let i = 0; i < tracks.length; i++) {
      const tr = tracks[i];
      if (!isFullscreen || pref.mode === 'off') {
        tr.mode = 'hidden';
      } else if (pref.mode === 'en') {
        tr.mode = tr.language === 'en' ? 'showing' : 'hidden';
      } else {
        // Mode 'id' atau 'dual' pada native fullscreen menampilkan caption Bahasa Indonesia
        tr.mode = tr.language === 'id' ? 'showing' : 'hidden';
      }
    }
  }

  function applyPrefs() {
    KAStore.set(PREF_KEY, pref);
    stage.setAttribute('data-pos', pref.pos);
    stage.setAttribute('data-size', pref.size);
    capBox.hidden = pref.mode === 'off';

    theater.querySelectorAll('[data-cap-mode]').forEach(b => b.classList.toggle('active', b.dataset.capMode === pref.mode));
    theater.querySelectorAll('[data-cap-pos]').forEach(b => b.classList.toggle('active', b.dataset.capPos === pref.pos));
    theater.querySelectorAll('[data-cap-size]').forEach(b => b.classList.toggle('active', b.dataset.capSize === pref.size));

    const fs = !!(document.fullscreenElement || document.webkitFullscreenElement);
    syncNativeTracks(fs);
    renderLiveCaption(true);
  }

  function renderLiveCaption(force) {
    if (pref.mode === 'off') {
      capBox.hidden = true;
      return;
    }
    capBox.hidden = false;
    const t = video.currentTime || 0;
    const enUI = isEn();

    if (!data || !data.cues) {
      capBox.innerHTML = `<p class="vt-cap-idle">${enUI ? 'Press Play (&#9654;) &mdash; synchronized EN &amp; ID captions will appear live here.' : 'Tekan tombol Putar (&#9654;) &mdash; caption sinkron ID &amp; EN akan muncul otomatis di sini.'}</p>`;
      return;
    }

    const cue = data.cues.find(c => t >= c.start && t <= c.end + 0.18) || null;
    const newId = cue ? cue.id : 0;

    // Perbarui adegan aktif
    const sc = data.scenes.find(s => t >= s.start && t < s.end) || data.scenes[0];
    if (sc && sc.scene !== activeSceneId) {
      activeSceneId = sc.scene;
      if (chapWrap) {
        chapWrap.querySelectorAll('.vt-chap-btn').forEach(b => {
          b.classList.toggle('active', Number(b.dataset.scene) === activeSceneId);
        });
      }
    }

    if (!force && newId === activeCueId) return;
    activeCueId = newId;

    if (trList) {
      trList.querySelectorAll('.vt-tr-item').forEach(row => {
        row.classList.toggle('active', Number(row.dataset.cueId) === activeCueId);
      });
    }

    if (!cue) {
      if (t < 0.65 && video.paused) {
        capBox.innerHTML = `<p class="vt-cap-idle">${enUI ? 'Press Play (&#9654;) &mdash; synchronized EN &amp; ID captions will appear live here.' : 'Tekan tombol Putar (&#9654;) &mdash; caption sinkron ID &amp; EN akan muncul otomatis di sini.'}</p>`;
      } else {
        capBox.innerHTML = `<p class="vt-cap-idle">&hellip;</p>`;
      }
      return;
    }

    if (pref.mode === 'dual') {
      capBox.innerHTML =
        `<div class="vt-cap-line en"><span class="vt-cap-badge">EN</span><span>${cue.en}</span></div>` +
        `<div class="vt-cap-line id"><span class="vt-cap-badge gold">ID</span><span>${cue.id_text}</span></div>`;
    } else if (pref.mode === 'en') {
      capBox.innerHTML =
        `<div class="vt-cap-line en"><span class="vt-cap-badge">EN</span><span>${cue.en}</span></div>`;
    } else if (pref.mode === 'id') {
      capBox.innerHTML =
        `<div class="vt-cap-line id"><span class="vt-cap-badge gold">ID</span><span>${cue.id_text}</span></div>`;
    }
  }

  function renderChaptersAndTranscript() {
    if (!data) return;
    const enUI = isEn();

    if (chapWrap) {
      chapWrap.innerHTML = data.scenes.map(s => `
        <button type="button" class="vt-chap-btn ${s.scene === activeSceneId ? 'active' : ''}" data-scene="${s.scene}" data-seek="${s.start}">
          <span>${enUI ? s.en : s.id}</span>
          <span class="vt-chap-time">${fmtMMSS(s.start)}</span>
        </button>
      `).join('');
      chapWrap.querySelectorAll('[data-seek]').forEach(btn => {
        btn.addEventListener('click', () => {
          video.currentTime = parseFloat(btn.dataset.seek) || 0;
          video.play().catch(() => {});
          renderLiveCaption(true);
        });
      });
    }

    if (trList) {
      trList.innerHTML = data.cues.map(c => `
        <button type="button" class="vt-tr-item ${c.id === activeCueId ? 'active' : ''}" data-cue-id="${c.id}" data-seek="${c.start}">
          <span class="vt-tr-ts">${fmtMMSS(c.start)}</span>
          <span>
            <span class="vt-tr-en"><strong>EN:</strong> ${c.en}</span>
            <span class="vt-tr-id"><strong>ID:</strong> ${c.id_text}</span>
          </span>
        </button>
      `).join('');
      trList.querySelectorAll('[data-seek]').forEach(btn => {
        btn.addEventListener('click', () => {
          video.currentTime = parseFloat(btn.dataset.seek) || 0;
          video.play().catch(() => {});
          renderLiveCaption(true);
        });
      });
    }
  }

  // Event listeners kontrol kustom
  theater.querySelectorAll('[data-cap-mode]').forEach(btn => {
    btn.addEventListener('click', () => { pref.mode = btn.dataset.capMode; applyPrefs(); });
  });
  theater.querySelectorAll('[data-cap-pos]').forEach(btn => {
    btn.addEventListener('click', () => { pref.pos = btn.dataset.capPos; applyPrefs(); });
  });
  theater.querySelectorAll('[data-cap-size]').forEach(btn => {
    btn.addEventListener('click', () => { pref.size = btn.dataset.capSize; applyPrefs(); });
  });

  if (trToggle && trList) {
    trToggle.addEventListener('click', () => {
      const willOpen = trList.hidden;
      trList.hidden = !willOpen;
      trToggle.setAttribute('aria-expanded', String(willOpen));
    });
  }

  video.addEventListener('timeupdate', () => renderLiveCaption(false));
  video.addEventListener('seeked', () => renderLiveCaption(true));
  video.addEventListener('loadedmetadata', () => syncNativeTracks(false));
  document.addEventListener('fullscreenchange', () => syncNativeTracks(!!document.fullscreenElement));
  video.addEventListener('webkitbeginfullscreen', () => syncNativeTracks(true));
  video.addEventListener('webkitendfullscreen', () => syncNativeTracks(false));

  window.addEventListener('ka:langchange', () => {
    renderChaptersAndTranscript();
    renderLiveCaption(true);
  });

  // Muat metadata cue bilingual
  fetch('assets/video-cues.json')
    .then(r => r.json())
    .then(json => {
      data = json;
      renderChaptersAndTranscript();
      applyPrefs();
    })
    .catch(() => {
      applyPrefs();
    });
}

/* ==========================================================================
   15. LITE YOUTUBE EMBED (CAMBRIDGE & OSN VIDEO REFERENSI)
   ========================================================================== */
function initLiteYouTube() {
  const cards = Array.from(document.querySelectorAll('.yt-ref-card[data-yt-id]'));
  if (!cards.length) return;

  cards.forEach(card => {
    const vid = card.getAttribute('data-yt-id');
    const title = card.getAttribute('data-yt-title') || 'YouTube Math Video';
    const stage = card.querySelector('.yt-stage');
    if (!vid || !stage) return;

    function renderPoster() {
      if (stage.dataset.loaded === '1') return;
      const en = isEn();
      stage.innerHTML = `
        <button type="button" class="yt-poster-btn" aria-label="${(en ? 'Play video: ' : 'Putar video: ') + title.replace(/"/g, '&quot;')}">
          <img class="yt-poster-img" src="https://i.ytimg.com/vi/${vid}/hqdefault.jpg" alt="${title.replace(/"/g, '&quot;')}" loading="lazy">
          <span class="yt-poster-veil">
            <span class="yt-play-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
            </span>
            <span class="yt-play-hint">${en ? 'Play Video · CC Captions Available' : 'Putar Video · Subtitle CC Tersedia'}</span>
          </span>
        </button>
      `;
      const btn = stage.querySelector('.yt-poster-btn');
      if (btn) {
        btn.addEventListener('click', () => {
          stage.dataset.loaded = '1';
          stage.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0&cc_load_policy=1" title="${title.replace(/"/g, '&quot;')}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
        });
      }
    }

    renderPoster();
    window.addEventListener('ka:langchange', renderPoster);
  });
}

/* ==========================================================================
   16. BAB 2 LAB 01: PERBANDINGAN BARISAN ARITMETIKA (AP) VS GEOMETRI (GP)
   ========================================================================== */
function initApGpLab() {
  const mount = document.getElementById('mount-apgp');
  if (!mount) return;

  const PRESETS = {
    linexp: { a: 2, d: 3, r: 1.5, n: 8 },
    apdown: { a: 20, d: -3, r: 0.85, n: 9 },
    altgp:  { a: 12, d: -2, r: -0.8, n: 10 },
    convgp: { a: 16, d: -1.5, r: 0.6, n: 10 }
  };

  let curPreset = 'linexp';
  let aVal = PRESETS.linexp.a;
  let dVal = PRESETS.linexp.d;
  let rVal = PRESETS.linexp.r;
  let nVal = PRESETS.linexp.n;

  function applyPreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    curPreset = key;
    aVal = p.a; dVal = p.d; rVal = p.r; nVal = p.n;
    buildUI();
  }

  function buildUI() {
    const en = isEn();
    const labels = en
      ? { linexp: 'Linear vs Exponential', apdown: 'Decreasing AP (d < 0)', altgp: 'Alternating GP (r = −0.8)', convgp: 'Convergent GP (r = 0.6)' }
      : { linexp: 'Linear vs Eksponensial', apdown: 'AP Menurun (d < 0)', altgp: 'GP Berganti Tanda (r = −0,8)', convgp: 'GP Konvergen (r = 0,6)' };

    mount.innerHTML = `
      <div class="preset-row">
        ${Object.keys(PRESETS).map(k =>
          `<button type="button" class="preset-btn ${curPreset === k ? 'active' : ''}" data-apgp="${k}">${labels[k]}</button>`
        ).join('')}
      </div>
      <div class="lab-grid">
        <div class="widget-canvas-wrap">
          <canvas class="widget-canvas" id="apgp-canvas"></canvas>
        </div>
        <div class="lab-controls">
          <div class="ctrl-group">
            <div class="ctrl-top"><span class="ctrl-label">${en ? 'First Term a' : 'Suku Pertama a'}</span><span class="ctrl-val" id="ag-a-v">a = ${fmtNum(aVal, 1)}</span></div>
            <input type="range" class="ctrl-range" id="ag-a" min="1" max="24" step="1" value="${aVal}">
          </div>
          <div class="ctrl-group">
            <div class="ctrl-top"><span class="ctrl-label">${en ? 'Common Difference d (AP)' : 'Beda d (Aritmetika)'}</span><span class="ctrl-val" id="ag-d-v">d = ${fmtNum(dVal, 1)}</span></div>
            <input type="range" class="ctrl-range" id="ag-d" min="-6" max="8" step="0.5" value="${dVal}">
          </div>
          <div class="ctrl-group">
            <div class="ctrl-top"><span class="ctrl-label">${en ? 'Common Ratio r (GP)' : 'Rasio r (Geometri)'}</span><span class="ctrl-val" id="ag-r-v">r = ${fmtNum(rVal, 2)}</span></div>
            <input type="range" class="ctrl-range" id="ag-r" min="-1.4" max="1.9" step="0.05" value="${rVal}">
          </div>
          <div class="ctrl-group">
            <div class="ctrl-top"><span class="ctrl-label">${en ? 'Number of Terms n' : 'Banyak Suku n'}</span><span class="ctrl-val" id="ag-n-v">n = ${nVal}</span></div>
            <input type="range" class="ctrl-range" id="ag-n" min="4" max="12" step="1" value="${nVal}">
          </div>
        </div>
      </div>
      <div class="readout" id="ag-readout"></div>
      <div class="lab-steps" id="ag-terms"></div>
    `;

    mount.querySelectorAll('[data-apgp]').forEach(b => b.addEventListener('click', () => applyPreset(b.dataset.apgp)));
    document.getElementById('ag-a').addEventListener('input', e => { curPreset = ''; aVal = parseFloat(e.target.value); syncPresetBtns(); draw(); });
    document.getElementById('ag-d').addEventListener('input', e => { curPreset = ''; dVal = parseFloat(e.target.value); syncPresetBtns(); draw(); });
    document.getElementById('ag-r').addEventListener('input', e => { curPreset = ''; rVal = parseFloat(e.target.value); syncPresetBtns(); draw(); });
    document.getElementById('ag-n').addEventListener('input', e => { curPreset = ''; nVal = parseInt(e.target.value, 10); syncPresetBtns(); draw(); });
    draw();
  }

  function syncPresetBtns() {
    mount.querySelectorAll('[data-apgp]').forEach(b => b.classList.toggle('active', b.dataset.apgp === curPreset));
  }

  function draw() {
    const en = isEn();
    const apTerms = [];
    const gpTerms = [];
    for (let k = 1; k <= nVal; k++) {
      apTerms.push(aVal + (k - 1) * dVal);
      gpTerms.push(aVal * Math.pow(rVal, k - 1));
    }
    const apLast = apTerms[nVal - 1];
    const gpLast = gpTerms[nVal - 1];
    const apSum = (nVal / 2) * (2 * aVal + (nVal - 1) * dVal);
    const gpSum = Math.abs(rVal - 1) < 1e-6
      ? nVal * aVal
      : aVal * (Math.pow(rVal, nVal) - 1) / (rVal - 1);

    const av = document.getElementById('ag-a-v');
    const dv = document.getElementById('ag-d-v');
    const rv = document.getElementById('ag-r-v');
    const nv = document.getElementById('ag-n-v');
    if (av) av.textContent = 'a = ' + fmtNum(aVal, 1);
    if (dv) dv.textContent = 'd = ' + (dVal > 0 ? '+' : '') + fmtNum(dVal, 1);
    if (rv) rv.textContent = 'r = ' + fmtNum(rVal, 2);
    if (nv) nv.textContent = 'n = ' + nVal;

    const ro = document.getElementById('ag-readout');
    if (ro) {
      ro.innerHTML = `
        <div><span>${en ? `AP Term u<sub>${nVal}</sub>` : `Suku AP u<sub>${nVal}</sub>`}</span><strong>${fmtNum(apLast, 2)}</strong></div>
        <div><span>${en ? `AP Sum S<sub>${nVal}</sub>` : `Deret AP S<sub>${nVal}</sub>`}</span><strong>${fmtNum(apSum, 2)}</strong></div>
        <div><span>${en ? `GP Term v<sub>${nVal}</sub>` : `Suku GP v<sub>${nVal}</sub>`}</span><strong class="gold">${fmtNum(gpLast, 2)}</strong></div>
        <div><span>${en ? `GP Sum S<sub>${nVal}</sub>` : `Deret GP S<sub>${nVal}</sub>`}</span><strong class="gold">${fmtNum(gpSum, 2)}</strong></div>
      `;
    }

    const termsBox = document.getElementById('ag-terms');
    if (termsBox) {
      const showCnt = Math.min(6, nVal);
      const apStr = apTerms.slice(0, showCnt).map(v => fmtNum(v, 1)).join(', ') + (nVal > showCnt ? ', …' : '');
      const gpStr = gpTerms.slice(0, showCnt).map(v => fmtNum(v, 2)).join(', ') + (nVal > showCnt ? ', …' : '');
      const gpStatus = Math.abs(rVal) < 1
        ? (en ? 'Convergent GP (|r| < 1)' : 'GP Konvergen (|r| < 1)')
        : (rVal < 0
          ? (en ? 'Alternating Divergent GP' : 'GP Divergen Berganti Tanda')
          : (Math.abs(rVal - 1) < 1e-6 ? (en ? 'Constant GP (r = 1)' : 'GP Konstan (r = 1)') : (en ? 'Exponentially Growing GP' : 'GP Tumbuh Eksponensial')));
      const dSign = dVal >= 0 ? '+' : '';
      termsBox.innerHTML = `
        <div class="lab-steps-title">${en ? 'First Terms Comparison & Behaviour' : 'Perbandingan Suku Awal & Karakter Barisan'}</div>
        <div style="font-family:var(--font-mono);font-size:0.84rem;line-height:1.75;">
          <div><strong style="color:var(--signal);">AP (${dSign}${fmtNum(dVal, 1)}):</strong> ${apStr}</div>
          <div><strong style="color:var(--medal);">GP (&times;${fmtNum(rVal, 2)}):</strong> ${gpStr} &nbsp;<span style="color:var(--chalk-mute);">[${gpStatus}]</span></div>
        </div>
      `;
    }

    const canvas = document.getElementById('apgp-canvas');
    if (!canvas) return;
    const W = 500, H = 315;
    const ctx = setupCanvas(canvas, W, H);
    const C = getThemeColors();

    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, W, H);

    const pad = { l: 54, r: 22, t: 36, b: 38 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;

    const allVals = apTerms.concat(gpTerms, [0]);
    let yMin = Math.min.apply(null, allVals);
    let yMax = Math.max.apply(null, allVals);
    if (Math.abs(yMax - yMin) < 1e-3) { yMax += 5; yMin -= 5; }
    const margin = (yMax - yMin) * 0.14;
    yMax += margin;
    yMin = yMin < 0 ? yMin - margin : Math.min(0, yMin);

    const tx = k => pad.l + ((k - 1) / Math.max(1, nVal - 1)) * pw;
    const ty = y => pad.t + ph - ((y - yMin) / (yMax - yMin)) * ph;
    const y0Px = ty(0);

    // Grid horizontal
    ctx.strokeStyle = C.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = pad.t + (ph * i) / 4;
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
      const yv = yMax - ((yMax - yMin) * i) / 4;
      ctx.fillStyle = C.mute;
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      const lbl = Math.abs(yv) >= 1000 ? yv.toExponential(1) : fmtNum(yv, Math.abs(yMax - yMin) < 12 ? 1 : 0);
      ctx.fillText(lbl, pad.l - 7, y + 3.5);
    }

    // Sumbu y dan garis nol y = 0
    ctx.strokeStyle = C.axis;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t); ctx.lineTo(pad.l, pad.t + ph);
    ctx.moveTo(pad.l, y0Px); ctx.lineTo(W - pad.r, y0Px);
    ctx.stroke();

    // Ticks k = 1..n
    ctx.fillStyle = C.mute;
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    for (let k = 1; k <= nVal; k++) {
      ctx.fillText(String(k), tx(k), H - 18);
    }
    ctx.fillText(en ? 'Term index k' : 'Indeks suku k', pad.l + pw / 2, H - 4);

    // Garis penghubung AP (putus-putus halus)
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = C.signal;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    apTerms.forEach((val, idx) => {
      const x = tx(idx + 1) - 3.5, y = ty(val);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.restore();

    // Garis penghubung GP (kontinu lembut)
    ctx.save();
    ctx.strokeStyle = C.medal;
    ctx.globalAlpha = 0.6;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    gpTerms.forEach((val, idx) => {
      const x = tx(idx + 1) + 3.5, y = ty(val);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.restore();

    // Batang & titik AP (Navy, geser -3.5px) dan GP (Gold, geser +3.5px)
    for (let i = 0; i < nVal; i++) {
      const xAp = tx(i + 1) - 3.5;
      const yAp = ty(apTerms[i]);
      ctx.strokeStyle = C.signal;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(xAp, y0Px); ctx.lineTo(xAp, yAp); ctx.stroke();
      ctx.beginPath(); ctx.arc(xAp, yAp, 4.4, 0, Math.PI * 2);
      ctx.fillStyle = C.signal; ctx.fill();
      ctx.lineWidth = 1.4; ctx.strokeStyle = C.bg; ctx.stroke();

      const xGp = tx(i + 1) + 3.5;
      const yGp = ty(gpTerms[i]);
      ctx.strokeStyle = C.medal;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(xGp, y0Px); ctx.lineTo(xGp, yGp); ctx.stroke();
      ctx.beginPath(); ctx.arc(xGp, yGp, 4.4, 0, Math.PI * 2);
      ctx.fillStyle = C.medal; ctx.fill();
      ctx.lineWidth = 1.4; ctx.strokeStyle = C.bg; ctx.stroke();
    }

    // Legenda atas
    ctx.font = '700 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = C.signal;
    ctx.fillText(`● AP: a + (k-1)d`, pad.l + 4, 18);
    ctx.fillStyle = C.medal;
    ctx.fillText(`● GP: a·r^(k-1)`, pad.l + 150, 18);
  }

  buildUI();
  window.addEventListener('ka:langchange', buildUI);
  window.addEventListener('ka:themechange', draw);
}

/* ==========================================================================
   17. BAB 2 LAB 02: KONVERGENSI S_∞ & SIMULATOR BOLA MEMANTUL
   ========================================================================== */
function initInfSeriesLab() {
  const mount = document.getElementById('mount-infseries');
  if (!mount) return;

  let tab = 'conv'; // 'conv' | 'bounce'
  // Tab 1 state
  let aVal = 0.5;
  let rVal = 0.5;
  let convPreset = 'zeno';
  // Tab 2 state
  let h0Val = 12;
  let rbVal = 0.75;
  let bouncePreset = 'tennis';

  const CONV_PRESETS = {
    zeno: { a: 0.5, r: 0.5 },
    third: { a: 1, r: 1 / 3 },
    twothirds: { a: 1, r: 2 / 3 },
    threeq: { a: 2, r: 0.75 },
    diverge: { a: 1, r: 1.15 }
  };

  const BOUNCE_PRESETS = {
    tennis: { h0: 12, r: 0.75 },
    basket: { h0: 10, r: 2 / 3 },
    superball: { h0: 8, r: 0.85 },
    heavy: { h0: 16, r: 0.4 }
  };

  function buildUI() {
    const en = isEn();
    if (tab === 'conv') {
      const labels = en
        ? { zeno: 'Zeno (a=0.5, r=½)', third: 'r = ⅓', twothirds: 'r = ⅔', threeq: 'r = 0.75', diverge: 'Divergent (r = 1.15)' }
        : { zeno: 'Zeno (a=0,5, r=½)', third: 'r = ⅓', twothirds: 'r = ⅔', threeq: 'r = 0,75', diverge: 'Divergen (r = 1,15)' };

      mount.innerHTML = `
        <div class="lab-subtabs">
          <button type="button" class="lab-subtab active" data-inftab="conv">${en ? '1. Sum to Infinity S∞ (|r| < 1)' : '1. Konvergensi S∞ (|r| < 1)'}</button>
          <button type="button" class="lab-subtab" data-inftab="bounce">${en ? '2. Bouncing Ball Simulator' : '2. Simulator Bola Memantul'}</button>
        </div>
        <div class="preset-row">
          ${Object.keys(CONV_PRESETS).map(k =>
            `<button type="button" class="preset-btn ${convPreset === k ? 'active' : ''}" data-cpre="${k}">${labels[k]}</button>`
          ).join('')}
        </div>
        <div class="lab-grid">
          <div class="widget-canvas-wrap">
            <canvas class="widget-canvas" id="inf-canvas"></canvas>
          </div>
          <div class="lab-controls">
            <div class="ctrl-group">
              <div class="ctrl-top"><span class="ctrl-label">${en ? 'First Term a' : 'Suku Pertama a'}</span><span class="ctrl-val" id="inf-a-v">a = ${fmtNum(aVal, 2)}</span></div>
              <input type="range" class="ctrl-range" id="inf-a" min="0.5" max="10" step="0.5" value="${aVal}">
            </div>
            <div class="ctrl-group">
              <div class="ctrl-top"><span class="ctrl-label">${en ? 'Common Ratio r' : 'Rasio r'}</span><span class="ctrl-val" id="inf-r-v">r = ${fmtNum(rVal, 3)}</span></div>
              <input type="range" class="ctrl-range" id="inf-r" min="0.15" max="1.25" step="0.05" value="${Math.min(1.25, Math.max(0.15, rVal))}">
            </div>
            <div class="readout" id="inf-readout"></div>
          </div>
        </div>
      `;

      mount.querySelectorAll('[data-cpre]').forEach(b => b.addEventListener('click', () => {
        convPreset = b.dataset.cpre;
        aVal = CONV_PRESETS[convPreset].a;
        rVal = CONV_PRESETS[convPreset].r;
        buildUI();
      }));
      document.getElementById('inf-a').addEventListener('input', e => { convPreset = ''; aVal = parseFloat(e.target.value); syncConvBtns(); drawConv(); });
      document.getElementById('inf-r').addEventListener('input', e => { convPreset = ''; rVal = parseFloat(e.target.value); syncConvBtns(); drawConv(); });
      drawConv();
    } else {
      const bLabels = en
        ? { tennis: 'Tennis (h₀=12, r=¾)', basket: 'Basket (h₀=10, r=⅔)', superball: 'Superball (h₀=8, r=0.85)', heavy: 'Heavy (h₀=16, r=0.4)' }
        : { tennis: 'Tenis (h₀=12, r=¾)', basket: 'Basket (h₀=10, r=⅔)', superball: 'Bola Super (h₀=8, r=0,85)', heavy: 'Bola Berat (h₀=16, r=0,4)' };

      mount.innerHTML = `
        <div class="lab-subtabs">
          <button type="button" class="lab-subtab" data-inftab="conv">${en ? '1. Sum to Infinity S∞ (|r| < 1)' : '1. Konvergensi S∞ (|r| < 1)'}</button>
          <button type="button" class="lab-subtab active" data-inftab="bounce">${en ? '2. Bouncing Ball Simulator' : '2. Simulator Bola Memantul'}</button>
        </div>
        <div class="preset-row">
          ${Object.keys(BOUNCE_PRESETS).map(k =>
            `<button type="button" class="preset-btn ${bouncePreset === k ? 'active' : ''}" data-bpre="${k}">${bLabels[k]}</button>`
          ).join('')}
        </div>
        <div class="lab-grid">
          <div class="widget-canvas-wrap">
            <canvas class="widget-canvas" id="bounce-canvas"></canvas>
          </div>
          <div class="lab-controls">
            <div class="ctrl-group">
              <div class="ctrl-top"><span class="ctrl-label">${en ? 'Drop Height h₀ (m)' : 'Tinggi Jatuh h₀ (m)'}</span><span class="ctrl-val" id="bo-h-v">${fmtNum(h0Val, 0)} m</span></div>
              <input type="range" class="ctrl-range" id="bo-h" min="2" max="24" step="1" value="${h0Val}">
            </div>
            <div class="ctrl-group">
              <div class="ctrl-top"><span class="ctrl-label">${en ? 'Rebound Ratio r' : 'Rasio Pantulan r'}</span><span class="ctrl-val" id="bo-r-v">r = ${fmtNum(rbVal, 2)}</span></div>
              <input type="range" class="ctrl-range" id="bo-r" min="0.25" max="0.85" step="0.05" value="${rbVal}">
            </div>
            <div class="readout" id="bo-readout"></div>
          </div>
        </div>
        <div class="lab-steps" id="bo-formula"></div>
      `;

      mount.querySelectorAll('[data-bpre]').forEach(b => b.addEventListener('click', () => {
        bouncePreset = b.dataset.bpre;
        h0Val = BOUNCE_PRESETS[bouncePreset].h0;
        rbVal = BOUNCE_PRESETS[bouncePreset].r;
        buildUI();
      }));
      document.getElementById('bo-h').addEventListener('input', e => { bouncePreset = ''; h0Val = parseFloat(e.target.value); syncBounceBtns(); drawBounce(); });
      document.getElementById('bo-r').addEventListener('input', e => { bouncePreset = ''; rbVal = parseFloat(e.target.value); syncBounceBtns(); drawBounce(); });
      drawBounce();
    }

    mount.querySelectorAll('[data-inftab]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.inftab; buildUI(); }));
  }

  function syncConvBtns() {
    mount.querySelectorAll('[data-cpre]').forEach(b => b.classList.toggle('active', b.dataset.cpre === convPreset));
  }
  function syncBounceBtns() {
    mount.querySelectorAll('[data-bpre]').forEach(b => b.classList.toggle('active', b.dataset.bpre === bouncePreset));
  }

  function drawConv() {
    const en = isEn();
    const conv = Math.abs(rVal) < 0.9999;
    const sInf = conv ? aVal / (1 - rVal) : Infinity;
    const N = 14;
    const sums = [];
    let acc = 0;
    for (let k = 0; k < N; k++) {
      acc += aVal * Math.pow(rVal, k);
      sums.push(acc);
    }
    const s10 = sums[9];
    const gap = conv ? Math.abs(sInf - s10) : Infinity;

    const av = document.getElementById('inf-a-v');
    const rv = document.getElementById('inf-r-v');
    if (av) av.textContent = 'a = ' + fmtNum(aVal, 2);
    if (rv) rv.textContent = 'r = ' + fmtNum(rVal, 3);

    const ro = document.getElementById('inf-readout');
    if (ro) {
      ro.innerHTML = `
        <div><span>${en ? 'Status' : 'Status Deret'}</span><strong class="${conv ? 'green' : 'claret'}">${conv ? (en ? 'Convergent (|r| < 1)' : 'Konvergen (|r| < 1)') : (en ? 'Divergent (|r| ≥ 1)' : 'Divergen (|r| ≥ 1)')}</strong></div>
        <div><span>${en ? 'Exact Limit S∞' : 'Limit Eksak S∞'}</span><strong class="${conv ? 'gold' : 'claret'}">${conv ? fmtNum(sInf, 3) : '∞ (Diverges)'}</strong></div>
        <div><span>${en ? 'Partial Sum S₁₀' : 'Jumlah Parsial S₁₀'}</span><strong>${fmtNum(s10, 3)}</strong></div>
        <div><span>${en ? 'Remaining Gap' : 'Sisa Jarak ke S∞'}</span><strong>${conv ? fmtNum(gap, 4) : '—'}</strong></div>
      `;
    }

    const canvas = document.getElementById('inf-canvas');
    if (!canvas) return;
    const W = 500, H = 315;
    const ctx = setupCanvas(canvas, W, H);
    const C = getThemeColors();

    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, W, H);

    // Bagian atas: pita subdivisi geometris
    const barX = 52, barY = 18, barW = W - 74, barH = 28;
    ctx.fillStyle = C.paper;
    ctx.strokeStyle = conv ? C.medal : C.claret;
    ctx.lineWidth = 1.4;
    ctx.fillRect(barX, barY, barW, barH);
    ctx.strokeRect(barX, barY, barW, barH);

    if (conv) {
      const palette = [C.signal, C.medal, C.green, C.claret];
      let curX = barX;
      for (let k = 0; k < 8; k++) {
        const term = aVal * Math.pow(rVal, k);
        const w = (term / sInf) * barW;
        if (w < 1.2) break;
        ctx.fillStyle = palette[k % palette.length];
        ctx.globalAlpha = Math.max(0.25, 0.85 - k * 0.08);
        ctx.fillRect(curX, barY + 1, Math.max(1, w - 1), barH - 2);
        ctx.globalAlpha = 1;
        if (w >= 30) {
          ctx.fillStyle = '#ffffff';
          ctx.font = '700 9.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`u${k + 1}`, curX + w / 2, barY + 18);
        }
        curX += w;
      }
      ctx.fillStyle = C.mute;
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`S∞ = ${fmtNum(sInf, 2)}`, barX + barW, barY + barH + 13);
    } else {
      ctx.fillStyle = 'rgba(124, 45, 64, 0.14)';
      ctx.fillRect(barX, barY, barW, barH);
      ctx.fillStyle = C.claret;
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(en ? 'DIVERGENT (|r| ≥ 1) — NO FINITE LIMIT S∞!' : 'DIVERGEN (|r| ≥ 1) — TIDAK ADA BATAS S∞!', barX + barW / 2, barY + 18);
    }

    // Grafik jumlah parsial S_1..S_14 di bawah pita
    const pad = { l: 52, r: 22, t: 72, b: 36 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;
    const yMax = conv ? sInf * 1.15 : Math.max(sums[N - 1] * 1.1, aVal * 2);

    const tx = k => pad.l + ((k - 1) / (N - 1)) * pw;
    const ty = y => pad.t + ph - Math.min(1.04, y / yMax) * ph;

    // Grid
    ctx.strokeStyle = C.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = pad.t + (ph * i) / 4;
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
      const yv = yMax * (1 - i / 4);
      ctx.fillStyle = C.mute;
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(yv >= 1000 ? yv.toExponential(1) : fmtNum(yv, yMax < 10 ? 2 : 0), pad.l - 7, y + 3.5);
    }

    // Sumbu
    ctx.strokeStyle = C.axis;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t); ctx.lineTo(pad.l, pad.t + ph);
    ctx.lineTo(W - pad.r, pad.t + ph);
    ctx.stroke();

    // Ticks x
    ctx.fillStyle = C.mute;
    ctx.textAlign = 'center';
    for (let k = 1; k <= N; k += 2) {
      ctx.fillText(String(k), tx(k), H - 17);
    }
    ctx.fillText(en ? 'Partial sum index n (Sₙ)' : 'Indeks jumlah parsial n (Sₙ)', pad.l + pw / 2, H - 4);

    // Garis asimtot S_inf jika konvergen
    if (conv) {
      const yLim = ty(sInf);
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = C.medal;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(pad.l, yLim); ctx.lineTo(W - pad.r, yLim); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = C.medal;
      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`y = S∞ = a/(1−r) = ${fmtNum(sInf, 2)}`, W - pad.r - 4, yLim - 6);
    }

    // Kurva & titik S_n
    ctx.strokeStyle = conv ? C.signal : C.claret;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    sums.forEach((sv, idx) => {
      const x = tx(idx + 1), y = ty(sv);
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    sums.forEach((sv, idx) => {
      ctx.beginPath();
      ctx.arc(tx(idx + 1), ty(sv), 3.8, 0, Math.PI * 2);
      ctx.fillStyle = conv ? C.signal : C.claret;
      ctx.fill();
      ctx.lineWidth = 1.3; ctx.strokeStyle = C.bg; ctx.stroke();
    });
  }

  function drawBounce() {
    const en = isEn();
    const sDown = h0Val / (1 - rbVal);
    const sUp = (h0Val * rbVal) / (1 - rbVal);
    const sTotal = sDown + sUp;

    const hv = document.getElementById('bo-h-v');
    const rv = document.getElementById('bo-r-v');
    if (hv) hv.textContent = fmtNum(h0Val, 0) + ' m';
    if (rv) rv.textContent = 'r = ' + fmtNum(rbVal, 2);

    const ro = document.getElementById('bo-readout');
    if (ro) {
      ro.innerHTML = `
        <div><span>${en ? 'Downward Sum' : 'Lintasan Turun'}</span><strong>${fmtNum(sDown, 2)} m</strong></div>
        <div><span>${en ? 'Upward Sum' : 'Lintasan Naik'}</span><strong>${fmtNum(sUp, 2)} m</strong></div>
        <div><span>${en ? '1st Rebound h₁' : 'Pantulan ke-1 h₁'}</span><strong>${fmtNum(h0Val * rbVal, 2)} m</strong></div>
        <div><span>${en ? 'Total Distance' : 'Lintasan Total'}</span><strong class="gold">${fmtNum(sTotal, 2)} m</strong></div>
      `;
    }

    const fBox = document.getElementById('bo-formula');
    if (fBox) {
      fBox.innerHTML = `
        <div class="lab-steps-title">${en ? 'Exact Infinite Series Decomposition' : 'Dekomposisi Deret Tak Hingga Eksak'}</div>
        <div>
          $$S_{\\text{${en ? 'total' : 'total'}}} = \\underbrace{\\frac{${fmtNum(h0Val, 0)}}{1 - ${fmtNum(rbVal, 2)}}}_{S_{\\text{${en ? 'down' : 'turun'}}} = ${fmtNum(sDown, 2)}} + \\underbrace{\\frac{${fmtNum(h0Val * rbVal, 2)}}{1 - ${fmtNum(rbVal, 2)}}}_{S_{\\text{${en ? 'up' : 'naik'}}} = ${fmtNum(sUp, 2)}} = ${fmtNum(h0Val, 0)} \\cdot \\frac{1 + ${fmtNum(rbVal, 2)}}{1 - ${fmtNum(rbVal, 2)}} = \\mathbf{${fmtNum(sTotal, 2)}\\text{ m}}$$
        </div>
      `;
      renderMath(fBox);
    }

    const canvas = document.getElementById('bounce-canvas');
    if (!canvas) return;
    const W = 500, H = 300;
    const ctx = setupCanvas(canvas, W, H);
    const C = getThemeColors();

    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, W, H);

    const pad = { l: 48, r: 22, t: 28, b: 36 };
    const pw = W - pad.l - pad.r;
    const ph = H - pad.t - pad.b;
    const floorY = pad.t + ph;

    const ty = h => floorY - (h / (h0Val * 1.12)) * ph;

    // Grid tinggi
    ctx.strokeStyle = C.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const hvGrid = (h0Val * i) / 4;
      const y = ty(hvGrid);
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
      ctx.fillStyle = C.mute;
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(fmtNum(hvGrid, 0) + 'm', pad.l - 7, y + 3.5);
    }

    // Lantai
    ctx.strokeStyle = C.axis;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(pad.l, floorY); ctx.lineTo(W - pad.r, floorY); ctx.stroke();

    // Hitung lebar horizontal proporsional sqrt(h) (fisika jatuh bebas!)
    const bounces = 9;
    const widths = [];
    let totalW = 0.55; // jatuh awal
    for (let k = 1; k <= bounces; k++) {
      const wk = Math.pow(rbVal, k / 2);
      widths.push(wk);
      totalW += wk;
    }
    const scaleX = (pw * 0.94) / totalW;
    let curX = pad.l + 10;

    // Jatuh awal dari h0 (setengah parabola)
    const dropW = 0.55 * scaleX;
    ctx.strokeStyle = C.signal;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let s = 0; s <= 30; s++) {
      const u = s / 30;
      const x = curX + u * dropW;
      const h = h0Val * (1 - u * u);
      if (s === 0) ctx.moveTo(x, ty(h)); else ctx.lineTo(x, ty(h));
    }
    ctx.stroke();

    // Bola di titik awal
    ctx.beginPath(); ctx.arc(curX, ty(h0Val), 6, 0, Math.PI * 2);
    ctx.fillStyle = C.signal; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = C.bg; ctx.stroke();
    ctx.fillStyle = C.signal;
    ctx.font = '700 10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`h₀ = ${fmtNum(h0Val, 0)}m`, curX + 10, ty(h0Val) + 4);

    curX += dropW;

    // Lengkungan pantulan ke-1..9
    for (let k = 1; k <= bounces; k++) {
      const peak = h0Val * Math.pow(rbVal, k);
      const w = widths[k - 1] * scaleX;

      ctx.strokeStyle = k % 2 === 1 ? C.medal : C.signal;
      ctx.lineWidth = Math.max(1.5, 2.5 - k * 0.14);
      ctx.beginPath();
      for (let s = 0; s <= 32; s++) {
        const u = s / 32; // 0 -> 1
        const x = curX + u * w;
        const h = peak * 4 * u * (1 - u);
        if (s === 0) ctx.moveTo(x, ty(h)); else ctx.lineTo(x, ty(h));
      }
      ctx.stroke();

      // Titik puncak & label untuk 3 pantulan pertama
      const midX = curX + w / 2;
      const peakY = ty(peak);
      ctx.beginPath(); ctx.arc(midX, peakY, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = C.medal; ctx.fill();
      if (k <= 3) {
        ctx.fillStyle = C.medal;
        ctx.font = '600 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`h${k}=${fmtNum(peak, 1)}`, midX, peakY - 8);
      }
      curX += w;
    }

    ctx.fillStyle = C.mute;
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(en ? 'Each bounce scales height by factor r (infinite geometric rebounds → rest)' : 'Tiap pantulan dikali rasio r (pantulan tak hingga → diam)', pad.l + pw / 2, H - 10);
  }

  buildUI();
  window.addEventListener('ka:langchange', buildUI);
  window.addEventListener('ka:themechange', () => { if (tab === 'conv') drawConv(); else drawBounce(); });
}

/* ==========================================================================
   18. BAB 2 LAB 03: EKSPLORATOR NOTASI SIGMA (Σ) & PEMBATALAN TELESKOPIK
   ========================================================================== */
function initSigmaLab() {
  const mount = document.getElementById('mount-sigma');
  if (!mount) return;

  let mode = 'gauss'; // 'gauss' | 'odd' | 'squares' | 'tele'
  let nVal = 6;

  function render() {
    const en = isEn();
    const presets = [
      { id: 'gauss', lbl: en ? 'Gauss: Σ k' : 'Gauss: Σ k' },
      { id: 'odd', lbl: en ? 'Odd: Σ (2k−1) = n²' : 'Ganjil: Σ (2k−1) = n²' },
      { id: 'squares', lbl: en ? 'Squares: Σ k²' : 'Kuadrat: Σ k²' },
      { id: 'tele', lbl: en ? 'Telescoping OSN' : 'Teleskopik OSN' }
    ];

    let exactStr = '', closedLatex = '', expandLatex = '', lastTerm = '';
    if (mode === 'gauss') {
      const val = (nVal * (nVal + 1)) / 2;
      exactStr = String(val);
      lastTerm = String(nVal);
      const terms = [];
      for (let k = 1; k <= nVal; k++) terms.push(String(k));
      closedLatex = `\\frac{n(n+1)}{2}`;
      expandLatex = `\\sum_{k=1}^{${nVal}} k = ${terms.join(' + ')} = \\frac{${nVal}(${nVal + 1})}{2} = \\mathbf{${val}}`;
    } else if (mode === 'odd') {
      const val = nVal * nVal;
      exactStr = String(val);
      lastTerm = String(2 * nVal - 1);
      const terms = [];
      for (let k = 1; k <= nVal; k++) terms.push(String(2 * k - 1));
      closedLatex = `n^2`;
      expandLatex = `\\sum_{k=1}^{${nVal}} (2k - 1) = ${terms.join(' + ')} = ${nVal}^2 = \\mathbf{${val}}`;
    } else if (mode === 'squares') {
      const val = (nVal * (nVal + 1) * (2 * nVal + 1)) / 6;
      exactStr = String(val);
      lastTerm = `${nVal}² = ${nVal * nVal}`;
      const terms = [];
      for (let k = 1; k <= nVal; k++) terms.push(`${k}^2`);
      closedLatex = `\\frac{n(n+1)(2n+1)}{6}`;
      expandLatex = `\\sum_{k=1}^{${nVal}} k^2 = ${terms.join(' + ')} = \\frac{${nVal}(${nVal + 1})(${2 * nVal + 1})}{6} = \\mathbf{${val}}`;
    } else {
      exactStr = `${nVal} / ${nVal + 1} (≈ ${fmtNum(nVal / (nVal + 1), 4)})`;
      lastTerm = `1 / (${nVal}·${nVal + 1})`;
      const show = Math.min(nVal, 4);
      const pairs = [];
      for (let k = 1; k <= show; k++) pairs.push(`\\left(\\frac{1}{${k}} - \\frac{1}{${k + 1}}\\right)`);
      if (nVal > show) pairs.push(`\\dots + \\left(\\frac{1}{${nVal}} - \\frac{1}{${nVal + 1}}\\right)`);
      closedLatex = `1 - \\frac{1}{n+1} = \\frac{n}{n+1}`;
      expandLatex = `\\sum_{k=1}^{${nVal}} \\frac{1}{k(k+1)} = ${pairs.join(' + ')} = 1 - \\frac{1}{${nVal + 1}} = \\mathbf{\\frac{${nVal}}{${nVal + 1}}}`;
    }

    mount.innerHTML = `
      <div class="preset-row">
        ${presets.map(p =>
          `<button type="button" class="preset-btn ${mode === p.id ? 'active' : ''}" data-sig="${p.id}">${p.lbl}</button>`
        ).join('')}
      </div>
      <div class="lab-grid">
        <div class="widget-canvas-wrap">
          <canvas class="widget-canvas" id="sigma-canvas"></canvas>
        </div>
        <div class="lab-controls">
          <div class="ctrl-group">
            <div class="ctrl-top">
              <span class="ctrl-label">${en ? 'Upper Limit n' : 'Batas Atas n'}</span>
              <span class="ctrl-val">n = ${nVal}</span>
            </div>
            <input type="range" class="ctrl-range" id="sig-n" min="2" max="10" step="1" value="${nVal}">
          </div>
          <div class="readout">
            <div><span>${en ? 'Terms Count' : 'Banyak Suku'}</span><strong>${nVal}</strong></div>
            <div><span>${en ? 'Last Term f(n)' : 'Suku Terakhir f(n)'}</span><strong>${lastTerm}</strong></div>
            <div><span>${en ? 'Exact Sum' : 'Nilai Eksak'}</span><strong class="gold">${exactStr}</strong></div>
            <div><span>${en ? 'Closed Formula' : 'Rumus Tertutup'}</span><strong>$${closedLatex}$</strong></div>
          </div>
        </div>
      </div>
      <div class="lab-steps">
        <div class="lab-steps-title">${en ? 'Live Expansion & Closed-Form Verification' : 'Ekspansi Sigma & Verifikasi Rumus Tertutup'}</div>
        <div>$$${expandLatex}$$</div>
      </div>
    `;

    mount.querySelectorAll('[data-sig]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.sig; render(); }));
    const sl = document.getElementById('sig-n');
    if (sl) sl.addEventListener('input', e => { nVal = parseInt(e.target.value, 10); render(); });
    drawSigma(en);
    renderMath(mount);
  }

  function drawSigma(en) {
    const canvas = document.getElementById('sigma-canvas');
    if (!canvas) return;
    const W = 480, H = 280;
    const ctx = setupCanvas(canvas, W, H);
    const C = getThemeColors();

    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, W, H);

    if (mode === 'gauss') {
      // Visualisasi persegi panjang n x (n+1): tangga biru + kembaran emas terbalik
      const cols = nVal + 1, rows = nVal;
      const cell = Math.min(24, Math.floor(Math.min(340 / cols, 185 / rows)));
      const gw = cols * cell, gh = rows * cell;
      const ox = (W - gw) / 2, oy = 46;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const isFirst = c <= r;
          ctx.fillStyle = isFirst ? C.signal : C.medal;
          ctx.globalAlpha = isFirst ? 0.86 : 0.32;
          ctx.fillRect(ox + c * cell + 1, oy + r * cell + 1, cell - 2, cell - 2);
          ctx.globalAlpha = 1;
        }
      }
      ctx.strokeStyle = C.axis;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(ox, oy, gw, gh);

      ctx.fillStyle = C.signal;
      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(en ? `2 × (1+…+${nVal}) = ${nVal} × ${nVal + 1} rectangle` : `2 × (1+…+${nVal}) = persegi panjang ${nVal} × ${nVal + 1}`, W / 2, 26);
      ctx.fillStyle = C.mute;
      ctx.font = '600 10.5px "JetBrains Mono", monospace';
      ctx.fillText(en ? `Blue staircase = half area = ${(nVal * (nVal + 1)) / 2} unit squares` : `Tangga biru = setengah luas = ${(nVal * (nVal + 1)) / 2} ubin satuan`, W / 2, oy + gh + 24);
    } else if (mode === 'odd') {
      // Visualisasi lapisan huruf-L membentuk persegi n x n
      const cell = Math.min(24, Math.floor(195 / nVal));
      const size = nVal * cell;
      const ox = (W - size) / 2, oy = 42;
      const palette = [C.signal, C.medal, C.green, C.claret];

      for (let r = 0; r < nVal; r++) {
        for (let c = 0; c < nVal; c++) {
          const layer = Math.max(r, c);
          ctx.fillStyle = palette[layer % palette.length];
          ctx.globalAlpha = 0.25 + ((layer % 2) * 0.45);
          ctx.fillRect(ox + c * cell + 1, oy + r * cell + 1, cell - 2, cell - 2);
          ctx.globalAlpha = 1;
        }
      }
      ctx.strokeStyle = C.signal;
      ctx.lineWidth = 1.8;
      ctx.strokeRect(ox, oy, size, size);

      ctx.fillStyle = C.signal;
      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(en ? `Each L-layer adds (2k−1) tiles → ${nVal}×${nVal} square` : `Tiap lapisan L menambah (2k−1) ubin → persegi ${nVal}×${nVal}`, W / 2, 24);
      ctx.fillStyle = C.mute;
      ctx.font = '600 10.5px "JetBrains Mono", monospace';
      ctx.fillText(`1 + 3 + … + ${2 * nVal - 1} = ${nVal}² = ${nVal * nVal}`, W / 2, oy + size + 24);
    } else if (mode === 'squares') {
      // Menara blok kuadrat k^2
      const pad = { l: 44, r: 20, t: 38, b: 42 };
      const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
      const maxH = nVal * nVal;
      const gap = 8;
      const bw = Math.max(18, (pw - gap * (nVal - 1)) / nVal);

      ctx.strokeStyle = C.axis;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(pad.l, pad.t + ph); ctx.lineTo(W - pad.r, pad.t + ph); ctx.stroke();

      for (let k = 1; k <= nVal; k++) {
        const val = k * k;
        const bh = (val / maxH) * (ph - 12);
        const bx = pad.l + (k - 1) * (bw + gap);
        const by = pad.t + ph - bh;
        ctx.fillStyle = k % 2 === 1 ? C.signal : C.medal;
        ctx.globalAlpha = 0.82;
        ctx.fillRect(bx, by, bw, bh);
        ctx.globalAlpha = 1;

        ctx.fillStyle = C.text;
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(String(val), bx + bw / 2, by - 5);
        ctx.fillStyle = C.mute;
        ctx.fillText(`${k}²`, bx + bw / 2, pad.t + ph + 16);
      }

      const tot = (nVal * (nVal + 1) * (2 * nVal + 1)) / 6;
      ctx.fillStyle = C.signal;
      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`Σ k² (k = 1..${nVal}) = ${tot}`, W / 2, 22);
    } else {
      // Visualisasi rantai pembatalan teleskopik!
      const truncated = nVal > 4;
      const showN = truncated ? 3 : nVal;
      const tokens = [];
      for (let k = 1; k <= showN; k++) {
        tokens.push({ txt: `+1/${k}`, k, sign: 1, survive: k === 1 });
        tokens.push({ txt: `−1/${k + 1}`, k: k + 1, sign: -1, survive: !truncated && k === showN });
      }
      if (truncated) {
        tokens.push({ txt: '…', ellipsis: true });
        tokens.push({ txt: `+1/${nVal}`, k: nVal, sign: 1, survive: false });
        tokens.push({ txt: `−1/${nVal + 1}`, k: nVal + 1, sign: -1, survive: true });
      }

      ctx.fillStyle = C.signal;
      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(en ? 'Telescoping Cancellation Chain (Inner Terms Cancel!)' : 'Rantai Pembatalan Teleskopik (Suku Tengah Saling Coret!)', W / 2, 32);

      // Susun dalam 2 baris bila padat, atau 1 baris rapi
      const boxW = Math.min(54, Math.floor((W - 44) / tokens.length) - 4);
      const totalRowW = tokens.length * (boxW + 4) - 4;
      const startX = (W - totalRowW) / 2;
      const cy = 128;

      tokens.forEach((tk, idx) => {
        const x = startX + idx * (boxW + 4);
        if (tk.ellipsis) {
          ctx.fillStyle = C.mute;
          ctx.font = '700 15px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('…', x + boxW / 2, cy + 5);
          return;
        }
        ctx.fillStyle = tk.survive ? 'rgba(28, 116, 72, 0.16)' : 'rgba(124, 45, 64, 0.08)';
        ctx.strokeStyle = tk.survive ? C.green : C.claret;
        ctx.lineWidth = tk.survive ? 2.2 : 1.1;
        ctx.fillRect(x, cy - 20, boxW, 40);
        ctx.strokeRect(x, cy - 20, boxW, 40);

        ctx.fillStyle = tk.survive ? C.green : C.mute;
        ctx.font = '700 10.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(tk.txt, x + boxW / 2, cy + 4);

        // Garis coret merah untuk suku yang saling meniadakan
        if (!tk.survive) {
          ctx.strokeStyle = C.claret;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(x + 5, cy + 13);
          ctx.lineTo(x + boxW - 5, cy - 13);
          ctx.stroke();
        }
      });

      // Busur pasangan yang saling mencoret
      ctx.strokeStyle = C.claret;
      ctx.lineWidth = 1.3;
      for (let i = 1; i < tokens.length - 1; i++) {
        const a = tokens[i], b = tokens[i + 1];
        if (!a.ellipsis && !b.ellipsis && !a.survive && !b.survive && a.sign === -1 && b.sign === 1 && a.k === b.k) {
          const x1 = startX + i * (boxW + 4) + boxW / 2;
          const x2 = startX + (i + 1) * (boxW + 4) + boxW / 2;
          ctx.beginPath();
          ctx.arc((x1 + x2) / 2, cy - 20, (x2 - x1) / 2, Math.PI, 0);
          ctx.stroke();
        }
      }

      // Ringkasan pemenang hijau di bawah
      ctx.fillStyle = C.green;
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(en ? `Only endpoints survive:  1 − 1/${nVal + 1} = ${nVal}/${nVal + 1}` : `Hanya ujung yang tersisa:  1 − 1/${nVal + 1} = ${nVal}/${nVal + 1}`, W / 2, 224);
      ctx.fillStyle = C.mute;
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText(en ? 'As n → ∞, this telescoping series converges cleanly to 1.' : 'Saat n → ∞, deret teleskopik ini konvergen mulus menuju 1.', W / 2, 248);
    }
  }

  render();
  window.addEventListener('ka:langchange', render);
  window.addEventListener('ka:themechange', () => drawSigma(isEn()));
}
