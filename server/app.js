import crypto from 'node:crypto';
import express from 'express';
import { getPool, ensureInitialized } from './db.js';
import { verifyPassword, hashPassword, signToken, requireAdmin } from './auth.js';
import { defaultSettings, mergeWithDefaults } from '../src/defaultPortfolioData.js';

const CHUNK_SIZE = 2 * 1024 * 1024; // 2 MB per chunk (safe for TiDB 6MB row limit & Vercel 4.5MB limit)

const apiApp = express();

apiApp.use(express.json({ limit: '4mb' }));

const DETAIL_FIELDS = ['title_ar', 'description_ar', 'client', 'client_ar', 'result', 'result_ar'];

// Returns null when the request carries none of the fields, so an update keeps the stored ones.
function pickProjectDetails(body) {
  if (!DETAIL_FIELDS.some((key) => body[key] !== undefined)) return null;
  return JSON.stringify(Object.fromEntries(DETAIL_FIELDS.map((key) => [key, String(body[key] || '').trim()])));
}

function normalizeProjectRow(row) {
  if (!row) return null;
  const parseArr = (val) => {
    if (Array.isArray(val)) return val;
    if (typeof val === 'string') {
      try {
        const parsed = JSON.parse(val);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }
    return [];
  };
  return {
    id: Number(row.id),
    title: row.title || '',
    description: row.description || '',
    ...Object.fromEntries(DETAIL_FIELDS.map((key) => [key, row.details?.[key] || ''])),
    image: row.image || '',
    gallery: parseArr(row.gallery),
    video: row.video || '',
    videos: parseArr(row.videos),
    demo: row.demo || '',
    github: row.github || '',
    iframe: row.iframe || '',
    tags: parseArr(row.tags),
    sort_order: Number(row.sort_order || 0),
    visible: row.visible !== false,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

// Health check
apiApp.get('/api/health', async (_req, res) => {
  try {
    await ensureInitialized();
    const pool = getPool();
    await pool.query('SELECT 1');
    res.json({ ok: true, database: 'connected' });
  } catch (err) {
    console.error('Health check failed:', err.message);
    res.status(500).json({ ok: false, database: 'disconnected', error: err.message });
  }
});

// Public portfolio data (settings + visible projects)
apiApp.get('/api/portfolio', async (_req, res) => {
  await ensureInitialized();
  const pool = getPool();
  const [settingsRes, projectsRes] = await Promise.all([
    pool.query(`SELECT value FROM site_settings WHERE key = 'config'`),
    pool.query(`SELECT * FROM projects WHERE visible = TRUE ORDER BY sort_order ASC, id ASC`),
  ]);

  const savedSettings = settingsRes.rows[0]?.value || {};
  const settings = mergeWithDefaults(savedSettings);
  const projects = projectsRes.rows.map(normalizeProjectRow);

  res.setHeader('Cache-Control', 'no-store');
  res.json({ settings, projects });
});

// Public contact form submission
apiApp.post('/api/contact', async (req, res) => {
  await ensureInitialized();
  const { name, email, subject = '', message } = req.body || {};
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'يرجى تعبئة الاسم والبريد الإلكتروني والرسالة.' });
  }
  const pool = getPool();
  await pool.query(
    `INSERT INTO contact_messages (name, email, subject, message) VALUES ($1, $2, $3, $4)`,
    [name.trim().slice(0, 200), email.trim().slice(0, 200), subject.trim().slice(0, 300), message.trim().slice(0, 5000)]
  );
  res.json({ ok: true });
});

// Public media serving with HTTP Range support for smooth video streaming
apiApp.get('/api/media/:id', async (req, res) => {
  await ensureInitialized();
  const pool = getPool();
  const mediaId = req.params.id;

  const metaRes = await pool.query(
    `SELECT id, filename, mime_type, total_size, chunk_size, chunk_count
     FROM media_files WHERE id = $1 AND status = 'ready'`,
    [mediaId]
  );

  if (metaRes.rows.length === 0) {
    return res.status(404).json({ error: 'Media file not found' });
  }

  const meta = metaRes.rows[0];
  const totalSize = Number(meta.total_size);
  const chunkSize = Number(meta.chunk_size || CHUNK_SIZE);
  const mimeType = meta.mime_type || 'application/octet-stream';
  const rangeHeader = req.headers.range;

  res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('Content-Type', mimeType);
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');

  if (totalSize === 0) {
    res.setHeader('Content-Length', 0);
    return res.status(200).end();
  }

  if (rangeHeader) {
    const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
    if (!match) {
      res.setHeader('Content-Range', `bytes */${totalSize}`);
      return res.status(416).end();
    }

    const start = match[1] ? parseInt(match[1], 10) : 0;
    const maxSliceEnd = Math.min(totalSize - 1, start + chunkSize - 1);
    const requestedEnd = match[2] ? parseInt(match[2], 10) : maxSliceEnd;
    const end = Math.min(requestedEnd, maxSliceEnd, totalSize - 1);

    if (start >= totalSize || start > end || start < 0) {
      res.setHeader('Content-Range', `bytes */${totalSize}`);
      return res.status(416).end();
    }

    const startChunk = Math.floor(start / chunkSize);
    const endChunk = Math.floor(end / chunkSize);

    const chunkRes = await pool.query(
      `SELECT chunk_index, data FROM media_chunks
       WHERE media_id = $1 AND chunk_index BETWEEN $2 AND $3
       ORDER BY chunk_index ASC`,
      [mediaId, startChunk, endChunk]
    );

    const combined = Buffer.concat(chunkRes.rows.map((r) => Buffer.from(r.data)));
    const offsetInFirst = start - startChunk * chunkSize;
    const contentLength = end - start + 1;
    const slice = combined.subarray(offsetInFirst, offsetInFirst + contentLength);

    res.setHeader('Content-Range', `bytes ${start}-${start + slice.length - 1}/${totalSize}`);
    res.setHeader('Content-Length', slice.length);
    return res.status(206).end(slice);
  }

  // Full response (images & direct downloads)
  const chunkRes = await pool.query(
    `SELECT data FROM media_chunks WHERE media_id = $1 ORDER BY chunk_index ASC`,
    [mediaId]
  );
  const fullBuffer = Buffer.concat(chunkRes.rows.map((r) => Buffer.from(r.data)));
  res.setHeader('Content-Length', fullBuffer.length);
  return res.status(200).end(fullBuffer);
});

// ======================== ADMIN AUTH ========================

apiApp.post('/api/admin/login', async (req, res) => {
  await ensureInitialized();
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'يرجى إدخال اسم المستخدم وكلمة المرور.' });
  }

  const pool = getPool();
  const userRes = await pool.query(`SELECT * FROM admin_users WHERE username = $1`, [username.trim()]);
  const user = userRes.rows[0];

  if (!user || !verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ error: 'اسم المستخدم أو كلمة المرور غير صحيحة.' });
  }

  const token = signToken({
    sub: user.id,
    username: user.username,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  });

  res.json({ ok: true, token, username: user.username });
});

apiApp.get('/api/admin/me', requireAdmin, async (req, res) => {
  await ensureInitialized();
  res.json({ ok: true, username: req.admin.username, id: req.admin.sub });
});

apiApp.put('/api/admin/credentials', requireAdmin, async (req, res) => {
  await ensureInitialized();
  const { currentPassword, newUsername, newPassword } = req.body || {};
  if (!currentPassword) {
    return res.status(400).json({ error: 'يرجى إدخال كلمة المرور الحالية للتأكيد.' });
  }

  const pool = getPool();
  const userRes = await pool.query(`SELECT * FROM admin_users WHERE id = $1`, [req.admin.sub]);
  const user = userRes.rows[0];
  if (!user || !verifyPassword(currentPassword, user.password_hash)) {
    return res.status(401).json({ error: 'كلمة المرور الحالية غير صحيحة.' });
  }

  const updatedUsername = (newUsername || user.username).trim();
  const updatedHash = newPassword ? hashPassword(newPassword) : user.password_hash;

  if (!updatedUsername) {
    return res.status(400).json({ error: 'اسم المستخدم لا يمكن أن يكون فارغاً.' });
  }

  await pool.query(
    `UPDATE admin_users SET username = $1, password_hash = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3`,
    [updatedUsername, updatedHash, user.id]
  );

  const token = signToken({
    sub: user.id,
    username: updatedUsername,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  });

  res.json({ ok: true, token, username: updatedUsername });
});

// ======================== ADMIN SETTINGS ========================

apiApp.put('/api/admin/settings', requireAdmin, async (req, res) => {
  await ensureInitialized();
  const pool = getPool();
  const existingRes = await pool.query(`SELECT value FROM site_settings WHERE key = 'config'`);
  const current = mergeWithDefaults(existingRes.rows[0]?.value || {});
  const incoming = req.body || {};

  // contentVersion comes from the client: an admin page opened before an update
  // sends none, and its untouched old copy is then replaced by the new defaults.
  const next = { contentVersion: incoming.contentVersion, ar: {} };
  for (const section of Object.keys(defaultSettings)) {
    next[section] = { ...current[section], ...(incoming[section] || {}) };
  }
  for (const section of Object.keys(current.ar)) {
    next.ar[section] = { ...current.ar[section], ...(incoming.ar?.[section] || {}) };
  }
  const merged = mergeWithDefaults(next);

  await pool.query(
    `INSERT INTO site_settings (key, value, updated_at)
     VALUES ('config', $1, CURRENT_TIMESTAMP)
     ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = CURRENT_TIMESTAMP`,
    [JSON.stringify(merged)]
  );

  res.json({ ok: true, settings: merged });
});

// ======================== ADMIN PROJECTS ========================

apiApp.get('/api/admin/projects', requireAdmin, async (_req, res) => {
  await ensureInitialized();
  const pool = getPool();
  const projectsRes = await pool.query(`SELECT * FROM projects ORDER BY sort_order ASC, id ASC`);
  res.json({ ok: true, projects: projectsRes.rows.map(normalizeProjectRow) });
});

apiApp.post('/api/admin/projects', requireAdmin, async (req, res) => {
  await ensureInitialized();
  const pool = getPool();
  const p = req.body || {};
  if (!p.title?.trim()) {
    return res.status(400).json({ error: 'عنوان المشروع مطلوب.' });
  }

  const maxRes = await pool.query(`SELECT COALESCE(MAX(sort_order), 0) AS max_order FROM projects`);
  const nextOrder = Number(maxRes.rows[0]?.max_order || 0) + 1;

  const insertRes = await pool.query(
    `INSERT INTO projects (title, description, image, gallery, video, videos, demo, github, iframe, tags, sort_order, visible, details)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
     RETURNING *`,
    [
      p.title.trim(),
      p.description || '',
      p.image || '',
      JSON.stringify(Array.isArray(p.gallery) ? p.gallery : []),
      p.video || '',
      JSON.stringify(Array.isArray(p.videos) ? p.videos : []),
      p.demo || '',
      p.github || '',
      p.iframe || '',
      JSON.stringify(Array.isArray(p.tags) ? p.tags : []),
      p.sort_order ?? nextOrder,
      p.visible !== false,
      pickProjectDetails(p) || '{}',
    ]
  );

  res.json({ ok: true, project: normalizeProjectRow(insertRes.rows[0]) });
});

apiApp.put('/api/admin/projects/reorder', requireAdmin, async (req, res) => {
  await ensureInitialized();
  const { orderedIds } = req.body || {};
  if (!Array.isArray(orderedIds)) {
    return res.status(400).json({ error: 'orderedIds must be an array' });
  }
  const pool = getPool();
  for (let i = 0; i < orderedIds.length; i++) {
    await pool.query(`UPDATE projects SET sort_order = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2`, [
      i + 1,
      Number(orderedIds[i]),
    ]);
  }
  const projectsRes = await pool.query(`SELECT * FROM projects ORDER BY sort_order ASC, id ASC`);
  res.json({ ok: true, projects: projectsRes.rows.map(normalizeProjectRow) });
});

apiApp.put('/api/admin/projects/:id', requireAdmin, async (req, res) => {
  await ensureInitialized();
  const id = Number(req.params.id);
  const p = req.body || {};
  if (!p.title?.trim()) {
    return res.status(400).json({ error: 'عنوان المشروع مطلوب.' });
  }

  const pool = getPool();
  const updateRes = await pool.query(
    `UPDATE projects
     SET title = $1,
         description = $2,
         image = $3,
         gallery = $4,
         video = $5,
         videos = $6,
         demo = $7,
         github = $8,
         iframe = $9,
         tags = $10,
         sort_order = COALESCE($11, sort_order),
         visible = $12,
         details = COALESCE($13::jsonb, details),
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $14
     RETURNING *`,
    [
      p.title.trim(),
      p.description || '',
      p.image || '',
      JSON.stringify(Array.isArray(p.gallery) ? p.gallery : []),
      p.video || '',
      JSON.stringify(Array.isArray(p.videos) ? p.videos : []),
      p.demo || '',
      p.github || '',
      p.iframe || '',
      JSON.stringify(Array.isArray(p.tags) ? p.tags : []),
      p.sort_order !== undefined ? Number(p.sort_order) : null,
      p.visible !== false,
      pickProjectDetails(p),
      id,
    ]
  );

  if (updateRes.rows.length === 0) {
    return res.status(404).json({ error: 'المشروع غير موجود.' });
  }

  res.json({ ok: true, project: normalizeProjectRow(updateRes.rows[0]) });
});

apiApp.delete('/api/admin/projects/:id', requireAdmin, async (req, res) => {
  await ensureInitialized();
  const id = Number(req.params.id);
  const pool = getPool();
  await pool.query(`DELETE FROM projects WHERE id = $1`, [id]);
  res.json({ ok: true });
});

// ======================== ADMIN MEDIA UPLOAD ========================

apiApp.get('/api/admin/media', requireAdmin, async (_req, res) => {
  await ensureInitialized();
  const pool = getPool();
  const mediaRes = await pool.query(
    `SELECT id, filename, mime_type, total_size, created_at
     FROM media_files WHERE status = 'ready'
     ORDER BY created_at DESC LIMIT 200`
  );
  res.json({
    ok: true,
    files: mediaRes.rows.map((r) => ({
      id: r.id,
      filename: r.filename,
      mimeType: r.mime_type,
      totalSize: Number(r.total_size),
      url: `/api/media/${r.id}`,
      createdAt: r.created_at,
    })),
  });
});

apiApp.post('/api/admin/media/init', requireAdmin, async (req, res) => {
  await ensureInitialized();
  const { filename = 'upload.bin', mimeType = 'application/octet-stream', totalSize = 0 } = req.body || {};
  const sizeNum = Number(totalSize);
  if (sizeNum <= 0) {
    return res.status(400).json({ error: 'الملف فارغ.' });
  }

  const id = crypto.randomUUID().replace(/-/g, '');
  const chunkCount = Math.ceil(sizeNum / CHUNK_SIZE);
  const pool = getPool();

  await pool.query(
    `INSERT INTO media_files (id, filename, mime_type, total_size, chunk_size, chunk_count, status)
     VALUES ($1, $2, $3, $4, $5, $6, 'uploading')`,
    [id, filename.slice(0, 250), mimeType.slice(0, 120), sizeNum, CHUNK_SIZE, chunkCount]
  );

  res.json({
    ok: true,
    id,
    chunkSize: CHUNK_SIZE,
    chunkCount,
    url: `/api/media/${id}`,
  });
});

apiApp.put(
  '/api/admin/media/:id/chunk/:chunkIndex',
  requireAdmin,
  express.raw({ type: 'application/octet-stream', limit: '4mb' }),
  async (req, res) => {
    await ensureInitialized();
    const mediaId = req.params.id;
    const chunkIndex = Number(req.params.chunkIndex);

    let buffer;
    if (Buffer.isBuffer(req.body)) {
      buffer = req.body;
    } else if (req.body instanceof Uint8Array) {
      buffer = Buffer.from(req.body);
    } else {
      const chunks = [];
      for await (const chunk of req) {
        chunks.push(Buffer.from(chunk));
      }
      buffer = Buffer.concat(chunks);
    }

    const pool = getPool();
    await pool.query(
      `INSERT INTO media_chunks (media_id, chunk_index, data)
       VALUES ($1, $2, $3)
       ON CONFLICT (media_id, chunk_index) DO UPDATE SET data = EXCLUDED.data`,
      [mediaId, chunkIndex, buffer]
    );

    res.json({ ok: true, chunkIndex, receivedBytes: buffer.length });
  }
);

apiApp.post('/api/admin/media/:id/complete', requireAdmin, async (req, res) => {
  await ensureInitialized();
  const mediaId = req.params.id;
  const pool = getPool();

  const statsRes = await pool.query(
    `SELECT COUNT(*) AS cnt, COALESCE(SUM(OCTET_LENGTH(data)), 0) AS actual_size
     FROM media_chunks WHERE media_id = $1`,
    [mediaId]
  );

  const actualSize = Number(statsRes.rows[0]?.actual_size || 0);
  const cnt = Number(statsRes.rows[0]?.cnt || 0);
  if (cnt === 0 || actualSize === 0) {
    return res.status(400).json({ error: 'لم يتم استلام بيانات الملف.' });
  }

  const updateRes = await pool.query(
    `UPDATE media_files
     SET status = 'ready', total_size = $1, chunk_count = $2
     WHERE id = $3
     RETURNING id, filename, mime_type, total_size, created_at`,
    [actualSize, cnt, mediaId]
  );

  if (updateRes.rows.length === 0) {
    return res.status(404).json({ error: 'جلسة الرفع غير موجودة.' });
  }

  const f = updateRes.rows[0];
  res.json({
    ok: true,
    file: {
      id: f.id,
      filename: f.filename,
      mimeType: f.mime_type,
      totalSize: Number(f.total_size),
      url: `/api/media/${f.id}`,
      createdAt: f.created_at,
    },
  });
});

apiApp.delete('/api/admin/media/:id', requireAdmin, async (req, res) => {
  await ensureInitialized();
  const mediaId = req.params.id;
  const pool = getPool();
  await pool.query(`DELETE FROM media_chunks WHERE media_id = $1`, [mediaId]);
  await pool.query(`DELETE FROM media_files WHERE id = $1`, [mediaId]);
  res.json({ ok: true });
});

// ======================== ADMIN MESSAGES INBOX ========================

apiApp.get('/api/admin/messages', requireAdmin, async (_req, res) => {
  await ensureInitialized();
  const pool = getPool();
  const msgRes = await pool.query(`SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 300`);
  res.json({ ok: true, messages: msgRes.rows });
});

apiApp.put('/api/admin/messages/:id/read', requireAdmin, async (req, res) => {
  await ensureInitialized();
  const id = Number(req.params.id);
  const { is_read = true } = req.body || {};
  const pool = getPool();
  await pool.query(`UPDATE contact_messages SET is_read = $1 WHERE id = $2`, [Boolean(is_read), id]);
  res.json({ ok: true });
});

apiApp.delete('/api/admin/messages/:id', requireAdmin, async (req, res) => {
  await ensureInitialized();
  const id = Number(req.params.id);
  const pool = getPool();
  await pool.query(`DELETE FROM contact_messages WHERE id = $1`, [id]);
  res.json({ ok: true });
});

// Error handler
apiApp.use((err, _req, res, _next) => {
  console.error('API Error:', err);
  res.status(err.status || 500).json({ error: err.message || 'حدث خطأ في الخادم.' });
});

export default apiApp;

