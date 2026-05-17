/**
 * project-store.js
 * Loads projects from API (public read). Mutations require admin auth on server.
 */

import { API_BASE } from './config.js';
import { PROJECTS_DATA } from '../data/projects-data.js';
import { authHeaders } from './auth.js';

let projectsCache = [...PROJECTS_DATA];

/**
 * Fetch projects — API first, fallback to static file if server unavailable
 */
export async function fetchProjects() {
  try {
    const res = await fetch(`${API_BASE}/api/projects`);
    if (res.ok) {
      projectsCache = await res.json();
      return projectsCache;
    }
  } catch {
    console.warn('API unavailable — using static project data.');
  }

  projectsCache = [...PROJECTS_DATA];
  return projectsCache;
}

/** Get cached projects */
export function getProjects() {
  return projectsCache;
}

/** Get project by id */
export function getProjectById(id) {
  return projectsCache.find((p) => p.id === id);
}

/** Create project (admin only — server enforces) */
export async function createProject(project) {
  const res = await fetch(`${API_BASE}/api/projects`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(project),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to create project');
  await fetchProjects();
  return data;
}

/** Update project (admin only) */
export async function updateProject(id, project) {
  const res = await fetch(`${API_BASE}/api/projects/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(project),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update project');
  await fetchProjects();
  return data;
}

/** Delete project (admin only) */
export async function deleteProject(id) {
  const res = await fetch(`${API_BASE}/api/projects/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to delete project');
  await fetchProjects();
  return data;
}
