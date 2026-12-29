const fs = require('fs');
const path = require('path');

// Gera uma trilha sonora WAV PCM 16-bit, 44.1kHz Estéreo de 15 segundos
function generateCyberAudio(outputPath, durationSeconds = 15) {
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
  buffer.writeUInt32LE(16, 16); // Subchunk1Size (16 for PCM)
  buffer.writeUInt16LE(1, 20); // AudioFormat (1 for PCM)
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * numChannels * bytesPerSample, 28); // ByteRate
  buffer.writeUInt16LE(numChannels * bytesPerSample, 32); // BlockAlign
  buffer.writeUInt16LE(bytesPerSample * 8, 34); // BitsPerSample
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  // Síntese de áudio: Rítmico, futurista, sub-bass, arpeggios e risers
  const bpm = 120;
  const beatInterval = sampleRate * (60 / bpm); // 0.5s por beat

  let offset = 44;
  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate;

    // 1. Kick / Impacto a cada beat (com mais peso nos compassos 0s, 3.5s, 7.5s, 11.5s)
    const beatPos = i % beatInterval;
    const beatDecay = Math.exp(-beatPos / (sampleRate * 0.12));
    const kickFreq = 110 * Math.exp(-beatPos / (sampleRate * 0.04)) + 45;
    const kick = Math.sin(2 * Math.PI * kickFreq * (beatPos / sampleRate)) * beatDecay * 0.6;

    // 2. Sub-bass drone oscilando
    const bassNote = t < 3.5 ? 55 : (t < 7.5 ? 65.4 : (t < 11.5 ? 49 : 55));
    const subBass = Math.sin(2 * Math.PI * bassNote * t) * 0.25;

    // 3. Synth arpeggio (notas da escala menor)
    const arpFreqs = [220, 261.6, 329.6, 392, 440, 523.2];
    const arpStep = Math.floor(t * 8) % arpFreqs.length;
    const arpDecay = Math.exp(-((i % (sampleRate / 8)) / (sampleRate * 0.08)));
    const synthArp = Math.sin(2 * Math.PI * arpFreqs[arpStep] * t) * arpDecay * 0.18;

    // 4. Riser e Whoosh nas transições (3.0s a 3.5s, 7.0s a 7.5s, 11.0s a 11.5s)
    let riser = 0;
    const transTimes = [3.5, 7.5, 11.5];
    for (const tt of transTimes) {
      if (t >= tt - 0.6 && t <= tt) {
        const riserProgress = (t - (tt - 0.6)) / 0.6;
        const riserFreq = 300 + riserProgress * 1200;
        riser += Math.sin(2 * Math.PI * riserFreq * t) * riserProgress * 0.25;
      }
    }

    // 5. Impacto estéreo nas transições
    let impact = 0;
    for (const tt of transTimes) {
      if (t >= tt && t <= tt + 1.2) {
        const impTime = t - tt;
        impact += (Math.random() * 2 - 1) * Math.exp(-impTime * 6) * 0.25;
      }
    }

    // Mixagem
    let left = (kick + subBass + synthArp * 0.8 + riser + impact) * 0.75;
    let right = (kick + subBass + synthArp * 1.2 + riser + impact) * 0.75;

    // Fade-in e Fade-out
    if (t < 0.3) {
      const fi = t / 0.3;
      left *= fi;
      right *= fi;
    }
    if (t > durationSeconds - 0.8) {
      const fo = Math.max(0, (durationSeconds - t) / 0.8);
      left *= fo;
      right *= fo;
    }

    // Clamping
    left = Math.max(-1, Math.min(1, left));
    right = Math.max(-1, Math.min(1, right));

    buffer.writeInt16LE(Math.floor(left * 32767), offset);
    buffer.writeInt16LE(Math.floor(right * 32767), offset + 2);
    offset += 4;
  }

  const dir = path.dirname(outputPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(outputPath, buffer);
  console.log(`Audio synth gerado com sucesso: ${outputPath} (${durationSeconds}s, ${dataSize} bytes)`);
}

const targetPath = path.resolve(__dirname, '../public/audio/cyber_beat_15s.wav');
generateCyberAudio(targetPath, 15);

