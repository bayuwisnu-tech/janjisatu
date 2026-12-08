import express from 'express';
import cors from 'cors';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import { createInitialDatabase, THEMES_META } from './seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL ? '/tmp/janjikita-data' : path.join(ROOT_DIR, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');
const UPLOADS_DIR = IS_VERCEL ? '/tmp/janjikita-uploads' : path.join(ROOT_DIR, 'uploads');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const TOKEN_SECRET = process.env.ADMIN_TOKEN_SECRET || 'janjikita-hmac-secret-2026';

// Ensure required writable folders exist
try {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
} catch (err) {
  console.error('Directory init warning:', err.message);
}

// Simple file-backed JSON database (uses /tmp on Vercel serverless)
function loadDB() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const initial = createInitialDatabase();
      fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf-8');
      return initial;
    }
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    // Auto-merge any newly added seed demo invitations that are not yet in db.json
    const fresh = createInitialDatabase();
    let changed = false;
    for (const demoInv of fresh.invitations) {
      if (!parsed.invitations.some((i) => i.id === demoInv.id || i.slug === demoInv.slug)) {
        parsed.invitations.push(demoInv);
        changed = true;
      }
    }
    if (changed) {
      fs.writeFileSync(DB_PATH, JSON.stringify(parsed, null, 2), 'utf-8');
    }
    return parsed;
  } catch (err) {
    console.error('Failed reading db.json, using fresh seed:', err.message);
    return createInitialDatabase();
  }
}

function saveDB(db) {
  try {
    const tempPath = `${DB_PATH}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(db, null, 2), 'utf-8');
    fs.renameSync(tempPath, DB_PATH);
  } catch (err) {
    console.error('Failed saving db.json:', err.message);
  }
}

let db = loadDB();

// Stateless HMAC-signed token so auth works seamlessly across serverless instances
function signToken(username) {
  const payload = Buffer.from(
    JSON.stringify({ u: username, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token) {
  if (!token || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8'));
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace(/^Bearer\s+/i, '').trim();
  if (!verifyToken(token)) {
    return res.status(401).json({ error: 'Sesi admin tidak valid. Silakan login kembali.' });
  }
  next();
}

function sanitizeSlug(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

// Configure Multer: disk storage locally, memory storage (data URL) on Vercel serverless
const storage = IS_VERCEL
  ? multer.memoryStorage()
  : multer.diskStorage({
      destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
      filename: (_req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase() || '';
        const safeBase = path
          .basename(file.originalname, ext)
          .replace(/[^a-zA-Z0-9_-]/g, '')
          .slice(0, 32);
        const unique = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
        cb(null, `${safeBase || 'file'}-${unique}${ext}`);
      },
    });

const upload = multer({
  storage,
  limits: { fileSize: IS_VERCEL ? 4 * 1024 * 1024 : 20 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'audio/mpeg',
      'audio/mp3',
      'audio/wav',
      'audio/ogg',
      'audio/mp4',
      'audio/x-m4a',
      'audio/aac',
    ];
    if (
      allowed.includes(file.mimetype) ||
      file.originalname.match(/\.(jpg|jpeg|png|webp|gif|mp3|wav|ogg|m4a|aac)$/i)
    ) {
      cb(null, true);
    } else {
      cb(
        new Error(
          'Format file tidak didukung. Gunakan gambar (JPG/PNG/WEBP) atau audio (MP3/M4A/OGG/WAV).'
        )
      );
    }
  },
});

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '4mb' }));
if (!IS_VERCEL) {
  app.use('/uploads', express.static(UPLOADS_DIR));
}

// Health & Meta
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, brand: db.settings.brandName, count: db.invitations.length });
});

app.get('/api/themes', (_req, res) => {
  res.json(THEMES_META);
});

// Auth endpoints
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body || {};
  if (
    username === db.settings.adminUsername &&
    password === db.settings.adminPassword
  ) {
    const token = signToken(db.settings.adminUsername);
    return res.json({
      token,
      user: { username: db.settings.adminUsername, brandName: db.settings.brandName },
    });
  }
  return res.status(401).json({ error: 'Username atau password salah.' });
});

app.post('/api/auth/logout', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/auth/me', requireAuth, (_req, res) => {
  res.json({
    username: db.settings.adminUsername,
    brandName: db.settings.brandName,
  });
});

app.put('/api/auth/settings', requireAuth, (req, res) => {
  const { brandName, newPassword } = req.body || {};
  if (brandName && brandName.trim()) {
    db.settings.brandName = brandName.trim();
  }
  if (newPassword && newPassword.trim().length >= 4) {
    db.settings.adminPassword = newPassword.trim();
  }
  saveDB(db);
  res.json({ ok: true, brandName: db.settings.brandName });
});

// Upload endpoint (image or audio)
app.post('/api/upload', requireAuth, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'File tidak ditemukan.' });
  }
  let url = '';
  if (IS_VERCEL && req.file.buffer) {
    const mime = req.file.mimetype || 'application/octet-stream';
    url = `data:${mime};base64,${req.file.buffer.toString('base64')}`;
  } else {
    url = `/uploads/${req.file.filename}`;
  }
  res.json({
    url,
    originalName: req.file.originalname,
    size: req.file.size,
    mimetype: req.file.mimetype,
  });
});

// Admin: Dashboard stats + all invitations
app.get('/api/admin/overview', requireAuth, (_req, res) => {
  const totalInvitations = db.invitations.length;
  const customInvitations = db.invitations.filter((i) => !i.isDemo).length;
  const totalViews = db.invitations.reduce((acc, i) => acc + (i.views || 0), 0);
  const totalRsvps = db.rsvps.length;
  const attendingGuests = db.rsvps
    .filter((r) => r.attendance === 'hadir')
    .reduce((acc, r) => acc + (Number(r.guestCount) || 1), 0);

  res.json({
    stats: {
      totalInvitations,
      customInvitations,
      totalViews,
      totalRsvps,
      attendingGuests,
    },
    invitations: db.invitations.map((inv) => ({
      ...inv,
      rsvpCount: db.rsvps.filter((r) => r.invitationId === inv.id).length,
    })),
  });
});

// Admin: List invitations
app.get('/api/admin/invitations', requireAuth, (_req, res) => {
  res.json(
    db.invitations.map((inv) => ({
      ...inv,
      rsvpCount: db.rsvps.filter((r) => r.invitationId === inv.id).length,
    }))
  );
});

// Admin: Get single invitation by id
app.get('/api/admin/invitations/:id', requireAuth, (req, res) => {
  const inv = db.invitations.find((i) => i.id === req.params.id);
  if (!inv) return res.status(404).json({ error: 'Undangan tidak ditemukan.' });
  const rsvps = db.rsvps
    .filter((r) => r.invitationId === inv.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({ invitation: inv, rsvps });
});

// Admin: Create new invitation
app.post('/api/admin/invitations', requireAuth, (req, res) => {
  const payload = req.body || {};
  let slug = sanitizeSlug(
    payload.slug || `${payload.bride?.nickname || 'pengantin'}-${payload.groom?.nickname || 'pasangan'}`
  );
  if (!slug) slug = `undangan-${Date.now()}`;

  let finalSlug = slug;
  let counter = 2;
  while (db.invitations.some((i) => i.slug === finalSlug)) {
    finalSlug = `${slug}-${counter++}`;
  }

  const now = new Date().toISOString();
  const newInv = {
    ...payload,
    id: `inv-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
    slug: finalSlug,
    isDemo: false,
    status: payload.status || 'published',
    title:
      payload.title ||
      `${payload.bride?.nickname || 'Calon Wanita'} & ${payload.groom?.nickname || 'Calon Pria'}`,
    views: 0,
    createdAt: now,
    updatedAt: now,
  };

  db.invitations.unshift(newInv);
  saveDB(db);
  res.status(201).json(newInv);
});

// Admin: Update invitation
app.put('/api/admin/invitations/:id', requireAuth, (req, res) => {
  const idx = db.invitations.findIndex((i) => i.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Undangan tidak ditemukan.' });

  const existing = db.invitations[idx];
  const payload = req.body || {};

  let nextSlug = existing.slug;
  if (payload.slug && sanitizeSlug(payload.slug) !== existing.slug) {
    const candidate = sanitizeSlug(payload.slug);
    if (!candidate) {
      return res.status(400).json({ error: 'Slug URL tidak valid.' });
    }
    const conflict = db.invitations.some((i) => i.id !== existing.id && i.slug === candidate);
    if (conflict) {
      return res.status(409).json({ error: `Link "/u/${candidate}" sudah digunakan undangan lain.` });
    }
    nextSlug = candidate;
  }

  const updated = {
    ...existing,
    ...payload,
    id: existing.id,
    slug: nextSlug,
    title:
      payload.title ||
      `${payload.bride?.nickname || existing.bride?.nickname} & ${payload.groom?.nickname || existing.groom?.nickname}`,
    updatedAt: new Date().toISOString(),
  };

  db.invitations[idx] = updated;
  saveDB(db);
  res.json(updated);
});

// Admin: Duplicate invitation
app.post('/api/admin/invitations/:id/duplicate', requireAuth, (req, res) => {
  const source = db.invitations.find((i) => i.id === req.params.id);
  if (!source) return res.status(404).json({ error: 'Undangan sumber tidak ditemukan.' });

  const baseSlug = sanitizeSlug(`${source.slug.replace(/^demo-/, '')}-copy`);
  let finalSlug = baseSlug;
  let counter = 2;
  while (db.invitations.some((i) => i.slug === finalSlug)) {
    finalSlug = `${baseSlug}-${counter++}`;
  }

  const now = new Date().toISOString();
  const copy = {
    ...JSON.parse(JSON.stringify(source)),
    id: `inv-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
    slug: finalSlug,
    isDemo: false,
    title: `${source.title} (Salinan)`,
    views: 0,
    createdAt: now,
    updatedAt: now,
  };

  db.invitations.unshift(copy);
  saveDB(db);
  res.status(201).json(copy);
});

// Admin: Delete invitation
app.delete('/api/admin/invitations/:id', requireAuth, (req, res) => {
  const idx = db.invitations.findIndex((i) => i.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Undangan tidak ditemukan.' });

  const [removed] = db.invitations.splice(idx, 1);
  db.rsvps = db.rsvps.filter((r) => r.invitationId !== removed.id);
  saveDB(db);
  res.json({ ok: true });
});

// Admin: Delete single RSVP
app.delete('/api/admin/rsvps/:rsvpId', requireAuth, (req, res) => {
  const before = db.rsvps.length;
  db.rsvps = db.rsvps.filter((r) => r.id !== req.params.rsvpId);
  if (db.rsvps.length === before) {
    return res.status(404).json({ error: 'Ucapan tidak ditemukan.' });
  }
  saveDB(db);
  res.json({ ok: true });
});

// Public: Get invitation by slug (increments views)
app.get('/api/public/invitations/:slug', (req, res) => {
  const inv = db.invitations.find((i) => i.slug === req.params.slug);
  if (!inv) {
    return res.status(404).json({ error: 'Undangan tidak ditemukan.' });
  }
  if (inv.status === 'draft' && req.query.preview !== '1') {
    return res.status(403).json({ error: 'Undangan ini masih dalam status draft.' });
  }

  if (req.query.preview !== '1') {
    inv.views = (inv.views || 0) + 1;
    saveDB(db);
  }

  const rsvps = db.rsvps
    .filter((r) => r.invitationId === inv.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  res.json({ invitation: inv, rsvps });
});

// Public: Submit RSVP / Wish
app.post('/api/public/invitations/:slug/rsvp', (req, res) => {
  const inv = db.invitations.find((i) => i.slug === req.params.slug);
  if (!inv) return res.status(404).json({ error: 'Undangan tidak ditemukan.' });

  const { name, attendance, guestCount, message } = req.body || {};
  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'Nama wajib diisi.' });
  }
  if (!message || !message.trim()) {
    return res.status(400).json({ error: 'Ucapan dan doa wajib diisi.' });
  }

  const validAttendance = ['hadir', 'tidak_hadir', 'ragu'].includes(attendance)
    ? attendance
    : 'hadir';

  const entry = {
    id: `rsvp-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
    invitationId: inv.id,
    name: name.trim().slice(0, 80),
    attendance: validAttendance,
    guestCount: Math.max(1, Math.min(10, Number(guestCount) || 1)),
    message: message.trim().slice(0, 600),
    createdAt: new Date().toISOString(),
  };

  db.rsvps.unshift(entry);
  saveDB(db);
  res.status(201).json(entry);
});

// Serve built frontend locally (on Vercel, dist/ is served directly by CDN via vercel.json)
if (!IS_VERCEL && fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api/') && !req.path.startsWith('/uploads/')) {
      return res.sendFile('index.html', { root: DIST_DIR });
    }
    next();
  });
}

// Error handler (including multer errors)
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(400).json({ error: err.message || 'Terjadi kesalahan pada server.' });
});

if (!IS_VERCEL) {
  app.listen(PORT, () => {
    console.log(`Janji Kita server berjalan di http://localhost:${PORT}`);
  });
}

export default app;
