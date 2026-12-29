/**
 * Procedural Audio Synthesizer & Note-to-Visual Mapper
 * Inspirado pelo repertório audiovisual Fable 5.5
 * 
 * Permite compor melodias, acordes e percussão em código e calcular
 * deterministicamente a amplitude, frequências e partículas reativas por frame a 60 FPS.
 */

export interface NoteTrigger {
  pitchName: string; // Ex: 'C4', 'E4', 'G4', 'B4', 'C5'
  frequency: number; // Hz
  startFrame: number;
  durationFrames: number;
  velocity: number; // 0 a 1
  instrument: 'piano' | 'synth_lead' | 'synth_pad' | 'bass' | 'kick' | 'snare' | 'hihat';
  color: string;
}

// Tabela de frequências das notas da escala cromática temperada (A4 = 440 Hz)
const NOTE_SEMITONES: Record<string, number> = {
  'C': -9, 'C#': -8, 'Db': -8,
  'D': -7, 'D#': -6, 'Eb': -6,
  'E': -5,
  'F': -4, 'F#': -3, 'Gb': -3,
  'G': -2, 'G#': -1, 'Ab': -1,
  'A': 0, 'A#': 1, 'Bb': 1,
  'B': 2
};

export function noteToFreq(noteStr: string): number {
  const match = noteStr.match(/^([A-G][#b]?)([0-8])$/);
  if (!match) return 440;
  const [, note, octStr] = match;
  const octave = parseInt(octStr, 10);
  const semitonesFromA4 = NOTE_SEMITONES[note] + (octave - 4) * 12;
  return 440 * Math.pow(2, semitonesFromA4 / 12);
}

export function createNote(
  pitchName: string,
  startFrame: number,
  durationFrames: number,
  velocity: number = 0.8,
  instrument: NoteTrigger['instrument'] = 'synth_lead',
  customColor?: string
): NoteTrigger {
  const defaultColors: Record<NoteTrigger['instrument'], string> = {
    piano: '#E2E8F0',
    synth_lead: '#38BDF8',
    synth_pad: '#818CF8',
    bass: '#C084FC',
    kick: '#F43F5E',
    snare: '#FB923C',
    hihat: '#FACC15',
  };

  return {
    pitchName,
    frequency: noteToFreq(pitchName),
    startFrame,
    durationFrames,
    velocity,
    instrument,
    color: customColor || defaultColors[instrument]
  };
}

/**
 * Avalia o envelope ADSR (Attack, Decay, Sustain, Release) normalizado 0..1
 */
export function getEnvelopeValue(
  frameOffset: number,
  durationFrames: number,
  attackFrames: number = 3,
  decayFrames: number = 10,
  sustainLevel: number = 0.6,
  releaseFrames: number = 8
): number {
  if (frameOffset < 0 || frameOffset > durationFrames + releaseFrames) return 0;

  if (frameOffset < attackFrames) {
    return frameOffset / Math.max(1, attackFrames);
  } else if (frameOffset < attackFrames + decayFrames) {
    const decayProgress = (frameOffset - attackFrames) / Math.max(1, decayFrames);
    return 1 - decayProgress * (1 - sustainLevel);
  } else if (frameOffset < durationFrames) {
    return sustainLevel;
  } else {
    const releaseProgress = (frameOffset - durationFrames) / Math.max(1, releaseFrames);
    return Math.max(0, sustainLevel * (1 - releaseProgress));
  }
}

export interface AudioVisualFrameState {
  activeNotes: Array<NoteTrigger & { currentAmplitude: number; ageFrames: number }>;
  masterEnergy: number; // 0..1 pico de energia
  frequencyBands: number[]; // 16 bandas para espectrograma
  subBassKickIntensity: number; // Para shake de câmera
}

/**
 * Calcula o estado acústico e espectral exato de um dado frame (60 FPS)
 */
export function computeAudioVisualFrame(
  score: NoteTrigger[],
  currentFrame: number,
  fps: number = 60
): AudioVisualFrameState {
  const activeNotes: AudioVisualFrameState['activeNotes'] = [];
  const bands = new Array(16).fill(0);
  let totalEnergy = 0;
  let kickImpact = 0;

  for (const note of score) {
    const age = currentFrame - note.startFrame;
    if (age >= 0 && age <= note.durationFrames + 12) {
      const amp = getEnvelopeValue(age, note.durationFrames) * note.velocity;
      if (amp > 0.005) {
        activeNotes.push({
          ...note,
          currentAmplitude: amp,
          ageFrames: age
        });
        totalEnergy += amp;

        // Distribuição de frequência simplificada em 16 bandas
        const logFreq = Math.log2(Math.max(20, note.frequency) / 20); // 0 a ~10
        const bandIndex = Math.min(15, Math.max(0, Math.floor((logFreq / 10) * 16)));
        bands[bandIndex] = Math.min(1.0, bands[bandIndex] + amp);

        if (note.instrument === 'kick' && age < 6) {
          kickImpact = Math.max(kickImpact, 1 - age / 6);
        }
      }
    }
  }

  return {
    activeNotes,
    masterEnergy: Math.min(1.0, totalEnergy / 3.0),
    frequencyBands: bands,
    subBassKickIntensity: kickImpact
  };
}

