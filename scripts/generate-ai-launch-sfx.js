const fs = require('fs');
const path = require('path');

/**
 * Gerador de Trilha Sonora Procedural & SFX para o Launch Ad de IA (20s, 60 FPS)
 * 128 BPM, sub-bass, impactos mecânicos de snap, digitação cinética, risers e arpeggios
 */
function generateAILaunchAudio(outputPath, durationSeconds = 20) {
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

  const bpm = 128;
  const beatInterval = sampleRate * (60 / bpm); // ~0.46875s

  let offset = 44;
  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate;

    // 1. Kick & Sub-Bass Punch (Batidas nos compassos principais)
    let kick = 0;
    if (t >= 3.8 && t < 19.0) {
      const beatPos = (i - Math.floor(3.8 * sampleRate)) % beatInterval;
      const beatDecay = Math.exp(-beatPos / (sampleRate * 0.11));
      const kickFreq = 120 * Math.exp(-beatPos / (sampleRate * 0.035)) + 42;
      kick = Math.sin(2 * Math.PI * kickFreq * (beatPos / sampleRate)) * beatDecay * 0.55;
    }

    // 2. Sub-Bass Drone ressonante
    let subBass = 0;
    if (t >= 0.5) {
      const bassNote = t < 4.0 ? 55 : (t < 9.0 ? 65.4 : (t < 14.0 ? 49.0 : (t < 17.5 ? 58.27 : 55.0)));
      const lfo = 1.0 + 0.15 * Math.sin(2 * Math.PI * 4 * t);
      subBass = Math.sin(2 * Math.PI * bassNote * t) * 0.22 * lfo;
      // Adiciona harmônico quente de saturação
      subBass += Math.sin(2 * Math.PI * bassNote * 2 * t) * 0.08;
    }

    // 3. Arpeggio Futurista (sintetizador neon)
    let synth = 0;
    if (t >= 2.0 && t < 18.5) {
      const scale = [220, 261.63, 329.63, 392.00, 440.00, 523.25, 659.25];
      const step = Math.floor(t * 8) % scale.length;
      const stepPos = (i % Math.floor(sampleRate / 8)) / sampleRate;
      const noteDecay = Math.exp(-stepPos / 0.06);
      synth = (Math.sin(2 * Math.PI * scale[step] * t) + 0.3 * Math.sin(2 * Math.PI * scale[step] * 2 * t)) * noteDecay * 0.16;
    }

    // 4. Snapping Mecânico de Hardware & Impactos Específicos
    let sfx = 0;
    const impactTimes = [0.0, 4.0, 9.0, 14.0, 17.5];
    for (const it of impactTimes) {
      if (t >= it && t < it + 0.8) {
        const dt = t - it;
        // Impacto metálico afiado (snap / click)
        const snap = Math.sin(2 * Math.PI * 1800 * dt) * Math.exp(-dt / 0.015) * 0.7;
        // Boom sub-grave de onda de choque
        const subBoom = Math.sin(2 * Math.PI * 50 * dt) * Math.exp(-dt / 0.35) * 0.6;
        sfx += snap + subBoom;
      }
    }

    // 5. Digitação de Código em Terminal (9.0s a 13.5s)
    let typingBlip = 0;
    if (t >= 9.0 && t < 13.5) {
      const charStep = (i % Math.floor(sampleRate / 14)) / sampleRate;
      if (charStep < 0.015) {
        typingBlip = (Math.random() * 2 - 1) * Math.exp(-charStep / 0.004) * 0.18;
      }
    }

    // 6. Riser / Sweep nas transições (3.4s a 4.0s, 8.4s a 9.0s, 13.2s a 14.0s)
    let riser = 0;
    const riserTransitions = [4.0, 9.0, 14.0];
    for (const rt of riserTransitions) {
      if (t >= rt - 0.7 && t < rt) {
        const prog = (t - (rt - 0.7)) / 0.7;
        const freq = 200 + prog * prog * 2400;
        riser += Math.sin(2 * Math.PI * freq * t) * prog * 0.22;
        // Ruído branco filtrado
        riser += (Math.random() * 2 - 1) * prog * prog * 0.12;
      }
    }

    // Mixdown com limitador suave
    let sample = (kick + subBass + synth + sfx + typingBlip + riser) * 0.85;

    // Fade in e Fade out
    if (t < 0.2) sample *= t / 0.2;
    if (t > 19.5) sample *= (20.0 - t) / 0.5;

    // Soft clipper
    sample = Math.tanh(sample);
    const intSample = Math.max(-32767, Math.min(32767, Math.floor(sample * 32767)));

    // Grava estéreo com leve defasagem espacial
    buffer.writeInt16LE(intSample, offset);
    buffer.writeInt16LE(intSample, offset + 2);
    offset += 4;
  }

  fs.writeFileSync(outputPath, buffer);
  console.log(`[AUDIO] Trilha sonora gerada com sucesso: ${outputPath} (${(buffer.length / 1024 / 1024).toFixed(2)} MB)`);
}

const outDir = path.resolve(__dirname, '../public/audio');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
const targetFile = path.join(outDir, 'ai_launch_sfx_20s.wav');
generateAILaunchAudio(targetFile, 20);

