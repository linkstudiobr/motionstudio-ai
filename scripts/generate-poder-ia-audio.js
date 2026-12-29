const fs = require('fs');
const path = require('path');

/**
 * GENERATE PODER IA AUDIO MASTER (90s @ 44.1kHz 16-bit Stereo)
 * Procedural synthesis of high-end cinematic tech musical soundtrack + synchronized SFX:
 * - 00:00 - 00:07 (Cena 1): Mystery sub-drone, digital activation pulse, fast camera whoosh, text impact boom.
 * - 00:07 - 00:16 (Cena 2): Atmospheric pad, chaotic window swooshes, celestial AI core activation chime, tidy snap.
 * - 00:16 - 00:29 (Cena 3): Keyboard typing pops, submit click, AI synaptic processing hum, file tree pops, code streaming blips.
 * - 00:29 - 00:41 (Cena 4): Driving tech groove begins (124 BPM kick/bass), page scroll whoosh, button click, mobile slide-in.
 * - 00:41 - 00:54 (Cena 5): High-energy SaaS dashboard arpeggio, KPI counter chimes, chart line shimmer, API/DB connector pulses.
 * - 00:54 - 01:05 (Cena 6): Creative video timeline scrub, 3D object spawn whoosh, kinetic 3D sweeps, showcase reveals.
 * - 01:05 - 01:17 (Cena 7): DRAMATIC REVELATION DROP! Music cuts at 65s, sub-drop freeze, camera reverse whoosh, timeline play click, massive cinematic reveal boom at 70s.
 * - 01:17 - 01:25 (Cena 8): Triumphant uplifting synth progression, holographic gesture sweeps, harmonic crystal chimes.
 * - 01:25 - 01:30 (Cena 9): Energy convergence riser, final climactic boom impact, crystalline reverb tail, smooth fade to black at 90.0s.
 */

function generatePoderIaAudio(outputPath, durationSeconds = 90) {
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

  let seed = 1337;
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

  // =========================================================================
  // 1. SOUND EFFECTS SYNTHESIZERS
  // =========================================================================

  // Sub bass boom / cinematic impact
  function addImpactBoom(time, vol = 0.55, decayRate = 3.5, startFreq = 120, endFreq = 40) {
    const start = Math.floor(time * sampleRate);
    const dur = Math.floor(2.2 * sampleRate);
    for (let i = 0; i < dur && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const freq = startFreq * Math.exp(-t * 12) + endFreq;
      const decay = Math.exp(-t * decayRate);
      const sub = Math.sin(2 * Math.PI * freq * t) * decay;
      const noise = (random() * 2 - 1) * Math.exp(-t * 24) * 0.25;
      const sample = (sub + noise) * vol;
      addSample(start + i, sample, sample);
    }
  }

  // Whoosh / sweep de transição
  function addWhoosh(time, durSec = 0.6, vol = 0.35, panStart = -0.5, panEnd = 0.5) {
    const start = Math.floor(time * sampleRate);
    const dur = Math.floor(durSec * sampleRate);
    for (let i = 0; i < dur && start + i < totalSamples; i++) {
      const p = i / dur;
      const envelope = Math.sin(Math.PI * p);
      const pan = panStart + (panEnd - panStart) * p;
      const sweepFreq = 150 + p * p * 900;
      const noise = (random() * 2 - 1) * 0.6;
      const tone = Math.sin(2 * Math.PI * sweepFreq * (i / sampleRate)) * 0.4;
      const sample = (noise + tone) * envelope * vol;
      addSample(start + i, sample * (1 - pan), sample * (1 + pan));
    }
  }

  // UI Key Tap / Click
  function addKeyTap(time, freq = 650, vol = 0.22) {
    const start = Math.floor(time * sampleRate);
    const dur = Math.floor(0.035 * sampleRate);
    for (let i = 0; i < dur && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const decay = Math.exp(-t * 140);
      const click = Math.sin(2 * Math.PI * (freq + t * 400) * t) * decay;
      const noise = (random() * 2 - 1) * Math.exp(-t * 220) * 0.3;
      const sample = (click + noise) * vol;
      addSample(start + i, sample * 0.95, sample * 1.05);
    }
  }

  // Celestial Chime / Crystal Arpeggio (AI Core activation / idea chime)
  function addCrystalChime(time, rootFreq = 880, vol = 0.35) {
    const start = Math.floor(time * sampleRate);
    const notes = [rootFreq, rootFreq * 1.25, rootFreq * 1.5, rootFreq * 2.0];
    notes.forEach((f, idx) => {
      const noteStart = start + Math.floor(idx * 0.08 * sampleRate);
      const dur = Math.floor(1.2 * sampleRate);
      for (let i = 0; i < dur && noteStart + i < totalSamples; i++) {
        const t = i / sampleRate;
        const decay = Math.exp(-t * 4.5);
        const shimmer = Math.sin(2 * Math.PI * f * t) * decay;
        const overtone = Math.sin(2 * Math.PI * (f * 2) * t) * decay * 0.25;
        const sample = (shimmer + overtone) * vol * (0.8 + idx * 0.1);
        addSample(noteStart + i, sample * (0.8 + (idx % 2) * 0.4), sample * (1.2 - (idx % 2) * 0.4));
      }
    });
  }

  // Digital Blip / Pop
  function addDigitalPop(time, freq = 1200, vol = 0.25) {
    const start = Math.floor(time * sampleRate);
    const dur = Math.floor(0.04 * sampleRate);
    for (let i = 0; i < dur && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const decay = Math.exp(-t * 180);
      const tone = Math.sin(2 * Math.PI * freq * t) * decay * vol;
      addSample(start + i, tone, tone);
    }
  }

  // =========================================================================
  // 2. MUSICAL SCORE SYNTHESIS (SYNTHESIS ENGINE)
  // =========================================================================
  const bpm = 124;
  const beatDur = 60 / bpm; // ~0.48387s

  // Kick Drum
  function addKick(time, vol = 0.42) {
    const start = Math.floor(time * sampleRate);
    const dur = Math.floor(0.24 * sampleRate);
    for (let i = 0; i < dur && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const freq = 150 * Math.exp(-t * 32) + 42;
      const click = (random() * 2 - 1) * Math.exp(-t * 180) * 0.3;
      const body = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 14);
      const sample = (body + click) * vol;
      addSample(start + i, sample, sample);
    }
  }

  // Hi-Hat / Shaker
  function addHiHat(time, vol = 0.14) {
    const start = Math.floor(time * sampleRate);
    const dur = Math.floor(0.05 * sampleRate);
    for (let i = 0; i < dur && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const noise = (random() * 2 - 1) * Math.exp(-t * 160) * vol;
      addSample(start + i, noise * 0.85, noise * 1.15);
    }
  }

  // Bass Synth Note (Sawtooth-like)
  function addBassNote(time, freq, durSec = 0.22, vol = 0.28) {
    const start = Math.floor(time * sampleRate);
    const dur = Math.floor(durSec * sampleRate);
    for (let i = 0; i < dur && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t * 80) * Math.exp(-t * 6);
      // Dual harmonic
      const tone = Math.sin(2 * Math.PI * freq * t) * 0.7 +
                   Math.sin(2 * Math.PI * freq * 2 * t) * 0.3 +
                   Math.sin(2 * Math.PI * freq * 3 * t) * 0.15;
      const sample = tone * env * vol;
      addSample(start + i, sample, sample);
    }
  }

  // Warm Synth Pad Chord
  function addPadChord(time, freqs, durSec = 3.0, vol = 0.16) {
    const start = Math.floor(time * sampleRate);
    const dur = Math.floor(durSec * sampleRate);
    for (let i = 0; i < dur && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const attack = Math.min(1, t / 0.4);
      const release = Math.max(0, 1 - (t - (durSec - 0.6)) / 0.6);
      const env = attack * (t > durSec - 0.6 ? release : 1);

      let chord = 0;
      freqs.forEach((f, idx) => {
        chord += Math.sin(2 * Math.PI * f * t + idx * 0.7) * 0.3;
        chord += Math.sin(2 * Math.PI * (f * 1.004) * t) * 0.2; // Chorus detune
      });

      const sample = chord * env * vol;
      addSample(start + i, sample * 0.95, sample * 1.05);
    }
  }

  // Arpeggiated high synth note
  function addArpNote(time, freq, durSec = 0.12, vol = 0.12) {
    const start = Math.floor(time * sampleRate);
    const dur = Math.floor(durSec * sampleRate);
    for (let i = 0; i < dur && start + i < totalSamples; i++) {
      const t = i / sampleRate;
      const decay = Math.exp(-t * 18);
      const tone = Math.sin(2 * Math.PI * freq * t) * decay * vol;
      addSample(start + i, tone * 0.8, tone * 1.2);
    }
  }

  // =========================================================================
  // 3. SEQUENCE THE COMPLETE 90 SECONDS TIMELINE
  // =========================================================================

  // --- CENA 1: 0.0s a 7.0s (O Impacto Inicial) ---
  // Sub-drone inicial misterioso
  addImpactBoom(0.0, 0.45, 1.8, 80, 36);
  // Partícula pulsando (1.5s e 2.5s)
  addCrystalChime(1.5, 523.25, 0.25);
  addCrystalChime(2.5, 659.25, 0.3);
  // Câmera avança acelerada
  addWhoosh(3.2, 1.8, 0.42, -0.6, 0.6);
  // Impacto do texto central (5.0s)
  addImpactBoom(5.0, 0.65, 3.0, 130, 44);
  addCrystalChime(5.1, 1046.5, 0.4);

  // --- CENA 2: 7.0s a 16.0s (A Mudança de Paradigma) ---
  // Pad reflexivo (Fm -> Db)
  addPadChord(7.0, [174.61, 207.65, 261.63], 4.5, 0.18);
  addWhoosh(7.8, 0.5, 0.25, -0.4, 0.2);
  addWhoosh(9.2, 0.4, 0.25, 0.3, -0.3);
  // Núcleo de IA se ativa aos 11.5s (Chime brilhante)
  addCrystalChime(11.5, 880, 0.45);
  addCrystalChime(12.0, 1318.5, 0.38);
  // Janelas organizam automaticamente (13.5s)
  addDigitalPop(13.2, 1400, 0.3);
  addDigitalPop(13.4, 1600, 0.3);
  addDigitalPop(13.6, 1760, 0.3);
  addPadChord(11.5, [220.0, 277.18, 329.63, 440.0], 4.5, 0.2);

  // --- CENA 3: 16.0s a 29.0s (Uma Ideia se Transforma em Código) ---
  addPadChord(16.0, [174.61, 220.0, 261.63], 6.0, 0.16);
  addPadChord(22.0, [196.0, 246.94, 293.66], 6.5, 0.18);
  // Digitação de prompt rápida (17.2s a 19.8s)
  for (let t = 17.2; t <= 19.6; t += 0.11) {
    addKeyTap(t, 600 + Math.floor(random() * 300), 0.25);
  }
  // Envio do prompt (20.0s)
  addDigitalPop(20.0, 1100, 0.38);
  // IA processando (20.5s - 21.5s)
  addCrystalChime(20.5, 783.99, 0.32);
  // Árvore de arquivos e código sendo gerado (21.5s a 26.5s)
  const codeBeats = [21.8, 22.3, 22.8, 23.4, 24.0, 24.5, 25.1, 25.8, 26.3];
  codeBeats.forEach((t, idx) => {
    addKeyTap(t, 800 + (idx % 5) * 120, 0.28);
    if (idx % 2 === 0) addArpNote(t, 659.25 + (idx % 4) * 110, 0.1, 0.15);
  });
  // Transição do editor para o navegador (27.5s)
  addWhoosh(27.5, 1.2, 0.38, -0.4, 0.4);

  // --- CENA 4: 29.0s a 41.0s (De Código a um Site Pronto) ---
  // ENTRA O GROOVE ELETRÔNICO (124 BPM)
  const bassNotesCena4 = [87.31, 87.31, 103.83, 116.54, 87.31, 87.31, 130.81, 116.54];
  let noteIdx4 = 0;
  for (let t = 29.0; t < 41.0; t += beatDur) {
    addKick(t, 0.38);
    addHiHat(t + beatDur * 0.5, 0.12);
    addBassNote(t, bassNotesCena4[noteIdx4 % bassNotesCena4.length], beatDur * 0.8, 0.25);
    noteIdx4++;
  }
  // SFX de navegação
  addDigitalPop(29.5, 1200, 0.32); // Site aberto
  addWhoosh(32.5, 0.6, 0.25, 0, 0); // Scroll suave
  addDigitalPop(34.8, 1400, 0.4); // Clique de botão
  addCrystalChime(35.0, 1046.5, 0.35); // Abertura de modal/seção
  addWhoosh(37.5, 0.7, 0.32, -0.4, 0.3); // Mockup mobile deslizando

  // --- CENA 5: 41.0s a 54.0s (Um Sistema Completo Ganha Vida) ---
  // GROOVE MÁXIMO SAAS TECH
  addPadChord(41.0, [261.63, 329.63, 392.0, 523.25], 6.5, 0.18);
  addPadChord(47.5, [293.66, 349.23, 440.0, 587.33], 6.5, 0.2);
  const bassNotesCena5 = [65.41, 65.41, 77.78, 87.31, 98.0, 87.31, 77.78, 65.41];
  let noteIdx5 = 0;
  for (let t = 41.0; t < 54.0; t += beatDur) {
    addKick(t, 0.42);
    addHiHat(t + beatDur * 0.5, 0.16);
    addHiHat(t + beatDur * 0.25, 0.08);
    addHiHat(t + beatDur * 0.75, 0.08);
    addBassNote(t, bassNotesCena5[noteIdx5 % bassNotesCena5.length], beatDur * 0.75, 0.28);
    noteIdx5++;
  }
  // Arpeggios tecnológicos de KPI e Dashboard
  const arpScales = [523.25, 659.25, 783.99, 1046.5, 1174.66, 1318.51];
  for (let t = 42.5; t < 53.0; t += 0.24) {
    const p = Math.floor(((t - 42.5) / 0.24) % arpScales.length);
    addArpNote(t, arpScales[p], 0.12, 0.14);
  }
  // SFX de conexão de banco de dados e APIs
  addDigitalPop(48.5, 1300, 0.35);
  addDigitalPop(50.2, 1500, 0.35);
  addDigitalPop(51.8, 1700, 0.35);

  // --- CENA 6: 54.0s a 65.0s (Da Programação à Criatividade) ---
  // Batida criativa dinâmica
  addPadChord(54.0, [220.0, 261.63, 329.63, 392.0], 5.5, 0.22);
  addPadChord(59.5, [261.63, 311.13, 392.0, 466.16], 5.5, 0.24);
  for (let t = 54.0; t < 65.0; t += beatDur) {
    addKick(t, 0.4);
    addHiHat(t + beatDur * 0.5, 0.18);
    addBassNote(t, 110.0, beatDur * 0.6, 0.24);
  }
  // Timeline scrub & 3D spawn
  addWhoosh(54.8, 0.8, 0.35, -0.5, 0.5);
  addCrystalChime(56.5, 880, 0.4); // 3D object spawn
  addWhoosh(58.5, 0.6, 0.32, -0.3, 0.3); // 3D logo reveal
  addWhoosh(60.8, 0.6, 0.32, 0.3, -0.3); // Cartoon scene reveal
  addWhoosh(63.0, 0.7, 0.36, -0.4, 0.4); // Kinetic type pass

  // --- CENA 7: 65.0s a 77.0s (A REVELAÇÃO: ESTE VÍDEO TAMBÉM) ---
  // CORTE REPENTINO DA MÚSICA AOS 65.0s!
  // Sub-drop dramático de suspense
  addImpactBoom(65.1, 0.4, 3.2, 90, 32);
  // Recuo de câmera (reverse whoosh) aos 65.8s
  addWhoosh(65.8, 1.4, 0.35, 0.4, -0.4);
  // Botão de Play na timeline clicado (68.2s)
  addDigitalPop(68.2, 1200, 0.45);
  // GRANDE IMPACTO REVELADOR AOS 70.0s ("SIM. ESTE MOTION TAMBÉM FOI CRIADO COM IA.")
  addImpactBoom(70.0, 0.75, 4.0, 140, 38);
  addCrystalChime(70.1, 1046.5, 0.55);
  addCrystalChime(70.3, 1318.5, 0.45);
  addPadChord(70.5, [174.61, 220.0, 261.63, 349.23], 6.5, 0.28);

  // --- CENA 8: 77.0s a 85.0s (O Verdadeiro Diferencial é Você) ---
  // Trilha triunfante ressurge com majestade e brilho
  addPadChord(77.0, [261.63, 329.63, 392.0, 523.25], 4.5, 0.28);
  addPadChord(81.5, [293.66, 369.99, 440.0, 587.33], 4.5, 0.3);
  for (let t = 77.0; t < 85.0; t += beatDur) {
    addKick(t, 0.35);
    addHiHat(t + beatDur * 0.5, 0.15);
    addBassNote(t, 130.81, beatDur * 0.7, 0.26);
  }
  // Hologramas interativos
  addCrystalChime(78.5, 1174.66, 0.38);
  addCrystalChime(81.2, 1318.51, 0.4);
  addWhoosh(83.5, 0.8, 0.32, -0.3, 0.3);

  // --- CENA 9: 85.0s a 90.0s (Encerramento e Chamada para Ação) ---
  // Convergência de partículas / Riser épico
  addWhoosh(85.2, 1.8, 0.45, -0.6, 0.6);
  // GRANDE IMPACTO FINAL AOS 87.0s
  addImpactBoom(87.0, 0.8, 2.8, 150, 36);
  addCrystalChime(87.1, 1046.5, 0.5);
  addCrystalChime(87.3, 1567.98, 0.45);
  // Cauda de reverberação elegante desaparecendo suavemente em 90.0s
  addPadChord(87.0, [261.63, 329.63, 392.0, 523.25], 3.0, 0.22);

  // =========================================================================
  // 4. NORMALIZAÇÃO & ESCRITA DO ARQUIVO WAV
  // =========================================================================
  let maxPeak = 0;
  for (let i = 0; i < totalSamples; i++) {
    const absL = Math.abs(leftChannel[i]);
    const absR = Math.abs(rightChannel[i]);
    if (absL > maxPeak) maxPeak = absL;
    if (absR > maxPeak) maxPeak = absR;
  }

  // Fade out suave nos últimos 0.8s para terminação silenciosa e limpa
  const fadeStart = Math.floor((durationSeconds - 0.8) * sampleRate);
  for (let i = fadeStart; i < totalSamples; i++) {
    const fade = 1 - (i - fadeStart) / (totalSamples - fadeStart);
    leftChannel[i] *= fade;
    rightChannel[i] *= fade;
  }

  const targetPeak = 0.88;
  const normFactor = maxPeak > targetPeak ? targetPeak / maxPeak : 1.0;

  let offset = 44;
  for (let i = 0; i < totalSamples; i++) {
    let l = leftChannel[i] * normFactor;
    let r = rightChannel[i] * normFactor;

    l = Math.max(-1, Math.min(1, l));
    r = Math.max(-1, Math.min(1, r));

    buffer.writeInt16LE(Math.floor(l * 32767), offset);
    buffer.writeInt16LE(Math.floor(r * 32767), offset + 2);
    offset += 4;
  }

  const dir = path.dirname(outputPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(outputPath, buffer);

  console.log(`[ÁUDIO MASTER CRIADO]`);
  console.log(`   Arquivo:   ${outputPath}`);
  console.log(`   Duração:   ${durationSeconds} segundos exatos (${(durationSeconds * sampleRate).toLocaleString()} samples)`);
  console.log(`   Tamanho:   ${(buffer.length / 1024 / 1024).toFixed(2)} MB`);
  console.log(`   Pico Max:  ${maxPeak.toFixed(3)} -> Normalizado com fator ${normFactor.toFixed(3)}`);
}

const outputPath = path.resolve(__dirname, '../public/audio/poder_ia_sfx_music_master_90s.wav');
generatePoderIaAudio(outputPath, 90);

