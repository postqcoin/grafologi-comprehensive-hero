/* ============================================
   HERO REDESIGN — INTERACTIONS
   ============================================ */

// ---- Stat counter animation ----
const stats = document.querySelectorAll('.stat strong[data-count]');

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1400;
  const start = performance.now();

  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
    el.textContent = Math.round(target * eased) + suffix;
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(tick);
}

// Trigger when panel enters viewport
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        stats.forEach(animateCount);
        observer.disconnect();
      }
    });
  },
  { threshold: 0.3 }
);
const panel = document.querySelector('.panel-card');
if (panel) observer.observe(panel);

// ---- Module rail: active cycling ----
const modules = document.querySelectorAll('.module-rail .module');
let modIdx = 0;
let modInterval;

function setActiveMod(i) {
  modules.forEach((m) => m.classList.remove('active'));
  modules[i].classList.add('active');
}

if (modules.length) {
  setActiveMod(0);
  modules.forEach((m, i) => {
    m.addEventListener('mouseenter', () => {
      clearInterval(modInterval);
      setActiveMod(i);
    });
    m.addEventListener('mouseleave', () => {
      modIdx = i;
      startCycle();
    });
  });

  function startCycle() {
    modInterval = setInterval(() => {
      modIdx = (modIdx + 1) % modules.length;
      setActiveMod(modIdx);
    }, 2500);
  }
  startCycle();
}

// ---- Tilt effect on panel ----
const panelCard = document.querySelector('.panel-card');
const heroPanel = document.querySelector('.hero-panel');

if (panelCard && heroPanel && window.matchMedia('(pointer: fine)').matches) {
  heroPanel.addEventListener('mousemove', (e) => {
    const rect = heroPanel.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    panelCard.style.transform = `rotateY(${x * 6}deg) rotateX(${-y * 4}deg) translateY(-2px)`;
  });
  heroPanel.addEventListener('mouseleave', () => {
    panelCard.style.transform = '';
  });
}

// ---- Nav scroll fade ----
const nav = document.querySelector('.nav');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const s = window.scrollY;
  if (s > 20) {
    nav.style.background = 'rgba(12,10,9,0.85)';
    nav.style.backdropFilter = 'blur(12px)';
    nav.style.borderBottom = '1px solid rgba(245,245,244,0.05)';
  } else {
    nav.style.background = '';
    nav.style.backdropFilter = '';
    nav.style.borderBottom = '';
  }
  lastScroll = s;
}, { passive: true });
