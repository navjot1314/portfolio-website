/**
 * admin.js
 * Admin-only UI for managing projects. Hidden from visitors.
 */

import { login, logout, isAdmin } from './auth.js';
import { createProject, updateProject, deleteProject } from './project-store.js';
import { renderProjects } from './projects.js';
import { setAdminMode } from './admin-state.js';
import { $, showToast } from './utils.js';

let adminActive = false;

/**
 * Initialize admin system
 */
export async function initAdmin() {
  buildAdminUI();
  adminActive = await isAdmin();
  setAdminMode(adminActive);
  updateAdminUI();

  initAdminTrigger();

  window.addEventListener('admin:logout', () => {
    adminActive = false;
    setAdminMode(false);
    updateAdminUI();
    renderProjects();
  });
}

/** Hidden trigger: 5 quick clicks on site logo */
function initAdminTrigger() {
  const logo = $('.navbar__logo');
  if (!logo) return;

  let clicks = 0;
  let timer;

  logo.addEventListener('click', (e) => {
    clicks++;
    clearTimeout(timer);
    timer = setTimeout(() => (clicks = 0), 2000);

    if (clicks >= 5) {
      clicks = 0;
      e.preventDefault();
      if (adminActive) openAdminPanel();
      else openLoginModal();
    }
  });
}

function buildAdminUI() {
  if ($('#admin-root')) return;

  const root = document.createElement('div');
  root.id = 'admin-root';
  root.innerHTML = `
    <div id="admin-login-modal" class="admin-modal" aria-hidden="true">
      <div class="admin-modal__box glass-card">
        <h2 class="admin-modal__title">Admin Login</h2>
        <p class="admin-modal__hint">Only you can edit projects. Visitors cannot access this.</p>
        <form id="admin-login-form">
          <motion class="form-group">
            <input class="form-input" type="password" id="admin-password" placeholder=" " required autocomplete="current-password" />
            <label class="form-label" for="admin-password">Admin Password</label>
          </motion>
          <div class="admin-modal__actions">
            <button type="submit" class="btn btn-primary">Login</button>
            <button type="button" class="btn btn-ghost" data-close-login>Cancel</button>
          </div>
        </form>
      </div>
    </div>

    <div id="admin-panel" class="admin-panel" aria-hidden="true">
      <motion class="admin-panel__inner glass-card">
        <div class="admin-panel__header">
          <span class="admin-panel__badge">Admin Mode</span>
          <h3>Manage Projects</h3>
        </div>
        <div class="admin-panel__actions">
          <button type="button" class="btn btn-primary btn-sm" id="admin-add-project">+ Add Project</button>
          <button type="button" class="btn btn-ghost btn-sm" id="admin-logout">Logout</button>
          <button type="button" class="btn btn-ghost btn-sm" data-close-admin>Close</button>
        </div>
        <p class="admin-panel__note">Changes are saved on the server. Everyone sees your updates; only you can edit.</p>
      </motion>
    </motion>

    <div id="admin-project-modal" class="admin-modal" aria-hidden="true">
      <div class="admin-modal__box glass-card admin-modal__box--wide">
        <h2 class="admin-modal__title" id="admin-form-title">Add Project</h2>
        <form id="admin-project-form" class="admin-form">
          <input type="hidden" id="admin-edit-id" />
          <div class="admin-form__grid">
            <div class="form-group">
              <input class="form-input" id="pf-id" placeholder=" " />
              <label class="form-label" for="pf-id">Project ID (slug)</label>
            </div>
            <div class="form-group">
              <input class="form-input" id="pf-year" placeholder=" " />
              <label class="form-label" for="pf-year">Year</label>
            </div>
            <div class="form-group admin-form__full">
              <input class="form-input" id="pf-title" placeholder=" " required />
              <label class="form-label" for="pf-title">Title</label>
            </div>
            <div class="form-group">
              <input class="form-input" id="pf-category" placeholder=" " />
              <label class="form-label" for="pf-category">Category</label>
            </motion>
            <div class="form-group">
              <input class="form-input" id="pf-image" placeholder=" " />
              <label class="form-label" for="pf-image">Image path</label>
            </div>
            <div class="form-group admin-form__full">
              <input class="form-input" id="pf-short" placeholder=" " required />
              <label class="form-label" for="pf-short">Short description</label>
            </div>
            <div class="form-group admin-form__full">
              <textarea class="form-textarea" id="pf-full" placeholder=" " required></textarea>
              <label class="form-label" for="pf-full">Full description</label>
            </div>
            <div class="form-group admin-form__full">
              <input class="form-input" id="pf-tech" placeholder=" " />
              <label class="form-label" for="pf-tech">Technologies (comma-separated)</label>
            </div>
            <motion class="form-group admin-form__full">
              <textarea class="form-textarea" id="pf-highlights" placeholder=" "></textarea>
              <label class="form-label" for="pf-highlights">Highlights (one per line)</label>
            </motion>
            <div class="form-group">
              <input class="form-input" id="pf-demo" placeholder=" " />
              <label class="form-label" for="pf-demo">Demo URL</label>
            </div>
            <div class="form-group">
              <input class="form-input" id="pf-github" placeholder=" " />
              <label class="form-label" for="pf-github">GitHub URL</label>
            </div>
          </div>
          <label class="admin-checkbox">
            <input type="checkbox" id="pf-featured" checked />
            Featured project
          </label>
          <div class="admin-modal__actions">
            <button type="submit" class="btn btn-primary">Save Project</button>
            <button type="button" class="btn btn-ghost" data-close-project-form>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  `.replace(/<motion/g, '<div').replace(/<\/motion>/g, '</div>');

  document.body.appendChild(root);
  bindAdminEvents();
}

function bindAdminEvents() {
  $('#admin-login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const password = $('#admin-password')?.value;
    try {
      await login(password);
      adminActive = true;
      setAdminMode(true);
      closeLoginModal();
      updateAdminUI();
      await renderProjects();
      showToast('Logged in — you can now edit projects');
      openAdminPanel();
    } catch (err) {
      showToast(err.message || 'Login failed');
    }
  });

  $('[data-close-login]')?.addEventListener('click', closeLoginModal);
  $('[data-close-admin]')?.addEventListener('click', closeAdminPanel);
  $('[data-close-project-form]')?.addEventListener('click', closeProjectForm);

  $('#admin-logout')?.addEventListener('click', () => {
    logout();
    showToast('Logged out');
    closeAdminPanel();
  });

  $('#admin-add-project')?.addEventListener('click', () => openProjectForm());

  $('#admin-project-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    await saveProjectForm();
  });

  // Edit / delete on project cards (delegation)
  document.addEventListener('click', async (e) => {
    if (!adminActive) return;

    const editBtn = e.target.closest('[data-admin-edit]');
    const deleteBtn = e.target.closest('[data-admin-delete]');

    if (editBtn) {
      e.preventDefault();
      e.stopPropagation();
      openProjectForm(editBtn.dataset.adminEdit);
    }

    if (deleteBtn) {
      e.preventDefault();
      e.stopPropagation();
      const id = deleteBtn.dataset.adminDelete;
      if (confirm(`Delete project "${id}"?`)) {
        try {
          await deleteProject(id);
          await renderProjects();
          showToast('Project deleted');
        } catch (err) {
          showToast(err.message);
        }
      }
    }
  });
}

function updateAdminUI() {
  document.body.classList.toggle('is-admin', adminActive);
}

function openLoginModal() {
  const modal = $('#admin-login-modal');
  modal?.classList.add('is-open');
  modal?.setAttribute('aria-hidden', 'false');
  $('#admin-password')?.focus();
}

function closeLoginModal() {
  const modal = $('#admin-login-modal');
  modal?.classList.remove('is-open');
  modal?.setAttribute('aria-hidden', 'true');
  $('#admin-login-form')?.reset();
}

function openAdminPanel() {
  const panel = $('#admin-panel');
  panel?.classList.add('is-open');
  panel?.setAttribute('aria-hidden', 'false');
}

function closeAdminPanel() {
  $('#admin-panel')?.classList.remove('is-open');
  $('#admin-panel')?.setAttribute('aria-hidden', 'true');
}

function openProjectForm(projectId = null) {
  const form = $('#admin-project-form');
  const idField = $('#pf-id');
  const title = $('#admin-form-title');

  form?.reset();

  if (projectId) {
    import('./project-store.js').then(({ getProjectById }) => {
      const p = getProjectById(projectId);
      if (!p) return;
      title.textContent = 'Edit Project';
      $('#admin-edit-id').value = p.id;
      idField.value = p.id;
      idField.disabled = true;
      $('#pf-title').value = p.title;
      $('#pf-year').value = p.year;
      $('#pf-category').value = p.category;
      $('#pf-image').value = p.image;
      $('#pf-short').value = p.shortDescription;
      $('#pf-full').value = p.fullDescription;
      $('#pf-tech').value = p.technologies.join(', ');
      $('#pf-highlights').value = p.highlights.join('\n');
      $('#pf-demo').value = p.links?.demo || '';
      $('#pf-github').value = p.links?.github || '';
      $('#pf-featured').checked = p.featured;
    });
  } else {
    title.textContent = 'Add Project';
    $('#admin-edit-id').value = '';
    idField.disabled = false;
  }

  const modal = $('#admin-project-modal');
  modal?.classList.add('is-open');
  modal?.setAttribute('aria-hidden', 'false');
}

function closeProjectForm() {
  const modal = $('#admin-project-modal');
  modal?.classList.remove('is-open');
  modal?.setAttribute('aria-hidden', 'true');
  $('#pf-id').disabled = false;
}

async function saveProjectForm() {
  const editId = $('#admin-edit-id')?.value;
  const payload = {
    id: $('#pf-id')?.value.trim(),
    title: $('#pf-title')?.value,
    year: $('#pf-year')?.value,
    category: $('#pf-category')?.value,
    image: $('#pf-image')?.value,
    shortDescription: $('#pf-short')?.value,
    fullDescription: $('#pf-full')?.value,
    technologies: $('#pf-tech')?.value,
    highlights: $('#pf-highlights')?.value,
    links: {
      demo: $('#pf-demo')?.value,
      github: $('#pf-github')?.value,
    },
    featured: $('#pf-featured')?.checked,
    video: null,
  };

  try {
    if (editId) {
      await updateProject(editId, payload);
      showToast('Project updated');
    } else {
      await createProject(payload);
      showToast('Project added');
    }
    closeProjectForm();
    await renderProjects();
  } catch (err) {
    showToast(err.message || 'Save failed');
  }
}

