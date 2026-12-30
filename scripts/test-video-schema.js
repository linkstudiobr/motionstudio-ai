/**
 * test-video-schema.js — Valida os documentos declarativos de vídeo em projects/
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

const projectsToValidate = [
  'projects/exemplo-vampira/video.json',
  'projects/exemplo-anuncio/video.json',
];

const validProjectTypes = new Set(['curta-narrado', 'anuncio', 'institucional', 'explainer', 'logo-reveal', 'social']);
const validSceneTypes = new Set(['fala-personagem', 'produto', 'oferta', 'texto-cinetico', 'infografico', 'depoimento', 'cta', 'assinatura-marca']);

for (const rel of projectsToValidate) {
  const full = path.join(root, rel);
  assert.ok(fs.existsSync(full), `Arquivo não encontrado: ${rel}`);
  const doc = JSON.parse(fs.readFileSync(full, 'utf8'));

  assert.ok(validProjectTypes.has(doc.tipo), `${rel}: tipo inválido`);
  assert.strictEqual(doc.fps, 60, `${rel}: fps deve ser 60`);
  assert.ok(fs.existsSync(path.join(root, 'brands', `${doc.brandId}.json`)), `${rel}: brandId inexistente`);
  assert.ok(fs.existsSync(path.join(root, 'styles', `${doc.styleId}.json`)), `${rel}: styleId inexistente`);
  for (const cid of doc.elenco) {
    assert.ok(fs.existsSync(path.join(root, 'characters', `${cid}.json`)), `${rel}: characterId inexistente: ${cid}`);
  }
  assert.ok(Array.isArray(doc.cenas) && doc.cenas.length >= 1, `${rel}: cenas inválidas`);

  const seenIds = new Set();
  let totalSec = 0;
  for (const c of doc.cenas) {
    assert.ok(!seenIds.has(c.id), `${rel}: cena id duplicado: ${c.id}`);
    seenIds.add(c.id);
    assert.ok(validSceneTypes.has(c.tipo), `${rel}: tipo de cena inválido: ${c.tipo}`);
    if (c.tipo === 'fala-personagem') {
      assert.ok(c.fala && c.fala.texto, `${rel}: ${c.id} exige fala.texto`);
      totalSec += (c.fala.duracao_audio_segundos || 2.5) + (c.respiro_segundos || 0.35);
    } else {
      totalSec += c.duracao_segundos || 3.0;
    }
  }
  console.log(`[PASS] ${rel} (${doc.tipo}, ${doc.cenas.length} cenas, ${totalSec.toFixed(1)}s @ 60fps)`);
}

console.log('[PASS] test-video-schema.js: todos os documentos de vídeo validados com sucesso.');

