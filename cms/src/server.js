import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { config } from './config.js';
import { initDatabase, pool } from './db.js';
import { deleteObject, ensureBucketAndSeed, listObjects, uploadObject } from './storage.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(cors());
app.use(express.json({ limit: '5mb' }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'image/svg+xml',
      'application/pdf',
    ];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only images (JPEG, PNG, WebP, GIF, SVG) and PDF files are allowed.'));
    }
  },
});

function parseJsonField(value, fallback) {
  if (typeof value === 'string') {
    try {
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  }
  return value ?? fallback;
}

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: missing token.' });
  }
  try {
    req.user = jwt.verify(token, config.auth.jwtSecret);
    return next();
  } catch {
    return res.status(401).json({ error: 'Unauthorized: invalid or expired token.' });
  }
}

async function fetchPortfolioPayload() {
  const [
    [metaRows],
    [metrics],
    [approach],
    [projects],
    [archive],
    [toolkit],
    [expMetaRows],
    [roles],
    [credentials],
    [featuredComps],
    [moreComps],
  ] = await Promise.all([
    pool.query('SELECT * FROM site_meta WHERE id = 1'),
    pool.query('SELECT * FROM impact_metrics ORDER BY sort_order, id'),
    pool.query('SELECT * FROM approach_steps ORDER BY sort_order, id'),
    pool.query('SELECT * FROM flagship_projects ORDER BY sort_order, id'),
    pool.query('SELECT * FROM project_archive ORDER BY sort_order, id'),
    pool.query('SELECT * FROM toolkit_categories ORDER BY sort_order, id'),
    pool.query('SELECT * FROM experience_meta WHERE id = 1'),
    pool.query('SELECT * FROM experience_roles ORDER BY sort_order, id'),
    pool.query('SELECT * FROM education_credentials ORDER BY sort_order, id'),
    pool.query('SELECT * FROM featured_competitions ORDER BY sort_order, id'),
    pool.query('SELECT * FROM more_competitions ORDER BY sort_order, id'),
  ]);

  const m = metaRows[0] || {};
  const em = expMetaRows[0] || {};

  return {
    siteMeta: {
      brand: m.brand,
      fullName: m.full_name,
      role: m.role,
      yearLabel: m.year_label,
      locationBadge: m.location_badge,
      email: m.email,
      githubUrl: m.github_url,
      linkedinUrl: m.linkedin_url,
      cvNavHref: m.cv_nav_href,
      cvFooterHref: m.cv_footer_href,
      portraitUrl: m.portrait_url,
      copyright: m.copyright,
      tagline: m.tagline,
    },
    impactMetrics: metrics.map((row) => ({
      id: row.id,
      value: row.value,
      label: row.label,
      dotClass: row.dot_class,
      mobileRightBorder: Boolean(row.mobile_right_border),
      sortOrder: row.sort_order,
    })),
    approachSteps: approach.map((row) => ({
      id: row.id,
      number: row.number,
      numberClass: row.number_class,
      icon: row.icon,
      iconWrapClass: row.icon_wrap_class,
      title: row.title,
      description: row.description,
      sortOrder: row.sort_order,
    })),
    flagshipProjects: projects.map((row) => ({
      id: row.id,
      category: row.category,
      diagramKey: row.diagram_key,
      diagramBgClass: row.diagram_bg_class,
      imageUrl: row.image_url || '',
      domainLabel: row.domain_label,
      accentTextClass: row.accent_text_class,
      title: row.title,
      description: row.description,
      tags: parseJsonField(row.tags_json, []),
      ctaLabel: row.cta_label,
      ctaHref: row.cta_href,
      external: Boolean(row.external),
      sortOrder: row.sort_order,
    })),
    projectArchive: archive.map((row) => ({
      id: row.id,
      year: row.year,
      name: row.name,
      domain: row.domain,
      stack: row.stack,
      refLabel: row.ref_label,
      refHref: row.ref_href,
      external: Boolean(row.external),
      sortOrder: row.sort_order,
    })),
    toolkitCategories: toolkit.map((row) => ({
      id: row.id,
      title: row.title,
      items: row.items,
      sortOrder: row.sort_order,
    })),
    experienceCompany: {
      period: em.period || '',
      organization: em.organization || '',
      roles: roles.map((row) => ({
        id: row.id,
        title: row.title,
        description: row.description,
        sortOrder: row.sort_order,
      })),
    },
    educationCredentials: credentials.map((row) => ({
      id: row.id,
      period: row.period,
      periodClass: row.period_class,
      borderAccentClass: row.border_accent_class,
      title: row.title,
      description: row.description,
      sortOrder: row.sort_order,
    })),
    featuredCompetitions: featuredComps.map((row) => ({
      id: row.id,
      badge: row.badge,
      accentTextClass: row.accent_text_class,
      title: row.title,
      description: row.description,
      captions: parseJsonField(row.captions_json, []),
      slideImages: parseJsonField(row.slide_images_json, []),
      sortOrder: row.sort_order,
    })),
    moreCompetitions: moreComps.map((row) => ({
      id: row.id,
      year: row.year,
      title: row.title,
      subtitle: row.subtitle,
      extra: Boolean(row.extra),
      eyebrow: row.eyebrow,
      slides: parseJsonField(row.slides_json, []),
      sortOrder: row.sort_order,
    })),
  };
}

// Health check
app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ ok: true, database: 'mysql', storage: 'minio' });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Public portfolio payload
app.get('/api/portfolio', async (_req, res) => {
  try {
    const payload = await fetchPortfolioPayload();
    res.json(payload);
  } catch (err) {
    console.error('Error loading portfolio:', err);
    res.status(500).json({ error: 'Failed to load portfolio data.' });
  }
});

// Auth login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (email === config.auth.adminEmail && password === config.auth.adminPassword) {
    const token = jwt.sign({ email, role: 'admin' }, config.auth.jwtSecret, { expiresIn: '24h' });
    return res.json({ token, email });
  }
  return res.status(401).json({ error: 'Invalid email or password.' });
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ email: req.user.email, role: req.user.role });
});

// Site Meta
app.put('/api/admin/site-meta', requireAuth, async (req, res) => {
  const d = req.body || {};
  await pool.query(
    `UPDATE site_meta SET brand=?, full_name=?, role=?, year_label=?, location_badge=?, email=?, github_url=?, linkedin_url=?, cv_nav_href=?, cv_footer_href=?, portrait_url=?, copyright=?, tagline=? WHERE id = 1`,
    [
      d.brand,
      d.fullName,
      d.role,
      d.yearLabel,
      d.locationBadge,
      d.email,
      d.githubUrl,
      d.linkedinUrl,
      d.cvNavHref,
      d.cvFooterHref,
      d.portraitUrl,
      d.copyright,
      d.tagline,
    ],
  );
  res.json({ ok: true });
});

// Flagship Projects CRUD
app.post('/api/admin/projects', requireAuth, async (req, res) => {
  const d = req.body || {};
  const id = (d.id || d.title || `proj-${Date.now()}`).toLowerCase().replace(/[^a-z0-9-]+/g, '-').slice(0, 60);
  await pool.query(
    `INSERT INTO flagship_projects (id, category, diagram_key, diagram_bg_class, image_url, domain_label, accent_text_class, title, description, tags_json, cta_label, cta_href, external, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      d.category || 'cloud',
      d.diagramKey || 'terraform',
      d.diagramBgClass || 'bg-cloud-tint',
      d.imageUrl || '',
      d.domainLabel || '',
      d.accentTextClass || 'text-sky-blue-deep',
      d.title || '',
      d.description || '',
      JSON.stringify(Array.isArray(d.tags) ? d.tags : []),
      d.ctaLabel || 'Learn more →',
      d.ctaHref || '#contact',
      d.external ? 1 : 0,
      Number(d.sortOrder || 0),
    ],
  );
  res.status(201).json({ ok: true, id });
});

app.put('/api/admin/projects/:id', requireAuth, async (req, res) => {
  const d = req.body || {};
  await pool.query(
    `UPDATE flagship_projects SET category=?, diagram_key=?, diagram_bg_class=?, image_url=?, domain_label=?, accent_text_class=?, title=?, description=?, tags_json=?, cta_label=?, cta_href=?, external=?, sort_order=? WHERE id=?`,
    [
      d.category || 'cloud',
      d.diagramKey || 'terraform',
      d.diagramBgClass || 'bg-cloud-tint',
      d.imageUrl || '',
      d.domainLabel || '',
      d.accentTextClass || 'text-sky-blue-deep',
      d.title || '',
      d.description || '',
      JSON.stringify(Array.isArray(d.tags) ? d.tags : []),
      d.ctaLabel || '',
      d.ctaHref || '',
      d.external ? 1 : 0,
      Number(d.sortOrder || 0),
      req.params.id,
    ],
  );
  res.json({ ok: true });
});

app.delete('/api/admin/projects/:id', requireAuth, async (req, res) => {
  await pool.query('DELETE FROM flagship_projects WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
});

// Project Archive CRUD
app.post('/api/admin/archive', requireAuth, async (req, res) => {
  const d = req.body || {};
  const [result] = await pool.query(
    'INSERT INTO project_archive (year, name, domain, stack, ref_label, ref_href, external, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [d.year, d.name, d.domain, d.stack, d.refLabel, d.refHref, d.external ? 1 : 0, Number(d.sortOrder || 0)],
  );
  res.status(201).json({ ok: true, id: result.insertId });
});

app.put('/api/admin/archive/:id', requireAuth, async (req, res) => {
  const d = req.body || {};
  await pool.query(
    'UPDATE project_archive SET year=?, name=?, domain=?, stack=?, ref_label=?, ref_href=?, external=?, sort_order=? WHERE id=?',
    [d.year, d.name, d.domain, d.stack, d.refLabel, d.refHref, d.external ? 1 : 0, Number(d.sortOrder || 0), req.params.id],
  );
  res.json({ ok: true });
});

app.delete('/api/admin/archive/:id', requireAuth, async (req, res) => {
  await pool.query('DELETE FROM project_archive WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
});

// Impact Metrics CRUD
app.put('/api/admin/metrics/:id', requireAuth, async (req, res) => {
  const d = req.body || {};
  await pool.query(
    'UPDATE impact_metrics SET value=?, label=?, dot_class=?, sort_order=? WHERE id=?',
    [d.value, d.label, d.dotClass || 'bg-sky-blue', Number(d.sortOrder || 0), req.params.id],
  );
  res.json({ ok: true });
});

// Approach Steps CRUD
app.put('/api/admin/approach/:id', requireAuth, async (req, res) => {
  const d = req.body || {};
  await pool.query(
    'UPDATE approach_steps SET number=?, title=?, description=?, icon=?, sort_order=? WHERE id=?',
    [d.number, d.title, d.description, d.icon || 'analytics', Number(d.sortOrder || 0), req.params.id],
  );
  res.json({ ok: true });
});

// Toolkit CRUD
app.put('/api/admin/toolkit/:id', requireAuth, async (req, res) => {
  const d = req.body || {};
  await pool.query(
    'UPDATE toolkit_categories SET title=?, items=?, sort_order=? WHERE id=?',
    [d.title, d.items, Number(d.sortOrder || 0), req.params.id],
  );
  res.json({ ok: true });
});

// Experience Meta & Roles
app.put('/api/admin/experience-meta', requireAuth, async (req, res) => {
  const d = req.body || {};
  await pool.query('UPDATE experience_meta SET period=?, organization=? WHERE id=1', [d.period, d.organization]);
  res.json({ ok: true });
});

app.put('/api/admin/roles/:id', requireAuth, async (req, res) => {
  const d = req.body || {};
  await pool.query('UPDATE experience_roles SET title=?, description=?, sort_order=? WHERE id=?', [
    d.title,
    d.description,
    Number(d.sortOrder || 0),
    req.params.id,
  ]);
  res.json({ ok: true });
});

// Credentials
app.put('/api/admin/credentials/:id', requireAuth, async (req, res) => {
  const d = req.body || {};
  await pool.query(
    'UPDATE education_credentials SET period=?, title=?, description=?, sort_order=? WHERE id=?',
    [d.period, d.title, d.description, Number(d.sortOrder || 0), req.params.id],
  );
  res.json({ ok: true });
});

// Featured Competitions (with optional slide image URLs from MinIO)
app.put('/api/admin/featured-competitions/:id', requireAuth, async (req, res) => {
  const d = req.body || {};
  await pool.query(
    `UPDATE featured_competitions SET badge=?, title=?, description=?, captions_json=?, slide_images_json=?, sort_order=? WHERE id=?`,
    [
      d.badge,
      d.title,
      d.description,
      JSON.stringify(Array.isArray(d.captions) ? d.captions : []),
      JSON.stringify(Array.isArray(d.slideImages) ? d.slideImages : ['', '', '']),
      Number(d.sortOrder || 0),
      req.params.id,
    ],
  );
  res.json({ ok: true });
});

// Media Library (MinIO)
app.get('/api/admin/media', requireAuth, async (_req, res) => {
  try {
    const objects = await listObjects();
    res.json({ items: objects, bucket: config.minio.bucket });
  } catch (err) {
    console.error('MinIO list error:', err);
    res.status(500).json({ error: 'Failed to list MinIO objects.' });
  }
});

app.post('/api/admin/media', requireAuth, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded.' });
    }
    const uploaded = await uploadObject(req.file);
    await pool.query(
      'INSERT INTO media_assets (object_key, original_name, content_type, size_bytes, url) VALUES (?, ?, ?, ?, ?)',
      [uploaded.key, req.file.originalname, uploaded.contentType, uploaded.size, uploaded.url],
    );
    return res.status(201).json(uploaded);
  } catch (err) {
    console.error('MinIO upload error:', err);
    return res.status(500).json({ error: err.message || 'Upload failed.' });
  }
});

app.delete('/api/admin/media/:key', requireAuth, async (req, res) => {
  try {
    const key = req.params.key;
    await deleteObject(key);
    await pool.query('DELETE FROM media_assets WHERE object_key = ?', [key]);
    return res.json({ ok: true });
  } catch (err) {
    console.error('MinIO delete error:', err);
    return res.status(500).json({ error: 'Delete failed.' });
  }
});

// Serve Admin Dashboard UI at /admin
app.use('/admin', express.static(path.join(__dirname, '../public')));
app.get('/', (_req, res) => res.redirect('/admin'));

// Error handler for multer & JSON errors
app.use((err, _req, res, _next) => {
  res.status(400).json({ error: err.message || 'Bad request.' });
});

Promise.all([initDatabase(), ensureBucketAndSeed()])
  .then(() => {
    app.listen(config.port, '0.0.0.0', () => {
      console.log(`Velarina CMS API running on http://0.0.0.0:${config.port}`);
      console.log(`Admin dashboard available at http://localhost:${config.port}/admin`);
    });
  })
  .catch((err) => {
    console.error('Fatal startup error:', err);
    process.exit(1);
  });
