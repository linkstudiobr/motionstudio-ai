export type VisemeCode = 'A' | 'E' | 'O' | 'M' | 'neutral';

export interface WordTimestamp {
  word: string;
  startSec: number;
  endSec: number;
}

export interface VisemeFrame {
  frame: number;
  viseme: VisemeCode;
}

export interface SyncReport {
  projectId: string;
  fps: number;
  totalScenesWithSpeech: number;
  totalWords: number;
  maxDiffFrames: number;
  avgDiffFrames: number;
  minHoldFrames: number;
}

export function charToViseme(ch: string): VisemeCode {
  const c = ch.toLowerCase();
  if ('pbm'.includes(c)) return 'M';
  if ('oóôõuúü'.includes(c)) return 'O';
  if ('eéêií'.includes(c)) return 'E';
  if ('aáàâã'.includes(c)) return 'A';
  if ('fv'.includes(c)) return 'E';
  if ('tdnlrçszjxkg'.includes(c)) return 'E';
  return 'neutral';
}

export function countSyllableWeight(word: string): number {
  const cleaned = word.replace(/[^a-zA-ZÀ-ÿ0-9]/g, '');
  if (!cleaned) return 1;
  const vowels = cleaned.match(/[aeiouáàâãéêíóôõúü]/gi);
  return Math.max(1, (vowels ? vowels.length : 1) + Math.floor(cleaned.length * 0.2));
}

export function buildWordTimestamps(text: string, durationSec: number): WordTimestamp[] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const safeDur = Math.max(0.4, durationSec);
  const weights = words.map(countSyllableWeight);
  const totalWeight = weights.reduce((a, b) => a + b, 0);

  const result: WordTimestamp[] = [];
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

/**
 * Gera trilha de visemas a 60fps com suavização mínima (minHoldFrames = 3)
 * e boca fechada ("M" / "neutral") nas pausas.
 */
export function buildVisemeTrack(
  wordTimestamps: WordTimestamp[],
  totalDurationSec: number,
  fps = 60,
  minHoldFrames = 3
): { track: VisemeCode[]; maxDiffFrames: number; avgDiffFrames: number } {
  const totalFrames = Math.max(1, Math.round(totalDurationSec * fps));
  const raw: VisemeCode[] = new Array(totalFrames).fill('neutral');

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

  // Smoothing pass: enforce minimum hold of minHoldFrames to prevent mouth jitter
  const smoothed: VisemeCode[] = [...raw];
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

  // Measure sync offset between word onset frame and first non-neutral viseme
  const diffs: number[] = [];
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

  const maxDiffFrames = diffs.length ? Math.max(...diffs) : 0;
  const avgDiffFrames = diffs.length
    ? Number((diffs.reduce((a, b) => a + b, 0) / diffs.length).toFixed(2))
    : 0;

  return { track: smoothed, maxDiffFrames, avgDiffFrames };
}

function formatSrtTime(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const ms = Math.round((sec - Math.floor(sec)) * 1000);
  const pad = (n: number, w = 2) => String(n).padStart(w, '0');
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms, 3)}`;
}

export function buildSrtFromWordGroups(
  scenesWords: Array<{ offsetSec: number; words: WordTimestamp[] }>,
  wordsPerCue = 4
): string {
  const cues: string[] = [];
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

