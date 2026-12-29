const fs = require('fs');
const path = require('path');

/**
 * GENERATE PLAQUINHA GOOGLE LINKSTUDIO SFX MASTER (Energetic Voice ZYCQDYoXnl78dNdU6JeG ~50.25s @ 44.1kHz 16-bit Stereo)
 * Procedural synthesis of 100% synchronized sound effects aligned with the energetic advertising pacing:
 * - Cena 1 (0s - 5.67s): Intro chime & 5 star pops
 * - Cena 2 (5.67s - 13.75s): 3D orbital whoosh & spatial depth accent
 * - Cena 3 (13.75s - 21.00s): Smartphone approach, NFC pulse tone, notification ding & screen tap
 * - Cena 4 (21.00s - 28.58s): QR code laser sweep & success scan ping
 * - Cena 5 (28.58s - 36.25s): 5-star rating pop, click tap & submission confirmation chord
 * - Cena 6 (36.25s - 42.75s): Commercial vignette accents
 * - Cena 7 (42.75s - 50.25s): Gold logo shimmer, LinkStudio signature chime & smooth fadeout
 */

function generatePlaquinhaSfxDynamic(outputPath, durationSeconds = 50.25) {
  const sampleRate = 44100;
  const numChannels = 2;
  const bytesPerSample = 2; // 16-bit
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
  function addWhoosh(time, dur = 0.65, vol = 0.14, panStart = -0.5, panEnd = 0.5) {
    const start = Math.floor(time * sampleRate);
    const count = Math.floor(dur * sampleRate);
    let lastNoise = 0;
    for (let i = 0; i < count; i++) {
      const p = i / count;
      const t = i / sampleRate;
      const env = Math.sin(p * Math.PI);
      const white = (random() * 2 - 1);
      lastNoise = lastNoise * 0.94 + white * 0.06; // Lowpass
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
  function addLaserScan(time, dur = 0.45, vol = 0.14) {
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
  function addGoldShimmer(time, dur = 1.8, vol = 0.16) {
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
  // ORQUESTRAÇÃO DE SFX MINIMALISTAS ENÉRGICOS (50.25 SEGUNDOS)
  // =========================================================================

  // --- CENA 1: Abertura (0s - 5.67s) ---
  addChime(0.35, 784, 1.2, 0.14, 0); // G5 intro
  addStarPop(1.9, 1046, 0.10, -0.3); // C6
  addStarPop(2.1, 1175, 0.10, -0.15); // D6
  addStarPop(2.3, 1318, 0.10, 0); // E6
  addStarPop(2.5, 1397, 0.10, 0.15); // F6
  addStarPop(2.7, 1568, 0.12, 0.3); // G6

  // --- CENA 2: Apresentação 3D (5.67s - 13.75s) ---
  addWhoosh(9.0, 0.85, 0.16, -0.4, 0.4);
  addChime(10.8, 880, 0.8, 0.12, 0.2); // A5 harmônico suave

  // --- CENA 3: Demonstração NFC (13.75s - 21.00s) ---
  addWhoosh(14.8, 0.55, 0.12, 0.4, -0.2); // Celular entra
  addNfcPulse(16.0, 0.18); // Pulso NFC transmitindo
  addChime(17.2, 1760, 0.5, 0.15, 0.2); // Notificação no topo
  addHapticTap(18.2, 0.16); // Toque na notificação

  // --- CENA 4: Demonstração QR Code (21.00s - 28.58s) ---
  addLaserScan(22.8, 0.45, 0.14); // Varredura verde do laser
  addChime(24.5, 1568, 0.6, 0.16, 0); // Beep suave de leitura confirmada

  // --- CENA 5: Avaliação no Google (28.58s - 36.25s) ---
  addStarPop(30.5, 1318, 0.14, 0); // 5ª estrela tocada
  addHapticTap(33.2, 0.15); // Clique no botão enviar
  addChime(33.6, 1046, 0.9, 0.18, 0); // Acorde positivo de confirmação
  addChime(33.6, 1318, 0.9, 0.14, 0.1);
  addChime(33.6, 1568, 0.9, 0.12, -0.1);

  // --- CENA 6: Benefícios Comerciais (36.25s - 42.75s) ---
  addWhoosh(37.8, 0.45, 0.10, -0.3, 0.3); // Transição vinheta 1
  addWhoosh(40.0, 0.45, 0.10, 0.3, -0.3); // Transição vinheta 2

  // --- CENA 7: Encerramento LinkStudio CTA (42.75s - 50.25s) ---
  addGoldShimmer(44.0, 1.5, 0.16); // Shimmer dourado na logo oficial
  addChime(46.5, 880, 1.4, 0.20, 0); // Chime de encerramento LinkStudio
  addChime(46.5, 1760, 1.4, 0.14, 0);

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

    l = Math.max(-0.95, Math.min(0.95, l));
    r = Math.max(-0.95, Math.min(0.95, l));

    const leftInt = Math.floor(l * 32767);
    const rightInt = Math.floor(r * 32767);

    const offset = 44 + i * 4;
    buffer.writeInt16LE(leftInt, offset);
    buffer.writeInt16LE(rightInt, offset + 2);
  }

  fs.writeFileSync(outputPath, buffer);
  console.log(`SFX Master Energetic generated successfully at ${outputPath} (${(totalSamples / sampleRate).toFixed(2)}s)`);
}

const outPath = path.join(__dirname, '../public/audio/plaquinha_google/sfx_master_dynamic.wav');
generatePlaquinhaSfxDynamic(outPath);
