/**
 * test-formats-styles.js — Testes unitários para estilos (styles/) e formatos/zonas seguras
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

// 1. Validate 4 style presets exist
const expectedStyles = ['cartoon-pintado', 'editorial-comercial', 'flat-chibi', 'poster-limitado'];
const styleFiles = fs
  .readdirSync(path.join(root, 'styles'))
  .filter((f) => f.endsWith('.json') && !f.endsWith('.schema.json'))
  .sort();

assert.deepStrictEqual(
  styleFiles.map((f) => f.replace('.json', '')),
  expectedStyles,
  'Devem existir os 4 presets de estilo esperados'
);

for (const id of expectedStyles) {
  const s = JSON.parse(fs.readFileSync(path.join(root, 'styles', `${id}.json`), 'utf8'));
  assert.strictEqual(s.id, id);
  assert.ok(s.legenda.tamanho_px >= 28, `${id}: fonte da legenda >= 28px`);
}

// 2. Validate safeZones.ts contains versioned metadata and all 4 formats
const safeZonesSrc = fs.readFileSync(path.join(root, 'src', 'formats', 'safeZones.ts'), 'utf8');
for (const fmt of ["'9:16'", "'4:5'", "'1:1'", "'16:9'"]) {
  assert.ok(safeZonesSrc.includes(fmt), `Formato ${fmt} deve existir em safeZones.ts`);
}
for (const plat of ['tiktok:', "'instagram-reels':", "'youtube-shorts':", "'meta-feed':", 'youtube:', 'universal:']) {
  assert.ok(safeZonesSrc.includes(plat), `Plataforma ${plat} deve existir em safeZones.ts`);
}
assert.ok(safeZonesSrc.includes('atualizado_em:'), 'Zonas seguras devem registrar data de atualização');
assert.ok(safeZonesSrc.includes('fonte:'), 'Zonas seguras devem registrar fonte de referência');

console.log('[PASS] test-formats-styles.js: todas as asserções passaram (4 estilos + 4 formatos + zonas seguras versionadas).');

