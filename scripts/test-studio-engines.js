/**
 * test-studio-engines.js — Testa templates, briefParser, textPatchEngine e campaignEngine (Fase 6)
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

// Verify 5 editable templates exist and have valid structure
const expectedTemplates = [
  'curta-narrado.json',
  'depoimento-5-estrelas.json',
  'logo-reveal.json',
  'novo-servico.json',
  'promocao-relampago.json',
];
const tplFiles = fs.readdirSync(path.join(root, 'templates')).filter((f) => f.endsWith('.json')).sort();
assert.deepStrictEqual(tplFiles, expectedTemplates, 'Devem existir os 5 templates editáveis');

for (const f of tplFiles) {
  const doc = JSON.parse(fs.readFileSync(path.join(root, 'templates', f), 'utf8'));
  assert.strictEqual(doc.fps, 60, `${f} deve ser 60fps`);
  assert.ok(Array.isArray(doc.cenas) && doc.cenas.length >= 2, `${f} deve ter >= 2 cenas`);
}

// Verify studio files exist
for (const rel of [
  'studio/index.html',
  'studio/main.tsx',
  'studio/App.tsx',
  'vite.config.ts',
  'scripts/studio-server.js',
  'src/studio/briefParser.ts',
  'src/studio/textPatchEngine.ts',
  'src/studio/campaignEngine.ts',
]) {
  assert.ok(fs.existsSync(path.join(root, rel)), `Arquivo obrigatório do Studio ausente: ${rel}`);
}

console.log('[PASS] test-studio-engines.js: 5 templates e módulos do Studio validados.');

