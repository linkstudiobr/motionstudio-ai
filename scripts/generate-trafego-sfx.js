const fs = require('fs');
const path = require('path');

/**
 * GENERATE TRAFEGO PAGO SFX MASTER (60s @ 44.1kHz 16-bit Stereo)
 * Procedural synthesis of 100% sound effects for character animation (NO background music):
 * - Footsteps on sidewalk, clock ticking & disappointed sigh/ambience (0s - 12s)
 * - Smartphone typing, search click, idea chime, door opening creak, doorbell & cheerful greeting (12s - 26s)
 * - Multiple pedestrian footsteps, door openings, cash registers, card machine beeps & crowd murmur (26s - 38s)
 * - Smooth camera pans across commercial avenue with sector audio accents (barber scissors, cafe cups) (38s - 50s)
 * - Final riser, impact boom, celebratory golden shimmer & CTA button snap (50s - 60s)
 */

function generateTrafegoSfx(outputPath, durationSeconds = 60) {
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

  // =========================================================================
  // SFX GENERATORS
  // =========================================================================

  // 1. Passos na Calçada (Footsteps)
  function addFootsteps(startTime, count = 6, interval = 0.32, volume = 0.28, pan = 0) {
    for (let c = 0; c < count; c++) {
      const stepTime = startTime + c * interval + (random() * 0.02 - 0.01);
      const sSample = Math.floor(stepTime * sampleRate);
      const dur = Math.floor(0.06 * sampleRate);
      for (let i = 0; i < dur && sSample + i < totalSamples; i++) {
        const t = i / sampleRate;
        const decay = Math.exp(-t * 90);
        // Tap de sola de sapato no concreto (impacto abafado de 180Hz a 800Hz + ruído)
        const tap = Math.sin(2 * Math.PI * (280 - t * 1200) * t) * 0.6 + (random() * 2 - 1) * 0.4;
        const val = tap * decay * volume;
        leftChannel[sSample + i] += val * (1 - pan * 0.4);
        rightChannel[sSample + i] += val * (1 + pan * 0.4);
      }
    }
  }

  // 2. Tic-Tac de Relógio na Loja Vazia
  function addClockTick(startTime, volume = 0.22) {
    const startSample = Math.floor(startTime * sampleRate);
    const durSamples = Math.floor(0.04 * sampleRate);
    for (let i = 0; i < durSamples && startSample + i < totalSamples; i++) {
      const t = i / sampleRate;
      const decay = Math.exp(-t * 120);
      const click = Math.sin(2 * Math.PI * 1800 * t) * decay;
      const noise = (random() * 2 - 1) * Math.exp(-t * 200) * 0.4;
      const val = (click + noise) * volume;
      leftChannel[startSample + i] += val;
      rightChannel[startSample + i] += val * 0.9;
    }
  }

  // 3. Porta Abrindo (Door creak + Maçaneta girando)
  function addDoorOpen(startTime, volume = 0.45) {
    const startSample = Math.floor(startTime * sampleRate);
    // Clique da maçaneta
    const latchDur = Math.floor(0.08 * sampleRate);
    for (let i = 0; i < latchDur && startSample + i < totalSamples; i++) {
      const t = i / sampleRate;
      const click = Math.sin(2 * Math.PI * 1400 * t) * Math.exp(-t * 100);
      leftChannel[startSample + i] += click * volume * 0.8;
      rightChannel[startSample + i] += click * volume * 0.8;
    }
    // Rangido suave e atrito da porta abrindo
    const creakDur = Math.floor(0.6 * sampleRate);
    for (let i = 0; i < creakDur && startSample + i < totalSamples; i++) {
      const t = i / sampleRate;
      const env = Math.sin((t / 0.6) * Math.PI);
      const creak = (Math.sin(2 * Math.PI * (420 + Math.sin(t * 80) * 120) * t) + (random() * 2 - 1) * 0.25) * env;
      leftChannel[startSample + i] += creak * volume * 0.5;
      rightChannel[startSample + i] += creak * volume * 0.4;
    }
  }

  // 4. Campainha de Loja Tradicional (Ding Dong)
  function addDoorbell(startTime, volume = 0.5) {
    const startSample = Math.floor(startTime * sampleRate);
    // Tom 1 (Ding)
    const dur1 = Math.floor(0.6 * sampleRate);
    for (let i = 0; i < dur1 && startSample + i < totalSamples; i++) {
      const t = i / sampleRate;
      const decay = Math.exp(-t * 6);
      const tone = (Math.sin(2 * Math.PI * 1046 * t) + 0.3 * Math.sin(2 * Math.PI * 2092 * t)) * decay;
      leftChannel[startSample + i] += tone * volume;
      rightChannel[startSample + i] += tone * volume * 0.85;
    }
    // Tom 2 (Dong)
    const offsetDong = Math.floor(0.24 * sampleRate);
    const dur2 = Math.floor(0.9 * sampleRate);
    for (let i = 0; i < dur2 && startSample + offsetDong + i < totalSamples; i++) {
      const t = i / sampleRate;
      const decay = Math.exp(-t * 4.5);
      const tone = (Math.sin(2 * Math.PI * 784 * t) + 0.25 * Math.sin(2 * Math.PI * 1568 * t)) * decay;
      leftChannel[startSample + offsetDong + i] += tone * volume * 0.9;
      rightChannel[startSample + offsetDong + i] += tone * volume;
    }
  }

  // 5. Digitação no Teclado do Celular (Tap-Tap-Tap)
  function addTypingSequence(startTime, clicksCount = 10, spacing = 0.10, volume = 0.32) {
    for (let c = 0; c < clicksCount; c++) {
      const tickTime = startTime + c * spacing + (random() * 0.02 - 0.01);
      const sSample = Math.floor(tickTime * sampleRate);
      const dur = Math.floor(0.035 * sampleRate);
      const clickFreq = 2200 + random() * 800;
      for (let i = 0; i < dur && sSample + i < totalSamples; i++) {
        const t = i / sampleRate;
        const decay = Math.exp(-t * 160);
        const tap = (Math.sin(2 * Math.PI * clickFreq * t) + (random() * 2 - 1) * 0.6) * decay;
        leftChannel[sSample + i] += tap * volume;
        rightChannel[sSample + i] += tap * volume * 0.85;
      }
    }
  }

  // 6. Clique na Tela / Pop UI
  function addUiClick(startTime, volume = 0.45) {
    const startSample = Math.floor(startTime * sampleRate);
    const dur = Math.floor(0.06 * sampleRate);
    for (let i = 0; i < dur && startSample + i < totalSamples; i++) {
      const t = i / sampleRate;
      const decay = Math.exp(-t * 110);
      const pop = Math.sin(2 * Math.PI * (1800 - t * 8000) * t) * decay;
      leftChannel[startSample + i] += pop * volume;
      rightChannel[startSample + i] += pop * volume;
    }
  }

  // 7. Chime de Ideia / Lâmpada ("!")
  function addIdeaChime(startTime, volume = 0.5) {
    const startSample = Math.floor(startTime * sampleRate);
    const dur = Math.floor(0.65 * sampleRate);
    for (let i = 0; i < dur && startSample + i < totalSamples; i++) {
      const t = i / sampleRate;
      const decay = Math.exp(-t * 7);
      // Arpeggio brilhante rápido (C6 - G6)
      const tone1 = Math.sin(2 * Math.PI * 1046.5 * t) * decay;
      const tone2 = Math.sin(2 * Math.PI * 1567.98 * t) * decay * 0.7;
      leftChannel[startSample + i] += (tone1 + tone2) * volume;
      rightChannel[startSample + i] += (tone1 + tone2) * volume * 1.1;
    }
  }

  // 8. Caixa Registradora (Cha-Ching!)
  function addCashRegister(startTime, volume = 0.6) {
    const startSample = Math.floor(startTime * sampleRate);
    const bellDur = Math.floor(0.8 * sampleRate);
    for (let i = 0; i < bellDur && startSample + i < totalSamples; i++) {
      const t = i / sampleRate;
      const decay = Math.exp(-t * 5);
      const bell = Math.sin(2 * Math.PI * 2400 * t) * decay + 0.3 * Math.sin(2 * Math.PI * 4800 * t) * Math.exp(-t * 10);
      leftChannel[startSample + i] += bell * volume;
      rightChannel[startSample + i] += bell * volume * 0.9;
    }
    const rattleDur = Math.floor(0.45 * sampleRate);
    for (let i = 0; i < rattleDur && startSample + i < totalSamples; i++) {
      const t = i / sampleRate;
      const rattle = (random() * 2 - 1) * Math.exp(-t * 8) * (Math.sin(2 * Math.PI * 1200 * t) > 0 ? 1 : -0.5);
      leftChannel[startSample + i] += rattle * volume * 0.45;
      rightChannel[startSample + i] += rattle * volume * 0.5;
    }
  }

  // 9. Maquininha de Cartão (Bip-Bip)
  function addCardBeep(startTime, volume = 0.35) {
    const s1 = Math.floor(startTime * sampleRate);
    const s2 = Math.floor((startTime + 0.12) * sampleRate);
    const dur = Math.floor(0.06 * sampleRate);
    for (let i = 0; i < dur; i++) {
      const t = i / sampleRate;
      const b = Math.sin(2 * Math.PI * 2200 * t);
      if (s1 + i < totalSamples) {
        leftChannel[s1 + i] += b * volume;
        rightChannel[s1 + i] += b * volume;
      }
      if (s2 + i < totalSamples) {
        leftChannel[s2 + i] += b * volume;
        rightChannel[s2 + i] += b * volume;
      }
    }
  }

  // 10. Tesoura de Barbeiro (Snip-Snip)
  function addBarberScissors(startTime, count = 4, volume = 0.35) {
    for (let c = 0; c < count; c++) {
      const tSnap = startTime + c * 0.22;
      const sSample = Math.floor(tSnap * sampleRate);
      const dur = Math.floor(0.04 * sampleRate);
      for (let i = 0; i < dur && sSample + i < totalSamples; i++) {
        const t = i / sampleRate;
        const decay = Math.exp(-t * 140);
        const snip = (Math.sin(2 * Math.PI * 3200 * t) + (random() * 2 - 1) * 0.7) * decay;
        leftChannel[sSample + i] += snip * volume;
        rightChannel[sSample + i] += snip * volume * 0.8;
      }
    }
  }

  // 11. Whoosh de Movimento de Câmera Panorâmica
  function addCameraWhoosh(startTime, duration = 0.55, volume = 0.38) {
    const startSample = Math.floor(startTime * sampleRate);
    const dur = Math.floor(duration * sampleRate);
    for (let i = 0; i < dur && startSample + i < totalSamples; i++) {
      const t = i / sampleRate;
      const p = t / duration;
      const env = Math.sin(p * Math.PI);
      const noise = (random() * 2 - 1);
      const centerFreq = 260 + env * 1100;
      const val = (Math.sin(2 * Math.PI * centerFreq * t) * 0.35 + noise * 0.65) * env * volume;
      leftChannel[startSample + i] += val * (1 - p * 0.5);
      rightChannel[startSample + i] += val * (0.5 + p * 0.5);
    }
  }

  // 12. Impacto e Shimmer Dourado (CTA Final)
  function addClimaxImpact(startTime, volume = 0.7) {
    const startSample = Math.floor(startTime * sampleRate);
    const dur = Math.floor(1.4 * sampleRate);
    for (let i = 0; i < dur && startSample + i < totalSamples; i++) {
      const t = i / sampleRate;
      const decay = Math.exp(-t * 5);
      const sub = Math.sin(2 * Math.PI * (110 * Math.exp(-t * 18) + 45) * t) * decay;
      const noise = (random() * 2 - 1) * Math.exp(-t * 12) * 0.45;
      leftChannel[startSample + i] += (sub + noise) * volume;
      rightChannel[startSample + i] += (sub + noise * 1.1) * volume;
    }
  }

  function addGoldenShimmer(startTime, duration = 1.8, volume = 0.45) {
    const startSample = Math.floor(startTime * sampleRate);
    const dur = Math.floor(duration * sampleRate);
    const notes = [1046.5, 1318.5, 1567.98, 2093, 2637, 3136];
    for (let i = 0; i < dur && startSample + i < totalSamples; i++) {
      const t = i / sampleRate;
      const progress = t / duration;
      const env = Math.sin(progress * Math.PI);
      let shimmer = 0;
      for (let n = 0; n < notes.length; n++) {
        shimmer += Math.sin(2 * Math.PI * notes[n] * t + n * 0.5) * 0.18;
      }
      leftChannel[startSample + i] += shimmer * env * volume;
      rightChannel[startSample + i] += shimmer * env * volume * 1.1;
    }
  }

  // =========================================================================
  // CRONOGRAMA DE SFX SINCRONIZADO COM A ANIMAÇÃO DOS PERSONAGENS (60s)
  // =========================================================================

  // --- ATO 1: A LOJA VAZIA (0s a 12s) ---
  // Relógio de parede com tic-tac lento dentro da loja silenciosa
  for (let s = 0.8; s <= 11.5; s += 1.0) {
    addClockTick(s, 0.22);
  }
  // Pedestre 1 entra caminhando pela direita na calçada (passos aproximando e afastando)
  addFootsteps(1.0, 14, 0.34, 0.28, 0.5);
  // Pedestre 2 entra caminhando pela esquerda sem olhar (passos contínuos)
  addFootsteps(6.0, 14, 0.32, 0.28, -0.5);
  // Suspiro do lojista (vento sutil e vazio)
  addCameraWhoosh(9.8, 0.8, 0.2);

  // --- ATO 2: O PEDESTRE COM CELULAR & DESCOBERTA (12s a 26s) ---
  // Pedestre 3 entra caminhando com o celular na mão
  addFootsteps(12.2, 10, 0.33, 0.3, -0.6);
  // Personagem para e digita na busca Google (taps rápidos)
  addTypingSequence(15.5, 12, 0.10, 0.34);
  // Clique de busca
  addUiClick(16.9, 0.55);
  // Anúncio patrocinado brilha na tela com ideia ("!")
  addIdeaChime(17.4, 0.55);
  // Personagem vira e caminha em direção à loja
  addFootsteps(19.2, 6, 0.32, 0.35, -0.2);
  // Personagem estende o braço, abre a porta (latch + creak)
  addDoorOpen(21.2, 0.5);
  // Campainha da loja toca ("Ding Dong!") ao entrar
  addDoorbell(21.7, 0.65);
  // Passos entrando na loja
  addFootsteps(22.2, 5, 0.30, 0.25, 0);
  // Lojista salta feliz e saúda o cliente
  addIdeaChime(23.2, 0.45);

  // --- ATO 3: O FLUXO CONTÍNUO & A LOJA LOTADA (26s a 38s) ---
  // Vários pedestres com celulares chegando em momentos escalonados
  addFootsteps(26.0, 6, 0.30, 0.3, 0.4);
  addDoorbell(27.8, 0.6);
  addFootsteps(29.5, 7, 0.28, 0.32, -0.3);
  addDoorbell(31.2, 0.6);
  // Dentro da loja: primeira compra aprovada na maquininha
  addCardBeep(32.8, 0.42);
  // Caixa registradora disparando ("Cha-Ching!")
  addCashRegister(33.6, 0.65);
  // Mais uma venda e clientes felizes
  addCardBeep(35.5, 0.4);
  addCashRegister(36.2, 0.6);

  // --- ATO 4: CÂMERA PANORÂMICA MOSTRANDO OUTROS NEGÓCIOS (38s a 50s) ---
  // Whoosh da câmera deslizando suavemente para a Barbearia
  addCameraWhoosh(38.0, 0.65, 0.4);
  // Tesoura do barbeiro em ação (snip-snip) e cliente entrando
  addBarberScissors(39.5, 6, 0.35);
  addDoorbell(41.0, 0.5);
  // Whoosh da câmera deslizando para o Restaurante
  addCameraWhoosh(42.0, 0.65, 0.4);
  // Caixa do restaurante e mesas cheias
  addCashRegister(43.8, 0.55);
  // Whoosh da câmera deslizando para a Clínica
  addCameraWhoosh(45.5, 0.65, 0.4);
  addDoorbell(47.2, 0.5);

  // --- ATO 5: CLÍMAX & CTA LINKSTUDIO (50s a 60s) ---
  // Riser subindo com tensão
  addCameraWhoosh(49.2, 0.85, 0.45);
  // Impact Boom cinematográfico (Momento de Decisão)
  addClimaxImpact(50.2, 0.75);
  // Shimmer cerimonial dourado com logo LinkStudio
  addGoldenShimmer(52.2, 2.2, 0.55);
  // Snap no botão "Enviar Mensagem no Direct"
  addUiClick(54.2, 0.6);
  addIdeaChime(54.5, 0.5);
  // Shimmer final
  addGoldenShimmer(56.8, 2.6, 0.4);

  // =========================================================================
  // NORMALIZAÇÃO & ESCRITA WAV
  // =========================================================================
  let maxPeak = 0;
  for (let i = 0; i < totalSamples; i++) {
    const absL = Math.abs(leftChannel[i]);
    const absR = Math.abs(rightChannel[i]);
    if (absL > maxPeak) maxPeak = absL;
    if (absR > maxPeak) maxPeak = absR;
  }

  const normFactor = maxPeak > 0.92 ? 0.92 / maxPeak : 1.0;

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

  console.log(`✅ Trilha SFX de animação criada com sucesso:`);
  console.log(`   Arquivo: ${outputPath}`);
  console.log(`   Duração: ${durationSeconds} segundos (44.1kHz, Estéreo)`);
  console.log(`   Pico Máximo Original: ${maxPeak.toFixed(3)} | Normalização: ${normFactor.toFixed(3)}`);
}

const outputPath = path.resolve(__dirname, '../public/audio/trafego_pago_sfx_master_60s.wav');
generateTrafegoSfx(outputPath, 60);
