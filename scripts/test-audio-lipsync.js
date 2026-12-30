/**
 * test-audio-lipsync.js — Testes unitários do módulo de visemas, lip-sync e SRT (Fase 4)
 */
const assert = require('assert');
const { buildWordTimestamps, buildVisemeTrack, buildSrt } = require('./audio-pipeline');

const words = buildWordTimestamps('Calma Beto olha bem para aquela janela', 3.0);
assert.strictEqual(words.length, 7, 'Deve gerar 7 timestamps de palavras');
assert.ok(words[0].startSec < words[0].endSec);
assert.ok(words[6].endSec <= 3.0);

const { track, maxDiffFrames } = buildVisemeTrack(words, 3.0, 60, 3);
assert.strictEqual(track.length, 180, '3.0s @ 60fps = 180 frames');
assert.strictEqual(track[0], 'neutral', 'Início em pausa deve estar em repouso (neutral)');
assert.ok(maxDiffFrames <= 2, `Diferença máxima de sincronia deve ser <= 2 frames, obteve ${maxDiffFrames}`);

// Verify smoothing: no single-frame isolated viseme runs (except possibly at very last frame)
let shortRuns = 0;
let runLen = 1;
for (let i = 1; i < track.length - 1; i++) {
  if (track[i] === track[i - 1]) runLen++;
  else {
    if (runLen < 2 && i - runLen > 0) shortRuns++;
    runLen = 1;
  }
}
assert.strictEqual(shortRuns, 0, 'Não deve haver tremedeira de 1 frame entre visemas');

const srt = buildSrt([{ offsetSec: 0, words }], 4);
assert.ok(srt.includes('00:00:00,'), 'SRT deve conter timestamp formatado');
assert.ok(srt.includes('Calma Beto olha bem'), 'SRT deve agrupar palavras');

console.log('[PASS] test-audio-lipsync.js: todas as asserções passaram.');

