// ── Reveal on scroll ──────────────────────────────────────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('is-visible'), Number(delay));
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// ── Count-up numbers in hero ──────────────────────────────────
function countUp(el, target, duration = 1800) {
  const start = performance.now();
  const isYear = target > 1000;

  const tick = (now) => {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    const val = Math.round(ease * target);
    el.textContent = isYear ? val : val.toLocaleString('es-CL');
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.querySelectorAll('[data-target]').forEach((el) => {
          countUp(el, Number(el.dataset.target));
        });
        statsObserver.disconnect();
      }
    });
  },
  { threshold: 0.5 }
);
const statRow = document.querySelector('.hero__stat-row');
if (statRow) statsObserver.observe(statRow);

// ── Animate bar fills on scroll ───────────────────────────────
const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.barrier-bar-fill').forEach((bar) => {
          bar.style.width = bar.dataset.width + '%';
        });
        barObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);
document.querySelectorAll('.barrier-card').forEach((card) => barObserver.observe(card));

// ── Reduced motion ────────────────────────────────────────────
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
}
