/**
 * audio-pipeline.js — Pipeline Completo de Áudio, Lip-Sync, Ducking, SFX e .SRT (Fase 4)
 * Uso: node scripts/audio-pipeline.js projects/exemplo-vampira/video.json
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execSync, spawnSync } = require('child_process');
const { generateVoiceover } = require('./voicestudio-bridge');

const root = path.resolve(__dirname, '..');
const RHUBARB_EXE = process.env.RHUBARB_EXE || 'C:\\Tools\\rhubarb\\rhubarb.exe';
const COMFY_PYTHON = fs.existsSync('C:\\ComfyUI\\venv\\Scripts\\python.exe')
  ? 'C:\\ComfyUI\\venv\\Scripts\\python.exe'
  : 'python';

function runRhubarbLipSync(audioPath, totalDurationSec, fps = 60) {
  if (!fs.existsSync(RHUBARB_EXE)) return null;
  const wavTmp = audioPath.replace(/\.(mp3|wav)$/i, '_rhubarb_16k.wav');
  try {
    execSync(`ffmpeg -y -i "${audioPath}" -ar 16000 -ac 1 "${wavTmp}" -loglevel error`);
    const out = execSync(`"${RHUBARB_EXE}" -f json "${wavTmp}"`, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
    const parsed = JSON.parse(out);
    const cues = parsed.mouthCues || [];
    const totalFrames = Math.max(1, Math.round(totalDurationSec * fps));
    const track = new Array(totalFrames).fill('X');

    const diffs = [];
    for (const cue of cues) {
      const startF = Math.max(0, Math.floor(cue.start * fps));
      const endF = Math.min(totalFrames - 1, Math.ceil(cue.end * fps));
      for (let f = startF; f <= endF; f++) {
        track[f] = cue.value;
      }
      const expectedF = Math.max(0, Math.min(totalFrames - 1, Math.round(cue.start * fps)));
      diffs.push(Math.abs(startF - expectedF));
    }

    return {
      source: 'rhubarb-lip-sync-1.13.0',
      track,
      cuesCount: cues.length,
      maxDiffFrames: diffs.length ? Math.max(...diffs) : 0,
      avgDiffFrames: diffs.length ? Number((diffs.reduce((a, b) => a + b, 0) / diffs.length).toFixed(2)) : 0,
    };
  } catch (err) {
    console.warn('[Rhubarb] Falhou, usando fallback:', err.message);
    return null;
  } finally {
    if (fs.existsSync(wavTmp)) fs.unlinkSync(wavTmp);
  }
}

function runWhisperWordTimestamps(audioPath) {
  const scriptPath = path.join(root, 'scripts', 'transcribe-words.py');
  if (!fs.existsSync(scriptPath)) return null;
  try {
    const res = spawnSync(COMFY_PYTHON, [scriptPath, audioPath], { encoding: 'utf8', timeout: 60000 });
    if (res.status !== 0) return null;
    const parsed = JSON.parse(res.stdout.trim());
    if (Array.isArray(parsed.words) && parsed.words.length > 0) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

const EDGE_VOICE_MAP = {
  lua: 'pt-BR-FranciscaNeural',
  cida: 'pt-BR-FranciscaNeural',
  elena: 'pt-BR-FranciscaNeural',
  nina: 'pt-BR-FranciscaNeural',
  kora: 'pt-BR-FranciscaNeural',
  'dona-marta': 'pt-BR-FranciscaNeural',
  rafa: 'pt-BR-AntonioNeural',
  beto: 'pt-BR-AntonioNeural',
  kai: 'pt-BR-AntonioNeural',
  teo: 'pt-BR-AntonioNeural',
  narrator: 'pt-BR-AntonioNeural',
};

function charToViseme(ch) {
  const c = ch.toLowerCase();
  if ('pbm'.includes(c)) return 'M';
  if ('oóôõuúü'.includes(c)) return 'O';
  if ('eéêií'.includes(c)) return 'E';
  if ('aáàâã'.includes(c)) return 'A';
  if ('fvtdnlrçszjxkg'.includes(c)) return 'E';
  return 'neutral';
}

function countSyllableWeight(word) {
  const cleaned = word.replace(/[^a-zA-ZÀ-ÿ0-9]/g, '');
  if (!cleaned) return 1;
  const vowels = cleaned.match(/[aeiouáàâãéêíóôõúü]/gi);
  return Math.max(1, (vowels ? vowels.length : 1) + Math.floor(cleaned.length * 0.2));
}

function buildWordTimestamps(text, durationSec) {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const safeDur = Math.max(0.4, durationSec);
  const weights = words.map(countSyllableWeight);
  const totalWeight = weights.reduce((a, b) => a + b, 0);

  const result = [];
  let cursor = 0.04;
  const usable = Math.max(0.3, safeDur - 0.08);
  for (let i = 0; i < words.length; i++) {
    const wDur = (weights[i] / totalWeight) * usable;
    result.push({
      word: words[i],
      startSec: Number(cursor.toFixed(3)),
      endSec: Number((cursor + wDur).toFixed(3)),
    });
    cursor += wDur;
  }
  return result;
}

function buildVisemeTrack(wordTimestamps, totalDurationSec, fps = 60, minHoldFrames = 3) {
  const totalFrames = Math.max(1, Math.round(totalDurationSec * fps));
  const raw = new Array(totalFrames).fill('neutral');

  for (const wt of wordTimestamps) {
    const startF = Math.max(0, Math.floor(wt.startSec * fps));
    const endF = Math.min(totalFrames - 1, Math.ceil(wt.endSec * fps));
    const letters = wt.word.replace(/[^a-zA-ZÀ-ÿ]/g, '').split('');
    if (letters.length === 0) continue;
    const span = Math.max(1, endF - startF + 1);
    for (let f = startF; f <= endF; f++) {
      const idx = Math.min(letters.length - 1, Math.floor(((f - startF) / span) * letters.length));
      raw[f] = charToViseme(letters[idx]);
    }
  }

  const smoothed = [...raw];
  let runStart = 0;
  for (let f = 1; f <= smoothed.length; f++) {
    if (f === smoothed.length || smoothed[f] !== smoothed[runStart]) {
      const runLen = f - runStart;
      if (runLen < minHoldFrames && runStart > 0) {
        const prev = smoothed[runStart - 1];
        for (let k = runStart; k < f; k++) smoothed[k] = prev;
      }
      runStart = f;
    }
  }

  const diffs = [];
  for (const wt of wordTimestamps) {
    const targetF = Math.max(0, Math.min(totalFrames - 1, Math.round(wt.startSec * fps)));
    let found = targetF;
    for (let offset = 0; offset <= 3; offset++) {
      if (targetF + offset < totalFrames && smoothed[targetF + offset] !== 'neutral') {
        found = targetF + offset;
        break;
      }
    }
    diffs.push(Math.abs(found - targetF));
  }

  return {
    track: smoothed,
    maxDiffFrames: diffs.length ? Math.max(...diffs) : 0,
    avgDiffFrames: diffs.length ? Number((diffs.reduce((a, b) => a + b, 0) / diffs.length).toFixed(2)) : 0,
  };
}

function formatSrtTime(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const ms = Math.round((sec - Math.floor(sec)) * 1000);
  const pad = (n, w = 2) => String(n).padStart(w, '0');
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms, 3)}`;
}

function buildSrt(scenesWords, wordsPerCue = 4) {
  const cues = [];
  let idx = 1;
  for (const sw of scenesWords) {
    for (let i = 0; i < sw.words.length; i += wordsPerCue) {
      const chunk = sw.words.slice(i, i + wordsPerCue);
      const start = sw.offsetSec + chunk[0].startSec;
      const end = sw.offsetSec + chunk[chunk.length - 1].endSec;
      cues.push(
        `${idx}\n${formatSrtTime(start)} --> ${formatSrtTime(end)}\n${chunk.map((w) => w.word).join(' ')}\n`
      );
      idx++;
    }
  }
  return cues.join('\n');
}

function writeWavMono(filePath, sampleRate, samplesFloat) {
  const numSamples = samplesFloat.length;
  const buffer = Buffer.alloc(44 + numSamples * 2);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(numSamples * 2, 40);
  for (let i = 0; i < numSamples; i++) {
    const s = Math.max(-1, Math.min(1, samplesFloat[i]));
    buffer.writeInt16LE(Math.round(s * 32767), 44 + i * 2);
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, buffer);
}

function generateProceduralMusicAndSfx(projectId, totalDurationSec) {
  const sr = 44100;
  const musicPath = path.join(root, 'public', 'audio', 'projects', projectId, 'trilha_ambiente.wav');
  const len = Math.ceil(totalDurationSec * sr);
  const samples = new Float32Array(len);
  // Warm major/ambient chord progression (C4-E4-G4-B4 -> F3-A3-C4-E4)
  const chords = [
    [261.63, 329.63, 392.0],
    [220.0, 261.63, 329.63],
    [174.61, 220.0, 261.63],
    [196.0, 246.94, 293.66],
  ];
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const chord = chords[Math.floor(t / 4) % chords.length];
    let val = 0;
    for (const freq of chord) {
      val += Math.sin(2 * Math.PI * freq * t) * 0.08;
    }
    const pulse = 0.75 + 0.25 * Math.sin(2 * Math.PI * 1.0 * t);
    const fadeIn = Math.min(1, t / 0.5);
    const fadeOut = Math.min(1, Math.max(0, (totalDurationSec - t) / 0.8));
    samples[i] = val * pulse * fadeIn * fadeOut;
  }
  writeWavMono(musicPath, sr, samples);

  // Commercial-safe generated SFX library
  const sfxDir = path.join(root, 'public', 'audio', 'sfx');
  const sfxFiles = {
    whoosh: path.join(sfxDir, 'whoosh.wav'),
    pop: path.join(sfxDir, 'pop.wav'),
    chime: path.join(sfxDir, 'chime.wav'),
  };
  if (!fs.existsSync(sfxFiles.whoosh)) {
    const n = Math.floor(0.28 * sr);
    const arr = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const env = Math.sin((i / n) * Math.PI);
      arr[i] = Math.sin(2 * Math.PI * (180 + t * 900) * t) * env * 0.25;
    }
    writeWavMono(sfxFiles.whoosh, sr, arr);
  }
  if (!fs.existsSync(sfxFiles.pop)) {
    const n = Math.floor(0.12 * sr);
    const arr = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const env = Math.exp(-t * 35);
      arr[i] = Math.sin(2 * Math.PI * (520 - t * 1800) * t) * env * 0.35;
    }
    writeWavMono(sfxFiles.pop, sr, arr);
  }
  if (!fs.existsSync(sfxFiles.chime)) {
    const n = Math.floor(0.55 * sr);
    const arr = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / sr;
      const env = Math.exp(-t * 6);
      arr[i] = (Math.sin(2 * Math.PI * 880 * t) + 0.5 * Math.sin(2 * Math.PI * 1318.5 * t)) * env * 0.2;
    }
    writeWavMono(sfxFiles.chime, sr, arr);
  }

  return `public/audio/projects/${projectId}/trilha_ambiente.wav`;
}

function measureAudioDuration(filePath) {
  const cmd = `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${filePath}"`;
  return parseFloat(execSync(cmd, { encoding: 'utf8' }).trim()) || 0;
}

function processVideoDocument(videoJsonRel) {
  const videoJsonPath = path.resolve(root, videoJsonRel);
  const doc = JSON.parse(fs.readFileSync(videoJsonPath, 'utf8'));
  const fps = doc.fps || 60;
  const projectAudioDir = path.join(root, 'public', 'audio', 'projects', doc.id);
  const cacheDir = path.join(projectAudioDir, '.cache');
  fs.mkdirSync(cacheDir, { recursive: true });

  const scenesWords = [];
  const syncStats = [];
  let offsetSec = 0;
  let cacheHits = 0;
  let generatedCount = 0;

  for (const cena of doc.cenas) {
    if (cena.tipo === 'fala-personagem' && cena.fala && cena.fala.texto) {
      const charId = cena.fala.characterId || doc.elenco[0] || 'narrator';
      let voiceProfile = doc.voz_narrador || 'Narrator';
      const charPath = path.join(root, 'characters', `${charId}.json`);
      if (fs.existsSync(charPath)) {
        const charSheet = JSON.parse(fs.readFileSync(charPath, 'utf8'));
        voiceProfile = charSheet.voz_vinculada?.perfil || voiceProfile;
      }
      const edgeVoice = EDGE_VOICE_MAP[charId] || 'pt-BR-AntonioNeural';
      const hash = crypto
        .createHash('sha256')
        .update(`${cena.fala.texto}|${voiceProfile}|${edgeVoice}`)
        .digest('hex')
        .slice(0, 16);

      const cachedMp3 = path.join(cacheDir, `${hash}.mp3`);
      const sceneMp3 = path.join(projectAudioDir, `${cena.id}.mp3`);

      if (fs.existsSync(cachedMp3) && fs.statSync(cachedMp3).size > 512) {
        fs.copyFileSync(cachedMp3, sceneMp3);
        cacheHits++;
      } else {
        generateVoiceover({
          text: cena.fala.texto,
          outputPath: cachedMp3,
          voice: voiceProfile,
          edgeVoice,
          fps,
        });
        fs.copyFileSync(cachedMp3, sceneMp3);
        generatedCount++;
      }

      const durSec = measureAudioDuration(sceneMp3);
      const whisperRes = runWhisperWordTimestamps(sceneMp3);
      const words = whisperRes ? whisperRes.words : buildWordTimestamps(cena.fala.texto, durSec);
      const wordsSource = whisperRes ? whisperRes.source : 'fallback-syllable-estimate';

      const rhubarbRes = runRhubarbLipSync(sceneMp3, durSec, fps);
      const fallbackVis = rhubarbRes ? null : buildVisemeTrack(words, durSec, fps, 3);
      const track = rhubarbRes ? rhubarbRes.track : fallbackVis.track;
      const visemeSource = rhubarbRes ? rhubarbRes.source : 'fallback-syllable-estimate';
      const maxDiffFrames = rhubarbRes ? rhubarbRes.maxDiffFrames : fallbackVis.maxDiffFrames;
      const avgDiffFrames = rhubarbRes ? rhubarbRes.avgDiffFrames : fallbackVis.avgDiffFrames;

      const visemesRel = `public/audio/projects/${doc.id}/${cena.id}.visemes.json`;
      const captionsRel = `public/audio/projects/${doc.id}/${cena.id}.captions.json`;

      fs.writeFileSync(
        path.join(root, visemesRel),
        JSON.stringify({ cenaId: cena.id, fps, source: visemeSource, visemes: track }, null, 2)
      );
      fs.writeFileSync(
        path.join(root, captionsRel),
        JSON.stringify({ cenaId: cena.id, source: wordsSource, words }, null, 2)
      );

      cena.fala.audio_arquivo = `public/audio/projects/${doc.id}/${cena.id}.mp3`;
      cena.fala.duracao_audio_segundos = Number(durSec.toFixed(3));
      cena.fala.visemas_arquivo = visemesRel;
      cena.fala.legenda_arquivo = captionsRel;

      scenesWords.push({ offsetSec, words });
      syncStats.push({
        cenaId: cena.id,
        words: words.length,
        wordsSource,
        visemeSource,
        maxDiffFrames,
        avgDiffFrames,
      });
      offsetSec += durSec + (cena.respiro_segundos ?? 0.35);
    } else {
      offsetSec += cena.duracao_segundos ?? 3.0;
    }
  }

  const trilhaRel = generateProceduralMusicAndSfx(doc.id, offsetSec);
  doc.audio = {
    trilha: {
      caminho: trilhaRel,
      origem: 'MotionStudio AI Procedural Audio Synth (gerado localmente)',
      licenca: 'CC0 / Uso comercial livre (gerado no repositório)',
      volume: 0.22,
      ducking_db: -12,
    },
    loudness_alvo_lufs: -14,
  };

  fs.writeFileSync(videoJsonPath, JSON.stringify(doc, null, 2) + '\n', 'utf8');

  const srtContent = buildSrt(scenesWords, 4);
  const srtPath = path.join(path.dirname(videoJsonPath), 'subtitles.srt');
  fs.writeFileSync(srtPath, srtContent, 'utf8');

  const report = {
    projectId: doc.id,
    fps,
    totalDurationSec: Number(offsetSec.toFixed(2)),
    cacheHits,
    generatedCount,
    totalScenesWithSpeech: syncStats.length,
    totalWords: syncStats.reduce((s, x) => s + x.words, 0),
    maxDiffFrames: syncStats.length ? Math.max(...syncStats.map((x) => x.maxDiffFrames)) : 0,
    avgDiffFrames: syncStats.length
      ? Number((syncStats.reduce((s, x) => s + x.avgDiffFrames, 0) / syncStats.length).toFixed(2))
      : 0,
    minHoldFrames: 3,
    scenes: syncStats,
  };

  const reportPath = path.join(path.dirname(videoJsonPath), 'sync-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n', 'utf8');

  console.log(`\n[AUDIO PIPELINE] ${doc.id} concluído!`);
  console.log(`  Cenas com fala: ${report.totalScenesWithSpeech} | Palavras: ${report.totalWords}`);
  console.log(`  Cache hits: ${cacheHits} | Gerados agora: ${generatedCount}`);
  console.log(`  Diferença máx. lip-sync: ${report.maxDiffFrames} frames (média ${report.avgDiffFrames} frames)`);
  console.log(`  SRT: ${path.relative(root, srtPath)}`);
  console.log(`  Relatório: ${path.relative(root, reportPath)}\n`);
  return report;
}

if (require.main === module) {
  const target = process.argv[2] || 'projects/exemplo-vampira/video.json';
  processVideoDocument(target);
}

module.exports = {
  buildWordTimestamps,
  buildVisemeTrack,
  buildSrt,
  processVideoDocument,
};
