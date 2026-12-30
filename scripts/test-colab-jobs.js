/**
 * test-colab-jobs.js — Testa geração do manifesto Colab, guarda de créditos e notebook .ipynb
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { generateColabJob } = require('./colab-job-generator');

const manifest = generateColabJob('8b-elena-consistency', 'L4');
assert.strictEqual(manifest.gpuTarget, 'L4');
assert.strictEqual(manifest.checkpointPerScene, true);
assert.ok(manifest.estimatedComputeUnits > 0, 'Deve estimar créditos antes de rodar');

const nbPath = path.resolve(__dirname, '../jobs/colab/8b-elena-consistency/MotionStudio_Colab_Runner.ipynb');
assert.ok(fs.existsSync(nbPath), 'Notebook .ipynb deve ser gerado');
const nb = JSON.parse(fs.readFileSync(nbPath, 'utf8'));
assert.strictEqual(nb.nbformat, 4);
assert.ok(nb.cells.length >= 4);

console.log('[PASS] test-colab-jobs.js: manifesto Colab, guarda de créditos e .ipynb validados.');

