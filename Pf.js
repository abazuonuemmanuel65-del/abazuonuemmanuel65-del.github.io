/* ==========================================================================
   Chinonso Abazuonu — Portfolio interactions  (Pf.js)
   Vanilla JavaScript. No dependencies. Everything is driven by PROJECTS below.
   --------------------------------------------------------------------------
   ✦ ADDING A NEW PROJECT
   Append one object to the PROJECTS array. Cards, filter pills, the case-study
   modal, prev/next navigation and shareable links (?project=your-slug) are
   all generated automatically. Copy this template:

   {
     slug: 'my-project',                  // unique id, used in the URL
     title: 'My Project',
     category: 'enterprise',              // any id — a new filter pill is created
     categoryLabel: 'Enterprise',         // optional; defaults to category
     kind: 'Web App',                     // short type shown in the meta row
     year: '2027',
     accent: '#38bdf8',                   // hex colour for glow, tags & previews
     summary: 'One or two sentences shown on the card and in the modal.',
     tags: ['React', 'TypeScript'],
     links: { live: 'https://…', repo: 'https://…' },   // both optional
     urlLabel: 'myproject.app',           // optional fake URL in the preview
     featured: false,                     // optional "Featured" flag on the card
     image: 'assets/images/projects/my-project.jpg',     // optional screenshot
     modalImage: 'assets/images/projects/my-project-2.jpg', // optional modal shot
     preview: 'auto',                     // custom preview key ('valkyrone') or 'auto'
     caseStudy: {
       role: 'Frontend Engineering',
       timeline: '2027',
       challenge: 'The hard problem you solved.',
       approach: ['Step one…', 'Step two…'],   // optional bullets
       outcome: 'The measurable result.',
       highlights: [{ value: '<100 ms', label: 'Update time' }]  // optional
     }
   }
   ========================================================================== */

(() => {
  'use strict';

  /* ── Site-wide settings ─────────────────────────────────────────────── */
  const SITE = {
    email: 'chinonso@abazuonu.dev',
    github: 'https://github.com/abazuonuemmanuel65-del',
    viewportUrl: 'Vp4.html'
  };

  /* ── Projects (single source of truth) ──────────────────────────────── */
  const PROJECTS = [
    {
      slug: 'valkyrone',
      title: 'ValkyrOne',
      category: 'enterprise',
      categoryLabel: 'Enterprise',
      kind: 'Cyber Security Platform',
      year: '2026',
      featured: true,
      accent: '#c8f332',
      preview: 'valkyrone',
      urlLabel: 'app.valkyrone.io',
      summary: 'An enterprise cybersecurity command center engineered for real-time threat detection, SOC monitoring and automated incident response.',
      tags: ['React', 'TypeScript', 'Realtime telemetry', 'Design systems'],
      links: {
        live: 'https://abazuonuemmanuel65-del.github.io/ValkyrOne/',
        repo: 'https://github.com/abazuonuemmanuel65-del/ValkyrOne'
      },
      caseStudy: {
        role: 'Frontend Engineering & UI Architecture',
        timeline: '2026',
        challenge: 'Rendering high-frequency security telemetry and dense incident logs without UI lag — and keeping severity levels obvious so analysts stay fast instead of overwhelmed during active alerts.',
        approach: [
          'Mapped the SOC workflow first: a severity-first incident queue, live endpoint health and an always-visible telemetry strip.',
          'Designed a dark, low-glare console system with a strict lime accent reserved for actions and live signals.',
          'Streamed and batched realtime events into calm, glanceable cards, charts and feed rows instead of noisy raw logs.',
          'Built automated response states — isolate endpoint, run playbook, acknowledge alert — directly into the triage flow.'
        ],
        outcome: 'Sub-100 ms dashboard updates and a calm, severity-first triage workflow that keeps enterprise SOC teams focused during active alerts.',
        highlights: [
          { value: '<100 ms', label: 'Live dashboard updates' },
          { value: 'Realtime', label: 'Threat telemetry stream' },
          { value: 'Automated', label: 'Incident response playbooks' }
        ]
      }
    },
    {
      slug: 'kovara',
      title: 'Kovara',
      category: 'consumer',
      categoryLabel: 'Consumer',
      kind: 'Personal Cyber Command Center',
      year: '2025',
      accent: '#10b981',
      preview: 'auto',
      image: 'assets/images/projects/kovara.jpg',
      modalImage: 'assets/images/projects/kovara-dashboard.jpg',
      modalCaption: 'Kovara personal workspace — live safety score, protected accounts and connected devices.',
      urlLabel: 'kovara.app',
      summary: 'A consumer cybersecurity platform that helps everyday users protect their accounts and devices — with breach alerts, a live safety score and one-click risk fixes.',
      tags: ['HTML5', 'Tailwind CSS v4', 'JavaScript', 'Accessibility'],
      links: {
        live: 'https://abazuonuemmanuel65-del.github.io/Kovara/',
        repo: 'https://github.com/abazuonuemmanuel65-del/Kovara'
      },
      caseStudy: {
        role: 'Frontend Engineering & Product UI',
        timeline: '2025',
        challenge: 'Making digital security feel calm and actionable for non-technical users — turning dense breach, account and device data into clear, reassuring steps instead of alarming jargon.',
        approach: [
          'Led with a single “safety score” ring that turns a complex security posture into one number people understand at a glance.',
          'Built an interactive dashboard demo — connected accounts, device checks, dark-web scan results and risk fixes — that runs entirely in the browser.',
          'Used a reassuring navy, emerald and cyan identity with self-hosted fonts and a low-data mode for slower connections.',
          'Kept flows keyboard-accessible with managed focus, toast feedback and reduced-motion support throughout.'
        ],
        outcome: 'High onboarding completion and intuitive one-click remediation across mobile and desktop — a fully interactive product demo with no backend required.',
        highlights: [
          { value: '92%', label: 'Safety score at a glance' },
          { value: '1-click', label: 'Risk remediation flows' },
          { value: '0', label: 'Backend dependencies in the demo' }
        ]
      }
    }
  ];

  /* ── ViewPort lab integration ───────────────────────────────────────── */
  // When projects-data.js has loaded, merge graduated (shipped ≥7 days) projects
  // into this page's PROJECTS array so they appear in the portfolio grid.
  // Graduated projects keep their default shipped repo link unless links.repo is set.
  if (window.VIEWPORT) {
    const graduated = window.VIEWPORT.getGraduatedProjects();
    if (graduated.length) {
      graduated.forEach(p => {
        // Use default repo URL if the project doesn't have its own links.repo
        if (!p.links || !p.links.repo) p.links = { repo: window.VIEWPORT.CONFIG.repoUrl };
        // Mark as shipped so the modal shows the repo link
        if (p.status !== 'shipped') p.status = 'shipped';
        if (p.shippedAt === null) p.shippedAt = new Date().toISOString();
      });
      // Re-render the project grid so graduated entries appear
      if (typeof renderProjects === 'function') {
        renderProjects();
      }
    }
  }

  /* ── Tiny helpers ───────────────────────────────────────────────────── */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const esc = (value = '') => String(value).replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const safeUrl = (url = '') => {
    const u = String(url).trim();
    if (!u) return '';
    if (/^(https?:|mailto:)/i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u) || u.startsWith('//')) return ''; // block javascript: etc.
    return u; // relative paths, assets/, hashes, .html pages
  };

  const hexToRgb = (hex = '#c8f332') => {
    let h = String(hex).replace('#', '').trim();
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    if (!/^[0-9a-f]{6}$/i.test(h)) h = 'c8f332';
    const n = parseInt(h, 16);
    return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
  };

  const safeColor = (hex = '#c8f332') => `rgb(${hexToRgb(hex)})`;

  const ICON = {
    ext: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    arrow: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    github: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0-1-.3-3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>',
    sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
  };

  /* ── Toast ──────────────────────────────────────────────────────────── */
  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  /* ── Theme (dark default, light optional, persisted) ────────────────── */
  function initTheme() {
    const toggle = $('#theme-toggle');
    const wrapper = toggle ? $('.icon-wrapper', toggle) : null;
    const meta = $('meta[name="theme-color"]');
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const stored = () => { try { return localStorage.getItem('theme'); } catch { return null; } };

    function paint(mode, persist) {
      const isLight = mode === 'light';
      root.classList.toggle('light-mode', isLight);
      if (wrapper) wrapper.innerHTML = isLight ? ICON.moon : ICON.sun;
      if (toggle) {
        toggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
        toggle.setAttribute('title', isLight ? 'Switch to dark mode' : 'Switch to light mode');
        toggle.setAttribute('aria-pressed', String(isLight));
      }
      if (meta) meta.setAttribute('content', isLight ? '#f4f6f1' : '#101211');
      if (persist) { try { localStorage.setItem('theme', mode); } catch {} }
    }

    paint(root.classList.contains('light-mode') ? 'light' : 'dark', false);
    if (!toggle) return;

    toggle.addEventListener('click', () => {
      const next = root.classList.contains('light-mode') ? 'dark' : 'light';
      paint(next, true);
      if (wrapper && !reduceMotion) {
        wrapper.classList.remove('rotate');
        void wrapper.offsetWidth;
        wrapper.classList.add('rotate');
      }
    });

    mq.addEventListener('change', e => { if (!stored()) paint(e.matches ? 'light' : 'dark', false); });
  }

  /* ── Project previews ───────────────────────────────────────────────── */
  function valkyrMockup() {
    const bars = [34, 58, 42, 70, 52, 84, 60, 94, 66, 78, 48, 88, 72, 100];
    return `
      <div class="mock-valkyr">
        <aside class="mv-side">
          <span class="mv-logo">V</span>
          <span class="mv-nav is-active"></span>
          <span class="mv-nav"></span>
          <span class="mv-nav"></span>
          <span class="mv-nav"></span>
          <span class="mv-nav mv-nav-end"></span>
        </aside>
        <div class="mv-main">
          <div class="mv-top">
            <span class="mv-title">Threat Overview</span>
            <span class="mv-live"><i></i> Live telemetry</span>
          </div>
          <div class="mv-kpis">
            <div class="mv-kpi"><span>Active threats</span><strong>12</strong><em class="mv-delta">▼ 38%</em></div>
            <div class="mv-kpi"><span>Endpoints protected</span><strong>1,284</strong><em>All agents online</em></div>
            <div class="mv-kpi mv-kpi-3"><span>Mean time to respond</span><strong>4m 12s</strong><em>Auto-playbooks on</em></div>
          </div>
          <div class="mv-lower">
            <div class="mv-chart">
              <div class="mv-chart-head"><span>Threat volume</span><span>24h</span></div>
              <div class="mv-bars">${bars.map((h, i) => `<span style="--h:${h}%;--d:${(i * 0.11).toFixed(2)}s"></span>`).join('')}</div>
            </div>
            <div class="mv-feed">
              <div class="mv-feed-head">Incident queue</div>
              <div class="mv-item"><i class="crit"></i><span>Brute-force burst · gw-04</span><time>now</time></div>
              <div class="mv-item"><i class="warn"></i><span>Anomalous login · finance</span><time>2m</time></div>
              <div class="mv-item"><i class="ok"></i><span>Endpoint isolated · fin-12</span><time>6m</time></div>
              <div class="mv-item"><i class="info"></i><span>Playbook completed</span><time>9m</time></div>
            </div>
          </div>
        </div>
      </div>`;
  }

  function genericMockup(p) {
    const initials = String(p.title || 'P').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    return `
      <div class="mock-generic" style="--m-accent:${safeColor(p.accent)}">
        <div class="mg-head">
          <span class="mg-mark">${esc(initials)}</span>
          <span class="mg-name">${esc(p.title)}</span>
          <span class="mg-pill">${esc(p.categoryLabel || p.category || 'Project')}</span>
        </div>
        <div class="mg-hero">
          <strong>${esc(p.kind || p.title)}</strong>
          <span class="mg-line"></span>
          <span class="mg-line short"></span>
        </div>
        <div class="mg-row"><span></span><span></span><span></span></div>
      </div>`;
  }

  function previewMarkup(p, variant = 'card') {
    const img = variant === 'modal' ? (p.modalImage || p.image) : p.image;
    if (img) {
      return `<img class="shot" src="${esc(safeUrl(img))}" alt="" decoding="async">`;
    }
    if (p.preview === 'valkyrone') return valkyrMockup();
    return genericMockup(p);
  }

  function urlLabelFor(p) {
    if (p.urlLabel) return p.urlLabel;
    const live = p.links && p.links.live;
    try { return new URL(live).hostname.replace(/^www\./, ''); } catch { return 'live demo'; }
  }

  /* ── Project cards + filters ────────────────────────────────────────── */
  function projectCard(p, index) {
    const live = safeUrl(p.links && p.links.live);
    const repo = safeUrl(p.links && p.links.repo);
    const label = p.categoryLabel || p.category || 'Project';
    return `
      <article class="project-card spotlight reveal" data-project="${esc(p.slug)}" data-category="${esc(p.category || 'other')}"
               style="--spot-rgb: ${hexToRgb(p.accent)}; --card-accent: ${safeColor(p.accent)}; --reveal-delay: ${index * 90}ms">
        <div class="project-preview" aria-hidden="true">
          <div class="browser-frame">
            <div class="browser-bar">
              <span class="browser-dots"><i></i><i></i><i></i></span>
              <span class="browser-url mono">${esc(urlLabelFor(p))}</span>
              <span class="browser-live mono"><i></i> live</span>
            </div>
            <div class="browser-body">${previewMarkup(p, 'card')}</div>
          </div>
          ${p.featured ? '<span class="featured-flag mono">✦ Featured</span>' : ''}
        </div>

        <div class="project-info">
          <div class="project-meta mono">
            <span>${esc(label)} · ${esc(p.kind || 'Project')}</span>
            <span>${esc(p.year || '')}</span>
          </div>
          <h3 class="project-title">${esc(p.title)}</h3>
          <p class="project-desc">${esc(p.summary || '')}</p>

          ${Array.isArray(p.tags) && p.tags.length ? `<ul class="project-tags" aria-label="Tech stack">${p.tags.map(t => `<li class="mono">${esc(t)}</li>`).join('')}</ul>` : ''}

          <div class="project-actions">
            <button type="button" class="btn btn-soft project-open" data-open="${esc(p.slug)}">
              View case study ${ICON.arrow}
            </button>
            <span class="project-links">
              ${live ? `<a class="chip-link" href="${esc(live)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.title)} — open live demo">Live demo ${ICON.ext}</a>` : ''}
              ${repo ? `<a class="chip-link" href="${esc(repo)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.title)} — open GitHub repository">GitHub ${ICON.github}</a>` : ''}
            </span>
          </div>
        </div>
      </article>`;
  }

  function renderProjects() {
    const grid = $('#projects-grid');
    const filters = $('#project-filters');
    if (!grid) return;

    grid.innerHTML = PROJECTS.map(projectCard).join('');

    if (!filters) return;
    const categories = [];
    PROJECTS.forEach(p => {
      if (!categories.some(c => c.id === p.category)) {
        categories.push({ id: p.category, label: p.categoryLabel || p.category });
      }
    });

    const total = PROJECTS.length;
    const button = (id, label, count, active) => `
      <button type="button" class="filter-btn${active ? ' active' : ''}" data-filter="${esc(id)}" aria-pressed="${active}">
        ${esc(label)} <span class="filter-count mono">${count}</span>
      </button>`;

    filters.innerHTML =
      button('all', 'All', total, true) +
      categories.map(c => button(c.id, c.label, PROJECTS.filter(p => p.category === c.id).length, false)).join('');

    filters.addEventListener('click', e => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      const filter = btn.dataset.filter;
      $$('.filter-btn', filters).forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      let shown = 0;
      $$('.project-card', grid).forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          shown++;
          if (!reduceMotion && card.animate) {
            card.animate(
              [{ opacity: 0, transform: 'translateY(14px) scale(.985)' }, { opacity: 1, transform: 'none' }],
              { duration: 360, easing: 'cubic-bezier(.16, 1, .3, 1)' }
            );
          }
        }
      });

      const status = $('#filter-status');
      if (status) status.textContent = `Showing ${shown} of ${total} project${total === 1 ? '' : 's'}.`;
    });
  }

  /* ── Cursor-tracked light wash (spotlight) ──────────────────────────── */
  function initSpotlights() {
    $$('.spotlight').forEach(el => {
      let frame = null;
      el.addEventListener('pointermove', e => {
        if (e.pointerType === 'touch') return;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        frame = frame || requestAnimationFrame(() => {
          frame = null;
          el.style.setProperty('--spot-x', `${x}px`);
          el.style.setProperty('--spot-y', `${y}px`);
          el.style.setProperty('--tx', (x / rect.width - 0.5).toFixed(3));
          el.style.setProperty('--ty', (y / rect.height - 0.5).toFixed(3));
        });
      });
    });
  }

  /* ── Case study modal ───────────────────────────────────────────────── */
  const modal = {
    root: null, dialog: null, scroll: null, close: null, tag: null, title: null,
    summary: null, actions: null, meta: null, preview: null, challenge: null,
    impact: null, approachList: null, highlights: null, prev: null, next: null,
    position: null, index: -1, lastFocus: null, isOpen: false
  };

  function setProjectParam(slug) {
    try {
      const url = new URL(window.location.href);
      if (slug) url.searchParams.set('project', slug);
      else url.searchParams.delete('project');
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (_) { /* file:// or sandboxed contexts */ }
  }

  function modalPreviewMarkup(p) {
    const img = p.modalImage || p.image;
    if (img) {
      return `
        <figure class="modal-shot">
          <img src="${esc(safeUrl(img))}" alt="${esc(p.title)} interface preview" decoding="async">
          <figcaption class="mono">${esc(p.modalCaption || p.title)}</figcaption>
        </figure>`;
    }
    return `<div class="modal-mock">${p.preview === 'valkyrone' ? valkyrMockup() : genericMockup(p)}</div>`;
  }

  function renderModal(p, idx) {
    const cs = p.caseStudy || {};
    const live = safeUrl(p.links && p.links.live);
    const repo = safeUrl(p.links && p.links.repo);

    modal.tag.textContent = [p.categoryLabel || p.category, p.kind, p.year].filter(Boolean).join('  ·  ');
    modal.title.textContent = p.title;
    modal.summary.textContent = p.summary || '';
    modal.challenge.textContent = cs.challenge || 'Case study coming soon.';
    modal.impact.textContent = cs.outcome || '';
    modal.preview.innerHTML = modalPreviewMarkup(p);

    modal.actions.innerHTML = [
      live ? `<a class="btn btn-primary btn-sm" href="${esc(live)}" target="_blank" rel="noopener noreferrer">Live demo ${ICON.ext}</a>` : '',
      repo ? `<a class="btn btn-ghost btn-sm" href="${esc(repo)}" target="_blank" rel="noopener noreferrer">View on GitHub ${ICON.github}</a>` : '',
      `<a class="btn btn-ghost btn-sm" href="#contact" data-modal-contact>Discuss a similar project</a>`
    ].join('');

    const metaItems = [
      ['Role', cs.role || 'Frontend Engineering'],
      ['Timeline', cs.timeline || p.year || '—'],
      ['Stack', (p.tags || []).join(' · ') || '—']
    ];
    modal.meta.innerHTML = metaItems.map(([k, v]) => `<div><dt class="mono">${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

    const approach = Array.isArray(cs.approach) ? cs.approach : [];
    modal.approachList.innerHTML = approach.map(item => `<li>${esc(item)}</li>`).join('');
    modal.approachList.parentElement.hidden = approach.length === 0;

    const highlights = Array.isArray(cs.highlights) ? cs.highlights : [];
    modal.highlights.innerHTML = highlights.map(h => `
      <div class="highlight-tile" style="--spot-rgb: ${hexToRgb(p.accent)}">
        <strong>${esc(h.value)}</strong><span>${esc(h.label)}</span>
      </div>`).join('');

    modal.position.textContent = `${idx + 1} / ${PROJECTS.length}`;
    modal.scroll.scrollTop = 0;
  }

  function showProject(index) {
    if (!PROJECTS.length) return;
    const i = ((index % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
    modal.index = i;
    renderModal(PROJECTS[i], i);
    setProjectParam(PROJECTS[i].slug);
  }

  function openModal(slug, { updateUrl = true } = {}) {
    const idx = PROJECTS.findIndex(p => p.slug === slug);
    if (idx === -1 || !modal.root) return;
    if (!modal.isOpen) modal.lastFocus = document.activeElement;
    modal.index = idx;
    renderModal(PROJECTS[idx], idx);
    modal.isOpen = true;
    modal.root.classList.add('open');
    modal.root.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (updateUrl) setProjectParam(PROJECTS[idx].slug);
    // Wait for the backdrop's visibility transition to apply, then move focus
    // into the dialog (two frames + a style flush makes the close button focusable).
    requestAnimationFrame(() => {
      void modal.root.offsetWidth;
      requestAnimationFrame(() => { if (modal.close) modal.close.focus({ preventScroll: true }); });
    });
  }

  function closeModal({ updateUrl = true } = {}) {
    if (!modal.isOpen) return;
    modal.isOpen = false;
    modal.root.classList.remove('open');
    modal.root.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (updateUrl) setProjectParam(null);
    if (modal.lastFocus && typeof modal.lastFocus.focus === 'function') {
      modal.lastFocus.focus({ preventScroll: true });
    }
  }

  function initModal() {
    modal.root = $('#case-modal');
    if (!modal.root) return;
    modal.dialog = $('#modal-dialog');
    modal.scroll = $('#modal-scroll');
    modal.close = $('#modal-close');
    modal.tag = $('#modal-tag');
    modal.title = $('#modal-title');
    modal.summary = $('#modal-summary');
    modal.actions = $('#modal-actions');
    modal.meta = $('#modal-meta');
    modal.preview = $('#modal-preview');
    modal.challenge = $('#modal-challenge');
    modal.impact = $('#modal-impact');
    modal.approachList = $('#modal-approach-list');
    modal.highlights = $('#modal-highlights');
    modal.prev = $('#modal-prev');
    modal.next = $('#modal-next');
    modal.position = $('#modal-position');

    const grid = $('#projects-grid');
    if (grid) {
      grid.addEventListener('click', e => {
        if (e.target.closest('a')) return; // let real links behave like links
        const card = e.target.closest('.project-card');
        if (card) openModal(card.dataset.project);
      });
    }

    modal.close.addEventListener('click', () => closeModal());
    modal.prev.addEventListener('click', () => showProject(modal.index - 1));
    modal.next.addEventListener('click', () => showProject(modal.index + 1));
    modal.root.addEventListener('click', e => {
      if (e.target === modal.root) closeModal();
      if (e.target.closest('[data-modal-contact]')) {
        closeModal();
        // Land keyboard focus in the contact form once the #contact jump happens
        setTimeout(() => {
          const field = document.getElementById('name');
          if (field) field.focus({ preventScroll: true });
        }, 80);
      }
    });

    document.addEventListener('keydown', e => {
      if (!modal.isOpen) return;
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      if (e.key === 'ArrowRight') { showProject(modal.index + 1); return; }
      if (e.key === 'ArrowLeft') { showProject(modal.index - 1); return; }
      if (e.key !== 'Tab') return;

      const focusables = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', modal.dialog)
        .filter(el => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    // Deep link: Pf.html?project=kovara opens that case study directly
    const initial = new URLSearchParams(window.location.search).get('project');
    if (initial && PROJECTS.some(p => p.slug === initial)) {
      setTimeout(() => openModal(initial, { updateUrl: false }), 420);
    }
  }

  /* ── Navigation: scroll progress, scroll-spy, mobile menu, back-to-top ─ */
  function initNavigation() {
    const navbar = $('#navbar');
    const progress = $('#scroll-progress-bar');
    const backToTop = $('#back-to-top');
    const sectionIds = ['work', 'lab', 'about', 'contact'];
    const navTargets = $$('[data-nav]');
    let ticking = false;

    function setActive(id) {
      navTargets.forEach(link => {
        const active = link.dataset.nav === id;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    function update() {
      ticking = false;
      const y = window.scrollY || window.pageYOffset;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progress) progress.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max))})`;
      if (navbar) navbar.classList.toggle('scrolled', y > 8);
      if (backToTop) backToTop.classList.toggle('visible', y > 620);

      if (y + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        setActive('contact');
        return;
      }
      let current = '';
      sectionIds.forEach(id => {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop - 150) current = id;
      });
      setActive(current);
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    }

    // Mobile drawer
    const menuToggle = $('#menu-toggle');
    const mobileMenu = $('#mobile-menu');
    const setMenu = open => {
      if (!menuToggle || !mobileMenu) return;
      mobileMenu.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      mobileMenu.setAttribute('aria-hidden', String(!open));
    };
    if (mobileMenu) mobileMenu.setAttribute('aria-hidden', 'true');

    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
      $$('a', mobileMenu).forEach(a => a.addEventListener('click', () => setMenu(false)));
      document.addEventListener('click', e => {
        if (!mobileMenu.classList.contains('open')) return;
        if (!e.target.closest('.navbar')) setMenu(false);
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
          setMenu(false);
          menuToggle.focus();
        }
      });
      window.addEventListener('resize', () => {
        if (window.innerWidth > 860 && mobileMenu.classList.contains('open')) setMenu(false);
      });
    }
  }

  /* ── Scroll reveal + count-up stats ─────────────────────────────────── */
  function animateCount(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    const end = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (!Number.isFinite(end)) return;
    if (reduceMotion) { el.textContent = end + suffix; return; }
    const duration = 1100;
    const started = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(end * eased) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      items.forEach(el => el.classList.add('is-visible'));
      $$('.stat-number[data-count]').forEach(animateCount);
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('is-visible');
        $$('.stat-number[data-count]', el).forEach(animateCount);
        if (el.matches('.stat-number[data-count]')) animateCount(el);
        obs.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    items.forEach(el => observer.observe(el));
  }

  /* ── Portrait photo loader (assets/images/portrait.*) ───────────────── */
  function initPortrait() {
    const img = $('#portrait-img');
    const wrap = $('#portrait');
    if (!img || !wrap) return;
    const sources = (img.dataset.srcs || '').split(',').map(s => s.trim()).filter(Boolean);
    let i = 0;

    function tryNext() {
      if (i >= sources.length) return; // keep the styled placeholder
      const src = sources[i++];
      img.onload = () => {
        img.hidden = false;
        img.classList.add('is-ready');
        wrap.classList.add('has-photo');
      };
      img.onerror = tryNext;
      img.src = src;
    }
    tryNext();
  }

  /* ── Contact form (opens the visitor's mail app), copy buttons, clock ─ */
  function initContact() {
    const form = $('#contact-form');
    const feedback = $('#form-feedback');

    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
        const name = $('#name', form).value.trim();
        const email = $('#email', form).value.trim();
        const message = $('#message', form).value.trim();
        const subject = encodeURIComponent(`Project inquiry from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
        window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
        if (feedback) {
          feedback.textContent = `Opening your email app — if nothing happens, email ${SITE.email} directly.`;
          feedback.classList.add('show');
        }
        showToast('Email app opened — your message is ready to send.');
        form.reset();
      });

      form.addEventListener('input', () => {
        if (feedback) feedback.classList.remove('show');
      });
    }

    $$('[data-copy]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const text = btn.dataset.copy || '';
        let ok = false;
        try {
          await navigator.clipboard.writeText(text);
          ok = true;
        } catch {
          try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            ok = document.execCommand('copy');
            ta.remove();
          } catch { ok = false; }
        }
        showToast(ok ? `Copied ${text}` : 'Could not copy — please select the address manually.');
        const label = btn.querySelector('span');
        if (ok && label) {
          const original = label.textContent;
          label.textContent = 'Copied';
          btn.classList.add('copied');
          setTimeout(() => { label.textContent = original; btn.classList.remove('copied'); }, 1800);
        }
      });
    });
  }

  function initLiveBits() {
    // Local time in West Africa Time (Anambra, NG)
    const clocks = $$('.js-clock');
    function paintClock() {
      let text;
      try {
        text = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit', hour12: false
        }).format(new Date());
      } catch {
        text = new Date().toTimeString().slice(0, 5);
      }
      clocks.forEach(el => { el.textContent = text; });
    }
    paintClock();
    setInterval(paintClock, 30000);

    // Live viewport telemetry (echoes the ViewPort lab readout)
    const readout = $('#viewport-readout');
    if (readout) {
      let raf = null;
      const paintSize = () => { raf = null; readout.textContent = `${window.innerWidth} × ${window.innerHeight}px`; };
      const onResize = () => { if (!raf) raf = requestAnimationFrame(paintSize); };
      paintSize();
      window.addEventListener('resize', onResize, { passive: true });
    }

    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ── Boot ───────────────────────────────────────────────────────────── */
  function init() {
    initTheme();
    renderProjects();
    initSpotlights();
    initModal();
    initNavigation();
    initPortrait();
    initReveal();
    initContact();
    initLiveBits();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
