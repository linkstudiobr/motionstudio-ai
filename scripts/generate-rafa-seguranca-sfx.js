const fs = require('fs');
const path = require('path');

/**
 * GENERATE RAFA DIGITAL SECURITY SFX MASTER (60s @ 44.1kHz 16-bit Stereo)
 * Procedural synthesis of 100% synchronized sound effects:
 * - 0s - 10s (Cena 1): Intro chime, warm ambient pulse, subtle greeting whoosh
 * - 10s - 21s (Cena 2): Holographic pop, email receipt ding, dramatic low alert hum, warning beep
 * - 21s - 32s (Cena 3): Cyber laser scanner sweep, warning buzz, rejection click
 * - 32s - 42s (Cena 4): Ascending defense power-up, heavy cyber shield lock "CLANK!", 2FA phone notification
 * - 42s - 50s (Cena 5): 3 crisp harmonic checkmark chimes, reassuring harmonic chord
 * - 50s - 60s (Cena 6): Golden shimmer sweep, majestic crystal reveal chime, elegant fadeout
 */

function generateSecuritySfx(outputPath, durationSeconds = 60) {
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

  let seed = 42;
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

  // 1. Chime / Sino harmônico
  function addChime(time, freq = 880, dur = 1.2, vol = 0.25, pan = 0) {
    const start = Math.floor(time * sampleRate);
    const count = Math.floor(dur * sampleRate);
    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-t * 3.5);
      const wave = Math.sin(2 * Math.PI * freq * t) * 0.7 +
                   Math.sin(2 * Math.PI * freq * 2 * t) * 0.2 +
                   Math.sin(2 * Math.PI * freq * 3 * t) * 0.1;
      const s = wave * env * vol;
      addSample(start + i, s * (1 - pan * 0.5), s * (1 + pan * 0.5));
    }
  }

  // 2. Cyber Whoosh / Transição
  function addWhoosh(time, dur = 0.6, vol = 0.3, pan = 0) {
    const start = Math.floor(time * sampleRate);
    const count = Math.floor(dur * sampleRate);
    for (let i = 0; i < count; i++) {
      const progress = i / count;
      const env = Math.sin(progress * Math.PI);
      const freq = 180 + Math.sin(progress * Math.PI * 0.5) * 850;
      const noise = (random() * 2 - 1) * 0.4;
      const wave = (Math.sin(2 * Math.PI * freq * (i / sampleRate)) * 0.6 + noise) * env * vol;
      addSample(start + i, wave * (1 - pan * 0.5), wave * (1 + pan * 0.5));
    }
  }

  // 3. UI Pop / Click
  function addUIPop(time, freq = 650, vol = 0.3) {
    const start = Math.floor(time * sampleRate);
    const count = Math.floor(0.08 * sampleRate);
    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-t * 60);
      const currentFreq = freq * (1 - t * 5);
      const s = Math.sin(2 * Math.PI * currentFreq * t) * env * vol;
      addSample(start + i, s, s);
    }
  }

  // 4. Alert Warning Buzzer (Phishing alarm)
  function addAlertBuzzer(time, dur = 0.45, vol = 0.28) {
    const start = Math.floor(time * sampleRate);
    const count = Math.floor(dur * sampleRate);
    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-t * 4);
      // Double tone dissonante
      const wave = (Math.sin(2 * Math.PI * 440 * t) > 0 ? 0.5 : -0.5) +
                   (Math.sin(2 * Math.PI * 466 * t) > 0 ? 0.5 : -0.5);
      const s = wave * env * vol;
      addSample(start + i, s, s);
    }
  }

  // 5. Shield Slam Lock
  function addShieldLock(time, vol = 0.4) {
    const start = Math.floor(time * sampleRate);
    const count = Math.floor(0.8 * sampleRate);
    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const lowThump = Math.sin(2 * Math.PI * 75 * t) * Math.exp(-t * 8);
      const metalClang = Math.sin(2 * Math.PI * 1250 * t) * Math.exp(-t * 18) * 0.5 +
                         Math.sin(2 * Math.PI * 1850 * t) * Math.exp(-t * 24) * 0.3;
      const s = (lowThump + metalClang) * vol;
      addSample(start + i, s, s);
    }
  }

  // 6. Laser Scan Sweep
  function addLaserScan(time, dur = 0.7, vol = 0.25) {
    const start = Math.floor(time * sampleRate);
    const count = Math.floor(dur * sampleRate);
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const freq = 400 + Math.pow(t, 2) * 1400;
      const env = Math.sin(t * Math.PI);
      const s = Math.sin(2 * Math.PI * freq * (i / sampleRate)) * env * vol;
      addSample(start + i, s * 0.8, s * 1.2);
    }
  }

  // --- CORE TIMELINE SFX PLACEMENT ---

  // Cena 1 (0s - 10s)
  addWhoosh(0.1, 0.7, 0.25);
  addChime(0.4, 523.25, 1.4, 0.22); // C5
  addUIPop(0.8, 700, 0.2);

  // Cena 2 (10s - 21s) - Surge e-mail suspeito
  addWhoosh(9.8, 0.6, 0.3);
  addUIPop(10.2, 580, 0.35); // Pop do e-mail holográfico
  addAlertBuzzer(10.8, 0.5, 0.28); // Alerta vermelho
  addAlertBuzzer(12.2, 0.35, 0.22);
  addUIPop(15.5, 620, 0.25);

  // Cena 3 (21s - 32s) - Dissecação e scanner de phishing
  addWhoosh(21.0, 0.5, 0.28);
  addLaserScan(21.8, 0.8, 0.26); // Scanner no remetente falso
  addAlertBuzzer(22.9, 0.4, 0.25); // Bloqueio
  addLaserScan(25.5, 0.7, 0.24); // Scanner no link malicioso
  addUIPop(27.0, 480, 0.3);

  // Cena 4 (32s - 42s) - Escudo e 2FA
  addWhoosh(31.8, 0.7, 0.3);
  addChime(32.5, 659.25, 1.2, 0.25); // E5
  addShieldLock(33.2, 0.38); // Impacto do escudo e cadeado trancando
  addChime(36.0, 880, 0.8, 0.3, -0.3); // Push notification 2FA (A5)
  addChime(36.2, 1174.66, 1.0, 0.32, 0.3); // D6

  // Cena 5 (42s - 50s) - 3 Hábitos Seguros (Checkmarks)
  addUIPop(42.5, 750, 0.3);
  addChime(42.8, 523.25, 0.7, 0.25); // Checkmark 1
  addUIPop(44.5, 750, 0.3);
  addChime(44.8, 659.25, 0.7, 0.25); // Checkmark 2
  addUIPop(46.5, 750, 0.3);
  addChime(46.8, 783.99, 0.9, 0.28); // Checkmark 3

  // Cena 6 (50s - 60s) - Encerramento & LinkStudio
  addWhoosh(50.0, 0.8, 0.28);
  addChime(51.2, 587.33, 1.0, 0.22); // D5
  // Clímax da Marca LinkStudio (53s a 60s)
  addWhoosh(53.2, 1.0, 0.35);
  addShieldLock(54.0, 0.3); // Impacto solene da moldura dourada
  addChime(54.2, 523.25, 2.5, 0.35); // C5
  addChime(54.5, 659.25, 2.5, 0.32); // E5
  addChime(54.8, 783.99, 3.0, 0.38); // G5
  addChime(55.2, 1046.50, 3.5, 0.42); // C6 cristalino

  // Normalização e conversão para 16-bit PCM com soft-clipping
  let maxAmp = 0;
  for (let i = 0; i < totalSamples; i++) {
    maxAmp = Math.max(maxAmp, Math.abs(leftChannel[i]), Math.abs(rightChannel[i]));
  }

  const gain = maxAmp > 0.95 ? 0.95 / maxAmp : 1.0;
  let offset = 44;

  for (let i = 0; i < totalSamples; i++) {
    let l = Math.tanh(leftChannel[i] * gain);
    let r = Math.tanh(rightChannel[i] * gain);

    let lVal = Math.floor(l * 32767);
    let rVal = Math.floor(r * 32767);

    buffer.writeInt16LE(Math.max(-32768, Math.min(32767, lVal)), offset);
    buffer.writeInt16LE(Math.max(-32768, Math.min(32767, rVal)), offset + 2);
    offset += 4;
  }

  fs.writeFileSync(outputPath, buffer);
  console.log(`SFX Master gerado com sucesso em: ${outputPath} (${(buffer.length / 1024 / 1024).toFixed(2)} MB)`);
}

const targetPath = path.resolve(__dirname, '../public/audio/rafa_seguranca_sfx_master_60s.wav');
generateSecuritySfx(targetPath, 60);

