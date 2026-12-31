document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('section[id]');
  const themeToggle = document.getElementById('theme-toggle');
  const iconWrapper = themeToggle.querySelector('.icon-wrapper');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  // Modal Elements
  const modal = document.getElementById('case-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCta = document.getElementById('modal-cta');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalChallenge = document.getElementById('modal-challenge');
  const modalImpact = document.getElementById('modal-impact');

  const caseStudies = {
    novapay: {
      tag: 'Fintech • Web App (2026)',
      title: 'NovaPay Treasury Dashboard',
      summary: 'A unified financial command center built for high-growth startups managing multi-currency accounts and automated vendor payouts.',
      challenge: 'Finance teams were toggling across five separate bank portals and spreadsheets to reconcile monthly cash flow.',
      impact: '+62% faster monthly reconciliation and $1.2B+ in processed treasury volume.'
    },
    kinetix: {
      tag: 'SaaS • Design System (2025)',
      title: 'Kinetix UI Component Library',
      summary: 'An end-to-end multi-brand design system connecting Figma variables directly to React and SwiftUI production tokens.',
      challenge: 'Four product squads were shipping inconsistent UI patterns and duplicating front-end code.',
      impact: '3.4x faster feature handoff and 100% WCAG AA contrast compliance.'
    },
    pulse: {
      tag: 'Mobile • Health & Wellness (2025)',
      title: 'Pulse Biometric Companion',
      summary: 'A calm, glanceable iOS and Android experience translating overnight HRV and sleep data into clear daily recovery guidance.',
      challenge: 'Users felt overwhelmed by dense medical charts and abandoned tracking after two weeks.',
      impact: '4.9★ App Store rating and 41% increase in 30-day user retention.'
    },
    relay: {
      tag: 'SaaS • Productivity (2024)',
      title: 'Relay Visual Automation',
      summary: 'A drag-and-drop workflow builder enabling operations teams to connect CRMs, webhooks, and AI agents without writing code.',
      challenge: 'New customers struggled to configure multi-step triggers during onboarding.',
      impact: '45% reduction in time-to-first-automation and 28% lift in trial conversions.'
    }
  };

  // 1. Theme Switcher
  const sunIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>`;
  const moonIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

  if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    iconWrapper.innerHTML = moonIcon;
  } else {
    iconWrapper.innerHTML = sunIcon;
  }

  themeToggle.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-mode');
    iconWrapper.classList.remove('rotate');
    void iconWrapper.offsetWidth;
    iconWrapper.classList.add('rotate');
    iconWrapper.innerHTML = isLight ? moonIcon : sunIcon;
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });

  // 2. Mobile Hamburger Drawer
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // 3. Scroll-Synced Active Navigation Dot
  function setActiveNav(targetId) {
    navItems.forEach(nav => {
      nav.classList.remove('active');
      const dot = nav.querySelector('.active-dot');
      if (dot) dot.remove();

      if (nav.getAttribute('href') === `#${targetId}`) {
        nav.classList.add('active');
        const newDot = document.createElement('span');
        newDot.classList.add('active-dot');
        nav.appendChild(newDot);
      }
    });
  }

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 160) current = sec.id;
    });
    if (current) setActiveNav(current);
  });

  // 4. Work Category Filtering
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
      });
    });
  });

  // 5. Case Study Modal Open & Close
  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const data = caseStudies[card.dataset.project];
      if (!data) return;
      modalTag.textContent = data.tag;
      modalTitle.textContent = data.title;
      modalSummary.textContent = data.summary;
      modalChallenge.textContent = data.challenge;
      modalImpact.textContent = data.impact;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  modalClose.addEventListener('click', closeModal);
  modalCta.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // 6. Contact Form Submission
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    formFeedback.textContent = `Thanks, ${name}! Your message has been sent.`;
    contactForm.reset();
  });
});