/**
 * Portfolio API server
 * Serves the site + protects project edits with admin password (JWT).
 */

import express from 'express';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';

dotenv.config({ path: path.join(path.dirname(fileURLToPath(import.meta.url)), '.env') });

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const DATA_FILE = path.join(__dirname, 'data', 'projects.json');
const PORT = process.env.PORT || 8080;
const JWT_SECRET = process.env.JWT_SECRET || 'change-this-secret-in-production';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

const app = express();
app.use(express.json({ limit: '1mb' }));

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { error: 'Too many login attempts. Try again later.' },
});

/** Read projects from JSON file */
async function readProjects() {
  const raw = await fs.readFile(DATA_FILE, 'utf-8');
  return JSON.parse(raw);
}

/** Write projects to JSON file */
async function writeProjects(projects) {
  await fs.writeFile(DATA_FILE, JSON.stringify(projects, null, 2), 'utf-8');
}

/** Verify admin JWT */
function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  try {
    const token = header.slice(7);
    req.admin = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session' });
  }
}

/** Validate project shape */
function validateProject(body, isUpdate = false) {
  const required = ['title', 'shortDescription', 'fullDescription', 'category', 'year'];
  for (const field of required) {
    if (!body[field]?.toString().trim()) {
      return `Missing required field: ${field}`;
    }
  }

  if (!isUpdate && !body.id?.toString().trim()) {
    return 'Missing required field: id';
  }

  if (body.id && !/^[a-z0-9-]+$/.test(body.id)) {
    return 'ID must be lowercase letters, numbers, and hyphens only';
  }

  return null;
}

function normalizeProject(body) {
  return {
    id: body.id.trim(),
    title: body.title.trim(),
    shortDescription: body.shortDescription.trim(),
    fullDescription: body.fullDescription.trim(),
    image: body.image?.trim() || 'assets/images/project-safety.svg',
    video: body.video || null,
    category: body.category.trim(),
    technologies: Array.isArray(body.technologies)
      ? body.technologies
      : String(body.technologies || '')
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
    links: {
      demo: body.links?.demo?.trim() || '#',
      github: body.links?.github?.trim() || '',
    },
    highlights: Array.isArray(body.highlights)
      ? body.highlights
      : String(body.highlights || '')
          .split('\n')
          .map((h) => h.trim())
          .filter(Boolean),
    year: String(body.year).trim(),
    featured: Boolean(body.featured),
  };
}

// ——— Public API ———

app.get('/api/projects', async (_req, res) => {
  try {
    const projects = await readProjects();
    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load projects' });
  }
});

// ——— Auth ———

app.post('/api/auth/login', loginLimiter, async (req, res) => {
  if (!ADMIN_PASSWORD) {
    return res.status(500).json({
      error: 'Server not configured. Set ADMIN_PASSWORD in server/.env',
    });
  }

  const { password } = req.body;
  if (!password) {
    return res.status(400).json({ error: 'Password required' });
  }

  const valid = password === ADMIN_PASSWORD;
  if (!valid) {
    return res.status(401).json({ error: 'Incorrect password' });
  }

  const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '12h' });
  res.json({ token, expiresIn: 43200 });
});

app.get('/api/auth/verify', requireAuth, (_req, res) => {
  res.json({ ok: true, role: 'admin' });
});

// ——— Protected project CRUD ———

app.post('/api/projects', requireAuth, async (req, res) => {
  const error = validateProject(req.body);
  if (error) return res.status(400).json({ error });

  try {
    const projects = await readProjects();
    const project = normalizeProject(req.body);

    if (projects.some((p) => p.id === project.id)) {
      return res.status(409).json({ error: 'Project ID already exists' });
    }

    projects.unshift(project);
    await writeProjects(projects);
    res.status(201).json(project);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create project' });
  }
});

app.put('/api/projects/:id', requireAuth, async (req, res) => {
  const error = validateProject(req.body, true);
  if (error) return res.status(400).json({ error });

  try {
    const projects = await readProjects();
    const index = projects.findIndex((p) => p.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const updated = normalizeProject({ ...req.body, id: req.params.id });
    projects[index] = updated;
    await writeProjects(projects);
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update project' });
  }
});

app.delete('/api/projects/:id', requireAuth, async (req, res) => {
  try {
    const projects = await readProjects();
    const index = projects.findIndex((p) => p.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ error: 'Project not found' });
    }

    projects.splice(index, 1);
    await writeProjects(projects);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

// ——— Static site ———

app.use(express.static(ROOT));

app.get('*', (_req, res) => {
  res.sendFile(path.join(ROOT, 'index.html'));
});

// ——— Start ———

if (!ADMIN_PASSWORD) {
  console.warn('\n⚠️  WARNING: ADMIN_PASSWORD is not set in server/.env');
  console.warn('   Copy server/.env.example to server/.env and set your password.\n');
} else {
  console.log('✓ Admin password configured');
}

app.listen(PORT, () => {
  console.log(`\n🚀 Portfolio running at http://localhost:${PORT}`);
  console.log('   Visitors: view only');
  console.log('   You: click your name 5× quickly → Admin login\n');
});
