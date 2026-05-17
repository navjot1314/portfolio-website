/**
 * navbar.js
 * Navbar scroll behavior, mobile menu, active section highlighting.
 */

import { $, $$, throttle, scrollToElement } from './utils.js';

/**
 * Initialize navbar functionality
 */
export function initNavbar() {
  const navbar = $('.navbar');
  const navToggle = $('.nav-toggle');
  const navMenu = $('.navbar__nav');

  const onScroll = throttle(() => {
    navbar?.classList.toggle('is-scrolled', window.scrollY > 50);
    updateActiveSection();
    updateBackToTop();
  }, 50);

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  navToggle?.addEventListener('click', () => {
    const isOpen = navToggle.classList.toggle('is-open');
    navMenu?.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Event delegation — works for dynamically rendered nav/footer links
  document.addEventListener('click', (e) => {
    const link = e.target.closest('.navbar__link, .footer__link');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href?.startsWith('#')) return;

    e.preventDefault();
    scrollToElement(href, 80);
    navToggle?.classList.remove('is-open');
    navMenu?.classList.remove('is-open');
    navToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
}

/**
 * Highlight active nav link based on scroll position
 */
function updateActiveSection() {
  const sections = $$('section[id]');
  const scrollPos = window.scrollY + 120;

  let current = 'hero';
  sections.forEach((section) => {
    if (section.offsetTop <= scrollPos) {
      current = section.id;
    }
  });

  $$('.navbar__link').forEach((link) => {
    const section = link.getAttribute('data-section') || link.getAttribute('href')?.slice(1);
    link.classList.toggle('is-active', section === current);
  });
}

function updateBackToTop() {
  $('.back-to-top')?.classList.toggle('is-visible', window.scrollY > 600);
}

/**
 * Initialize back to top click
 */
export function initBackToTop() {
  $('.back-to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
