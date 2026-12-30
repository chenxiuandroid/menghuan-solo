import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createInitialGameState } from '../shared/engine.js';
import { GameState } from '../shared/types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../..');
const SAVE_DIR = path.join(ROOT_DIR, 'saves');
const SAVE_FILE = path.join(SAVE_DIR, 'slot1.json');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

fs.mkdirSync(SAVE_DIR, { recursive: true });

function loadSave(): GameState {
  try {
    if (fs.existsSync(SAVE_FILE)) {
      const raw = fs.readFileSync(SAVE_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as GameState;
      if (parsed && Array.isArray(parsed.heroes) && parsed.heroes.length === 5) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('[save] Failed to read slot1.json, creating fresh save:', err);
  }
  const fresh = createInitialGameState();
  writeSave(fresh);
  return fresh;
}

function writeSave(state: GameState): void {
  state.updatedAt = Date.now();
  fs.mkdirSync(SAVE_DIR, { recursive: true });
  fs.writeFileSync(SAVE_FILE, JSON.stringify(state, null, 2), 'utf-8');
}

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, game: '长安幻梦 · 单人五开版', savePath: SAVE_FILE });
});

// Load saved state
app.get('/api/state', (_req, res) => {
  const state = loadSave();
  res.json(state);
});

// Persist state
app.put('/api/state', (req, res) => {
  const incoming = req.body as GameState;
  if (!incoming || !Array.isArray(incoming.heroes) || incoming.heroes.length !== 5) {
    res.status(400).json({ error: 'Invalid game state payload' });
    return;
  }
  writeSave(incoming);
  res.json({ ok: true, updatedAt: incoming.updatedAt });
});

// Reset save to fresh 5-account squad
app.post('/api/reset', (_req, res) => {
  const fresh = createInitialGameState();
  writeSave(fresh);
  res.json(fresh);
});

// Serve static built frontend if dist/ exists, plus public/ assets
app.use('/assets', express.static(path.join(PUBLIC_DIR, 'assets')));
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

const PORT = Number(process.env.PORT ?? 3456);
app.listen(PORT, () => {
  console.log(`[长安幻梦] Node server running on http://localhost:${PORT}`);
});
