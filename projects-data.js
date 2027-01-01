/* ==========================================================================
   ViewPort — shared project data & shipping rules
   --------------------------------------------------------------------------
   This one file feeds BOTH pages:
     • Vp4.html  — the ViewPort frontend lab (active builds + newly shipped)
     • index.html — the main portfolio (projects that graduated after 7 days)

   ── ADD A NEW PROJECT ─────────────────────────────────────────────────────
   Copy one object below, paste it at the end of the PROJECTS array and edit
   it. The slug must be unique and lowercase-with-dashes.

   ── MARK A PROJECT AS SHIPPED ─────────────────────────────────────────────
   1. Change  status: 'development'  →  status: 'shipped'
   2. Set     shippedAt: '2027-01-15T09:30:00+01:00'  (any valid date string;
              using new Date().toISOString() also works)
   3. Optional: set links.live to the live demo URL.
      The "Shipped to my GitHub repository" link automatically points to
      CONFIG.repoUrl unless links.repo is filled in.

   For 7 days the project appears in ViewPort as "Recently shipped", with a
   live "now / 1 minute ago / 3 hours ago / 6 days ago" counter.
   After 7 days it automatically leaves ViewPort's active grid and is added
   to the Selected Work grid on index.html. No other file needs editing.
   ========================================================================== */

(function (global) {
  'use strict';

  const CONFIG = {
    owner: 'Chinonso Abazuonu',
    alias: 'Aces',
    role: 'Frontend Engineer',
    email: 'chinonso@abazuonu.dev',
    githubProfile: 'https://github.com/abazuonuemmanuel65-del',
    /* The repository visitors are sent to when a project ships. */
    repoUrl: 'https://github.com/abazuonuemmanuel65-del/abazuonuemmanuel65-del.github.io',
    portfolioUrl: 'index.html',
    /* Newly shipped projects stay in the lab for this many days. */
    newlyShippedDays: 7
  };

  const PROJECTS = [
    {
      slug: 'mamaput',
      title: 'MamaPut',
      category: 'food',
      categoryLabel: 'Food & Dining',
      kind: 'Restaurant Chain · Order Ahead',
      year: '2027',
      accent: '#ff7a2f',
      status: 'development',
      shippedAt: null,
      stage: 'Interface build',
      progress: 72,
      urlLabel: 'mamaput.ng',
      preview: 'mamaput',
      summary: "A location-first digital home for a fast-growing chain of Nigerian eateries — built to get busy people from “I'm hungry” to “order ready” in three taps.",
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'PWA'],
      links: { live: '', repo: '' },
      caseStudy: {
        role: 'Product design & frontend engineering',
        timeline: '2027 · In development',
        challenge: "MamaPut's outlets sit close together but each kitchen runs its own menu and pickup window. The storefront has to route every visitor to the right kitchen instantly — even on slow mobile data — without losing the warmth of walking into a local eatery.",
        approach: [
          "Mapped the ordering journey around one question — “Where are you eating today?” — so outlet selection comes before the menu, not after checkout.",
          "Designed an appetite-first menu with signature combos, local portions and a persistent order-ahead basket that survives refreshes.",
          "Built low-data states from the start: compressed menu assets, skeleton loaders and an offline shell so the outlet list opens on patchy connections.",
          "Prototyped a kitchen-ready order ticket view so staff can read pickup times at a glance during peak hours."
        ],
        outcome: "When shipped, MamaPut will give every outlet one fast, consistent ordering front door — fewer taps to checkout and a pickup flow that works as smoothly as the queue at the counter.",
        roadmap: [
          'Outlet locator with live open/closed status',
          'Order-ahead checkout and pickup time slots',
          'Loyalty stamps for repeat customers',
          'Kitchen dashboard for incoming orders'
        ],
        highlights: [
          { value: '3 taps', label: 'Concept-to-order target' },
          { value: '40+', label: 'Outlets to map at launch' },
          { value: 'PWA', label: 'Offline-ready menu shell' }
        ]
      }
    },

    {
      slug: 'novapay',
      title: 'NovaPay',
      category: 'fintech',
      categoryLabel: 'Fintech & Payments',
      kind: 'Multi-currency Payments & Exchange',
      year: '2027',
      accent: '#2ee6a6',
      status: 'development',
      shippedAt: null,
      stage: 'Interface build',
      progress: 68,
      urlLabel: 'novapay.app',
      preview: 'novapay',
      summary: 'A secure multi-currency wallet for moving money between Nigeria and the world — send, hold and exchange currencies with clear rates and zero guesswork.',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Charts'],
      links: { live: '', repo: '' },
      caseStudy: {
        role: 'Product design, UI engineering & interaction prototyping',
        timeline: '2027 · In development',
        challenge: 'Cross-border payments are usually buried under hidden spreads, unclear arrival times and clunky verification steps. NovaPay has to make currency exchange feel transparent and trustworthy in a market where every naira counts.',
        approach: [
          'Put the live rate and the exact receive amount on the first screen, so nobody has to dig for fees.',
          'Designed a three-step send flow — amount, recipient, review — with inline verification states and calm error recovery.',
          'Built a multi-currency wallet view with balance cards, rate alerts and a lightweight rate-history chart.',
          'Treated security as a visible product feature: device checks, transfer limits and confirmation receipts are clear without feeling heavy.'
        ],
        outcome: 'When shipped, NovaPay will turn a multi-step cross-border transfer into a confident two-minute flow — with transparent pricing and a wallet that feels safe to hold real money in.',
        roadmap: [
          'Live FX rate strip and rate alerts',
          'Wallet balances for NGN, USD, GBP and EUR',
          'Recipient verification with saved beneficiaries',
          'Transfer receipts and security checkpoints'
        ],
        highlights: [
          { value: '4', label: 'Currencies at launch' },
          { value: '2 min', label: 'Target transfer time' },
          { value: 'Live', label: 'FX rate visibility' }
        ]
      }
    },

    {
      slug: 'expresso',
      title: 'Expresso',
      category: 'food',
      categoryLabel: 'Food & Dining',
      kind: 'Coffee Chain · Grab & Go',
      year: '2027',
      accent: '#f08a4b',
      status: 'development',
      shippedAt: null,
      stage: 'Design system',
      progress: 58,
      urlLabel: 'expresso.coffee',
      preview: 'expresso',
      summary: 'A warm, energetic storefront for a coffee chain built around speed — espresso, iced lattes, baked snacks and the Expresso Go pack for people already on their way.',
      tags: ['React', 'Vite', 'CSS Animations', 'Accessibility'],
      links: { live: '', repo: '' },
      caseStudy: {
        role: 'Brand direction & frontend engineering',
        timeline: '2027 · In development',
        challenge: "Coffee regulars do not want to browse; they want their usual, fast. Expresso needs a website that sells the ritual of a café while making the on-the-go pack the quickest thing to order.",
        approach: [
          'Built the visual identity around roasted browns, cream paper and a single bright tangerine accent that carries every call to action.',
          'Designed the menu as a counter, not a catalogue — espresso, iced, baked and Expresso Go packs sit in four scannable lanes.',
          'Prototyped a pack builder where a drink and two snacks drop into one grab-and-go box with one thumb.',
          'Added micro-interactions on hover and scroll that echo steam and pouring without slowing down the page.'
        ],
        outcome: "When shipped, Expresso will feel like walking into a favourite café — and get a regular's “usual” into a pickup queue in under a minute.",
        roadmap: [
          'Store menu with dietary filters',
          'Expresso Go pack builder',
          'Order-ahead pickup timing',
          'Stamp card and morning rewards'
        ],
        highlights: [
          { value: '4', label: 'Menu lanes to scan' },
          { value: '60s', label: 'Target order time' },
          { value: 'Go', label: 'One-tap pack builder' }
        ]
      }
    },

    {
      slug: 'fitstar',
      title: 'FitStar',
      category: 'wellness',
      categoryLabel: 'Health & Wellness',
      kind: 'Fitness & Wellness Tracker',
      year: '2027',
      accent: '#b5f36b',
      status: 'development',
      shippedAt: null,
      stage: 'Interface build',
      progress: 64,
      urlLabel: 'fitstar.training',
      preview: 'fitstar',
      summary: 'A daily wellness companion that turns steps, workouts, sleep and hydration into one calm, motivating picture — no guilt, no noise, just momentum.',
      tags: ['React', 'TypeScript', 'IndexedDB', 'PWA'],
      links: { live: '', repo: '' },
      caseStudy: {
        role: 'Product design & frontend engineering',
        timeline: '2027 · In development',
        challenge: 'Most fitness apps overwhelm people with dashboards and streak guilt. FitStar has to make progress feel encouraging at a glance, while still being useful during a workout and honest about rest days.',
        approach: [
          'Started with a single daily readiness ring that blends movement, sleep and recovery into one readable score.',
          'Designed fast logging flows — water, meals and workouts — that take two taps and never block the main screen.',
          'Built weekly trend bars and personal bests that celebrate consistency instead of punishing missed days.',
          'Kept the palette dark with lime energy and soft mint recovery tones so effort and rest feel equally valid.'
        ],
        outcome: 'When shipped, FitStar will be the fitness tracker for people who dislike fitness trackers: one glance in the morning, two taps after a workout, and a weekly story they actually want to read.',
        roadmap: [
          'Daily readiness ring and streaks',
          'Two-tap workout and water logging',
          'Weekly trend charts and personal bests',
          'Offline-first storage with local profiles'
        ],
        highlights: [
          { value: '1', label: 'Readiness score to rule the day' },
          { value: '2 taps', label: 'To log a workout' },
          { value: '7-day', label: 'Trend story' }
        ]
      }
    },

    {
      slug: 'sol',
      title: 'Sol',
      category: 'web',
      categoryLabel: 'Web Experience',
      kind: 'Single-page Planetary Experience',
      year: '2027',
      accent: '#ffb84d',
      status: 'development',
      shippedAt: null,
      stage: 'Motion study',
      progress: 54,
      urlLabel: 'sol.system',
      preview: 'sol',
      summary: 'A single-page journey through the solar system, where the planets orbit a living sun on the landing screen and each world opens into its own quiet story.',
      tags: ['HTML5', 'CSS', 'JavaScript', 'Web Animations'],
      links: { live: '', repo: '' },
      caseStudy: {
        role: 'Creative development & motion design',
        timeline: '2027 · In development',
        challenge: 'The brief is simple to say and hard to do well: put the solar system on one page and make it revolve. The motion has to feel believable, stay smooth on phones and still be readable by keyboard and screen-reader users.',
        approach: [
          'Composed the landing screen like a viewport into space — a glowing sun, concentric orbit tracks and planets scaled for character rather than textbook accuracy.',
          'Explored CSS orbit transforms alongside a canvas starfield, choosing the lightest path that holds 60fps on mid-range devices.',
          'Storyboarded planet detail states that open in place, so the experience stays single-page from first pixel to last fact.',
          'Added a motion toggle and static orbit map so the same story works for people who prefer reduced motion.'
        ],
        outcome: 'When shipped, Sol will be the project people leave open in a tab: one mesmerising landing screen, eight planets to explore and no page reloads.',
        roadmap: [
          'Animated heliocentric landing screen',
          'Planet focus cards with key facts',
          'Reduced-motion static orbit map',
          'Single-page routing between worlds'
        ],
        highlights: [
          { value: '8', label: 'Planets in orbit' },
          { value: '1 page', label: 'No reloads' },
          { value: '60fps', label: 'Motion target' }
        ]
      }
    },

    {
      slug: 'fundz',
      title: 'FundZ',
      category: 'fintech',
      categoryLabel: 'Fintech & Payments',
      kind: 'Instant Payments Fintech',
      year: '2027',
      accent: '#5b7cff',
      status: 'development',
      shippedAt: null,
      stage: 'Interface build',
      progress: 76,
      urlLabel: 'fundz.money',
      preview: 'fundz',
      summary: 'A speed-obsessed payments app for people and small businesses who believe moving money should feel as instant as sending a text message.',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
      links: { live: '', repo: '' },
      caseStudy: {
        role: 'Product design & frontend engineering',
        timeline: '2027 · In development',
        challenge: 'Payments only feel fast when every step between intent and confirmation disappears. FundZ needs to remove friction from transfers, make status unmistakable and handle the anxious seconds around a payment without adding noise.',
        approach: [
          'Designed the transfer ticket as the core object: recipient, amount, note and arrival time stay on one calm card from start to receipt.',
          'Made speed visible with live status states — sending, landed, receipt ready — each using motion and colour with restraint.',
          'Kept recent contacts, split requests and scheduled payments one swipe away from the home screen.',
          'Set a strict visual system: deep navy, electric periwinkle and plenty of whitespace so numbers stay the hero.'
        ],
        outcome: 'When shipped, FundZ will make a bank transfer feel like a consumer product: quick to start, obvious when it lands and satisfying enough to use again tomorrow.',
        roadmap: [
          'Instant transfer flow with live status',
          'Recent contacts and quick-send',
          'Payment receipts and request links',
          'Business dashboard shell'
        ],
        highlights: [
          { value: '<1s', label: 'Settlement feel target' },
          { value: '1 card', label: 'From amount to receipt' },
          { value: '0', label: 'Ambiguous states' }
        ]
      }
    },

    {
      slug: 'impulse',
      title: 'Impulse',
      category: 'logistics',
      categoryLabel: 'Logistics & Delivery',
      kind: 'Consumer Goods Delivery',
      year: '2027',
      accent: '#ffd23f',
      status: 'development',
      shippedAt: null,
      stage: 'Prototype',
      progress: 46,
      urlLabel: 'impulse.delivery',
      preview: 'impulse',
      summary: 'A hyper-local delivery service for consumer goods, designed around one promise: the thing you need is already moving toward you.',
      tags: ['React', 'Tailwind CSS', 'Map UI', 'PWA'],
      links: { live: '', repo: '' },
      caseStudy: {
        role: 'Brand concept, product design & frontend',
        timeline: '2027 · In development',
        challenge: 'Speed is easy to claim and hard to show. Impulse has to make a 15-minute delivery window feel trustworthy from the first screen — and give customers something useful to watch while they wait.',
        approach: [
          'Built the identity around high-visibility courier yellow, black type and a lightning-bolt “I” that works as an app icon and a rider jacket patch.',
          'Designed the home screen around a single address bar and quick “What do you need now?” categories instead of an endless product catalogue.',
          'Sketched a live order tracker with a simple route line, courier state and an honest ETA that updates as the basket is picked.',
          'Kept product tiles lightweight so browsing a neighbourhood store feels as fast as the delivery promise.'
        ],
        outcome: 'When shipped, Impulse will turn the wait into part of the product: clear pickup progress, a believable ETA and a storefront that gets out of the way.',
        roadmap: [
          'Neighbourhood store browse',
          'Basket and instant checkout',
          'Courier route and live ETA tracker',
          'Order handoff confirmation'
        ],
        highlights: [
          { value: '15 min', label: 'Delivery promise target' },
          { value: '1', label: 'Address-first home screen' },
          { value: 'Live', label: 'Courier progress states' }
        ]
      }
    },

    {
      slug: 'vanguardmobility',
      title: 'VanguardMobility',
      category: 'mobility',
      categoryLabel: 'Mobility & Transport',
      kind: 'Ride Booking & Event Fleet',
      year: '2027',
      accent: '#d8b169',
      status: 'development',
      shippedAt: null,
      stage: 'Design system',
      progress: 52,
      urlLabel: 'vanguardmobility.com',
      preview: 'vanguard',
      summary: 'A ride-booking platform for everyday movement, corporate travel and luxury events — one polished booking flow from a quick trip to a full convoy.',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Map UI'],
      links: { live: '', repo: '' },
      caseStudy: {
        role: 'UX strategy, identity & frontend engineering',
        timeline: '2027 · In development',
        challenge: 'VanguardMobility has to serve two very different customers on one platform: someone who needs a car in five minutes and an event planner coordinating a polished fleet for guests. The experience must feel effortless for both and premium without being cold.',
        approach: [
          'Built the visual language around midnight black, warm champagne gold and sharp editorial type — closer to a private members’ club than a taxi app.',
          'Designed the booking card around three intents — Ride now, Schedule and Event fleet — each revealing only the details it needs.',
          'Introduced tier cards for Vanguard, Executive and Convoy with clear capacity, dress code and event notes.',
          'Mapped a corporate account layer with cost centres and approvers as a future extension of the same interface.'
        ],
        outcome: 'When shipped, VanguardMobility will make booking a ride feel considered and booking a fleet feel simple — with an interface that carries the same poise from an airport run to a wedding convoy.',
        roadmap: [
          'On-demand booking and fare estimate',
          'Scheduled rides and reminders',
          'Corporate accounts with cost centres',
          'Event fleet requests and guest codes'
        ],
        highlights: [
          { value: '3', label: 'Booking intents, one flow' },
          { value: 'Convoy', label: 'Event fleet tier' },
          { value: '24/7', label: 'Corporate travel desk' }
        ]
      }
    },

    {
      slug: 'insider',
      title: 'Insider',
      category: 'media',
      categoryLabel: 'Media & Entertainment',
      kind: 'Celebrity News & Culture Blog',
      year: '2027',
      accent: '#ff4d7d',
      status: 'development',
      shippedAt: null,
      stage: 'Content architecture',
      progress: 42,
      urlLabel: 'insider.ng',
      preview: 'insider',
      summary: 'A fast, opinionated celebrity newsroom covering Nigerian stars and the culture they shape — built for readers who want the story first and the context right behind it.',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Headless CMS'],
      links: { live: '', repo: '' },
      caseStudy: {
        role: 'Editorial design & frontend engineering',
        timeline: '2027 · In development',
        challenge: 'Entertainment news moves in minutes and lives on phones. Insider needs a publishing system and frontend that let editors push a story instantly while readers can still tell news from rumour and find the threads behind the headline.',
        approach: [
          'Designed an editorial hierarchy with one lead story, a tight “Just in” ticker and clearly labelled News, Rumour and Review formats.',
          'Built the masthead and article template around big confident headlines, generous image crops and a shareable quote card.',
          'Planned a lightweight CMS model — story, people, tags, source notes — so editors can publish without touching layout.',
          'Kept the palette bold and glossy: ink black, warm paper and a hot pink accent reserved for breaking stories.'
        ],
        outcome: 'When shipped, Insider will read like a magazine and update like a wire service — giving Nigerian celebrity culture the energy, pace and point of view it deserves.',
        roadmap: [
          'Editorial homepage with lead story',
          'Just-in ticker and trending tags',
          'Article template with source notes',
          'Newsletter and share cards'
        ],
        highlights: [
          { value: '24/7', label: 'Rolling newsroom rhythm' },
          { value: '3', label: 'Formats: news, rumour, review' },
          { value: 'Mobile', label: 'First publishing flow' }
        ]
      }
    },

    {
      slug: 'vespera',
      title: 'Vespera Hotels & Resorts',
      category: 'hospitality',
      categoryLabel: 'Hospitality & Travel',
      kind: 'Luxury Hotels, Spas & Resorts',
      year: '2027',
      accent: '#e2c48d',
      status: 'development',
      shippedAt: null,
      stage: 'Art direction',
      progress: 38,
      urlLabel: 'vespera.resorts',
      preview: 'vespera',
      summary: 'An international collection of luxury spas, beachfront properties and flagship resorts — brought together by a slow, cinematic website that makes booking feel like the first moment of the holiday.',
      tags: ['React', 'Next.js', 'Tailwind CSS', 'Motion'],
      links: { live: '', repo: '' },
      caseStudy: {
        role: 'Art direction, UX & frontend engineering',
        timeline: '2027 · In development',
        challenge: 'Luxury is hurt by clutter. Vespera has to sell stays across very different properties — city spas, quiet beaches and landmark resorts — with one coherent voice, while keeping availability, suites and spa bookings easy to reach.',
        approach: [
          'Set the art direction around deep sea-glass green, soft sand and champagne gold, with a refined serif wordmark leading every screen.',
          'Composed the landing screen like a horizon: one full-bleed scene, a single line of copy and a booking bar waiting quietly at the edge.',
          'Designed property pages that lead with atmosphere first, then rooms, spa rituals, dining and destination notes in a calm sequence.',
          'Planned a booking bar that keeps destination, dates and guests in one place across every property.'
        ],
        outcome: 'When shipped, Vespera will feel like the calm before a trip — an unhurried, image-led experience that turns browsing into planning and planning into a reservation.',
        roadmap: [
          'Cinematic destination landing page',
          'Property and suite discovery',
          'Spa, dining and experience booking',
          'Multi-currency reservation bar'
        ],
        highlights: [
          { value: '3', label: 'Property types at launch' },
          { value: '1', label: 'Persistent booking bar' },
          { value: 'Slow', label: 'By design' }
        ]
      }
    }
  ];

  /* ── Shipping rules (shared by both pages) ─────────────────────────── */
  const DAY_MS = 24 * 60 * 60 * 1000;
  const WINDOW_MS = CONFIG.newlyShippedDays * DAY_MS;

  function shippedTime(project) {
    if (!project || project.status !== 'shipped' || !project.shippedAt) return null;
    const t = Date.parse(project.shippedAt);
    return Number.isFinite(t) ? t : null;
  }

  function shippedAgeMs(project, now = Date.now()) {
    const t = shippedTime(project);
    if (t === null) return null;
    return Math.max(0, now - t);
  }

  function isShipped(project) {
    return shippedTime(project) !== null;
  }

  function isNewlyShipped(project, now = Date.now()) {
    const age = shippedAgeMs(project, now);
    return age !== null && age < WINDOW_MS;
  }

  function isGraduated(project, now = Date.now()) {
    const age = shippedAgeMs(project, now);
    return age !== null && age >= WINDOW_MS;
  }

  function isInDevelopment(project) {
    return !isShipped(project);
  }

  /* "now", "1 minute ago", "30 minutes ago", "1 hour ago" … "6 days ago" */
  function timeAgo(shippedAt, now = Date.now()) {
    const t = typeof shippedAt === 'number' ? shippedAt : Date.parse(shippedAt);
    if (!Number.isFinite(t)) return '';
    const diff = Math.max(0, now - t);
    if (diff < 60 * 1000) return 'now';

    const minutes = Math.floor(diff / (60 * 1000));
    if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;

    const hours = Math.floor(diff / (60 * 60 * 1000));
    if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;

    const days = Math.floor(diff / DAY_MS);
    if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`;

    const weeks = Math.floor(days / 7);
    return `${weeks} week${weeks === 1 ? '' : 's'} ago`;
  }

  function shippedRepoFor(project) {
    return (project && project.links && project.links.repo) || CONFIG.repoUrl;
  }

  /* Everything that still lives in the lab: in development + newly shipped. */
  function getLabProjects(now = Date.now()) {
    return PROJECTS
      .map((project, index) => ({ project, index }))
      .filter(({ project }) => !isGraduated(project, now))
      .sort((a, b) => {
        const aShipped = isShipped(a.project);
        const bShipped = isShipped(b.project);
        if (aShipped !== bShipped) return aShipped ? -1 : 1;
        if (aShipped && bShipped) {
          return (shippedTime(b.project) || 0) - (shippedTime(a.project) || 0);
        }
        return a.index - b.index;
      })
      .map(({ project }) => project);
  }

  /* Shipped more than 7 days ago — these are injected into index.html. */
  function getGraduatedProjects(now = Date.now()) {
    return PROJECTS
      .filter(project => isGraduated(project, now))
      .sort((a, b) => (shippedTime(b) || 0) - (shippedTime(a) || 0));
  }

  function getPortfolioProjects(now = Date.now()) {
    return getGraduatedProjects(now);
  }

  function absoluteUrl(path) {
    try {
      return new URL(path, global.location.href).href;
    } catch (_) {
      return path;
    }
  }

  global.VIEWPORT = {
    CONFIG,
    PROJECTS,
    DAY_MS,
    WINDOW_MS,
    shippedTime,
    shippedAgeMs,
    shippedRepoFor,
    isShipped,
    isNewlyShipped,
    isGraduated,
    isInDevelopment,
    timeAgo,
    getLabProjects,
    getGraduatedProjects,
    getPortfolioProjects,
    absoluteUrl
  };
})(typeof window !== 'undefined' ? window : globalThis);
