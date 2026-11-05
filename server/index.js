import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import apiApp from './app.js';
import { ensureInitialized } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, '../dist');

const app = express();

app.use((req, res, next) => {
  if (req.url.startsWith('/api')) {
    return apiApp(req, res, next);
  }
  return next();
});

app.use(express.static(distPath));

app.use((_req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

const PORT = Number(process.env.PORT || 3000);

ensureInitialized()
  .then(() => {
    console.log('Connected to cosmos4tec PostgreSQL database & verified schema.');
  })
  .catch((err) => {
    console.error('Database initialization warning:', err.message);
  });

app.listen(PORT, () => {
  console.log(`cosmos4tec server running on http://localhost:${PORT}`);
});
