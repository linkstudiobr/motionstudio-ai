const fs = require('fs');
const path = require('path');

/**
 * GENERATE PLAQUINHA GOOGLE LINKSTUDIO SFX MASTER (60s @ 44.1kHz 16-bit Stereo)
 * Procedural synthesis of 100% synchronized, high-standard professional sound effects:
 * - 0s - 6s (Cena 1): Intro subtle swell & 5 delicate star tinks
 * - 6s - 14.3s (Cena 2): Smooth 3D orbital whoosh & spatial depth accent
 * - 14.3s - 24.3s (Cena 3): Smartphone approach, NFC pulse tone, notification ding & screen tap
 * - 24.3s - 33.0s (Cena 4): QR code laser sweep & success scan ping
 * - 33.0s - 41.0s (Cena 5): 5-star rating pop & submission confirmation chord
 * - 41.0s - 51.3s (Cena 6): Vignette positive accents
 * - 51.3s - 60.0s (Cena 7): Gold logo shimmer, LinkStudio signature chime & smooth fadeout
 */

function generatePlaquinhaSfx60s(outputPath) {
  const sampleRate = 44100;
  const numChannels = 2;
  const bytesPerSample = 2; // 16-bit
  const durationSeconds = 60.0;
  const totalSamples = Math.floor(sampleRate * durationSeconds);
  const dataSize = totalSamples * numChannels * bytesPerSample;
  const buffer = Buffer.alloc(44 + dataSize);

  // RIFF Header
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * numChannels * bytesPerSample, 28);
  buffer.writeUInt16LE(numChannels * bytesPerSample, 32);
  buffer.writeUInt16LE(bytesPerSample * 8, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  const leftChannel = new Float32Array(totalSamples);
  const rightChannel = new Float32Array(totalSamples);

  let seed = 12345;
  function random() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }

  function addSample(idx, leftVal, rightVal) {
    if (idx >= 0 && idx < totalSamples) {
      leftChannel[idx] += leftVal;
      rightChannel[idx] += rightVal;
    }
  }

  // 1. Chime / Sino Harmônico Cristalino
  function addChime(time, freq = 880, dur = 1.0, vol = 0.18, pan = 0) {
    const start = Math.floor(time * sampleRate);
    const count = Math.floor(dur * sampleRate);
    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-t * 4.0);
      const fundamental = Math.sin(2 * Math.PI * freq * t);
      const overtone1 = 0.35 * Math.sin(2 * Math.PI * freq * 2.01 * t);
      const overtone2 = 0.15 * Math.sin(2 * Math.PI * freq * 3.02 * t);
      const val = (fundamental + overtone1 + overtone2) * env * vol;
      const leftPan = (1 - pan) * 0.5;
      const rightPan = (1 + pan) * 0.5;
      addSample(start + i, val * leftPan, val * rightPan);
    }
  }

  // 2. Whoosh Suave e Aerodinâmico
  function addWhoosh(time, dur = 0.8, vol = 0.15, panStart = -0.5, panEnd = 0.5) {
    const start = Math.floor(time * sampleRate);
    const count = Math.floor(dur * sampleRate);
    let lastNoise = 0;
    for (let i = 0; i < count; i++) {
      const p = i / count;
      const t = i / sampleRate;
      const env = Math.sin(p * Math.PI);
      const white = (random() * 2 - 1);
      lastNoise = lastNoise * 0.94 + white * 0.06; // Lowpass filter
      const pan = panStart + (panEnd - panStart) * p;
      const leftPan = (1 - pan) * 0.5;
      const rightPan = (1 + pan) * 0.5;
      const val = lastNoise * env * vol * 2.5;
      addSample(start + i, val * leftPan, val * rightPan);
    }
  }

  // 3. Tom de Pulso NFC
  function addNfcPulse(time, vol = 0.16) {
    const start = Math.floor(time * sampleRate);
    const dur = 0.35;
    const count = Math.floor(dur * sampleRate);
    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const p = i / count;
      const freq = 600 + 700 * Math.sin(p * Math.PI * 0.5);
      const env = Math.sin(p * Math.PI) * Math.exp(-t * 2.0);
      const val = Math.sin(2 * Math.PI * freq * t) * env * vol;
      addSample(start + i, val * 0.5, val * 0.5);
    }
  }

  // 4. Laser Scan Sweep para QR Code
  function addLaserScan(time, dur = 0.5, vol = 0.14) {
    const start = Math.floor(time * sampleRate);
    const count = Math.floor(dur * sampleRate);
    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const p = i / count;
      const freq = 900 + 1500 * (1 - p);
      const env = Math.sin(p * Math.PI);
      const val = Math.sin(2 * Math.PI * freq * t) * env * vol;
      addSample(start + i, val * 0.45, val * 0.55);
    }
  }

  // 5. Pop / Micro-Toque de Estrela
  function addStarPop(time, freq = 1200, vol = 0.12, pan = 0) {
    const start = Math.floor(time * sampleRate);
    const dur = 0.15;
    const count = Math.floor(dur * sampleRate);
    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const p = i / count;
      const env = Math.exp(-t * 25.0);
      const val = Math.sin(2 * Math.PI * freq * t) * env * vol;
      const leftPan = (1 - pan) * 0.5;
      const rightPan = (1 + pan) * 0.5;
      addSample(start + i, val * leftPan, val * rightPan);
    }
  }

  // 6. Toque Háptico de Tela (Click Suave)
  function addHapticTap(time, vol = 0.16) {
    const start = Math.floor(time * sampleRate);
    const dur = 0.08;
    const count = Math.floor(dur * sampleRate);
    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-t * 40.0);
      const val = Math.sin(2 * Math.PI * 140 * t) * env * vol;
      addSample(start + i, val * 0.5, val * 0.5);
    }
  }

  // 7. Shimmer de Ouro / Cristal LinkStudio
  function addGoldShimmer(time, dur = 2.0, vol = 0.16) {
    const start = Math.floor(time * sampleRate);
    const count = Math.floor(dur * sampleRate);
    const freqs = [1046, 1318, 1568, 2093];
    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const p = i / count;
      const env = Math.sin(p * Math.PI) * Math.exp(-t * 1.2);
      let val = 0;
      freqs.forEach((f, idx) => {
        val += 0.25 * Math.sin(2 * Math.PI * f * t + idx * 1.3);
      });
      val *= env * vol;
      addSample(start + i, val * 0.5, val * 0.5);
    }
  }

  // =========================================================================
  // ORQUESTRAÇÃO DE SFX MINIMALISTAS E ELEGANTES (60 SEGUNDOS)
  // =========================================================================

  // --- CENA 1: Abertura (0s - 6s) ---
  addChime(0.4, 784, 1.2, 0.14, 0); // G5 intro
  // 5 estrelas reveladas
  addStarPop(2.2, 1046, 0.10, -0.3); // C6
  addStarPop(2.4, 1175, 0.10, -0.15); // D6
  addStarPop(2.6, 1318, 0.10, 0); // E6
  addStarPop(2.8, 1397, 0.10, 0.15); // F6
  addStarPop(3.0, 1568, 0.12, 0.3); // G6

  // --- CENA 2: Apresentação 3D (6.0s - 14.33s) ---
  // Troca Orbital 3D elegante e limpa
  addWhoosh(9.5, 1.0, 0.16, -0.4, 0.4);
  addChime(11.2, 880, 0.8, 0.12, 0.2); // A5 harmonico suave

  // --- CENA 3: Demonstração NFC (14.33s - 24.33s) ---
  addWhoosh(15.5, 0.7, 0.12, 0.4, -0.2); // Celular se aproxima
  addNfcPulse(17.8, 0.18); // Pulso NFC transmitindo
  addChime(19.2, 1760, 0.6, 0.15, 0.2); // Notificação no topo
  addHapticTap(21.0, 0.16); // Toque na notificação

  // --- CENA 4: Demonstração QR Code (24.33s - 33.0s) ---
  addLaserScan(26.6, 0.6, 0.14); // Varredura verde do laser
  addChime(28.2, 1568, 0.7, 0.16, 0); // Beep suave de leitura confirmada

  // --- CENA 5: Avaliação no Google (33.0s - 41.0s) ---
  addStarPop(34.8, 1318, 0.14, 0); // 5ª estrela tocada
  addHapticTap(38.2, 0.15); // Clique no botão enviar
  addChime(38.8, 1046, 1.0, 0.18, 0); // Acorde positivo de confirmação
  addChime(38.8, 1318, 1.0, 0.14, 0.1);
  addChime(38.8, 1568, 1.0, 0.12, -0.1);

  // --- CENA 6: Benefícios Comerciais (41.0s - 51.33s) ---
  addWhoosh(42.5, 0.6, 0.10, -0.3, 0.3); // Transição vinheta 1
  addWhoosh(46.0, 0.6, 0.10, 0.3, -0.3); // Transição vinheta 2

  // --- CENA 7: Encerramento LinkStudio CTA (51.33s - 60.0s) ---
  addGoldShimmer(52.8, 1.8, 0.16); // Shimmer dourado na logo oficial
  addChime(55.2, 880, 1.5, 0.20, 0); // Chime de encerramento LinkStudio
  addChime(55.2, 1760, 1.5, 0.14, 0);

  // Normalização e Limitação
  let maxAmp = 0;
  for (let i = 0; i < totalSamples; i++) {
    const leftAbs = Math.abs(leftChannel[i]);
    const rightAbs = Math.abs(rightChannel[i]);
    if (leftAbs > maxAmp) maxAmp = leftAbs;
    if (rightAbs > maxAmp) maxAmp = rightAbs;
  }

  const gain = maxAmp > 0.85 ? 0.85 / maxAmp : 1.0;

  for (let i = 0; i < totalSamples; i++) {
    let l = leftChannel[i] * gain;
    let r = rightChannel[i] * gain;

    // Soft clip
    l = Math.max(-0.95, Math.min(0.95, l));
    r = Math.max(-0.95, Math.min(0.95, r));

    const leftInt = Math.floor(l * 32767);
    const rightInt = Math.floor(r * 32767);

    const offset = 44 + i * 4;
    buffer.writeInt16LE(leftInt, offset);
    buffer.writeInt16LE(rightInt, offset + 2);
  }

  fs.writeFileSync(outputPath, buffer);
  console.log(`SFX Master 60s generated successfully at ${outputPath} (${(totalSamples / sampleRate).toFixed(2)}s)`);
}

const outPath = path.join(__dirname, '../public/audio/plaquinha_google/sfx_master_60s.wav');
generatePlaquinhaSfx60s(outPath);

