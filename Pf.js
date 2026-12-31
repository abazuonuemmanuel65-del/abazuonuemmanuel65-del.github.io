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

  const modal = document.getElementById('case-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCta = document.getElementById('modal-cta');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalChallenge = document.getElementById('modal-challenge');
  const modalImpact = document.getElementById('modal-impact');

  const caseStudies = {
    valkyrone: {
      tag: 'Enterprise • Cyber Security Platform (2026)',
      title: 'ValkyrOne',
      summary: 'An enterprise-grade cybersecurity command center designed to give security operations teams real-time visibility into endpoints, network anomalies, and automated threat containment.',
      challenge: 'Rendering high-frequency security telemetry and dense incident logs without UI lag or overwhelming analysts during active alerts.',
      impact: 'Sub-100ms dashboard updates and streamlined triage workflows for enterprise SOC teams.'
    },
    kovara: {
      tag: 'Consumer • Cyber Security Platform (2025)',
      title: 'Kovara',
      summary: 'A consumer-focused cybersecurity application built to make digital safety effortless—offering dark-web breach monitoring, device security checks, and privacy controls.',
      challenge: 'Translating technical security vulnerabilities into clear, reassuring, and actionable steps for non-technical everyday users.',
      impact: 'High onboarding completion and intuitive one-click security remediation across mobile and desktop.'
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
    formFeedback.textContent = `Thanks, ${name}! Your message to Chinonso has been sent.`;
    contactForm.reset();
  });
});