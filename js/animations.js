/**
 * animations.js
 * Reusable animation engine and scroll reveal helpers.
 */

import { $$, isInViewport, prefersReducedMotion } from './utils.js';

/** Animation configuration */
export const ANIMATION_CONFIG = {
  revealThreshold: 0.15,
  revealRootMargin: '0px 0px -60px 0px',
  staggerDelay: 100,
};

let revealObserver = null;

const REVEAL_SELECTOR = '.reveal, .reveal-left, .reveal-right, .reveal-scale';

/**
 * Initialize IntersectionObserver for reveal animations
 */
export function initRevealAnimations() {
  const elements = $$(REVEAL_SELECTOR);

  if (prefersReducedMotion()) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver?.unobserve(entry.target);
          }
        });
      },
      {
        threshold: ANIMATION_CONFIG.revealThreshold,
        rootMargin: ANIMATION_CONFIG.revealRootMargin,
      }
    );
  }

  elements.forEach((el) => {
    if (el.classList.contains('is-visible')) return;

    // Already on screen (e.g. hero) — show immediately
    if (isInViewport(el, 0.05)) {
      el.classList.add('is-visible');
      return;
    }

    revealObserver.observe(el);
  });
}

/**
 * Re-scan DOM for new reveal elements (after dynamic render)
 */
export function refreshRevealAnimations() {
  initRevealAnimations();
}

/**
 * Stagger reveal children within a container
 */
export function staggerReveal(container, childSelector = '.reveal') {
  const children = $$(childSelector, container);
  children.forEach((child, index) => {
    child.style.transitionDelay = `${index * (ANIMATION_CONFIG.staggerDelay / 1000)}s`;
    revealObserver?.observe(child);
  });
}

/**
 * Parallax effect on scroll for elements with data-parallax
 */
export function initParallax() {
  if (prefersReducedMotion()) return;

  const parallaxElements = $$('[data-parallax]');
  if (!parallaxElements.length) return;

  function updateParallax() {
    parallaxElements.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.5;
      const rect = el.getBoundingClientRect();
      const offset = (rect.top - window.innerHeight / 2) * speed * 0.08;
      el.style.transform = `translateY(${offset}px)`;
    });
  }

  window.addEventListener('scroll', updateParallax, { passive: true });
  updateParallax();
}

/**
 * Magnetic hover on primary CTAs
 */
export function initMagneticHover(selector = '.btn-primary, .navbar__logo', strength = 0.25) {
  if (prefersReducedMotion()) return;

  $$(selector).forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

/**
 * Run callback when loader finishes
 */
export function onLoaderComplete(callback) {
  document.addEventListener('loader:complete', callback, { once: true });
}
