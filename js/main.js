/**
 * main.js
 * Application entry point — orchestrates all modules.
 */

import { SITE_CONFIG, HERO_DATA, ABOUT_DATA, SKILLS_DATA, TIMELINE_DATA, GALLERY_DATA, CONTACT_DATA, NAV_LINKS } from '../data/site-data.js';
import { initTheme } from './theme.js';
import { initCursor } from './cursor.js';
import { initParticles } from './particles.js';
import { initTyping } from './typing.js';
import { initNavbar, initBackToTop } from './navbar.js';
import { initScrollProgress, initSmoothScroll, initHeroParallax, initStatCounters, initSkillBars } from './scroll-effects.js';
import { initRevealAnimations, initParallax, initMagneticHover } from './animations.js';
import { fetchProjects } from './project-store.js';
import { renderProjects } from './projects.js';
import { initAdmin } from './admin.js';
import { $, $$, animateCounter, initLazyImages, getSocialIcon, copyToClipboard, showToast, createElement } from './utils.js';

/**
 * Loading screen with progress animation
 */
function initLoader() {
  const loader = $('.loader');
  const progressBar = $('.loader__progress-bar');
  const duration = SITE_CONFIG.loaderDuration;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min((elapsed / duration) * 100, 100);
    if (progressBar) progressBar.style.width = `${progress}%`;

    if (elapsed < duration) {
      requestAnimationFrame(update);
    } else {
      loader?.classList.add('is-hidden');
      document.body.classList.remove('is-loading');
      document.dispatchEvent(new CustomEvent('loader:complete'));
    }
  }

  requestAnimationFrame(update);
}

/**
 * Render navigation links in navbar and footer
 */
function renderNavigation() {
  const navMenu = $('.navbar__nav');
  if (navMenu) {
    navMenu.innerHTML = NAV_LINKS.map(
      (link) =>
        `<a href="${link.href}" class="navbar__link" data-section="${link.href.slice(1)}">${link.label}</a>`
    ).join('');
  }

  const footerNav = $('#footer-nav');
  if (footerNav) {
    footerNav.innerHTML = NAV_LINKS.map(
      (link) =>
        `<a href="${link.href}" class="footer__link" data-section="${link.href.slice(1)}">${link.label}</a>`
    ).join('');
  }
}

/**
 * Render footer social links
 */
function renderFooterSocial() {
  const container = $('#footer-social');
  if (!container) return;
  container.innerHTML = HERO_DATA.social
    .map(
      (s) =>
        `<a href="${s.href}" class="social-link" aria-label="${s.label}" target="_blank" rel="noopener">${getSocialIcon(s.icon)}</a>`
    )
    .join('');
}

/**
 * Render hero social links
 */
function renderHeroSocial() {
  const container = $('#hero-social');
  if (!container) return;
  container.innerHTML = HERO_DATA.social
    .map(
      (s) =>
        `<a href="${s.href}" class="social-link" aria-label="${s.label}" target="_blank" rel="noopener">${getSocialIcon(s.icon)}</a>`
    )
    .join('');
}

/**
 * Render about section stats and journey
 */
function renderAbout() {
  const statsContainer = $('#about-stats');
  if (statsContainer) {
    statsContainer.innerHTML = ABOUT_DATA.stats
      .map(
        (stat, i) => `
      <div class="stat-card glass-card reveal stagger-${i + 1}">
        <div class="stat-card__value" data-count="${stat.value}" data-suffix="${stat.suffix}">0</div>
        <div class="stat-card__label">${stat.label}</div>
      </div>
    `
      )
      .join('');
  }

  const journeyContainer = $('#about-journey');
  if (journeyContainer) {
    journeyContainer.innerHTML = ABOUT_DATA.journey
      .map(
        (item, i) => `
      <div class="journey-item glass-card reveal stagger-${i + 1}">
        <span class="journey-item__year">${item.year}</span>
        <div>
          <div class="journey-item__title">${item.title}</div>
          <div class="journey-item__desc">${item.desc}</div>
        </div>
      </div>
    `
      )
      .join('');
  }
}

/**
 * Render skills section
 */
function renderSkills() {
  const container = $('#skills-grid');
  if (!container) return;

  container.innerHTML = SKILLS_DATA.categories
    .map(
      (cat, i) => `
    <div class="skill-category glass-card reveal stagger-${Math.min(i + 1, 6)}">
      <div class="skill-category__icon">${cat.icon}</div>
      <h3 class="skill-category__title">${cat.title}</h3>
      ${cat.skills
        .map(
          (skill) => `
        <div class="skill-bar">
          <div class="skill-bar__header">
            <span class="skill-bar__name">${skill.name}</span>
            <span class="skill-bar__percent">${skill.level}%</span>
          </div>
          <div class="skill-bar__track">
            <div class="skill-bar__fill" data-level="${skill.level}"></div>
          </div>
        </div>
      `
        )
        .join('')}
    </div>
  `
    )
    .join('');
}

/**
 * Render timeline section
 */
function renderTimeline() {
  const container = $('#timeline-list');
  if (!container) return;

  container.innerHTML = TIMELINE_DATA.items
    .map(
      (item, i) => `
    <div class="timeline-item glass-card reveal stagger-${Math.min(i + 1, 6)}">
      <div class="timeline-item__date">${item.date}</div>
      <h3 class="timeline-item__title">${item.title}</h3>
      <p class="timeline-item__desc">${item.desc}</p>
    </div>
  `
    )
    .join('');
}

/**
 * Render gallery with filters
 */
function renderGallery() {
  const filtersContainer = $('#gallery-filters');
  const gridContainer = $('#gallery-grid');
  if (!filtersContainer || !gridContainer) return;

  filtersContainer.innerHTML = GALLERY_DATA.filters
    .map((f) => {
      const label = f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1);
      return `<button class="filter-btn${f === 'all' ? ' is-active' : ''}" data-filter="${f}">${label}</button>`;
    })
    .join('');

  gridContainer.innerHTML = GALLERY_DATA.items
    .map(
      (item) => `
    <div class="gallery-item reveal" data-category="${item.category}" data-id="${item.id}">
      <img data-src="${item.image}" alt="${item.title}" loading="lazy" />
      <div class="gallery-item__caption">
        <span>${item.title}</span>
      </div>
    </div>
  `
    )
    .join('');

  initGalleryFilters();
  initLightbox();
}

function initGalleryFilters() {
  const buttons = $$('.filter-btn');
  const items = $$('.gallery-item');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const filter = btn.dataset.filter;

      items.forEach((item) => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.style.display = show ? '' : 'none';
        if (show) {
          item.style.animation = 'fadeInUp 0.5s var(--ease-out-expo) forwards';
        }
      });
    });
  });
}

function closeLightbox(lightbox) {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function initLightbox() {
  let lightbox = $('.lightbox');
  if (!lightbox) {
    lightbox = createElement(
      '<div class="lightbox" aria-hidden="true"><button class="lightbox__close" aria-label="Close">&times;</button><div class="lightbox__content"></div></div>'
    );
    document.body.appendChild(lightbox);
  }

  const content = $('.lightbox__content', lightbox);
  const closeBtn = $('.lightbox__close', lightbox);

  $$('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const img = $('img', item);
      if (!img) return;
      if (!img.src && img.dataset.src) img.src = img.dataset.src;
      content.innerHTML = `<img src="${img.dataset.src || img.src}" alt="${img.alt}" />`;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  closeBtn?.addEventListener('click', () => closeLightbox(lightbox));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox(lightbox);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox(lightbox);
    }
  });
}

/**
 * Contact form and copy email
 */
function initContact() {
  const emailBtn = $('#copy-email');
  if (emailBtn) {
    emailBtn.addEventListener('click', async () => {
      const success = await copyToClipboard(SITE_CONFIG.email);
      if (success) showToast('Email copied to clipboard!');
    });
  }

  const form = $('#contact-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name?.value?.trim();
    const email = form.email?.value?.trim();
    const message = form.message?.value?.trim();

    if (!name || !email || !message) {
      showToast('Please fill in all fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address.');
      return;
    }

    showToast('Message sent! (Demo — connect Formspree or your API)');
    form.reset();
  });

  const socialContainer = $('#contact-social');
  if (socialContainer) {
    socialContainer.innerHTML = CONTACT_DATA.social
      .map(
        (s) =>
          `<a href="${s.href}" class="social-link" aria-label="${s.label}" target="_blank" rel="noopener">${getSocialIcon(s.icon)}</a>`
      )
      .join('');
  }
}

/**
 * Populate static text from config
 */
function populateContent() {
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && text) el.textContent = text;
  };

  setText('site-name', SITE_CONFIG.name);
  setText('hero-name', SITE_CONFIG.name);
  setText('hero-tagline', SITE_CONFIG.tagline);
  setText('hero-title', SITE_CONFIG.title);
  setText('about-intro', ABOUT_DATA.intro);
  setText('about-bio', ABOUT_DATA.bio);
  setText('about-education', ABOUT_DATA.education);
  setText('about-goals', ABOUT_DATA.goals);
  setText('about-experience', ABOUT_DATA.experience);
  setText('footer-name', SITE_CONFIG.name);
  setText('footer-copyright', `© ${SITE_CONFIG.copyrightYear} ${SITE_CONFIG.name}. All rights reserved.`);
  setText('contact-email-text', SITE_CONFIG.email);
  setText('contact-subtext', CONTACT_DATA.subtext);

  document.title = `${SITE_CONFIG.name} | Portfolio`;

  const workCta = $('.hero__cta .btn-primary');
  const contactCta = $('.hero__cta .btn-outline');
  if (workCta) {
    workCta.href = HERO_DATA.cta.work.href;
    workCta.textContent = HERO_DATA.cta.work.label;
  }
  if (contactCta) {
    contactCta.href = HERO_DATA.cta.contact.href;
    contactCta.textContent = HERO_DATA.cta.contact.label;
  }

  const profileImg = $('#profile-image');
  if (profileImg) {
    profileImg.src = HERO_DATA.profileImage;
    profileImg.alt = SITE_CONFIG.name;
  }
}

/**
 * Initialize floating hero elements
 */
function initHeroFloats() {
  const container = $('.hero__floats');
  if (!container) return;

  const labels = ['ESP32', 'AI/ML', 'LoRa', 'ROS', 'CNN', 'GPIO', 'Raspberry Pi'];
  labels.forEach((label, i) => {
    const el = createElement(`<span class="float-element">${label}</span>`);
    el.style.top = `${15 + (i * 11) % 70}%`;
    el.style.left = `${5 + (i * 17) % 85}%`;
    el.style.animationDelay = `${i * 0.7}s`;
    container.appendChild(el);
  });
}

/**
 * Main init
 */
function init() {
  document.body.classList.add('is-loading');
  populateContent();
  renderNavigation();
  renderHeroSocial();
  renderFooterSocial();
  renderAbout();
  renderSkills();
  renderTimeline();
  renderGallery();
  initContact();
  initAdmin();
  initHeroFloats();

  initTheme();
  initLoader();
  initNavbar();
  initBackToTop();
  initScrollProgress();
  initSmoothScroll();
  initHeroParallax();
  initSkillBars();

  initStatCounters((el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    animateCounter(el, target, 2000, suffix);
  });

  document.addEventListener('loader:complete', async () => {
    await fetchProjects();
    await renderProjects();
    initCursor();
    initParticles();
    initTyping(HERO_DATA.roles);
    initRevealAnimations();
    initParallax();
    initMagneticHover();
    initLazyImages();
  });
}

document.addEventListener('DOMContentLoaded', init);
