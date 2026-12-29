// Servidor local sem dependências: serve o preview e aceita POST /save?path=...
// para gravar arquivos (GLB, PNG, JSON) em assets/ e processo_de_criacao/.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 5178);
const WRITABLE = ['assets', 'processo_de_criacao'];
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.glb': 'model/gltf-binary',
  '.css': 'text/css', '.md': 'text/markdown; charset=utf-8', '.svg': 'image/svg+xml',
};

function safe(rel) {
  const p = path.resolve(ROOT, '.' + path.sep + decodeURIComponent(rel));
  if (!p.startsWith(ROOT)) throw new Error('fora da raiz');
  return p;
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  try {
    if (req.method === 'POST' && url.pathname === '/save') {
      const rel = url.searchParams.get('path') || '';
      const dst = safe(rel);
      const top = path.relative(ROOT, dst).split(path.sep)[0];
      if (!WRITABLE.includes(top)) { res.writeHead(403); return res.end('somente assets/ ou processo_de_criacao/'); }
      const chunks = [];
      req.on('data', (c) => chunks.push(c));
      req.on('end', () => {
        let buf = Buffer.concat(chunks);
        if (url.searchParams.get('dataurl')) buf = Buffer.from(buf.toString().split(',')[1], 'base64');
        fs.mkdirSync(path.dirname(dst), { recursive: true });
        fs.writeFileSync(dst, buf);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, path: path.relative(ROOT, dst), bytes: buf.length }));
      });
      return;
    }
    let file = safe(url.pathname === '/' ? '/index.html' : url.pathname);
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) { res.writeHead(404); return res.end('404'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store', 'Content-Length': fs.statSync(file).size });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  } catch (e) {
    res.writeHead(500); res.end(String(e));
  }
}).listen(PORT, () => console.log(`Preview pronto em http://localhost:${PORT}`));
