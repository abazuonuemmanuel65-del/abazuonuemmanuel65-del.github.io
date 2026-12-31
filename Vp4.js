// 1. Side Projects Data
const projects = [
{
  title: "PulseBoard UI",
  description: "A modular React analytics dashboard featuring live state filtering, keyboard shortcuts, and responsive chart cards.",
  tags: ["React", "TypeScript", "Tailwind"],
  category: "react",
  repoUrl: "https://github.com",
  liveUrl: "#"
},
{
  title: "FrameKit Primitives",
  description: "Accessible headless UI components—modals, command palettes, and drawers—built from scratch with focus trapping.",
  tags: ["React", "Accessibility", "CSS"],
  category: "ui",
  repoUrl: "https://github.com",
  liveUrl: "#"
},
{
  title: "GridLab Playground",
  description: "Interactive CSS Grid and Flexbox visual inspector that exports clean Tailwind utility classes in real time.",
  tags: ["React", "Tailwind", "DevTool"],
  category: "ui",
  repoUrl: "https://github.com",
  liveUrl: "#"
}];

const projectsGrid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const viewportSizeEl = document.getElementById("viewport-size");
const themeToggleBtn = document.getElementById("theme-toggle");
const iconSun = document.getElementById("icon-sun");
const iconMoon = document.getElementById("icon-moon");
const htmlEl = document.documentElement;

// 2. Light / Dark Mode Toggle with Sun & Moon Icons
function applyTheme(theme) {
  if (theme === "dark") {
    htmlEl.classList.add("dark");
    if (iconSun) iconSun.classList.remove("hidden");
    if (iconMoon) iconMoon.classList.add("hidden");
  } else {
    htmlEl.classList.remove("dark");
    if (iconSun) iconSun.classList.add("hidden");
    if (iconMoon) iconMoon.classList.remove("hidden");
  }
  localStorage.setItem("viewport-theme", theme);
}

const savedTheme = localStorage.getItem("viewport-theme") || "dark";
applyTheme(savedTheme);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const nextTheme = htmlEl.classList.contains("dark") ? "light" : "dark";
    applyTheme(nextTheme);
  });
}

// 3. Mobile Navigation Drawer Toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileDrawer = document.getElementById("mobile-drawer");
const menuIconOpen = document.getElementById("menu-icon-open");
const menuIconClose = document.getElementById("menu-icon-close");

function toggleMobileDrawer(forceClose = false) {
  if (!mobileDrawer) return;
  const isClosed = mobileDrawer.classList.contains("hidden");
  if (forceClose || !isClosed) {
    mobileDrawer.classList.add("hidden");
    if (menuIconOpen) menuIconOpen.classList.remove("hidden");
    if (menuIconClose) menuIconClose.classList.add("hidden");
  } else {
    mobileDrawer.classList.remove("hidden");
    if (menuIconOpen) menuIconOpen.classList.add("hidden");
    if (menuIconClose) menuIconClose.classList.remove("hidden");
  }
}

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener("click", () => toggleMobileDrawer());
}

document.querySelectorAll(".mobile-nav-link").forEach((link) => {
  link.addEventListener("click", () => toggleMobileDrawer(true));
});

// 4. Staggered Scroll-Reveal Observer (Whole Page)
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  }
);

function observeRevealElements(container = document) {
  container.querySelectorAll(".reveal-item").forEach((el) => {
    revealObserver.observe(el);
  });
}

// 5. Interactive Cursor Spotlight Glow on Cards
function attachSpotlightListeners(container = document) {
  container.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });
}

// 6. Render Project Cards with Stagger Delay & Spotlight
function renderProjects(filter = "all") {
  if (!projectsGrid) return;
  
  const filtered = filter === "all" ?
    projects :
    projects.filter((project) => project.category === filter);
  
  projectsGrid.innerHTML = filtered
    .map(
      (project, index) => `
      <article
        class="reveal-item spotlight-card project-card flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121215] p-6 shadow-sm hover:border-sky-500/60 dark:hover:border-zinc-600"
        style="--stagger-delay: ${index * 80}ms;"
      >
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <h3 class="text-lg font-semibold text-zinc-900 dark:text-zinc-100">${project.title}</h3>
            <div class="flex items-center gap-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <a href="${project.repoUrl}" target="_blank" rel="noreferrer" class="hover:text-sky-500">Code</a>
              ${project.liveUrl !== "#" ? `<a href="${project.liveUrl}" target="_blank" rel="noreferrer" class="hover:text-sky-500">Live ↗</a>` : ""}
            </div>
          </div>
          <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">${project.description}</p>
        </div>

        <div class="mt-6 flex flex-wrap gap-2">
          ${project.tags
            .map(
              (tag) =>
                `<span class="rounded-md bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800">${tag}</span>`
            )
            .join("")}
        </div>
      </article>
    `
    )
    .join("");
  
  observeRevealElements(projectsGrid);
  attachSpotlightListeners(projectsGrid);
}

// 7. Category Filtering
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("border-sky-500/50", "bg-sky-500/10", "text-sky-600", "dark:text-sky-400");
      b.classList.add("border-zinc-200", "dark:border-zinc-800", "bg-white", "dark:bg-[#121215]", "text-zinc-600", "dark:text-zinc-400");
    });
    
    btn.classList.remove("border-zinc-200", "dark:border-zinc-800", "bg-white", "dark:bg-[#121215]", "text-zinc-600", "dark:text-zinc-400");
    btn.classList.add("border-sky-500/50", "bg-sky-500/10", "text-sky-600", "dark:text-sky-400");
    
    renderProjects(btn.dataset.filter);
  });
});

// 8. Active Scroll-Spy Navbar Highlight
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const scrollSpyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active-nav", link.dataset.nav === id);
        });
      }
    });
  },
  {
    rootMargin: "-35% 0px -55% 0px"
  }
);

sections.forEach((section) => scrollSpyObserver.observe(section));

// 9. Live Viewport Telemetry
function updateViewportTelemetry() {
  if (viewportSizeEl) {
    viewportSizeEl.textContent = `${window.innerWidth} × ${window.innerHeight}px`;
  }
}

window.addEventListener("resize", updateViewportTelemetry);
updateViewportTelemetry();

// 10. Contact Dashboard: Live Clock
const localClockEl = document.getElementById("local-clock");

function updateClock() {
  if (localClockEl) {
    const now = new Date();
    localClockEl.textContent = now.toLocaleTimeString([], {
      timeZone: "Africa/Lagos",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }
}
setInterval(updateClock, 1000);
updateClock();

// 11. Contact Dashboard: Quick-Copy Buttons
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const textToCopy = btn.dataset.copy;
    await navigator.clipboard.writeText(textToCopy);
    const original = btn.textContent;
    btn.textContent = "Copied ✓";
    btn.classList.add("text-emerald-500", "border-emerald-500");
    setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove("text-emerald-500", "border-emerald-500");
    }, 1800);
  });
});

// 12. Contact Dashboard: Topic Pills & Message Dispatcher
let selectedTopic = "Side Project Collab";
const topicPills = document.querySelectorAll(".topic-pill");

topicPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    topicPills.forEach((p) => {
      p.classList.remove("border-sky-500/50", "bg-sky-500/10", "text-sky-600", "dark:text-sky-400");
      p.classList.add("border-zinc-200", "dark:border-zinc-800", "bg-zinc-50", "dark:bg-zinc-900", "text-zinc-600", "dark:text-zinc-400");
    });
    pill.classList.remove("border-zinc-200", "dark:border-zinc-800", "bg-zinc-50", "dark:bg-zinc-900", "text-zinc-600", "dark:text-zinc-400");
    pill.classList.add("border-sky-500/50", "bg-sky-500/10", "text-sky-600", "dark:text-sky-400");
    selectedTopic = pill.dataset.topic;
  });
});

const dispatchBtn = document.getElementById("dispatch-btn");
const formFeedback = document.getElementById("form-feedback");

if (dispatchBtn) {
  dispatchBtn.addEventListener("click", () => {
    const nameInput = document.getElementById("sender-name");
    const emailInput = document.getElementById("sender-email");
    const messageInput = document.getElementById("sender-message");
    
    const name = nameInput.value.trim() || "Visitor";
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    
    if (!message) {
      messageInput.focus();
      return;
    }
    
    if (formFeedback) {
      formFeedback.classList.remove("opacity-0");
    }
    
    const subject = encodeURIComponent(`[Viewport // ${selectedTopic}] from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\nTopic: ${selectedTopic}\n\n${message}`);
    window.location.href = `mailto:hello@acesviewport.dev?subject=${subject}&body=${body}`;
    
    setTimeout(() => {
      if (formFeedback) {
        formFeedback.classList.add("opacity-0");
      }
      nameInput.value = "";
      emailInput.value = "";
      messageInput.value = "";
    }, 3500);
  });
}

// 13. Initialize Page Animations, Spotlight & Cards
observeRevealElements();
attachSpotlightListeners();
renderProjects();