/**
 * typing.js
 * Typewriter effect for hero subtitle roles.
 */

import { $, prefersReducedMotion } from './utils.js';

const TYPING_CONFIG = {
  typeSpeed: 80,
  deleteSpeed: 40,
  pauseAfterType: 2000,
  pauseAfterDelete: 500,
};

let roles = [];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let timeoutId;

/**
 * Initialize typing animation
 */
export function initTyping(rolesList) {
  roles = rolesList;
  const el = $('#typing-text');
  if (!el || !roles.length) return;

  if (prefersReducedMotion()) {
    el.textContent = roles[0];
    return;
  }

  type();
}

function type() {
  const el = $('#typing-text');
  if (!el) return;

  const currentRole = roles[roleIndex];

  if (isDeleting) {
    el.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    el.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? TYPING_CONFIG.deleteSpeed : TYPING_CONFIG.typeSpeed;

  if (!isDeleting && charIndex === currentRole.length) {
    delay = TYPING_CONFIG.pauseAfterType;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = TYPING_CONFIG.pauseAfterDelete;
  }

  timeoutId = setTimeout(type, delay);
}

export function destroyTyping() {
  clearTimeout(timeoutId);
}
