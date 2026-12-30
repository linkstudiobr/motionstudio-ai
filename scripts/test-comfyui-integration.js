/**
 * test-comfyui-integration.js — Valida workflows JSON, manifesto de modelos e gitignore de pesos
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

for (const rel of [
  'workflows/comfyui/sdxl_character_sheet.json',
  'workflows/comfyui/flux_schnell_gguf_character_sheet.json',
  'workflows/comfyui/models-manifest.json',
  'scripts/comfyui-client.js',
]) {
  const full = path.join(root, rel);
  assert.ok(fs.existsSync(full), `Arquivo ausente: ${rel}`);
  if (rel.endsWith('.json')) {
    JSON.parse(fs.readFileSync(full, 'utf8'));
  }
}

const manifest = JSON.parse(
  fs.readFileSync(path.join(root, 'workflows/comfyui/models-manifest.json'), 'utf8')
);
assert.ok(Array.isArray(manifest.modelos) && manifest.modelos.length >= 4);
for (const m of manifest.modelos) {
  assert.ok(m.licenca && m.fonte && m.papel, `Modelo ${m.id} sem metadados obrigatórios`);
}

const gitignore = fs.readFileSync(path.join(root, '.gitignore'), 'utf8');
for (const ext of ['*.safetensors', '*.gguf', '*.ckpt', '*.pth']) {
  assert.ok(gitignore.includes(ext), `.gitignore deve ignorar pesos ${ext}`);
}

console.log('[PASS] test-comfyui-integration.js: workflows, manifesto e .gitignore validados.');

