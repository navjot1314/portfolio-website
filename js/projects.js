/**
 * projects.js
 * Dynamic project cards, tilt effects, and detail modals.
 */

import { $, $$, createElement, prefersReducedMotion, escapeHtml } from './utils.js';
import { getProjects, getProjectById } from './project-store.js';
import { isAdminMode } from './admin-state.js';

/**
 * Render all project cards into grid
 */
export async function renderProjects(containerSelector = '#projects-grid') {
  const container = $(containerSelector);
  if (!container) return;

  const projects = getProjects();
  const isAdmin = isAdminMode();

  container.innerHTML = projects
    .map((project, index) => createProjectCardHTML(project, index, isAdmin))
    .join('');

  initProjectCardEffects();
  initProjectModals();
  refreshRevealOnCards();
}

function refreshRevealOnCards() {
  $$('#projects-grid .reveal').forEach((el) => {
    if (!el.classList.contains('is-visible')) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
      );
      observer.observe(el);
    }
  });
}

/**
 * Generate project card HTML
 */
function createProjectCardHTML(project, index, isAdmin) {
  const stagger = Math.min(index + 1, 6);
  const title = escapeHtml(project.title);
  const desc = escapeHtml(project.shortDescription);
  const demoBtn = project.links?.demo
    ? `<a href="${escapeHtml(project.links.demo)}" class="btn btn-ghost btn-sm" target="_blank" rel="noopener">Live Demo</a>`
    : '';
  const githubBtn = project.links?.github
    ? `<a href="${escapeHtml(project.links.github)}" class="btn btn-ghost btn-sm" target="_blank" rel="noopener">GitHub</a>`
    : '';
  const adminBar = isAdmin
    ? `<div class="project-card__admin">
        <button type="button" class="btn btn-ghost btn-sm" data-admin-edit="${escapeHtml(project.id)}">Edit</button>
        <button type="button" class="btn btn-ghost btn-sm" data-admin-delete="${escapeHtml(project.id)}">Delete</button>
      </div>`
    : '';

  return `
    <article class="project-card glass-card reveal stagger-${stagger}" data-project-id="${escapeHtml(project.id)}">
      ${adminBar}
      <div class="project-card__media">
        <img data-src="${escapeHtml(project.image)}" alt="${title}" loading="lazy" />
        <div class="project-card__overlay"></div>
      </div>
      <div class="project-card__body">
        <h3 class="project-card__title">${title}</h3>
        <p class="project-card__desc">${desc}</p>
        <div class="project-card__tags">
          ${(project.technologies || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="project-card__actions">
          ${demoBtn}
          ${githubBtn}
          <button type="button" class="btn btn-primary btn-sm" data-modal-open="${escapeHtml(project.id)}">Details</button>
        </div>
      </div>
    </article>
  `;
}

function initProjectCardEffects() {
  if (prefersReducedMotion()) return;

  $$('.project-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

function initProjectModals() {
  let overlay = $('.modal-overlay');
  if (!overlay) {
    overlay = createElement('<div class="modal-overlay" aria-hidden="true"></div>');
    document.body.appendChild(overlay);
  }

  if (!overlay.dataset.bound) {
    overlay.dataset.bound = 'true';

    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-admin-edit], [data-admin-delete]')) return;
      const btn = e.target.closest('[data-modal-open]');
      if (!btn) return;
      const project = getProjectById(btn.dataset.modalOpen);
      if (project) openModal(overlay, project);
    });

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal(overlay);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
        closeModal(overlay);
      }
    });
  }
}

function openModal(overlay, project) {
  const title = escapeHtml(project.title);
  overlay.innerHTML = `
    <div class="modal" role="dialog" aria-labelledby="modal-title">
      <button class="modal__close" aria-label="Close modal">&times;</button>
      <img src="${escapeHtml(project.image)}" alt="${title}" style="width:100%;border-radius:12px;margin-bottom:1.5rem;aspect-ratio:16/9;object-fit:cover" />
      <h2 id="modal-title" class="section-title" style="text-align:left;font-size:1.75rem;margin-bottom:0.5rem">${title}</h2>
      <p style="color:var(--text-muted);font-family:var(--font-mono);font-size:0.75rem;margin-bottom:1rem">${escapeHtml(project.year)} · ${escapeHtml(project.category)}</p>
      <p style="color:var(--text-secondary);line-height:1.8;margin-bottom:1.5rem">${escapeHtml(project.fullDescription)}</p>
      <h4 style="font-family:var(--font-display);margin-bottom:0.75rem;color:var(--accent-cyan)">Highlights</h4>
      <ul style="margin-bottom:1.5rem;padding-left:1.25rem;color:var(--text-secondary)">
        ${(project.highlights || []).map((h) => `<li style="margin-bottom:0.5rem">${escapeHtml(h)}</li>`).join('')}
      </ul>
      <div class="project-card__tags" style="margin-bottom:1.5rem">
        ${(project.technologies || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
      </div>
      <div style="display:flex;gap:0.75rem;flex-wrap:wrap">
        ${project.links?.demo ? `<a href="${escapeHtml(project.links.demo)}" class="btn btn-primary btn-sm" target="_blank" rel="noopener">Live Demo</a>` : ''}
        ${project.links?.github ? `<a href="${escapeHtml(project.links.github)}" class="btn btn-outline btn-sm" target="_blank" rel="noopener">GitHub</a>` : ''}
      </div>
    </div>
  `;

  overlay.classList.add('is-open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  $('.modal__close', overlay)?.addEventListener('click', () => closeModal(overlay));
}

function closeModal(overlay) {
  overlay.classList.remove('is-open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
