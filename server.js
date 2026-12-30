import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const BLOCKED_FILES = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/bun.lock',
  '/bun.lockb',
  '/metadata.json',
]);

app.use((req, res, next) => {
  let normalizedPath;
  try {
    normalizedPath = decodeURIComponent(req.path).toLowerCase();
  } catch {
    return res.status(400).type('text').send('Bad Request');
  }
  if (
    normalizedPath.startsWith('/node_modules') ||
    normalizedPath.startsWith('/.') ||
    BLOCKED_FILES.has(normalizedPath)
  ) {
    return res.status(404).type('text').send('Not Found');
  }
  next();
});

app.use(express.static(__dirname, { dotfiles: 'ignore' }));

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use((_req, res) => {
  res.status(404).type('text').send('Not Found');
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
