/**
 * studio-server.js — API Local + Servidor de Mídia do MotionStudio AI (Fase 6)
 * Porta API: 4173 | Vite dev server: 5173 (ou serve dist-studio em produção)
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const root = path.resolve(__dirname, '..');
const PORT = 4173;

const renderQueue = [];
let activeJob = null;

function readJsonDir(dirRel) {
  const dir = path.join(root, dirRel);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.json') && !f.endsWith('.schema.json'))
    .sort()
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
}

function readProjects() {
  const projDir = path.join(root, 'projects');
  if (!fs.existsSync(projDir)) return [];
  const list = [];
  for (const entry of fs.readdirSync(projDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const vPath = path.join(projDir, entry.name, 'video.json');
    if (fs.existsSync(vPath)) {
      list.push(JSON.parse(fs.readFileSync(vPath, 'utf8')));
    }
  }
  return list;
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

function processNextRender() {
  if (activeJob || renderQueue.length === 0) return;
  const job = renderQueue.shift();
  activeJob = { ...job, status: 'rendering', progress: 10, startedAt: new Date().toISOString() };

  const outRel = `renders/studio_${job.projectId}_${job.formato.replace(':', 'x')}.mp4`;
  const propsJson = JSON.stringify({ document: job.document });
  const args = [
    'remotion',
    'render',
    'src/index.ts',
    'StoryReel-ExemploVampira',
    outRel,
    '--gl=angle',
    `--props=${propsJson}`,
  ];

  const child = spawn('npx', args, { cwd: root, shell: true });
  child.stdout.on('data', (d) => {
    const m = d.toString().match(/Rendered\s+(\d+)\/(\d+)/);
    if (m && activeJob) {
      activeJob.progress = Math.min(95, Math.round((Number(m[1]) / Number(m[2])) * 90) + 5);
    }
  });
  child.on('close', (code) => {
    if (activeJob) {
      activeJob.status = code === 0 ? 'done' : 'failed';
      activeJob.progress = code === 0 ? 100 : activeJob.progress;
      activeJob.output = outRel;
      activeJob.finishedAt = new Date().toISOString();
    }
    setTimeout(() => {
      activeJob = null;
      processNextRender();
    }, 3000);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    return res.end();
  }

  const url = (req.url || '/').split('?')[0];

  try {
    if (req.method === 'GET' && url === '/api/state') {
      return sendJson(res, 200, {
        characters: readJsonDir('characters'),
        brands: readJsonDir('brands'),
        styles: readJsonDir('styles'),
        templates: readJsonDir('templates'),
        projects: readProjects(),
      });
    }

    if (req.method === 'POST' && url === '/api/projects') {
      const doc = await parseBody(req);
      if (!doc.id) return sendJson(res, 400, { error: 'id obrigatório' });
      const dir = path.join(root, 'projects', doc.id);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'video.json'), JSON.stringify(doc, null, 2) + '\n', 'utf8');
      return sendJson(res, 200, { ok: true, id: doc.id });
    }

    if (req.method === 'POST' && url === '/api/brands') {
      const brand = await parseBody(req);
      if (!brand.id) return sendJson(res, 400, { error: 'id obrigatório' });
      fs.writeFileSync(
        path.join(root, 'brands', `${brand.id}.json`),
        JSON.stringify(brand, null, 2) + '\n',
        'utf8'
      );
      return sendJson(res, 200, { ok: true, id: brand.id });
    }

    if (req.method === 'POST' && url === '/api/characters') {
      const char = await parseBody(req);
      if (!char.id) return sendJson(res, 400, { error: 'id obrigatório' });
      fs.writeFileSync(
        path.join(root, 'characters', `${char.id}.json`),
        JSON.stringify(char, null, 2) + '\n',
        'utf8'
      );
      return sendJson(res, 200, { ok: true, id: char.id });
    }

    if (req.method === 'POST' && url === '/api/render') {
      const body = await parseBody(req);
      renderQueue.push({
        id: `job-${Date.now()}`,
        projectId: body.document?.id || 'projeto',
        formato: body.document?.formato || '9:16',
        document: body.document,
      });
      processNextRender();
      return sendJson(res, 202, { ok: true, queued: renderQueue.length, activeJob });
    }

    if (req.method === 'GET' && url === '/api/render-status') {
      return sendJson(res, 200, { activeJob, queued: renderQueue.length });
    }

    return sendJson(res, 404, { error: 'Rota não encontrada' });
  } catch (err) {
    return sendJson(res, 500, { error: err.message });
  }
});

server.listen(PORT, () => {
  console.log(`[Studio API] Rodando em http://localhost:${PORT}`);
});

