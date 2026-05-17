/**
 * scroll-effects.js
 * Scroll progress, smooth inertia feel, section effects.
 */

import { $, throttle } from './utils.js';

/**
 * Initialize scroll progress indicator
 */
export function initScrollProgress() {
  const bar = $('.scroll-progress');
  if (!bar) return;

  const update = throttle(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${progress}%`;
  }, 16);

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/**
 * Smooth scroll enhancement with easing on anchor clicks
 */
export function initSmoothScroll() {
  document.documentElement.style.scrollBehavior = 'smooth';
}

/**
 * Parallax for hero visual on scroll
 */
export function initHeroParallax() {
  const visual = $('.hero__visual');
  if (!visual) return;

  const onScroll = throttle(() => {
    const scrollY = window.scrollY;
    const heroHeight = $('.hero')?.offsetHeight || window.innerHeight;
    if (scrollY < heroHeight) {
      visual.style.transform = `translateY(${scrollY * 0.15}px)`;
      visual.style.opacity = `${1 - scrollY / heroHeight * 0.5}`;
    }
  }, 16);

  window.addEventListener('scroll', onScroll, { passive: true });
}

/**
 * Initialize stat counters when visible
 */
export function initStatCounters(onVisible) {
  const stats = document.querySelectorAll('[data-count]');
  if (!stats.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          onVisible(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  stats.forEach((stat) => observer.observe(stat));
}

/**
 * Skill bar animation on scroll into view
 */
export function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar__fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const level = fill.dataset.level;
          fill.style.width = `${level}%`;
          observer.unobserve(fill);
        }
      });
    },
    { threshold: 0.3 }
  );

  bars.forEach((bar) => observer.observe(bar));
}
