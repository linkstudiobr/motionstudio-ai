/**
 * test-registry.js — Testes unitários do registro de personagens e brand kits
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

const expectedIds = [
  'beto', 'cida', 'corvo', 'dona-marta', 'elena', 'kai', 'kora', 'lua',
  'mestre-bambu', 'nina', 'pipo', 'rafa', 'sombra', 'teo', 'tio-joca', 'vulto', 'zig'
];
const charFiles = fs
  .readdirSync(path.join(root, 'characters'))
  .filter((f) => f.endsWith('.json') && !f.endsWith('.schema.json'))
  .sort();

assert.deepStrictEqual(
  charFiles.map((f) => f.replace('.json', '')),
  expectedIds,
  'Devem existir os 17 personagens canônicos (5 Pixal V3 + 12 elenco 2D)'
);

for (const id of expectedIds) {
  const sheet = JSON.parse(fs.readFileSync(path.join(root, 'characters', `${id}.json`), 'utf8'));
  assert.strictEqual(sheet.id, id);
  assert.strictEqual(sheet.modelo.rig_23_ossos, true);
  assert.strictEqual(sheet.animacoes_disponiveis.length, 18, `${id} deve ter as 18 animações canônicas`);
  assert.ok(sheet.voz_vinculada && sheet.voz_vinculada.engine === 'voicestudio');
}

// Verify default brand kit linkstudio.json
const brand = JSON.parse(fs.readFileSync(path.join(root, 'brands', 'linkstudio.json'), 'utf8'));
assert.strictEqual(brand.id, 'linkstudio');
assert.strictEqual(brand.padrao, true);
assert.strictEqual(brand.contato.whatsapp, 'PREENCHER', 'Não inventar WhatsApp');
assert.strictEqual(brand.contato.endereco, 'PREENCHER', 'Não inventar endereço');
assert.strictEqual(brand.contato.horario, 'PREENCHER', 'Não inventar horário');
assert.ok(fs.existsSync(path.join(root, brand.logo.caminho)), 'Logo oficial deve existir');

console.log('[PASS] test-registry.js: todas as asserções passaram (5 personagens + 1 brand kit).');

