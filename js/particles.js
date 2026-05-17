/**
 * particles.js
 * Animated particle background for hero section.
 */

import { prefersReducedMotion } from './utils.js';

let canvas, ctx, particles = [];
let animationId;
let width, height;

const CONFIG = {
  count: 80,
  maxSpeed: 0.4,
  connectionDistance: 120,
  particleRadius: { min: 1, max: 2.5 },
};

export function initParticles() {
  canvas = document.getElementById('particle-canvas');
  if (!canvas || prefersReducedMotion()) return;

  ctx = canvas.getContext('2d');
  resize();
  createParticles();

  window.addEventListener('resize', resize);
  document.addEventListener('theme:change', () => {});

  animate();
}

function resize() {
  if (!canvas) return;
  width = canvas.width = canvas.offsetWidth;
  height = canvas.height = canvas.offsetHeight;
  if (particles.length) createParticles();
}

function createParticles() {
  particles = [];
  const count = Math.max(30, Math.min(CONFIG.count, Math.floor((width * height) / 12000)));

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * CONFIG.maxSpeed,
      vy: (Math.random() - 0.5) * CONFIG.maxSpeed,
      radius:
        CONFIG.particleRadius.min +
        Math.random() * (CONFIG.particleRadius.max - CONFIG.particleRadius.min),
    });
  }
}

function getParticleColor(alpha = 0.6) {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue('--particle-color')
    .trim();

  if (raw.startsWith('rgba')) {
    return raw.replace(/[\d.]+\)$/, `${alpha})`);
  }
  return `rgba(0, 240, 255, ${alpha})`;
}

function animate() {
  if (!ctx) return;

  ctx.clearRect(0, 0, width, height);
  const dotColor = getParticleColor(0.55);
  const lineColor = getParticleColor(0.12);

  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > width) p.vx *= -1;
    if (p.y < 0 || p.y > height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = dotColor;
    ctx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const p2 = particles[j];
      const dx = p.x - p2.x;
      const dy = p.y - p2.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < CONFIG.connectionDistance) {
        ctx.beginPath();
        ctx.strokeStyle = lineColor;
        ctx.globalAlpha = 1 - dist / CONFIG.connectionDistance;
        ctx.lineWidth = 0.5;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }
  });

  animationId = requestAnimationFrame(animate);
}

export function destroyParticles() {
  cancelAnimationFrame(animationId);
  window.removeEventListener('resize', resize);
}
