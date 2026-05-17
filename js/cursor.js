/**
 * cursor.js
 * Custom animated cursor with hover states (event delegation).
 */

import { $, prefersReducedMotion } from './utils.js';

let cursor, follower;
let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;
let rafId = null;

const HOVER_SELECTOR =
  'a, button, .btn, .project-card, .gallery-item, .social-link, input, textarea, .filter-btn, .contact__email, .modal__close';

/**
 * Initialize custom cursor
 */
export function initCursor() {
  if (prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) {
    document.body.style.cursor = 'auto';
    return;
  }

  cursor = $('.cursor');
  follower = $('.cursor-follower');
  if (!cursor || !follower) return;

  document.addEventListener('mousemove', onMouseMove);
  document.addEventListener('mousedown', () => cursor?.classList.add('is-click'));
  document.addEventListener('mouseup', () => cursor?.classList.remove('is-click'));

  document.addEventListener('mouseover', (e) => {
    cursor.style.opacity = '1';
    follower.style.opacity = '';
    setHover(Boolean(e.target.closest(HOVER_SELECTOR)));
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target === document.documentElement || !document.documentElement.contains(e.relatedTarget)) {
      cursor.style.opacity = '0';
      follower.style.opacity = '0';
    }
  });

  animateFollower();
}

function onMouseMove(e) {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursor) {
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
  }
}

function animateFollower() {
  followerX += (mouseX - followerX) * 0.15;
  followerY += (mouseY - followerY) * 0.15;

  if (follower) {
    follower.style.left = `${followerX}px`;
    follower.style.top = `${followerY}px`;
  }

  rafId = requestAnimationFrame(animateFollower);
}

function setHover(isHover) {
  cursor?.classList.toggle('is-hover', isHover);
  follower?.classList.toggle('is-hover', isHover);
}

export function destroyCursor() {
  if (rafId) cancelAnimationFrame(rafId);
}
