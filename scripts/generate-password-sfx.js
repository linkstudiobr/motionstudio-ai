const fs = require('fs');
const path = require('path');

/**
 * GENERATE PASSWORD CARTOON SFX MASTER (45s @ 44.1kHz 16-bit Stereo)
 * Procedural synthesis of 100% cartoon sound effects:
 * - Keystroke pops and typewriter clicks for weak password (0s - 9.6s)
 * - Comical alert buzzer and padlock pop open (9s - 10s)
 * - Glitch transition & frantic cartoon hacker typing blitz (10s - 13s)
 * - Brute force crunching & Enter key slam + fanfare "SENHA DESCOBERTA" (13s - 16s)
 * - Melodic typing for strong password "Vento!83_Lua#R7p" (16s - 20s)
 * - Ascending energy chime + elastic cartoon green shield woosh (20s - 23.6s)
 * - Rapid clock ticking + stalled progress buzzer + comical head scratch (23.6s - 28s)
 * - Energy shield deflection bounce "POW-SHEW!" (28s - 30.3s)
 * - 5 bouncy cartoon pop/chimes for security tips (30.3s - 37.3s)
 * - Laptop snap shut + giant padlock slam "CLANK!" + sparkle star shimmer (37.3s - 45s)
 */

function generatePasswordSfx(outputPath, durationSeconds = 45) {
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

  let seed = 777;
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

  // 1. Tecla Cartoon Pop (Keypop)
  function addKeyPop(time, freq = 600, vol = 0.35, pan = 0) {
    const start = Math.floor(time * sampleRate);
    const dur = Math.floor(0.045 * sampleRate);
    for (let i = 0; i < dur && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const decay = Math.exp(-t * 90);
      const wave = Math.sin(2 * Math.PI * (freq + t * 400) * t) * 0.7 + (random() * 2 - 1) * 0.3;
      const sample = wave * decay * vol;
      addSample(start + i, sample * (1 - pan), sample * (1 + pan));
    }
  }

  // 2. Alerta Cartoon / Buzzer
  function addCartoonBuzzer(time, vol = 0.4) {
    const start = Math.floor(time * sampleRate);
    const dur = Math.floor(0.4 * sampleRate);
    for (let i = 0; i < dur && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const decay = Math.exp(-t * 8);
      // Dual tone dissonante (180Hz + 225Hz)
      const tone = (Math.sin(2 * Math.PI * 185 * t) + Math.sin(2 * Math.PI * 230 * t) * 0.8) * 0.5;
      const boing = Math.sin(2 * Math.PI * (240 - t * 180) * t);
      const sample = (tone * 0.6 + boing * 0.4) * decay * vol;
      addSample(start + i, sample * 0.9, sample * 0.9);
    }
  }

  // 3. Cartoon Padlock Open (Click-Clack)
  function addPadlockOpen(time, vol = 0.45) {
    const start = Math.floor(time * sampleRate);
    // Click 1 (haste soltando)
    for (let i = 0; i < 800 && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const sample = Math.sin(2 * Math.PI * 1400 * t) * Math.exp(-t * 220) * vol;
      addSample(start + i, sample * 0.8, sample);
    }
    // Clack 2 (mola batendo)
    const clackStart = start + Math.floor(0.06 * sampleRate);
    for (let i = 0; i < 2000 && clackStart + i < totalSamples; i++) {
      const t = i / sampleRate;
      const sample = Math.sin(2 * Math.PI * 850 * t) * Math.exp(-t * 120) * vol * 1.1;
      addSample(clackStart + i, sample, sample * 0.8);
    }
  }

  // 4. Glitch / Whoosh de Transição
  function addWhoosh(time, durSec = 0.5, vol = 0.35, panStart = -0.6, panEnd = 0.6) {
    const start = Math.floor(time * sampleRate);
    const dur = Math.floor(durSec * sampleRate);
    for (let i = 0; i < dur && start + i < totalSamples; i++) {
      const t = i / dur;
      const pan = panStart + (panEnd - panStart) * t;
      const envelope = Math.sin(Math.PI * t);
      const noise = (random() * 2 - 1) * 0.6;
      const sweep = Math.sin(2 * Math.PI * (120 + t * t * 900) * (i / sampleRate)) * 0.4;
      const sample = (noise + sweep) * envelope * vol;
      addSample(start + i, sample * (1 - pan), sample * (1 + pan));
    }
  }

  // 5. Frantic Hacker Typing Blitz
  function addHackerBlitz(startTime, count = 28, interval = 0.08, vol = 0.28) {
    for (let c = 0; c < count; c++) {
      const t = startTime + c * interval + (random() * 0.02 - 0.01);
      const freq = 400 + Math.floor(random() * 800);
      addKeyPop(t, freq, vol * (0.8 + random() * 0.4), (random() * 2 - 1) * 0.4);
    }
  }

  // 6. Enter Slam & Fanfare (Senha Descoberta!)
  function addVictorySlam(time, vol = 0.5) {
    const start = Math.floor(time * sampleRate);
    // Heavy slam impact
    for (let i = 0; i < 4000 && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const sample = Math.sin(2 * Math.PI * (160 - t * 250) * t) * Math.exp(-t * 30) * vol;
      addSample(start + i, sample, sample);
    }
    // Fanfare arpeggio (C, E, G, C alta)
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, idx) => {
      const noteStart = start + Math.floor((0.08 + idx * 0.08) * sampleRate);
      for (let i = 0; i < 6000 && noteStart + i < totalSamples; i++) {
        const t = i / sampleRate;
        const decay = Math.exp(-t * 12);
        const sample = Math.sin(2 * Math.PI * freq * t) * decay * (vol * 0.4);
        addSample(noteStart + i, sample * 0.9, sample * 1.1);
      }
    });
  }

  // 7. Chime Ascendente (Segurança subindo)
  function addAscendingChime(time, vol = 0.35) {
    const freqs = [350, 480, 620, 880, 1150];
    freqs.forEach((freq, idx) => {
      const start = Math.floor((time + idx * 0.12) * sampleRate);
      for (let i = 0; i < 5000 && start + i < totalSamples; i++) {
        const t = i / sampleRate;
        const sample = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 15) * vol;
        addSample(start + i, sample * (0.8 + idx * 0.08), sample * (1.2 - idx * 0.08));
      }
    });
  }

  // 8. Escudo Elástico / Grow Woosh
  function addShieldElasticWoosh(time, vol = 0.42) {
    const start = Math.floor(time * sampleRate);
    const dur = Math.floor(0.7 * sampleRate);
    for (let i = 0; i < dur && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const envelope = Math.sin(Math.PI * (t / 0.7));
      const resonance = Math.sin(2 * Math.PI * (220 + t * 450) * t);
      const sparkle = Math.sin(2 * Math.PI * 1800 * t) * 0.2;
      const sample = (resonance * 0.8 + sparkle) * envelope * vol;
      addSample(start + i, sample, sample);
    }
  }

  // 9. Relógio Cartoon Ticking Fast
  function addClockTicking(time, count = 12, interval = 0.14, vol = 0.3) {
    for (let c = 0; c < count; c++) {
      const t = time + c * interval;
      const start = Math.floor(t * sampleRate);
      const isTick = c % 2 === 0;
      const freq = isTick ? 1600 : 1200;
      for (let i = 0; i < 600 && start + i < totalSamples; i++) {
        const ti = i / sampleRate;
        const sample = Math.sin(2 * Math.PI * freq * ti) * Math.exp(-ti * 250) * vol;
        addSample(start + i, sample, sample);
      }
    }
  }

  // 10. Shield Deflection Bounce ("POW-SHEW!")
  function addShieldDeflect(time, vol = 0.45) {
    const start = Math.floor(time * sampleRate);
    const dur = Math.floor(0.35 * sampleRate);
    for (let i = 0; i < dur && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const freq = 900 - t * 1800; // Laser ricochet
      const sample = Math.sin(2 * Math.PI * Math.max(120, freq) * t) * Math.exp(-t * 18) * vol;
      addSample(start + i, sample * 1.1, sample * 0.9);
    }
  }

  // 11. Pop de Card de Dicas
  function addTipCardPop(time, freq = 750, vol = 0.32) {
    const start = Math.floor(time * sampleRate);
    for (let i = 0; i < 3500 && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const sample = Math.sin(2 * Math.PI * (freq + t * 600) * t) * Math.exp(-t * 28) * vol;
      addSample(start + i, sample, sample);
    }
  }

  // 12. Padlock Slam Fechado (Master CLANK!)
  function addPadlockSlam(time, vol = 0.6) {
    const start = Math.floor(time * sampleRate);
    // Impacto mecânico pesado
    for (let i = 0; i < 6000 && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const thud = Math.sin(2 * Math.PI * (120 - t * 150) * t) * Math.exp(-t * 20);
      const metallic = Math.sin(2 * Math.PI * 1850 * t) * Math.exp(-t * 60) * 0.7;
      const sample = (thud * 0.7 + metallic * 0.3) * vol;
      addSample(start + i, sample, sample);
    }
    // Shimmer de estrelas
    const shimmerStart = start + Math.floor(0.12 * sampleRate);
    for (let i = 0; i < 12000 && shimmerStart + i < totalSamples; i++) {
      const t = i / sampleRate;
      const shimmer = (Math.sin(2 * Math.PI * 2400 * t) + Math.sin(2 * Math.PI * 3200 * t) * 0.6) * Math.exp(-t * 8) * (vol * 0.3);
      addSample(shimmerStart + i, shimmer * 0.8, shimmer * 1.2);
    }
  }

  // =========================================================================
  // COREOGRAFIA DOS EVENTOS AO LONGO DOS 45 SEGUNDOS
  // =========================================================================

  // CENA 1 (0s - 9.6s):
  // Digitação de 123456 (6 toques entre 3.0s e 5.5s)
  const weakKeys = [3.0, 3.4, 3.8, 4.2, 4.6, 5.0];
  weakKeys.forEach((t, idx) => addKeyPop(t, 500 + idx * 40, 0.32));
  // Alerta fraco e cadeado abrindo com comic boing
  addCartoonBuzzer(6.2, 0.38);
  addPadlockOpen(6.5, 0.42);

  // CENA 2 (9.6s - 15.6s):
  // Transição cyber glitch
  addWhoosh(9.6, 0.45, 0.35);
  // Hacker blitz typing (10.5s a 13.0s)
  addHackerBlitz(10.5, 24, 0.09, 0.28);
  // Enter Slam & Victory Fanfare
  addVictorySlam(13.2, 0.48);
  addPadlockOpen(13.8, 0.45);
  // Gasp cartoon cut back
  addWhoosh(14.8, 0.35, 0.28);

  // CENA 3 (15.6s - 23.3s):
  // Confident chime
  addWhoosh(15.8, 0.4, 0.28);
  // Melodic Typing "Vento!83_Lua#R7p" (17.0s a 19.5s)
  const strongKeys = [17.0, 17.2, 17.4, 17.6, 17.8, 18.0, 18.2, 18.5, 18.7, 18.9, 19.1, 19.3, 19.5];
  strongKeys.forEach((t, idx) => {
    const pitch = 450 + (idx % 6) * 75;
    addKeyPop(t, pitch, 0.32);
  });
  // Barra subindo (Vermelho -> Amarelo -> Verde)
  addAscendingChime(19.8, 0.38);
  // Escudo verde crescendo com elasticidade
  addShieldElasticWoosh(21.0, 0.45);
  // 3 badges "DING"
  addTipCardPop(21.6, 880, 0.32);
  addTipCardPop(22.0, 1050, 0.32);
  addTipCardPop(22.4, 1320, 0.32);

  // CENA 4 (23.3s - 30.1s):
  // Cyber transition back
  addWhoosh(23.3, 0.4, 0.3);
  // Hacker tenta quebrar
  addHackerBlitz(24.0, 12, 0.12, 0.25);
  // Relógio girando rápido
  addClockTicking(25.5, 14, 0.12, 0.32);
  // Alerta vermelho hacker "Tentativa não concluída"
  addCartoonBuzzer(27.5, 0.4);
  // Escudo verde deflete ataque hacker
  addShieldDeflect(28.4, 0.46);
  addShieldDeflect(29.0, 0.42);

  // CENA 5 (30.1s - 37.1s):
  // 5 Cartões de dicas com pops animados
  const tipTimes = [31.0, 32.2, 33.4, 34.6, 35.8];
  const tipFreqs = [700, 820, 950, 1100, 1300];
  tipTimes.forEach((t, i) => addTipCardPop(t, tipFreqs[i], 0.35));

  // CENA 6 (37.1s - 45.0s):
  // Laptop fechando
  addKeyPop(38.0, 320, 0.4);
  // Cadeado Master fechando com impacto estrondoso
  addPadlockSlam(39.5, 0.58);
  // Partículas finais e brilho
  addWhoosh(41.5, 0.8, 0.25, -0.4, 0.4);

  // Escrever samples no buffer com clamping
  let offset = 44;
  for (let i = 0; i < totalSamples; i++) {
    let left = Math.max(-1, Math.min(1, leftChannel[i]));
    let right = Math.max(-1, Math.min(1, rightChannel[i]));

    const intL = Math.floor(left < 0 ? left * 32768 : left * 32767);
    const intR = Math.floor(right < 0 ? right * 32768 : right * 32767);

    buffer.writeInt16LE(intL, offset);
    buffer.writeInt16LE(intR, offset + 2);
    offset += 4;
  }

  fs.writeFileSync(outputPath, buffer);
  console.log(`[SFX GERADO] Arquivo de áudio procedural salvo em: ${outputPath} (${(buffer.length / 1024 / 1024).toFixed(2)} MB)`);
}

const outDir = path.resolve(__dirname, '../public/audio');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}
const targetPath = path.join(outDir, 'senha_sfx_master_45s.wav');
generatePasswordSfx(targetPath, 45);

