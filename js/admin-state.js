/**
 * admin-state.js
 * Tracks whether admin mode is active (avoids circular imports).
 */

let adminMode = false;

export function setAdminMode(active) {
  adminMode = Boolean(active);
}

export function isAdminMode() {
  return adminMode;
}
