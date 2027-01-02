/* ==========================================================================
   ViewPort — Frontend Lab interactions (Vp4.js)
   Depends on projects-data.js (window.VIEWPORT).
   No build step, no dependencies.
   ========================================================================== */
(() => {
  'use strict';

  const VP = window.VIEWPORT;
  if (!VP) {
    console.error('ViewPort: projects-data.js failed to load.');
    return;
  }

  const { CONFIG, PROJECTS } = VP;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad2 = n => String(n).padStart(2, '0');

  /* ── Tiny helpers ───────────────────────────────────────────────────── */
  const esc = (value = '') => String(value).replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const safeUrl = (url = '') => {
    const u = String(url).trim();
    if (!u) return '';
    if (/^(https?:|mailto:)/i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u) || u.startsWith('//')) return '';
    return u;
  };

  const hexToRgb = (hex = '#4cc9ff') => {
    let h = String(hex).replace('#', '').trim();
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    if (!/^[0-9a-f]{6}$/i.test(h)) h = '4cc9ff';
    const n = parseInt(h, 16);
    return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
  };
  const rgb = hex => hexToRgb(hex);
  const clampPct = n => Math.max(0, Math.min(100, Number(n) || 0));

  const ICON = {
    ext: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    arrow: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.2 4L19 6.8"/></svg>',
    dot: '<span class="palette-dot" aria-hidden="true"></span>',
    github: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0-1-.3-3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>'
  };

  /* ── Toast ──────────────────────────────────────────────────────────── */
  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  /* ── Project preview mockups ────────────────────────────────────────── */
  function mockMamaput() {
    return `
      <div class="mock mock-mamaput">
        <div class="mm-nav">
          <span class="mm-brand">Mama<em>Put</em></span>
          <div class="mm-links"><span>Menu</span><span>Locations</span><span class="mm-nav-cta">Order ahead</span></div>
        </div>
        <div class="mm-hero">
          <div class="mm-copy">
            <span class="mm-kicker">NIGERIAN KITCHEN · WEST AFRICA</span>
            <h4>From the pot<br>to your plate.</h4>
            <p>Smoky jollof, peppered grill and home-style classics — ready when you walk in.</p>
            <div class="mm-actions"><span class="mm-btn">Find your MamaPut <b>→</b></span><span class="mm-mini">40+ outlets</span></div>
          </div>
          <div class="mm-visual">
            <div class="mm-glow"></div>
            <div class="mm-plate">
              <span class="mm-food f1"></span><span class="mm-food f2"></span><span class="mm-food f3"></span><span class="mm-food f4"></span>
            </div>
            <div class="mm-ticket">
              <span class="mm-ticket-dot"></span>
              <div><b>Jollof &amp; grilled chicken</b><small>Pickup in 12 min · Lekki Kitchen</small></div>
            </div>
            <span class="mm-badge">★ 4.9 <small>local favourite</small></span>
          </div>
        </div>
      </div>`;
  }

  function mockNovapay() {
    return `
      <div class="mock mock-novapay">
        <div class="np-glow"></div>
        <div class="np-nav">
          <span class="np-brand"><i>◆</i> NovaPay</span>
          <span class="np-links">Personal&nbsp;&nbsp; Business&nbsp;&nbsp; Rates</span>
          <span class="np-pill">Open wallet</span>
        </div>
        <div class="np-body">
          <div class="np-copy">
            <span class="np-kicker">MULTI-CURRENCY WALLET</span>
            <h4>One wallet.<br><em>Every currency.</em></h4>
            <p>Send, hold and exchange across borders with the rate you see up front.</p>
            <div class="np-currencies"><span class="on">NGN</span><span>USD</span><span>GBP</span><span>EUR</span></div>
          </div>
          <div class="np-card">
            <div class="np-card-head"><span>You send</span><span class="np-ccy">USD</span></div>
            <div class="np-amount">$1,000<span>.00</span></div>
            <div class="np-rate"><span>1 USD = 1,624.50 NGN</span><span class="np-live"><i></i> LIVE</span></div>
            <div class="np-receive"><small>Recipient gets</small><strong>₦1,624,500<span>.00</span></strong></div>
            <div class="np-btn">Convert securely <b>→</b></div>
          </div>
        </div>
      </div>`;
  }

  function mockExpresso() {
    return `
      <div class="mock mock-expresso">
        <div class="ex-nav">
          <span class="ex-brand">Expresso<sup>®</sup></span>
          <span class="ex-links">Menu&nbsp;&nbsp; Stores&nbsp;&nbsp; Rewards</span>
          <span class="ex-pill">Order ahead</span>
        </div>
        <div class="ex-body">
          <div class="ex-copy">
            <span class="ex-kicker">SMALL BATCH · BIG MORNINGS</span>
            <h4>Coffee that<br><em>keeps up.</em></h4>
            <p>Espresso, iced lattes and oven-fresh bakes — or grab the Expresso Go pack and go.</p>
            <div class="ex-tags"><span>Espresso</span><span>Iced</span><span>Bakes</span></div>
          </div>
          <div class="ex-art">
            <div class="ex-sun"></div>
            <span class="ex-steam s1"></span><span class="ex-steam s2"></span>
            <div class="ex-cup"><span class="ex-lid"></span><span class="ex-sleeve">E</span></div>
            <div class="ex-go"><span class="ex-go-badge">GO</span><div><b>The On-the-Go Pack</b><small>1 coffee + 2 bakes · ready in 5</small></div></div>
          </div>
        </div>
      </div>`;
  }

  function mockFitstar() {
    return `
      <div class="mock mock-fitstar">
        <div class="fs-nav">
          <span class="fs-brand"><i>✦</i> FitStar</span>
          <span class="fs-date">Tuesday · 07:42</span>
          <span class="fs-avatar">CA</span>
        </div>
        <div class="fs-body">
          <div class="fs-ring">
            <div class="fs-ring-inner"><strong>84<small>%</small></strong><span>READY TODAY</span></div>
          </div>
          <div class="fs-stats">
            <div class="fs-stat"><span class="fs-ico">↗</span><div><small>Steps</small><strong>8,420</strong></div><em>+12%</em></div>
            <div class="fs-stat"><span class="fs-ico">♥</span><div><small>Active kcal</small><strong>410</strong></div><em>+8%</em></div>
            <div class="fs-stat"><span class="fs-ico">☾</span><div><small>Sleep</small><strong>7h 20m</strong></div><em class="good">good</em></div>
          </div>
        </div>
        <div class="fs-week">
          <span class="fs-week-label">THIS WEEK</span>
          <div class="fs-bars">
            <i style="--h:42%"></i><i style="--h:66%"></i><i style="--h:54%"></i><i style="--h:86%" class="on"></i><i style="--h:48%"></i><i style="--h:72%"></i><i style="--h:60%"></i>
          </div>
          <div class="fs-days"><span>M</span><span>T</span><span>W</span><span class="on">T</span><span>F</span><span>S</span><span>S</span></div>
        </div>
      </div>`;
  }

  function mockSol() {
    const orbit = (n, planet) => `<div class="sol-orbit so${n}"><span class="sol-planet sp${planet}"></span></div>`;
    return `
      <div class="mock mock-sol">
        <div class="sol-stars"></div>
        <div class="sol-nav">
          <span class="sol-brand">SOL<span>.</span></span>
          <span class="sol-links">Overview&nbsp;&nbsp; Planets&nbsp;&nbsp; Missions</span>
          <span class="sol-pill">Begin the tour</span>
        </div>
        <div class="sol-copy">
          <span class="sol-kicker">A SINGLE-PAGE SOLAR SYSTEM</span>
          <h4>One star.<br><em>Eight worlds.</em></h4>
          <p>Scroll through the neighbourhood.</p>
          <span class="sol-cta">Explore the planets <b>→</b></span>
        </div>
        <div class="sol-system" aria-hidden="true">
          <div class="sol-sun"></div>
          ${orbit(1, 1)}${orbit(2, 2)}${orbit(3, 3)}${orbit(4, 4)}${orbit(5, 5)}${orbit(6, 6)}${orbit(7, 7)}${orbit(8, 8)}
        </div>
        <div class="sol-tag"><i></i><span>EARTH · 1.00 AU</span></div>
      </div>`;
  }

  function mockFundz() {
    return `
      <div class="mock mock-fundz">
        <div class="fz-glow"></div>
        <div class="fz-nav">
          <span class="fz-brand"><i>ϟ</i> FundZ</span>
          <span class="fz-links">Personal&nbsp;&nbsp; Business&nbsp;&nbsp; Developers</span>
          <span class="fz-pill">Get the app</span>
        </div>
        <div class="fz-body">
          <div class="fz-copy">
            <span class="fz-kicker">PAYMENTS AT THE SPEED OF NOW</span>
            <h4>Send money.<br><em>Feel it land.</em></h4>
            <p>Instant transfers with a receipt you can actually read.</p>
            <div class="fz-proof"><span class="fz-avatars"><i>AO</i><i>TK</i><i>EM</i></span><span><b>0.8s</b> average settlement</span></div>
          </div>
          <div class="fz-card">
            <div class="fz-card-top"><span>Send to</span><span class="fz-mark">fundz</span></div>
            <div class="fz-people"><i class="on">AO</i><i>TK</i><i>EM</i><i>+</i></div>
            <small>Amount</small>
            <div class="fz-amount">$240<span>.00</span></div>
            <div class="fz-note"><span>Arrives instantly</span><span class="fz-bolt">ϟ</span></div>
            <div class="fz-btn">Send now <b>→</b></div>
            <div class="fz-landed"><i></i> Landed · just now</div>
          </div>
        </div>
      </div>`;
  }

  function mockImpulse() {
    return `
      <div class="mock mock-impulse">
        <div class="im-nav">
          <span class="im-brand"><i>ϟ</i> impulse</span>
          <span class="im-links">Shop&nbsp;&nbsp; Track&nbsp;&nbsp; Riders</span>
          <span class="im-pill">Order now</span>
        </div>
        <div class="im-body">
          <div class="im-copy">
            <span class="im-kicker">CONSUMER GOODS, DELIVERED FAST</span>
            <h4>Need it now?<br><em>It’s already moving.</em></h4>
            <p>Everyday essentials from stores around you, at your door in minutes.</p>
            <div class="im-eta"><span class="im-eta-num">12</span><div><b>minutes</b><small>to your door · Ikoyi</small></div><span class="im-eta-go">→</span></div>
          </div>
          <div class="im-card">
            <div class="im-card-head"><div><small>ORDER #IMP-2048</small><b>Out for delivery</b></div><span class="im-live"><i></i> LIVE</span></div>
            <div class="im-map">
              <span class="im-road r1"></span><span class="im-road r2"></span><span class="im-road r3"></span>
              <span class="im-route"></span>
              <span class="im-dot start"></span><span class="im-dot end"></span>
              <span class="im-courier">ϟ</span>
              <span class="im-map-label">6 stops away</span>
            </div>
            <div class="im-card-foot"><span>3 items · ₦14,200</span><span>ETA 6 min</span></div>
          </div>
        </div>
      </div>`;
  }

  function mockVanguard() {
    return `
      <div class="mock mock-vanguard">
        <div class="vg-glow"></div>
        <div class="vg-nav">
          <span class="vg-brand">VANGUARD<small>MOBILITY</small></span>
          <span class="vg-links">Rides&nbsp;&nbsp; Corporate&nbsp;&nbsp; Events</span>
          <span class="vg-pill">Book a ride</span>
        </div>
        <div class="vg-body">
          <div class="vg-copy">
            <span class="vg-kicker">ON-DEMAND · CORPORATE · LUXURY EVENTS</span>
            <h4>The city,<br><em>on your terms.</em></h4>
            <p>From a quick cross-town trip to a polished convoy for the big night.</p>
            <div class="vg-tiers"><span class="on">Vanguard</span><span>Executive</span><span>Convoy</span></div>
          </div>
          <div class="vg-card">
            <div class="vg-card-top"><span>BOOK A RIDE</span><span class="vg-24">24/7</span></div>
            <div class="vg-route"><span class="vg-pin"></span><div><small>PICKUP</small><b>Awka, Anambra</b></div></div>
            <div class="vg-line"></div>
            <div class="vg-route"><span class="vg-pin gold"></span><div><small>DROP-OFF</small><b>Asaba, Delta</b></div></div>
            <div class="vg-car-row"><span class="vg-car">◆</span><div><b>Vanguard Executive</b><small>4 seats · chilled water · Wi-Fi</small></div><strong>₦18k</strong></div>
            <div class="vg-btn">Confirm pickup <b>→</b></div>
          </div>
        </div>
        <div class="vg-foot"><span>CORPORATE TRAVEL</span><span>·</span><span>WEDDINGS &amp; EVENTS</span><span>·</span><span>AIRPORT TRANSFERS</span></div>
      </div>`;
  }

  function mockInsider() {
    return `
      <div class="mock mock-insider">
        <div class="in-topbar"><span>LAGOS · <b>28°C</b></span><span>Tuesday, 07:42 WAT</span><span>Newsletter ↗</span></div>
        <div class="in-masthead"><span class="in-logo">INSIDER<span>.</span></span><span class="in-tag">CELEBRITY · CULTURE · NAIJA</span></div>
        <div class="in-ticker"><span class="in-breaking">JUST IN</span><span>Afrobeats takes over the global charts</span><i>•</i><span>Lagos Film Week announces line-up</span><i>•</i><span>Inside the new wave of Nollywood</span></div>
        <div class="in-grid">
          <div class="in-lead">
            <div class="in-lead-art"><span class="in-glow"></span><span class="in-face f1"></span><span class="in-face f2"></span><span class="in-spark s1">✦</span><span class="in-spark s2">✦</span></div>
            <div class="in-lead-copy">
              <span class="in-cat">COVER STORY</span>
              <h4>Lagos after dark: the night the industry sang.</h4>
              <p>Inside the parties, the deals and the new wave rewriting Nigerian pop culture.</p>
              <span class="in-byline">By Insider Desk · 6 min read</span>
            </div>
          </div>
          <div class="in-side">
            <div class="in-story"><span class="in-cat pink">MUSIC</span><b>The 10 verses that broke the internet this week</b><small>3 min read</small></div>
            <div class="in-story"><span class="in-cat">FILM</span><b>Nollywood’s next wave is shooting for the world</b><small>5 min read</small></div>
            <div class="in-story"><span class="in-cat">CULTURE</span><b>Why every brand wants a piece of the street</b><small>4 min read</small></div>
          </div>
        </div>
      </div>`;
  }

  function mockVespera() {
    return `
      <div class="mock mock-vespera">
        <div class="vs-sky"></div>
        <div class="vs-sun"></div>
        <div class="vs-sea"><i></i><i></i><i></i></div>
        <div class="vs-nav">
          <span class="vs-brand">Vespera<small>HOTELS &amp; RESORTS</small></span>
          <span class="vs-links">Destinations&nbsp;&nbsp; Stays&nbsp;&nbsp; Spas&nbsp;&nbsp; Journal</span>
          <span class="vs-pill">Reserve</span>
        </div>
        <div class="vs-copy">
          <span class="vs-kicker">BEACHFRONT · SPAS · FLAGSHIP RESORTS</span>
          <h4>Where the ocean<br><em>slows down.</em></h4>
          <p>A collection of rare escapes across the world’s most beautiful coastlines.</p>
        </div>
        <div class="vs-book">
          <div><small>DESTINATION</small><b>Any Vespera property</b></div>
          <div><small>CHECK IN</small><b>12 Feb 2027</b></div>
          <div><small>CHECK OUT</small><b>19 Feb 2027</b></div>
          <div><small>GUESTS</small><b>2 adults</b></div>
          <span class="vs-book-btn">Check availability →</span>
        </div>
      </div>`;
  }

  function mockGeneric(p) {
    const initials = String(p.title || 'P').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const line = (p.summary || '').length > 78 ? `${p.summary.slice(0, 78)}…` : (p.summary || 'A new build is taking shape in the lab.');
    return `
      <div class="mock mock-generic" style="--g-accent: ${rgb(p.accent)}">
        <div class="mg-orb"></div>
        <div class="mg-nav">
          <span class="mg-brand"><i>${esc(initials)}</i> ${esc(p.title || 'New build')}</span>
          <span class="mg-links">Product&nbsp;&nbsp; Story&nbsp;&nbsp; Contact</span>
          <span class="mg-pill">Coming soon</span>
        </div>
        <div class="mg-body">
          <span class="mg-kicker">${esc((p.categoryLabel || 'New project').toUpperCase())} · IN DEVELOPMENT</span>
          <h4>${esc(line)}</h4>
          <span class="mg-btn">Explore the concept <b>→</b></span>
        </div>
      </div>`;
  }

  const MOCKS = {
    mamaput: mockMamaput,
    novapay: mockNovapay,
    expresso: mockExpresso,
    fitstar: mockFitstar,
    sol: mockSol,
    fundz: mockFundz,
    impulse: mockImpulse,
    vanguard: mockVanguard,
    insider: mockInsider,
    vespera: mockVespera
  };

  function renderMock(p) {
    const fn = MOCKS[p.preview];
    return fn ? fn() : mockGeneric(p);
  }

  function previewFrame(p) {
    const shipped = VP.isShipped(p);
    return `
      <div class="browser">
        <div class="browser-bar">
          <span class="browser-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="browser-url">${esc(p.urlLabel || 'viewport://new-build')}</span>
          <span class="browser-tag${shipped ? ' is-shipped' : ''}">${shipped ? 'shipped' : 'concept'}</span>
        </div>
        <div class="browser-view">${renderMock(p)}</div>
      </div>`;
  }

  /* ── Shared state ───────────────────────────────────────────────────── */
  const state = {
    category: 'all',
    status: 'all',
    query: '',
    modalList: [],
    modalIndex: -1
  };

  let lastSignature = '';
  let activeModalSlug = null;
  let lastModalTrigger = null;
  let lastPaletteTrigger = null;
  let paletteEntries = [];
  let paletteActive = 0;
  let paletteOpen = false;
  let modalOpen = false;

  const projectsGrid = $('#projects-grid');
  const filterBar = $('#filter-bar');
  const statusTabs = $('#status-tabs');
  const projectSearch = $('#project-search');
  const clearFiltersBtn = $('#clear-filters');
  const emptyState = $('#empty-state');
  const filterStatus = $('#filter-status');
  const modalRoot = $('#case-modal');
  const paletteRoot = $('#palette');

  /* ── Status block (under every card and inside the modal) ───────────── */
  function shippedAnchor(p) {
    const repo = VP.shippedRepoFor(p);
    return `<a href="${esc(safeUrl(repo))}" target="_blank" rel="noopener noreferrer">${esc(repo)}</a>`;
  }

  function statusMarkup(p, { modal = false } = {}) {
    const shipped = VP.isShipped(p);
    const ago = shipped ? VP.timeAgo(p.shippedAt) : '';
    const agoAttr = modal ? 'data-modal-shipped-ago' : `data-shipped-ago="${esc(p.slug)}"`;

    if (shipped) {
      return `
        <div class="card-status is-shipped">
          <span class="status-icon" aria-hidden="true">${ICON.check}</span>
          <div class="status-copy">
            <strong>Shipped <span class="time-ago" ${agoAttr}>${esc(ago)}</span></strong>
            <span class="shipped-repo">Shipped to my GitHub repository: ${shippedAnchor(p)}</span>
          </div>
        </div>`;
    }

    const pct = clampPct(p.progress);
    return `
      <div class="card-status is-dev">
        <span class="status-icon" aria-hidden="true"><i class="pulse-dot"></i></span>
        <div class="status-copy">
          <strong>Still in development</strong>
          <span>${esc(p.stage || 'In progress')} · ${pct}% complete</span>
        </div>
      </div>`;
  }

  /* ── Project cards ──────────────────────────────────────────────────── */
  function projectCard(p, index) {
    const shipped = VP.isShipped(p);
    const live = safeUrl(p.links && p.links.live);
    const pct = shipped ? 100 : clampPct(p.progress);
    const slug = esc(p.slug);
    const tags = Array.isArray(p.tags) ? p.tags : [];

    return `
      <article class="project-card wash-card reveal${shipped ? ' is-shipped' : ''}"
        data-project="${slug}" data-category="${esc(p.category)}" data-status="${shipped ? 'shipped' : 'development'}"
        style="--accent-rgb: ${rgb(p.accent)}; --accent: rgb(${rgb(p.accent)}); --reveal-delay: ${(index % 6) * 55}ms">

        <button type="button" class="project-preview" data-open-project="${slug}" aria-label="Open the ${esc(p.title)} case study">
          ${previewFrame(p)}
          <span class="preview-index" aria-hidden="true">${pad2(index + 1)}</span>
          <span class="preview-open" aria-hidden="true">View case study ${ICON.arrow}</span>
        </button>

        <div class="project-body">
          <div class="project-meta">
            <span class="project-cat">${esc(p.categoryLabel || p.category)}</span>
            <span class="meta-sep" aria-hidden="true">/</span>
            <span>${esc(p.kind || 'Product build')}</span>
          </div>

          <div class="project-title-row">
            <h3 class="project-title">
              <button type="button" class="title-btn" data-open-project="${slug}">${esc(p.title)}</button>
            </h3>
            <span class="project-year">${esc(p.year || '')}</span>
          </div>

          <p class="project-summary">${esc(p.summary)}</p>

          <div class="project-progress" aria-hidden="true">
            <div class="progress-head"><span>${shipped ? 'Shipped to GitHub' : 'Build progress'}</span><b>${pct}%</b></div>
            <div class="progress-track"><i style="width:${pct}%"></i></div>
          </div>

          ${tags.length ? `<ul class="project-tags" aria-label="Technology stack">${tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        </div>

        <div class="project-foot">
          ${statusMarkup(p)}
          <div class="project-actions">
            <button type="button" class="case-btn" data-open-project="${slug}">Case study ${ICON.arrow}</button>
            ${shipped && live ? `<a class="live-btn" href="${esc(live)}" target="_blank" rel="noopener noreferrer">Live demo ${ICON.ext}</a>` : ''}
          </div>
        </div>
      </article>`;
  }

  function categoryList(lab) {
    const cats = [];
    lab.forEach(p => {
      const label = p.categoryLabel || p.category || 'Other';
      let c = cats.find(x => x.id === p.category);
      if (!c) {
        c = { id: p.category, label, count: 0 };
        cats.push(c);
      }
      c.count++;
    });
    return cats;
  }

  function signatureOf(lab = VP.getLabProjects()) {
    return lab.map(p => `${p.slug}:${VP.isShipped(p) ? 's' : 'd'}`).join('|');
  }

  /* ── Hero console + counters ────────────────────────────────────────── */
  function renderQueue(lab) {
    const queue = $('#hero-queue');
    if (!queue) return;

    if (!lab.length) {
      queue.innerHTML = '<div class="queue-empty">The queue is clear — every build has graduated to Selected Work.</div>';
      return;
    }

    queue.innerHTML = lab.slice(0, 4).map((p, i) => {
      const shipped = VP.isShipped(p);
      const pct = shipped ? 100 : clampPct(p.progress);
      const stage = shipped
        ? `Shipped <span data-shipped-ago="${esc(p.slug)}">${esc(VP.timeAgo(p.shippedAt))}</span>`
        : esc(p.stage || 'In progress');
      return `
        <div class="queue-row" style="--accent-rgb: ${rgb(p.accent)}">
          <span class="queue-num">${pad2(i + 1)}</span>
          <div class="queue-main">
            <div class="queue-line"><strong>${esc(p.title)}</strong><span>${esc(p.categoryLabel || p.category)}</span></div>
            <div class="queue-bar"><i style="width:${pct}%"></i></div>
          </div>
          <div class="queue-side"><span class="queue-stage">${stage}</span><b>${pct}%</b></div>
        </div>`;
    }).join('');
  }

  function setText(selector, value) {
    const el = $(selector);
    if (el) el.textContent = String(value);
  }

  function renderDashboard(lab) {
    const devCount = lab.filter(p => VP.isInDevelopment(p)).length;
    const recentCount = lab.filter(p => VP.isNewlyShipped(p)).length;
    const plural = n => (n === 1 ? '' : 's');

    setText('#stat-lab-count', lab.length);
    setText('#stat-shipped-count', recentCount);
    setText('#stat-window-days', CONFIG.newlyShippedDays);
    setText('#about-build-count', devCount);
    setText('#count-all', lab.length);
    setText('#count-dev', devCount);
    setText('#count-recent', recentCount);
    setText('#queue-summary', recentCount
      ? `${lab.length} build${plural(lab.length)} in the lab · ${recentCount} shipped this week`
      : `${lab.length} build${plural(lab.length)} in the lab`);

    renderQueue(lab);
  }

  /* ── Filters, search and grid ───────────────────────────────────────── */
  function renderFilterBar(lab, cats) {
    if (!filterBar) return;
    const sig = `${lab.length}|${cats.map(c => `${c.id}:${c.count}:${c.label}`).join('|')}`;

    if (filterBar.dataset.sig !== sig) {
      filterBar.dataset.sig = sig;
      const pill = (id, label, count) => `
        <button type="button" class="filter-pill" data-filter="${esc(id)}" aria-pressed="false">
          ${esc(label)} <span class="pill-count">${count}</span>
        </button>`;
      filterBar.innerHTML =
        pill('all', 'All categories', lab.length) +
        cats.map(c => pill(c.id, c.label, c.count)).join('');
    }

    $$('.filter-pill', filterBar).forEach(btn => {
      const active = btn.dataset.filter === state.category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function getFiltered(lab = VP.getLabProjects()) {
    const q = state.query.trim().toLowerCase();
    return lab.filter(p => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (state.status === 'development' && VP.isShipped(p)) return false;
      if (state.status === 'recent' && !VP.isNewlyShipped(p)) return false;
      if (!q) return true;
      const haystack = [
        p.title, p.summary, p.kind, p.categoryLabel, p.category, p.stage, p.urlLabel,
        ...(Array.isArray(p.tags) ? p.tags : [])
      ].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderGraduated() {
    const panel = $('#graduated');
    const list = $('#graduated-list');
    if (!panel || !list) return;

    const graduated = VP.getGraduatedProjects();
    panel.hidden = graduated.length === 0;
    if (!graduated.length) {
      list.innerHTML = '';
      return;
    }

    list.innerHTML = graduated.map(p => {
      const href = `${CONFIG.portfolioUrl}?project=${encodeURIComponent(p.slug)}#work`;
      return `
        <a class="graduated-item wash-card" href="${href}" style="--accent-rgb: ${rgb(p.accent)}">
          <span class="graduated-dot" aria-hidden="true"></span>
          <span class="graduated-copy">
            <strong>${esc(p.title)}</strong>
            <small>Shipped ${esc(VP.timeAgo(p.shippedAt))} · Now in Selected Work</small>
          </span>
          <span class="graduated-arrow" aria-hidden="true">${ICON.ext}</span>
        </a>`;
    }).join('');
    initWashCards(list);
  }

  function configureEmpty(lab) {
    const title = $('#empty-title');
    const copy = $('#empty-copy');
    const reset = $('#empty-reset');
    if (!emptyState || !title || !copy || !reset) return;

    const idle = !state.query.trim() && state.category === 'all' && state.status === 'all';

    if (idle) {
      title.textContent = 'The queue is clear for now.';
      copy.textContent = 'Every build has graduated to Selected Work on the portfolio.';
      reset.hidden = true;
    } else if (state.status === 'recent' && !lab.some(p => VP.isShipped(p))) {
      title.textContent = 'Nothing shipped in the last 7 days — yet.';
      copy.textContent = 'When a build ships, it appears right here with a live timer and a link to the GitHub repository.';
      reset.hidden = false;
    } else if (state.query.trim()) {
      title.textContent = `No builds match “${state.query.trim()}”.`;
      copy.textContent = 'Try a project name, a category or a technology in the stack — or reset the filters.';
      reset.hidden = false;
    } else {
      title.textContent = 'No builds match those filters.';
      copy.textContent = 'Try a different combination or reset the filters to see the whole queue.';
      reset.hidden = false;
    }
  }

  function refreshLab(announce = false) {
    const lab = VP.getLabProjects();
    const cats = categoryList(lab);

    if (state.category !== 'all' && !cats.some(c => c.id === state.category)) {
      state.category = 'all';
    }

    renderDashboard(lab);
    renderFilterBar(lab, cats);

    const filtered = getFiltered(lab);

    if (projectsGrid) {
      projectsGrid.innerHTML = filtered.map((p, i) => projectCard(p, i)).join('');
      projectsGrid.hidden = filtered.length === 0;
      observeReveal(projectsGrid);
      initWashCards(projectsGrid);
    }

    if (emptyState) emptyState.hidden = filtered.length !== 0;
    if (filtered.length === 0) configureEmpty(lab);

    if (statusTabs) {
      $$('.status-tab', statusTabs).forEach(btn => {
        const active = btn.dataset.status === state.status;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    if (clearFiltersBtn) {
      clearFiltersBtn.hidden = state.category === 'all' && state.status === 'all' && !state.query.trim();
    }

    renderGraduated();
    lastSignature = signatureOf(lab);

    if (filterStatus) {
      const total = lab.length;
      filterStatus.textContent = announce
        ? `Showing ${filtered.length} of ${total} build${total === 1 ? '' : 's'}.`
        : filterStatus.textContent;
    }
  }

  function resetFilters({ focusSearch = false } = {}) {
    state.category = 'all';
    state.status = 'all';
    state.query = '';
    if (projectSearch) projectSearch.value = '';
    refreshLab(true);
    if (focusSearch && projectSearch) projectSearch.focus();
  }

  /* ── Cursor-tracked light wash + gentle 3D tilt ─────────────────────── */
  function bindWashCard(card) {
    if (card.dataset.washBound === '1') return;
    card.dataset.washBound = '1';

    const tilt = card.classList.contains('project-card') && !reduceMotion;
    let frame = null;
    let pending = null;

    function paint() {
      frame = null;
      if (!pending) return;
      const { x, y, w, h } = pending;
      pending = null;
      card.style.setProperty('--mx', `${x.toFixed(1)}px`);
      card.style.setProperty('--my', `${y.toFixed(1)}px`);
      if (tilt && w && h) {
        const nx = x / w - 0.5;
        const ny = y / h - 0.5;
        card.style.setProperty('--ry', `${(nx * 3).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${(-ny * 2.4).toFixed(2)}deg`);
      }
    }

    card.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      pending = { x: e.clientX - rect.left, y: e.clientY - rect.top, w: rect.width, h: rect.height };
      if (!frame) frame = requestAnimationFrame(paint);
    });

    const reset = () => {
      pending = null;
      if (frame) { cancelAnimationFrame(frame); frame = null; }
      card.style.removeProperty('--mx');
      card.style.removeProperty('--my');
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    };
    card.addEventListener('pointerleave', reset);
    card.addEventListener('pointercancel', reset);
    card.addEventListener('focusin', () => card.classList.add('is-keyboard-lit'));
    card.addEventListener('focusout', () => card.classList.remove('is-keyboard-lit'));
  }

  function initWashCards(scope = document) {
    $$('.wash-card', scope).forEach(bindWashCard);
  }

  /* ── Page inert / scroll lock helpers ───────────────────────────────── */
  function setInert(on) {
    ['.skip-link', '.site-header', '#main', '.site-footer', '#back-to-top'].forEach(sel => {
      const el = $(sel);
      if (!el) return;
      if (on) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    });
  }

  function setScrollLock(on) {
    root.classList.toggle('is-locked', on);
  }

  function getFocusable(container) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])', container)
      .filter(el => !el.hidden && el.offsetParent !== null && el.getAttribute('aria-hidden') !== 'true');
  }

  function trapFocus(e, container) {
    if (e.key !== 'Tab') return;
    const focusables = getFocusable(container);
    if (!focusables.length) {
      e.preventDefault();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (e.shiftKey && (active === first || !container.contains(active))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || !container.contains(active))) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ── Case study modal ───────────────────────────────────────────────── */
  function setProjectParam(slug) {
    try {
      const url = new URL(window.location.href);
      if (slug) url.searchParams.set('project', slug);
      else url.searchParams.delete('project');
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (_) { /* file:// or sandboxed context */ }
  }

  function renderModal(p) {
    if (!modalRoot) return;
    const cs = p.caseStudy || {};
    const shipped = VP.isShipped(p);
    const live = safeUrl(p.links && p.links.live);
    const repo = safeUrl(VP.shippedRepoFor(p));
    const pct = shipped ? 100 : clampPct(p.progress);
    const idx = state.modalIndex;
    const total = state.modalList.length;
    const accent = rgb(p.accent);

    modalRoot.style.setProperty('--accent-rgb', accent);

    const categoryEl = $('#modal-category');
    const positionEl = $('#modal-position');
    const previewEl = $('#modal-preview');
    const statusEl = $('#modal-status');
    const titleEl = $('#modal-title');
    const summaryEl = $('#modal-summary');
    const tagsEl = $('#modal-tags');
    const actionsEl = $('#modal-actions');
    const metaEl = $('#modal-meta');
    const challengeEl = $('#modal-challenge');
    const approachEl = $('#modal-approach');
    const outcomeEl = $('#modal-outcome');
    const progressEl = $('#modal-progress');
    const roadmapEl = $('#modal-roadmap');
    const highlightsEl = $('#modal-highlights');
    const scrollEl = $('#modal-scroll');

    if (categoryEl) categoryEl.textContent = p.categoryLabel || p.category || 'Project';
    if (positionEl) positionEl.textContent = `${pad2(idx + 1)} / ${pad2(total)}`;

    if (previewEl) {
      previewEl.innerHTML = `
        <div class="modal-stage">
          ${previewFrame(p)}
        </div>
        <div class="modal-stage-foot">
          <span class="mono-label">${esc(p.kind || 'Product build')}</span>
          <span class="modal-stage-note">${shipped ? 'Shipped build' : 'Concept preview · in development'}</span>
        </div>`;
    }

    if (statusEl) statusEl.innerHTML = statusMarkup(p, { modal: true });
    if (titleEl) titleEl.textContent = p.title;
    if (summaryEl) summaryEl.textContent = p.summary || '';

    if (tagsEl) {
      const tags = Array.isArray(p.tags) ? p.tags : [];
      tagsEl.innerHTML = tags.map(t => `<span class="modal-tag">${esc(t)}</span>`).join('');
      tagsEl.hidden = tags.length === 0;
    }

    if (actionsEl) {
      const parts = [];
      if (shipped) {
        parts.push(`<a class="btn btn-primary btn-sm" href="${esc(repo)}" target="_blank" rel="noopener noreferrer">${ICON.github} Open GitHub repository ${ICON.ext}</a>`);
        if (live) {
          parts.push(`<a class="btn btn-ghost btn-sm" href="${esc(live)}" target="_blank" rel="noopener noreferrer">Live demo ${ICON.ext}</a>`);
        }
      } else {
        parts.push('<span class="modal-dev-chip"><i class="pulse-dot" aria-hidden="true"></i> Still in development — public links appear on ship day.</span>');
      }
      parts.push(`<button type="button" class="btn btn-ghost btn-sm" data-modal-contact="${esc(p.slug)}">Discuss this build ${ICON.arrow}</button>`);
      actionsEl.innerHTML = parts.join('');
    }

    if (metaEl) {
      const metaItems = [
        ['Role', cs.role || 'Frontend engineering'],
        ['Timeline', cs.timeline || p.year || '—'],
        [shipped ? 'Status' : 'Current stage', shipped ? `Shipped ${VP.timeAgo(p.shippedAt)}` : `${p.stage || 'In progress'} · ${pct}%`]
      ];
      metaEl.innerHTML = metaItems.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    }

    if (challengeEl) challengeEl.textContent = cs.challenge || 'Case study coming soon.';
    if (outcomeEl) outcomeEl.textContent = cs.outcome || '';

    if (approachEl) {
      const approach = Array.isArray(cs.approach) ? cs.approach : [];
      approachEl.innerHTML = approach.map(item => `<li><span>${esc(item)}</span></li>`).join('');
      approachEl.parentElement.hidden = approach.length === 0;
    }

    if (progressEl) {
      progressEl.innerHTML = `
        <div class="progress-head"><span>${shipped ? 'Shipped to GitHub' : esc(p.stage || 'In progress')}</span><b>${pct}%</b></div>
        <div class="progress-track"><i style="width:${pct}%"></i></div>`;
    }

    if (roadmapEl) {
      const roadmap = Array.isArray(cs.roadmap) ? cs.roadmap : [];
      roadmapEl.innerHTML = roadmap.map(item => `
        <li>
          <span class="roadmap-check" aria-hidden="true">${shipped ? ICON.check : ''}</span>
          <span>${esc(item)}</span>
        </li>`).join('');
      roadmapEl.parentElement.hidden = roadmap.length === 0;
    }

    if (highlightsEl) {
      const highlights = Array.isArray(cs.highlights) ? cs.highlights : [];
      highlightsEl.innerHTML = highlights.map(h => `
        <div class="highlight-tile" style="--accent-rgb: ${accent}">
          <strong>${esc(h.value)}</strong>
          <span>${esc(h.label)}</span>
        </div>`).join('');
      highlightsEl.hidden = highlights.length === 0;
    }

    if (scrollEl) scrollEl.scrollTop = 0;
  }

  function openModal(slug, { updateUrl = true, trigger = null, list = null } = {}) {
    if (!modalRoot) return false;
    const lab = VP.getLabProjects();
    if (!lab.some(p => p.slug === slug)) return false;

    let workingList = Array.isArray(list) && list.length
      ? list.filter(p => lab.some(l => l.slug === p.slug))
      : getFiltered(lab);

    if (!workingList.some(p => p.slug === slug) || workingList.length === 0) {
      workingList = lab;
    }

    const idx = workingList.findIndex(p => p.slug === slug);
    if (idx === -1) return false;

    if (!modalOpen) lastModalTrigger = trigger || document.activeElement;
    state.modalList = workingList;
    state.modalIndex = idx;
    activeModalSlug = slug;
    modalOpen = true;

    renderModal(workingList[idx]);

    modalRoot.dataset.open = 'true';
    modalRoot.setAttribute('aria-hidden', 'false');
    setScrollLock(true);
    setInert(true);
    if (updateUrl) setProjectParam(slug);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const closeBtn = $('#modal-close');
        if (closeBtn) closeBtn.focus({ preventScroll: true });
      });
    });
    return true;
  }

  function closeModal({ updateUrl = true, restoreFocus = true } = {}) {
    if (!modalOpen || !modalRoot) return;
    modalOpen = false;
    modalRoot.dataset.open = 'false';
    modalRoot.setAttribute('aria-hidden', 'true');
    setScrollLock(false);
    setInert(false);
    if (updateUrl) setProjectParam(null);

    const trigger = lastModalTrigger;
    lastModalTrigger = null;
    activeModalSlug = null;

    if (restoreFocus && trigger && document.contains(trigger) && typeof trigger.focus === 'function') {
      trigger.focus({ preventScroll: true });
    }
  }

  function showAdjacentProject(delta) {
    if (!modalOpen || !state.modalList.length) return;
    const total = state.modalList.length;
    state.modalIndex = ((state.modalIndex + delta) % total + total) % total;
    const p = state.modalList[state.modalIndex];
    activeModalSlug = p.slug;
    renderModal(p);
    setProjectParam(p.slug);
    const scrollEl = $('#modal-scroll');
    if (scrollEl) scrollEl.scrollTop = 0;
  }

  function handleModalContact(slug) {
    const p = PROJECTS.find(item => item.slug === slug);
    closeModal({ restoreFocus: false });
    setTimeout(() => {
      const contact = $('#contact');
      if (contact) contact.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      selectTopic('Project collaboration');
      const message = $('#sender-message');
      if (message && !message.value.trim() && p) {
        message.value = `Hi Chinonso, I’d love to talk about ${p.title} — `;
      }
      setTimeout(() => {
        const name = $('#sender-name');
        if (name) name.focus({ preventScroll: true });
      }, reduceMotion ? 60 : 520);
    }, 120);
  }

  function initModal() {
    if (!modalRoot) return;

    if (projectsGrid) {
      projectsGrid.addEventListener('click', e => {
        const opener = e.target.closest('[data-open-project]');
        if (!opener) return;
        openModal(opener.dataset.openProject, { trigger: opener });
      });
    }

    modalRoot.addEventListener('click', e => {
      if (e.target.closest('[data-close-modal]')) {
        closeModal();
        return;
      }
      const contactBtn = e.target.closest('[data-modal-contact]');
      if (contactBtn) handleModalContact(contactBtn.dataset.modalContact);
    });

    const closeBtn = $('#modal-close');
    const prevBtn = $('#modal-prev');
    const nextBtn = $('#modal-next');
    if (closeBtn) closeBtn.addEventListener('click', () => closeModal());
    if (prevBtn) prevBtn.addEventListener('click', () => showAdjacentProject(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => showAdjacentProject(1));

    document.addEventListener('keydown', e => {
      if (!modalOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === 'ArrowRight') {
        showAdjacentProject(1);
        return;
      }
      if (e.key === 'ArrowLeft') {
        showAdjacentProject(-1);
        return;
      }
      const dialog = $('#modal-dialog');
      if (dialog) trapFocus(e, dialog);
    });
  }

  /* ── Theme ──────────────────────────────────────────────────────────── */
  function applyTheme(theme, persist = true) {
    const next = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);

    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#070a0f' : '#f3f6fb');

    const btn = $('#theme-toggle');
    if (btn) {
      btn.setAttribute('aria-label', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('title', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('aria-pressed', String(next === 'light'));
    }

    if (persist) {
      try {
        localStorage.setItem('viewport-theme', next);
        localStorage.setItem('theme', next);
      } catch (_) { /* storage blocked */ }
    }
  }

  function initTheme() {
    applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark', false);
    const btn = $('#theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      showToast(next === 'light' ? 'Lights on — light mode' : 'Lights off — dark mode');
    });
  }

  /* ── Scroll reveal ──────────────────────────────────────────────────── */
  let revealObserver = null;

  function initRevealObserver() {
    if (!('IntersectionObserver' in window) || reduceMotion) return;
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
  }

  function observeReveal(scope = document) {
    const items = $$('.reveal', scope);
    if (!revealObserver) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    items.forEach(el => {
      if (el.classList.contains('is-visible')) return;
      revealObserver.observe(el);
    });
  }

  /* ── Navigation: scroll progress, scroll-spy, mobile menu ───────────── */
  let mobileMenuClose = () => {};

  function initNavigation() {
    const header = $('#site-header');
    const progress = $('#scroll-progress-bar');
    const backTop = $('#back-to-top');
    const nav = $('.primary-nav');
    const indicator = $('#nav-indicator');
    const navLinks = $$('.nav-link');
    const allNavLinks = $$('[data-nav]');
    const sectionIds = ['projects', 'pipeline', 'about', 'contact'];
    let ticking = false;
    let activeId = '';

    function positionIndicator(link) {
      if (!indicator || !nav) return;
      if (!link) {
        indicator.style.opacity = '0';
        return;
      }
      indicator.style.left = `${link.offsetLeft}px`;
      indicator.style.width = `${link.offsetWidth}px`;
      indicator.style.opacity = '1';
    }

    function setActive(id) {
      if (id === activeId) return;
      activeId = id;
      allNavLinks.forEach(link => {
        const active = link.dataset.nav === id;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      const desktopLink = navLinks.find(link => link.dataset.nav === id);
      positionIndicator(desktopLink || null);
    }

    function update() {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);

      if (progress) progress.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max))})`;
      if (header) header.classList.toggle('is-scrolled', y > 10);
      if (backTop) backTop.classList.toggle('is-visible', y > 640);

      let current = '';
      sectionIds.forEach(id => {
        const el = document.getElementById(id);
        if (el && y + 190 >= el.offsetTop) current = id;
      });
      if (y + window.innerHeight >= doc.scrollHeight - 4) current = 'contact';
      setActive(current);
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    function scrollToTop() {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => {
      onScroll();
      const desktopLink = navLinks.find(link => link.dataset.nav === activeId);
      positionIndicator(desktopLink || null);
    });

    if (backTop) backTop.addEventListener('click', scrollToTop);
    const footerTop = $('#footer-top-btn');
    if (footerTop) footerTop.addEventListener('click', scrollToTop);

    update();

    /* Mobile drawer */
    const menuToggle = $('#menu-toggle');
    const mobileMenu = $('#mobile-menu');

    function setMobileMenu(open) {
      if (!menuToggle || !mobileMenu) return;
      mobileMenu.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      mobileMenu.setAttribute('aria-hidden', String(!open));
    }

    mobileMenuClose = () => setMobileMenu(false);

    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener('click', () => {
        setMobileMenu(!mobileMenu.classList.contains('is-open'));
      });

      $$('a', mobileMenu).forEach(link => {
        link.addEventListener('click', () => setMobileMenu(false));
      });

      document.addEventListener('click', e => {
        if (!mobileMenu.classList.contains('is-open')) return;
        if (!e.target.closest('.site-header')) setMobileMenu(false);
      });

      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('is-open') && !paletteOpen) {
          setMobileMenu(false);
          menuToggle.focus();
        }
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > 980 && mobileMenu.classList.contains('is-open')) setMobileMenu(false);
      });
    }
  }

  /* ── Quick jump palette (Ctrl / Cmd + K) ────────────────────────────── */
  let paletteFiltered = [];

  function initialsOf(title) {
    return String(title || 'P').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  }

  function paletteEntriesNow() {
    const lab = VP.getLabProjects();
    const graduated = VP.getGraduatedProjects();
    const entries = [
      { type: 'section', label: 'Build queue', meta: `${lab.length} builds in the lab`, hint: 'Section', target: '#projects', glyph: '▦' },
      { type: 'section', label: 'Shipping pipeline', meta: 'How a build ships and graduates in 7 days', hint: 'Section', target: '#pipeline', glyph: '⇢' },
      { type: 'section', label: 'About the lab', meta: 'Chinonso Abazuonu (Aces) · photo & story', hint: 'Section', target: '#about', glyph: '◉' },
      { type: 'section', label: 'Contact', meta: 'Start a conversation or send feedback', hint: 'Section', target: '#contact', glyph: '✉' }
    ];

    lab.forEach(p => {
      entries.push({
        type: 'project',
        slug: p.slug,
        label: p.title,
        meta: `${p.categoryLabel || p.category} · ${VP.isShipped(p) ? `Shipped ${VP.timeAgo(p.shippedAt)}` : 'Still in development'}`,
        hint: 'Case study',
        color: rgb(p.accent),
        glyph: initialsOf(p.title)
      });
    });

    graduated.forEach(p => {
      entries.push({
        type: 'graduated',
        slug: p.slug,
        label: p.title,
        meta: `${p.categoryLabel || p.category} · Graduated to Selected Work`,
        hint: 'Portfolio',
        color: rgb(p.accent),
        glyph: initialsOf(p.title)
      });
    });

    entries.push(
      { type: 'action', action: 'theme', label: 'Toggle light / dark theme', meta: `Currently ${root.getAttribute('data-theme')} mode`, hint: 'Action', glyph: '◐' },
      { type: 'action', action: 'copy-email', label: 'Copy email address', meta: CONFIG.email, hint: 'Action', glyph: '@' },
      { type: 'action', action: 'top', label: 'Back to top', meta: 'Return to the hero', hint: 'Action', glyph: '↑' }
    );

    return entries;
  }

  function renderPalette() {
    const input = $('#palette-input');
    const results = $('#palette-results');
    if (!input || !results) return;

    const q = input.value.trim().toLowerCase();
    const filtered = paletteEntries
      .map((entry, index) => ({ entry, index }))
      .filter(({ entry }) => {
        if (!q) return true;
        return `${entry.label} ${entry.meta} ${entry.hint}`.toLowerCase().includes(q);
      });

    paletteFiltered = filtered;

    if (!filtered.length) {
      paletteActive = 0;
      results.innerHTML = `<div class="palette-empty">No matches for “${esc(input.value.trim())}”.<br><span>Try “fintech”, “Sol”, “pipeline” or “contact”.</span></div>`;
      input.setAttribute('aria-activedescendant', '');
      return;
    }

    if (paletteActive >= filtered.length) paletteActive = filtered.length - 1;
    if (paletteActive < 0) paletteActive = 0;

    results.innerHTML = filtered.map(({ entry, index: originalIndex }, i) => `
      <button type="button" class="palette-item${i === paletteActive ? ' is-active' : ''}"
        id="palette-option-${i}" role="option" aria-selected="${i === paletteActive}"
        data-palette-orig="${originalIndex}" style="--accent-rgb: ${entry.color || '76 201 255'}">
        <span class="palette-item-icon" aria-hidden="true">${esc(entry.glyph || '›')}</span>
        <span class="palette-item-copy">
          <strong>${esc(entry.label)}</strong>
          <small>${esc(entry.meta)}</small>
        </span>
        <span class="palette-item-hint">${esc(entry.hint)} <span aria-hidden="true">↵</span></span>
      </button>`).join('');

    input.setAttribute('aria-activedescendant', `palette-option-${paletteActive}`);

    const activeEl = results.querySelector('.is-active');
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }

  function openPalette(trigger) {
    if (paletteOpen || modalOpen || !paletteRoot) return;
    mobileMenuClose();
    lastPaletteTrigger = trigger || document.activeElement;
    paletteOpen = true;
    paletteEntries = paletteEntriesNow();
    paletteActive = 0;

    const input = $('#palette-input');
    if (input) input.value = '';

    paletteRoot.dataset.open = 'true';
    paletteRoot.setAttribute('aria-hidden', 'false');
    setScrollLock(true);
    setInert(true);

    renderPalette();

    requestAnimationFrame(() => {
      if (input) input.focus({ preventScroll: true });
    });
  }

  function closePalette(restoreFocus = true) {
    if (!paletteOpen || !paletteRoot) return;
    paletteOpen = false;
    paletteRoot.dataset.open = 'false';
    paletteRoot.setAttribute('aria-hidden', 'true');
    setScrollLock(false);
    setInert(false);

    const trigger = lastPaletteTrigger;
    lastPaletteTrigger = null;
    if (restoreFocus && trigger && document.contains(trigger) && typeof trigger.focus === 'function') {
      trigger.focus({ preventScroll: true });
    }
  }

  function runPaletteEntry(entry) {
    if (!entry) return;

    if (entry.type === 'section') {
      closePalette();
      setTimeout(() => {
        const el = document.querySelector(entry.target);
        if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }, 90);
      return;
    }

    if (entry.type === 'project') {
      closePalette();
      setTimeout(() => openModal(entry.slug), 140);
      return;
    }

    if (entry.type === 'graduated') {
      window.location.href = `${CONFIG.portfolioUrl}?project=${encodeURIComponent(entry.slug)}#work`;
      return;
    }

    if (entry.type === 'action') {
      if (entry.action === 'theme') {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        closePalette();
        showToast(next === 'light' ? 'Lights on — light mode' : 'Lights off — dark mode');
      } else if (entry.action === 'copy-email') {
        closePalette();
        copyToClipboard(CONFIG.email, 'Email address copied');
      } else if (entry.action === 'top') {
        closePalette();
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    }
  }

  function initPalette() {
    const openBtn = $('#palette-open');
    const openBtnMobile = $('#palette-open-mobile');
    if (openBtn) openBtn.addEventListener('click', () => openPalette(openBtn));
    if (openBtnMobile) openBtnMobile.addEventListener('click', () => openPalette(openBtnMobile));

    const shortcut = $('#palette-shortcut');
    if (shortcut) {
      const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
      shortcut.textContent = /mac|iphone|ipad/i.test(platform) ? '⌘ K' : 'Ctrl K';
    }

    if (!paletteRoot) return;

    const input = $('#palette-input');
    const results = $('#palette-results');

    if (input) {
      input.addEventListener('input', () => {
        paletteActive = 0;
        renderPalette();
      });
    }

    if (results) {
      results.addEventListener('click', e => {
        const btn = e.target.closest('.palette-item');
        if (!btn) return;
        runPaletteEntry(paletteEntries[Number(btn.dataset.paletteOrig)]);
      });
    }

    paletteRoot.addEventListener('click', e => {
      if (e.target.closest('[data-close-palette]')) closePalette();
    });

    paletteRoot.addEventListener('keydown', e => {
      if (!paletteOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closePalette();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (paletteFiltered.length) {
          paletteActive = (paletteActive + 1) % paletteFiltered.length;
          renderPalette();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (paletteFiltered.length) {
          paletteActive = (paletteActive - 1 + paletteFiltered.length) % paletteFiltered.length;
          renderPalette();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const item = paletteFiltered[paletteActive];
        if (item) runPaletteEntry(item.entry);
      } else if (e.key === 'Tab') {
        const dialog = $('.palette-dialog', paletteRoot);
        if (dialog) trapFocus(e, dialog);
      }
    });

    document.addEventListener('keydown', e => {
      const key = (e.key || '').toLowerCase();

      if ((e.ctrlKey || e.metaKey) && key === 'k') {
        e.preventDefault();
        if (modalOpen) return;
        if (paletteOpen) closePalette();
        else openPalette(document.activeElement);
        return;
      }

      if (paletteOpen || modalOpen) return;

      const target = e.target;
      const typing = target && (
        target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' || target.isContentEditable
      );

      if (key === '/' && !typing && projectSearch) {
        e.preventDefault();
        projectSearch.focus();
      }
    });
  }

  /* ── Clipboard, contact form, copy button ───────────────────────────── */
  let selectedTopic = 'Project collaboration';

  async function copyToClipboard(text, successMessage = 'Copied') {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (_) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        ta.remove();
      } catch (_) {
        ok = false;
      }
    }
    showToast(ok ? `${successMessage}: ${text}` : 'Could not copy — please select the text manually.');
    return ok;
  }

  function selectTopic(topic) {
    if (!topic) return;
    selectedTopic = topic;
    $$('.topic-pill').forEach(pill => {
      const active = pill.dataset.topic === topic;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-pressed', String(active));
    });
  }

  function initContact() {
    $$('.topic-pill').forEach(pill => {
      pill.addEventListener('click', () => selectTopic(pill.dataset.topic));
    });
    selectTopic(selectedTopic);

    const copyBtn = $('#copy-email');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const ok = await copyToClipboard(CONFIG.email, 'Email address copied');
        if (!ok) return;
        const label = copyBtn.querySelector('span');
        if (label) {
          const original = label.textContent;
          label.textContent = 'Copied';
          copyBtn.classList.add('is-copied');
          setTimeout(() => {
            label.textContent = original;
            copyBtn.classList.remove('is-copied');
          }, 1800);
        }
      });
    }

    const form = $('#contact-form');
    if (!form) return;

    const nameInput = $('#sender-name');
    const emailInput = $('#sender-email');
    const messageInput = $('#sender-message');
    const feedback = $('#form-feedback');

    const fields = [
      [nameInput, '#name-error'],
      [emailInput, '#email-error'],
      [messageInput, '#message-error']
    ].filter(([input]) => Boolean(input));

    fields.forEach(([input, errorSel]) => {
      input.addEventListener('input', () => {
        input.removeAttribute('aria-invalid');
        const group = input.closest('.form-group');
        if (group) group.classList.remove('has-error');
        const errorEl = $(errorSel);
        if (errorEl) errorEl.textContent = '';
        if (feedback) feedback.classList.remove('is-visible', 'is-error');
      });
    });

    form.addEventListener('submit', e => {
      e.preventDefault();

      let firstInvalid = null;

      const markInvalid = (input, errorSel, message) => {
        if (!input) return;
        input.setAttribute('aria-invalid', 'true');
        const group = input.closest('.form-group');
        if (group) group.classList.add('has-error');
        const errorEl = $(errorSel);
        if (errorEl) errorEl.textContent = message;
        if (!firstInvalid) firstInvalid = input;
      };

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      if (name.length < 2) markInvalid(nameInput, '#name-error', 'Please tell me your name or handle.');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) markInvalid(emailInput, '#email-error', 'Enter a valid email address.');
      if (message.length < 10) markInvalid(messageInput, '#message-error', 'Add a little more detail (at least 10 characters).');

      if (firstInvalid) {
        firstInvalid.focus();
        if (feedback) {
          feedback.textContent = 'Please fix the highlighted fields and try again.';
          feedback.classList.add('is-visible', 'is-error');
        }
        return;
      }

      if (feedback) {
        feedback.classList.remove('is-error');
        feedback.classList.add('is-visible');
        feedback.textContent = `Opening your email app… if nothing happens, email ${CONFIG.email} directly.`;
      }
      showToast('Email app opened — your message is ready to send.');

      const subject = encodeURIComponent(`[Viewport // ${selectedTopic}] from ${name}`);
      const body = encodeURIComponent(`Hi Chinonso,\n\n${message}\n\n— ${name}\n${email}`);
      window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
    });
  }

  /* ── Live bits: clock, week number, viewport read-out, year ─────────── */
  function initLiveBits() {
    const clockEl = $('#local-clock');
    const paintClock = () => {
      if (!clockEl) return;
      let text;
      try {
        text = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Lagos',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).format(new Date());
      } catch (_) {
        text = new Date().toTimeString().slice(0, 5);
      }
      clockEl.textContent = text;
    };
    paintClock();
    setInterval(paintClock, 30000);

    setText('#year', new Date().getFullYear());

    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 1);
    const dayOfYear = Math.floor((now - start) / 86400000);
    const week = Math.min(53, Math.ceil((dayOfYear + start.getDay() + 1) / 7));
    setText('#console-week', `W${pad2(week)}`);

    const sizeEl = $('#viewport-size');
    if (sizeEl) {
      let raf = null;
      const paintSize = () => {
        raf = null;
        sizeEl.textContent = `${window.innerWidth} × ${window.innerHeight}px`;
      };
      paintSize();
      window.addEventListener('resize', () => {
        if (!raf) raf = requestAnimationFrame(paintSize);
      }, { passive: true });
    }
  }

  /* ── Photo slot fallback ────────────────────────────────────────────── */
  function initPhoto() {
    const img = $('#lab-photo');
    const fallback = $('#lab-photo-fallback');
    if (!img || !fallback) return;

    const showFallback = () => {
      img.hidden = true;
      fallback.hidden = false;
    };

    img.addEventListener('error', showFallback);
    if (img.complete && img.naturalWidth === 0) showFallback();
  }

  /* ── Shipping timers + automatic graduation ─────────────────────────── */
  function updateShippedLabels(now = Date.now()) {
    $$('[data-shipped-ago]').forEach(el => {
      const project = PROJECTS.find(p => p.slug === el.dataset.shippedAgo);
      if (project && VP.isShipped(project)) {
        el.textContent = VP.timeAgo(project.shippedAt, now);
      }
    });

    const modalAgo = $('[data-modal-shipped-ago]');
    if (modalAgo && activeModalSlug) {
      const project = PROJECTS.find(p => p.slug === activeModalSlug);
      if (project && VP.isShipped(project)) {
        modalAgo.textContent = VP.timeAgo(project.shippedAt, now);
      }
    }
  }

  function tickShipped() {
    const now = Date.now();
    updateShippedLabels(now);

    const sig = signatureOf(VP.getLabProjects(now));
    if (sig === lastSignature) return;

    refreshLab(false);

    let activeProjectGraduated = false;
    if (modalOpen && activeModalSlug) {
      const lab = VP.getLabProjects(now);
      const idx = lab.findIndex(p => p.slug === activeModalSlug);
      if (idx === -1) {
        activeProjectGraduated = true;
        closeModal({ updateUrl: false, restoreFocus: true });
      } else {
        state.modalList = lab;
        state.modalIndex = idx;
        renderModal(lab[idx]);
      }
    }

    showToast(activeProjectGraduated
      ? 'A build just graduated to Selected Work on the portfolio.'
      : 'A build just shipped or graduated — the queue has been updated.');
  }

  /* ── Deep links (?project=slug) ─────────────────────────────────────── */
  function handleDeepLink() {
    let slug = '';
    try {
      slug = new URLSearchParams(window.location.search).get('project') || '';
    } catch (_) {
      return;
    }
    if (!slug) return;

    if (VP.getLabProjects().some(p => p.slug === slug)) {
      setTimeout(() => openModal(slug, { updateUrl: false }), 360);
      return;
    }

    if (VP.getGraduatedProjects().some(p => p.slug === slug)) {
      window.location.replace(`${CONFIG.portfolioUrl}?project=${encodeURIComponent(slug)}#work`);
    }
  }

  /* ── Project controls wiring ────────────────────────────────────────── */
  function initProjectControls() {
    if (filterBar) {
      filterBar.addEventListener('click', e => {
        const btn = e.target.closest('.filter-pill');
        if (!btn) return;
        const next = btn.dataset.filter || 'all';
        if (state.category === next) return;
        state.category = next;
        refreshLab(true);
      });
    }

    if (statusTabs) {
      statusTabs.addEventListener('click', e => {
        const btn = e.target.closest('.status-tab');
        if (!btn) return;
        const next = btn.dataset.status || 'all';
        if (state.status === next) return;
        state.status = next;
        refreshLab(true);
      });
    }

    if (projectSearch) {
      projectSearch.addEventListener('input', () => {
        state.query = projectSearch.value;
        refreshLab(true);
      });
    }

    if (clearFiltersBtn) {
      clearFiltersBtn.addEventListener('click', () => resetFilters());
    }

    const emptyReset = $('#empty-reset');
    if (emptyReset) {
      emptyReset.addEventListener('click', () => resetFilters({ focusSearch: true }));
    }
  }

  /* ── Boot ───────────────────────────────────────────────────────────── */
  function init() {
    initTheme();
    initRevealObserver();
    initNavigation();
    initModal();
    initPalette();
    initContact();
    initLiveBits();
    initPhoto();
    initProjectControls();
    initWashCards(document);

    refreshLab(false);
    observeReveal(document);
    updateShippedLabels();

    handleDeepLink();
    setInterval(tickShipped, 10000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
