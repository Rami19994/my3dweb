import 'dotenv/config';
import pg from 'pg';
import { defaultSettings, defaultProjects } from '../src/defaultPortfolioData.js';
import { hashPassword } from './auth.js';

const { Pool } = pg;

export function getDbConfig() {
  if (process.env.DATABASE_URL) {
    const parsed = new URL(process.env.DATABASE_URL);
    const sslMode = parsed.searchParams.get('sslmode');
    const disableSsl = sslMode === 'disable';
    return {
      host: parsed.hostname,
      port: Number(parsed.port || 5432),
      user: decodeURIComponent(parsed.username),
      password: decodeURIComponent(parsed.password),
      database: decodeURIComponent(parsed.pathname.replace(/^\//, '') || 'postgres'),
      ssl: disableSsl ? false : { rejectUnauthorized: true },
      max: 5,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
    };
  }

  if (process.env.DB_HOST && process.env.DB_USER) {
    return {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 5432),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'postgres',
      ssl: process.env.DB_SSL === 'false' ? false : { rejectUnauthorized: true },
      max: 5,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
    };
  }

  return null;
}

export function getPool() {
  if (!globalThis.__cosmosPgPool) {
    const config = getDbConfig();
    if (!config) {
      throw new Error('Database configuration missing. Set DATABASE_URL or DB_HOST/DB_USER/DB_PASSWORD in environment variables.');
    }
    globalThis.__cosmosPgPool = new Pool(config);
    globalThis.__cosmosPgPool.on('error', (err) => {
      console.error('Unexpected PostgreSQL pool error:', err.message);
    });
  }
  return globalThis.__cosmosPgPool;
}

let initPromise = null;

export async function ensureInitialized() {
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const pool = getPool();

    await pool.query(`
      CREATE TABLE IF NOT EXISTS site_settings (
        key VARCHAR(100) PRIMARY KEY,
        value JSONB NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS projects (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT NOT NULL DEFAULT '',
        image TEXT NOT NULL DEFAULT '',
        gallery JSONB NOT NULL DEFAULT '[]',
        video TEXT NOT NULL DEFAULT '',
        videos JSONB NOT NULL DEFAULT '[]',
        demo TEXT NOT NULL DEFAULT '',
        github TEXT NOT NULL DEFAULT '',
        iframe TEXT NOT NULL DEFAULT '',
        tags JSONB NOT NULL DEFAULT '[]',
        sort_order INT NOT NULL DEFAULT 0,
        visible BOOLEAN NOT NULL DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Arabic text, client name and result of each project
    await pool.query(`ALTER TABLE projects ADD COLUMN IF NOT EXISTS details JSONB NOT NULL DEFAULT '{}'`);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS media_files (
        id VARCHAR(64) PRIMARY KEY,
        filename VARCHAR(255) NOT NULL,
        mime_type VARCHAR(120) NOT NULL,
        total_size BIGINT NOT NULL DEFAULT 0,
        chunk_size INT NOT NULL DEFAULT 2097152,
        chunk_count INT NOT NULL DEFAULT 0,
        status VARCHAR(20) NOT NULL DEFAULT 'uploading',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS media_chunks (
        media_id VARCHAR(64) NOT NULL,
        chunk_index INT NOT NULL,
        data BYTEA NOT NULL,
        PRIMARY KEY (media_id, chunk_index)
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id SERIAL PRIMARY KEY,
        name VARCHAR(200) NOT NULL,
        email VARCHAR(200) NOT NULL,
        subject VARCHAR(300) NOT NULL DEFAULT '',
        message TEXT NOT NULL,
        is_read BOOLEAN NOT NULL DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Seed initial site settings if not present
    await pool.query(
      `INSERT INTO site_settings (key, value) VALUES ('config', $1) ON CONFLICT (key) DO NOTHING`,
      [JSON.stringify(defaultSettings)]
    );

    // Seed initial projects once
    const metaRes = await pool.query(`SELECT value FROM site_settings WHERE key = 'meta'`);
    const meta = metaRes.rows[0]?.value || {};
    if (!meta.projectsSeeded) {
      const countRes = await pool.query(`SELECT COUNT(*) AS cnt FROM projects`);
      const existingCount = Number(countRes.rows[0]?.cnt || 0);
      if (existingCount === 0) {
        for (const p of defaultProjects) {
          await pool.query(
            `INSERT INTO projects (title, description, image, gallery, video, videos, demo, github, iframe, tags, sort_order, visible)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
            [
              p.title,
              p.description,
              p.image,
              JSON.stringify(p.gallery || []),
              p.video || '',
              JSON.stringify(p.videos || []),
              p.demo || '',
              p.github || '',
              p.iframe || '',
              JSON.stringify(p.tags || []),
              p.sort_order || 0,
              p.visible !== false,
            ]
          );
        }
      }
      await pool.query(
        `INSERT INTO site_settings (key, value) VALUES ('meta', $1)
         ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = CURRENT_TIMESTAMP`,
        [JSON.stringify({ ...meta, projectsSeeded: true })]
      );
    }

    // Seed initial admin user if none exists
    const adminRes = await pool.query(`SELECT COUNT(*) AS cnt FROM admin_users`);
    if (Number(adminRes.rows[0]?.cnt || 0) === 0) {
      const initUser = process.env.ADMIN_INITIAL_USER || 'admin';
      const initPass = process.env.ADMIN_INITIAL_PASSWORD || 'cosmos4tec2026';
      const hashed = hashPassword(initPass);
      await pool.query(
        `INSERT INTO admin_users (username, password_hash) VALUES ($1, $2) ON CONFLICT (username) DO NOTHING`,
        [initUser, hashed]
      );
    }

    return true;
  })().catch((err) => {
    initPromise = null;
    throw err;
  });

  return initPromise;
}

