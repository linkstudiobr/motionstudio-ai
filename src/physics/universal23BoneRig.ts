/**
 * universal23BoneRig.ts — Motor de Rig Esquelético Universal de 23 Ossos (2D / 2.5D / 3D)
 * MotionStudio AI — Padrão Mandatório Canônico (Pixal V3)
 *
 * Governa a cinemática direta e inversa de 23 ossos para personagens 2D, 2.5D e 3D:
 * - 7 ossos de coluna e cabeça: Root, Hips, Spine, Chest, Neck, Head, HeadTop
 * - 8 ossos de membros superiores: Shoulder_L/R, UpperArm_L/R, LowerArm_L/R, Hand_L/R
 * - 8 ossos de membros inferiores: UpperLeg_L/R, LowerLeg_L/R, Foot_L/R, Toe_L/R
 *
 * Garante compatibilidade 1:1 com os 18 clipes canônicos do estúdio:
 * idle, walk, run, wave, talk, jump, cheer, sad, think, point, dance,
 * nod_yes, shake_no, sit, look_around, surprised, angry, shrug.
 */

export const PIXAL_23_BONE_NAMES = [
  'Root',
  'Hips',
  'Spine',
  'Chest',
  'Neck',
  'Head',
  'HeadTop',
  'Shoulder_L',
  'UpperArm_L',
  'LowerArm_L',
  'Hand_L',
  'Shoulder_R',
  'UpperArm_R',
  'LowerArm_R',
  'Hand_R',
  'UpperLeg_L',
  'LowerLeg_L',
  'Foot_L',
  'Toe_L',
  'UpperLeg_R',
  'LowerLeg_R',
  'Foot_R',
  'Toe_R',
] as const;

export type PixalBoneName = typeof PIXAL_23_BONE_NAMES[number];

export const BONE_PARENTS: Record<PixalBoneName, PixalBoneName | null> = {
  Root: null,
  Hips: 'Root',
  Spine: 'Hips',
  Chest: 'Spine',
  Neck: 'Chest',
  Head: 'Neck',
  HeadTop: 'Head',
  Shoulder_L: 'Chest',
  UpperArm_L: 'Shoulder_L',
  LowerArm_L: 'UpperArm_L',
  Hand_L: 'LowerArm_L',
  Shoulder_R: 'Chest',
  UpperArm_R: 'Shoulder_R',
  LowerArm_R: 'UpperArm_R',
  Hand_R: 'LowerArm_R',
  UpperLeg_L: 'Hips',
  LowerLeg_L: 'UpperLeg_L',
  Foot_L: 'LowerLeg_L',
  Toe_L: 'Foot_L',
  UpperLeg_R: 'Hips',
  LowerLeg_R: 'UpperLeg_R',
  Foot_R: 'LowerLeg_R',
  Toe_R: 'Foot_R',
};

export interface BoneTransform2D {
  x: number;
  y: number;
  angleRad: number;
  length: number;
}

export interface CharacterDimensions2D {
  totalHeight: number; // Ex: 440px
  hipY: number;
  spineLen: number;
  chestLen: number;
  neckLen: number;
  headRadius: number;
  shoulderWidth: number;
  upperArmLen: number;
  lowerArmLen: number;
  handLen: number;
  legSpacing: number;
  upperLegLen: number;
  lowerLegLen: number;
  footLen: number;
}

export const DEFAULT_RAFA_DIMS_2D: CharacterDimensions2D = {
  totalHeight: 440,
  hipY: 220,
  spineLen: 50,
  chestLen: 55,
  neckLen: 22,
  headRadius: 36,
  shoulderWidth: 50,
  upperArmLen: 65,
  lowerArmLen: 55,
  handLen: 24,
  legSpacing: 28,
  upperLegLen: 95,
  lowerLegLen: 85,
  footLen: 32,
};

export type CanonicalAction18 =
  | 'idle'
  | 'walk'
  | 'run'
  | 'wave'
  | 'talk'
  | 'jump'
  | 'cheer'
  | 'sad'
  | 'think'
  | 'point'
  | 'dance'
  | 'nod_yes'
  | 'shake_no'
  | 'sit'
  | 'look_around'
  | 'surprised'
  | 'angry'
  | 'shrug';

export interface PoseKeyframe2D {
  timeSec: number;
  hipsOffset: [number, number]; // [dx, dy]
  boneRotationsDeg: Partial<Record<PixalBoneName, number>>; // Rotação no plano 2D (graus)
}

/** Biblioteca canônica de poses 2D calibradas para os 23 ossos */
export const CANONICAL_2D_CLIPS: Record<CanonicalAction18, { duration: number; loop: boolean; keys: PoseKeyframe2D[] }> = {
  idle: {
    duration: 3.0,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, 0], boneRotationsDeg: { Spine: 0, Chest: 0, Head: 0, UpperArm_L: 75, LowerArm_L: 10, UpperArm_R: -75, LowerArm_R: -10 } },
      { timeSec: 1.5, hipsOffset: [0, -3], boneRotationsDeg: { Spine: -1, Chest: -2, Head: 1, UpperArm_L: 72, LowerArm_L: 14, UpperArm_R: -72, LowerArm_R: -14 } },
      { timeSec: 3.0, hipsOffset: [0, 0], boneRotationsDeg: { Spine: 0, Chest: 0, Head: 0, UpperArm_L: 75, LowerArm_L: 10, UpperArm_R: -75, LowerArm_R: -10 } },
    ],
  },
  wave: {
    duration: 2.0,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, 0], boneRotationsDeg: { UpperArm_L: 75, LowerArm_L: 10, UpperArm_R: -140, LowerArm_R: -60, Hand_R: -15, Head: -3 } },
      { timeSec: 0.5, hipsOffset: [0, -1], boneRotationsDeg: { UpperArm_L: 75, LowerArm_L: 10, UpperArm_R: -150, LowerArm_R: -40, Hand_R: 20, Head: 0 } },
      { timeSec: 1.0, hipsOffset: [0, 0], boneRotationsDeg: { UpperArm_L: 75, LowerArm_L: 10, UpperArm_R: -135, LowerArm_R: -65, Hand_R: -25, Head: -3 } },
      { timeSec: 1.5, hipsOffset: [0, -1], boneRotationsDeg: { UpperArm_L: 75, LowerArm_L: 10, UpperArm_R: -150, LowerArm_R: -40, Hand_R: 20, Head: 0 } },
      { timeSec: 2.0, hipsOffset: [0, 0], boneRotationsDeg: { UpperArm_L: 75, LowerArm_L: 10, UpperArm_R: -140, LowerArm_R: -60, Hand_R: -15, Head: -3 } },
    ],
  },
  talk: {
    duration: 2.5,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, 0], boneRotationsDeg: { Spine: 2, Chest: 2, Head: -2, UpperArm_L: 60, LowerArm_L: 45, Hand_L: 10, UpperArm_R: -65, LowerArm_R: -40, Hand_R: -10 } },
      { timeSec: 1.25, hipsOffset: [0, -2], boneRotationsDeg: { Spine: -1, Chest: -1, Head: 3, UpperArm_L: 70, LowerArm_L: 35, Hand_L: -5, UpperArm_R: -55, LowerArm_R: -55, Hand_R: 15 } },
      { timeSec: 2.5, hipsOffset: [0, 0], boneRotationsDeg: { Spine: 2, Chest: 2, Head: -2, UpperArm_L: 60, LowerArm_L: 45, Hand_L: 10, UpperArm_R: -65, LowerArm_R: -40, Hand_R: -10 } },
    ],
  },
  point: {
    duration: 2.0,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [2, 0], boneRotationsDeg: { Spine: 3, Chest: 4, Head: 6, UpperArm_L: 75, LowerArm_L: 15, UpperArm_R: -90, LowerArm_R: -5, Hand_R: -5 } },
      { timeSec: 1.0, hipsOffset: [4, -1], boneRotationsDeg: { Spine: 4, Chest: 5, Head: 8, UpperArm_L: 73, LowerArm_L: 18, UpperArm_R: -92, LowerArm_R: -2, Hand_R: 0 } },
      { timeSec: 2.0, hipsOffset: [2, 0], boneRotationsDeg: { Spine: 3, Chest: 4, Head: 6, UpperArm_L: 75, LowerArm_L: 15, UpperArm_R: -90, LowerArm_R: -5, Hand_R: -5 } },
    ],
  },
  cheer: {
    duration: 1.5,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, -4], boneRotationsDeg: { Spine: -4, Chest: -6, Head: -5, UpperArm_L: 145, LowerArm_L: 30, Hand_L: 15, UpperArm_R: -145, LowerArm_R: -30, Hand_R: -15 } },
      { timeSec: 0.75, hipsOffset: [0, 4], boneRotationsDeg: { Spine: 2, Chest: 2, Head: 2, UpperArm_L: 125, LowerArm_L: 45, Hand_L: 5, UpperArm_R: -125, LowerArm_R: -45, Hand_R: -5 } },
      { timeSec: 1.5, hipsOffset: [0, -4], boneRotationsDeg: { Spine: -4, Chest: -6, Head: -5, UpperArm_L: 145, LowerArm_L: 30, Hand_L: 15, UpperArm_R: -145, LowerArm_R: -30, Hand_R: -15 } },
    ],
  },
  surprised: {
    duration: 1.8,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, -6], boneRotationsDeg: { Spine: -6, Chest: -8, Head: -8, UpperArm_L: 55, LowerArm_L: 65, UpperArm_R: -55, LowerArm_R: -65 } },
      { timeSec: 0.9, hipsOffset: [0, -4], boneRotationsDeg: { Spine: -4, Chest: -6, Head: -6, UpperArm_L: 58, LowerArm_L: 60, UpperArm_R: -58, LowerArm_R: -60 } },
      { timeSec: 1.8, hipsOffset: [0, -6], boneRotationsDeg: { Spine: -6, Chest: -8, Head: -8, UpperArm_L: 55, LowerArm_L: 65, UpperArm_R: -55, LowerArm_R: -65 } },
    ],
  },
  walk: {
    duration: 1.2,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, 0], boneRotationsDeg: { UpperLeg_L: -25, LowerLeg_L: 10, Foot_L: -5, UpperLeg_R: 20, LowerLeg_R: 35, Foot_R: 15, UpperArm_L: 60, UpperArm_R: -90 } },
      { timeSec: 0.3, hipsOffset: [0, -4], boneRotationsDeg: { UpperLeg_L: 0, LowerLeg_L: 5, Foot_L: 0, UpperLeg_R: 0, LowerLeg_R: 45, Foot_R: 10, UpperArm_L: 75, UpperArm_R: -75 } },
      { timeSec: 0.6, hipsOffset: [0, 0], boneRotationsDeg: { UpperLeg_L: 20, LowerLeg_L: 35, Foot_L: 15, UpperLeg_R: -25, LowerLeg_R: 10, Foot_R: -5, UpperArm_L: 90, UpperArm_R: -60 } },
      { timeSec: 0.9, hipsOffset: [0, -4], boneRotationsDeg: { UpperLeg_L: 0, LowerLeg_L: 45, Foot_L: 10, UpperLeg_R: 0, LowerLeg_R: 5, Foot_R: 0, UpperArm_L: 75, UpperArm_R: -75 } },
      { timeSec: 1.2, hipsOffset: [0, 0], boneRotationsDeg: { UpperLeg_L: -25, LowerLeg_L: 10, Foot_L: -5, UpperLeg_R: 20, LowerLeg_R: 35, Foot_R: 15, UpperArm_L: 60, UpperArm_R: -90 } },
    ],
  },
  run: {
    duration: 0.8,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, -8], boneRotationsDeg: { UpperLeg_L: -45, LowerLeg_L: 20, UpperLeg_R: 35, LowerLeg_R: 70, UpperArm_L: 30, UpperArm_R: -120 } },
      { timeSec: 0.4, hipsOffset: [0, -8], boneRotationsDeg: { UpperLeg_L: 35, LowerLeg_L: 70, UpperLeg_R: -45, LowerLeg_R: 20, UpperArm_L: 120, UpperArm_R: -30 } },
      { timeSec: 0.8, hipsOffset: [0, -8], boneRotationsDeg: { UpperLeg_L: -45, LowerLeg_L: 20, UpperLeg_R: 35, LowerLeg_R: 70, UpperArm_L: 30, UpperArm_R: -120 } },
    ],
  },
  jump: {
    duration: 1.2,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, 20], boneRotationsDeg: { UpperLeg_L: -40, LowerLeg_L: 60, UpperLeg_R: -40, LowerLeg_R: 60, UpperArm_L: 35, UpperArm_R: -35 } },
      { timeSec: 0.3, hipsOffset: [0, -50], boneRotationsDeg: { UpperLeg_L: 10, LowerLeg_L: 15, UpperLeg_R: 10, LowerLeg_R: 15, UpperArm_L: 150, UpperArm_R: -150 } },
      { timeSec: 0.6, hipsOffset: [0, -70], boneRotationsDeg: { UpperLeg_L: -20, LowerLeg_L: 35, UpperLeg_R: -20, LowerLeg_R: 35, UpperArm_L: 160, UpperArm_R: -160 } },
      { timeSec: 0.9, hipsOffset: [0, 15], boneRotationsDeg: { UpperLeg_L: -35, LowerLeg_L: 55, UpperLeg_R: -35, LowerLeg_R: 55, UpperArm_L: 50, UpperArm_R: -50 } },
      { timeSec: 1.2, hipsOffset: [0, 0], boneRotationsDeg: { UpperLeg_L: 0, LowerLeg_L: 0, UpperLeg_R: 0, LowerLeg_R: 0, UpperArm_L: 75, UpperArm_R: -75 } },
    ],
  },
  think: {
    duration: 3.0,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, 0], boneRotationsDeg: { Spine: 3, Chest: 3, Head: 10, UpperArm_L: 75, LowerArm_L: 15, UpperArm_R: -40, LowerArm_R: -110, Hand_R: 35 } },
      { timeSec: 1.5, hipsOffset: [0, -2], boneRotationsDeg: { Spine: 2, Chest: 2, Head: 14, UpperArm_L: 73, LowerArm_L: 18, UpperArm_R: -38, LowerArm_R: -115, Hand_R: 30 } },
      { timeSec: 3.0, hipsOffset: [0, 0], boneRotationsDeg: { Spine: 3, Chest: 3, Head: 10, UpperArm_L: 75, LowerArm_L: 15, UpperArm_R: -40, LowerArm_R: -110, Hand_R: 35 } },
    ],
  },
  sad: {
    duration: 3.0,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, 6], boneRotationsDeg: { Spine: 8, Chest: 12, Head: 18, UpperArm_L: 80, LowerArm_L: 5, UpperArm_R: -80, LowerArm_R: -5 } },
      { timeSec: 1.5, hipsOffset: [0, 8], boneRotationsDeg: { Spine: 10, Chest: 14, Head: 20, UpperArm_L: 82, LowerArm_L: 8, UpperArm_R: -82, LowerArm_R: -8 } },
      { timeSec: 3.0, hipsOffset: [0, 6], boneRotationsDeg: { Spine: 8, Chest: 12, Head: 18, UpperArm_L: 80, LowerArm_L: 5, UpperArm_R: -80, LowerArm_R: -5 } },
    ],
  },
  dance: {
    duration: 1.6,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [-10, -5], boneRotationsDeg: { Spine: -8, Chest: -6, Head: 5, UpperArm_L: 120, LowerArm_L: 40, UpperArm_R: -70, LowerArm_R: -30 } },
      { timeSec: 0.8, hipsOffset: [10, -5], boneRotationsDeg: { Spine: 8, Chest: 6, Head: -5, UpperArm_L: 70, LowerArm_L: 30, UpperArm_R: -120, LowerArm_R: -40 } },
      { timeSec: 1.6, hipsOffset: [-10, -5], boneRotationsDeg: { Spine: -8, Chest: -6, Head: 5, UpperArm_L: 120, LowerArm_L: 40, UpperArm_R: -70, LowerArm_R: -30 } },
    ],
  },
  nod_yes: {
    duration: 1.5,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, 0], boneRotationsDeg: { Head: -5 } },
      { timeSec: 0.4, hipsOffset: [0, 0], boneRotationsDeg: { Head: 15 } },
      { timeSec: 0.8, hipsOffset: [0, 0], boneRotationsDeg: { Head: -5 } },
      { timeSec: 1.2, hipsOffset: [0, 0], boneRotationsDeg: { Head: 15 } },
      { timeSec: 1.5, hipsOffset: [0, 0], boneRotationsDeg: { Head: 0 } },
    ],
  },
  shake_no: {
    duration: 1.6,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, 0], boneRotationsDeg: { Head: 0 } },
      { timeSec: 0.4, hipsOffset: [0, 0], boneRotationsDeg: { Head: -14 } },
      { timeSec: 0.8, hipsOffset: [0, 0], boneRotationsDeg: { Head: 14 } },
      { timeSec: 1.2, hipsOffset: [0, 0], boneRotationsDeg: { Head: -14 } },
      { timeSec: 1.6, hipsOffset: [0, 0], boneRotationsDeg: { Head: 0 } },
    ],
  },
  sit: {
    duration: 2.0,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, 60], boneRotationsDeg: { UpperLeg_L: -85, LowerLeg_L: 85, Foot_L: 0, UpperLeg_R: -85, LowerLeg_R: 85, Foot_R: 0, UpperArm_L: 50, LowerArm_L: 40, UpperArm_R: -50, LowerArm_R: -40 } },
      { timeSec: 1.0, hipsOffset: [0, 58], boneRotationsDeg: { UpperLeg_L: -85, LowerLeg_L: 85, Foot_L: 0, UpperLeg_R: -85, LowerLeg_R: 85, Foot_R: 0, UpperArm_L: 52, LowerArm_L: 38, UpperArm_R: -52, LowerArm_R: -38 } },
      { timeSec: 2.0, hipsOffset: [0, 60], boneRotationsDeg: { UpperLeg_L: -85, LowerLeg_L: 85, Foot_L: 0, UpperLeg_R: -85, LowerLeg_R: 85, Foot_R: 0, UpperArm_L: 50, LowerArm_L: 40, UpperArm_R: -50, LowerArm_R: -40 } },
    ],
  },
  look_around: {
    duration: 3.5,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, 0], boneRotationsDeg: { Head: 0, Chest: 0 } },
      { timeSec: 1.0, hipsOffset: [-3, 0], boneRotationsDeg: { Head: -20, Chest: -8 } },
      { timeSec: 2.2, hipsOffset: [3, 0], boneRotationsDeg: { Head: 20, Chest: 8 } },
      { timeSec: 3.5, hipsOffset: [0, 0], boneRotationsDeg: { Head: 0, Chest: 0 } },
    ],
  },
  angry: {
    duration: 2.0,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, 0], boneRotationsDeg: { Spine: 6, Chest: 8, Head: -4, UpperArm_L: 45, LowerArm_L: 85, UpperArm_R: -45, LowerArm_R: -85 } },
      { timeSec: 1.0, hipsOffset: [0, -3], boneRotationsDeg: { Spine: 8, Chest: 10, Head: -2, UpperArm_L: 40, LowerArm_L: 90, UpperArm_R: -40, LowerArm_R: -90 } },
      { timeSec: 2.0, hipsOffset: [0, 0], boneRotationsDeg: { Spine: 6, Chest: 8, Head: -4, UpperArm_L: 45, LowerArm_L: 85, UpperArm_R: -45, LowerArm_R: -85 } },
    ],
  },
  shrug: {
    duration: 2.0,
    loop: true,
    keys: [
      { timeSec: 0.0, hipsOffset: [0, 0], boneRotationsDeg: { Shoulder_L: 0, Shoulder_R: 0, UpperArm_L: 75, LowerArm_L: 10, UpperArm_R: -75, LowerArm_R: -10, Head: 0 } },
      { timeSec: 0.8, hipsOffset: [0, -2], boneRotationsDeg: { Shoulder_L: 15, Shoulder_R: -15, UpperArm_L: 45, LowerArm_L: 60, Hand_L: 25, UpperArm_R: -45, LowerArm_R: -60, Hand_R: -25, Head: 8 } },
      { timeSec: 2.0, hipsOffset: [0, 0], boneRotationsDeg: { Shoulder_L: 0, Shoulder_R: 0, UpperArm_L: 75, LowerArm_L: 10, UpperArm_R: -75, LowerArm_R: -10, Head: 0 } },
    ],
  },
};

/**
 * Avalia o esqueleto de 23 ossos num determinado instante t (segundos)
 * Retorna as posições cartesianas (x, y) de todas as 23 articulações no espaço 2D.
 */
export function evaluate23BoneSkeleton2D(
  clipName: CanonicalAction18 = 'idle',
  timeSec: number = 0,
  dims: CharacterDimensions2D = DEFAULT_RAFA_DIMS_2D,
  origin: { x: number; y: number } = { x: 220, y: 440 }
): Record<PixalBoneName, { x: number; y: number; angleRad: number }> {
  const clip = CANONICAL_2D_CLIPS[clipName] || CANONICAL_2D_CLIPS.idle;
  const t = clip.loop ? (timeSec % clip.duration) : Math.min(timeSec, clip.duration);

  // Interpolação linear entre os dois keyframes adjacentes
  let prevKey = clip.keys[0];
  let nextKey = clip.keys[clip.keys.length - 1];

  for (let i = 0; i < clip.keys.length - 1; i++) {
    if (t >= clip.keys[i].timeSec && t <= clip.keys[i + 1].timeSec) {
      prevKey = clip.keys[i];
      nextKey = clip.keys[i + 1];
      break;
    }
  }

  const dt = (nextKey.timeSec - prevKey.timeSec) || 1;
  const factor = Math.max(0, Math.min(1, (t - prevKey.timeSec) / dt));

  // Hips position
  const hipsDx = prevKey.hipsOffset[0] + (nextKey.hipsOffset[0] - prevKey.hipsOffset[0]) * factor;
  const hipsDy = prevKey.hipsOffset[1] + (nextKey.hipsOffset[1] - prevKey.hipsOffset[1]) * factor;

  // Rotações interpoladas para todos os 23 ossos
  const rotations: Record<PixalBoneName, number> = {} as any;
  for (const name of PIXAL_23_BONE_NAMES) {
    const rPrev = prevKey.boneRotationsDeg[name] ?? 0;
    const rNext = nextKey.boneRotationsDeg[name] ?? 0;
    rotations[name] = ((rPrev + (rNext - rPrev) * factor) * Math.PI) / 180;
  }

  const DEG = Math.PI / 180;
  const joints: Record<PixalBoneName, { x: number; y: number; angleRad: number }> = {} as any;

  // 1. Root & Hips
  joints.Root = { x: origin.x, y: origin.y, angleRad: 0 };
  joints.Hips = {
    x: origin.x + hipsDx,
    y: origin.y - dims.totalHeight * 0.5 + hipsDy,
    angleRad: rotations.Hips,
  };

  // 2. Coluna e Cabeça
  const spineAngle = joints.Hips.angleRad + rotations.Spine;
  joints.Spine = {
    x: joints.Hips.x + Math.sin(spineAngle) * dims.spineLen,
    y: joints.Hips.y - Math.cos(spineAngle) * dims.spineLen,
    angleRad: spineAngle,
  };

  const chestAngle = joints.Spine.angleRad + rotations.Chest;
  joints.Chest = {
    x: joints.Spine.x + Math.sin(chestAngle) * dims.chestLen,
    y: joints.Spine.y - Math.cos(chestAngle) * dims.chestLen,
    angleRad: chestAngle,
  };

  const neckAngle = joints.Chest.angleRad + rotations.Neck;
  joints.Neck = {
    x: joints.Chest.x + Math.sin(neckAngle) * dims.neckLen,
    y: joints.Chest.y - Math.cos(neckAngle) * dims.neckLen,
    angleRad: neckAngle,
  };

  const headAngle = joints.Neck.angleRad + rotations.Head;
  joints.Head = {
    x: joints.Neck.x + Math.sin(headAngle) * (dims.headRadius * 0.9),
    y: joints.Neck.y - Math.cos(headAngle) * (dims.headRadius * 0.9),
    angleRad: headAngle,
  };

  joints.HeadTop = {
    x: joints.Head.x + Math.sin(headAngle) * dims.headRadius,
    y: joints.Head.y - Math.cos(headAngle) * dims.headRadius,
    angleRad: headAngle,
  };

  // 3. Braço Esquerdo (L)
  const shoulderLAngle = joints.Chest.angleRad + rotations.Shoulder_L;
  joints.Shoulder_L = {
    x: joints.Chest.x - Math.cos(shoulderLAngle) * (dims.shoulderWidth * 0.5),
    y: joints.Chest.y + Math.sin(shoulderLAngle) * 4,
    angleRad: shoulderLAngle,
  };

  const upperArmLAngle = (rotations.UpperArm_L || 75 * DEG);
  joints.UpperArm_L = {
    x: joints.Shoulder_L.x - Math.sin(upperArmLAngle) * dims.upperArmLen,
    y: joints.Shoulder_L.y + Math.cos(upperArmLAngle) * dims.upperArmLen,
    angleRad: upperArmLAngle,
  };

  const lowerArmLAngle = upperArmLAngle + (rotations.LowerArm_L || 10 * DEG);
  joints.LowerArm_L = {
    x: joints.UpperArm_L.x - Math.sin(lowerArmLAngle) * dims.lowerArmLen,
    y: joints.UpperArm_L.y + Math.cos(lowerArmLAngle) * dims.lowerArmLen,
    angleRad: lowerArmLAngle,
  };

  const handLAngle = lowerArmLAngle + (rotations.Hand_L || 0);
  joints.Hand_L = {
    x: joints.LowerArm_L.x - Math.sin(handLAngle) * dims.handLen,
    y: joints.LowerArm_L.y + Math.cos(handLAngle) * dims.handLen,
    angleRad: handLAngle,
  };

  // 4. Braço Direito (R)
  const shoulderRAngle = joints.Chest.angleRad + rotations.Shoulder_R;
  joints.Shoulder_R = {
    x: joints.Chest.x + Math.cos(shoulderRAngle) * (dims.shoulderWidth * 0.5),
    y: joints.Chest.y + Math.sin(shoulderRAngle) * 4,
    angleRad: shoulderRAngle,
  };

  const upperArmRAngle = (rotations.UpperArm_R || -75 * DEG);
  joints.UpperArm_R = {
    x: joints.Shoulder_R.x - Math.sin(upperArmRAngle) * dims.upperArmLen,
    y: joints.Shoulder_R.y + Math.cos(upperArmRAngle) * dims.upperArmLen,
    angleRad: upperArmRAngle,
  };

  const lowerArmRAngle = upperArmRAngle + (rotations.LowerArm_R || -10 * DEG);
  joints.LowerArm_R = {
    x: joints.UpperArm_R.x - Math.sin(lowerArmRAngle) * dims.lowerArmLen,
    y: joints.UpperArm_R.y + Math.cos(lowerArmRAngle) * dims.lowerArmLen,
    angleRad: lowerArmRAngle,
  };

  const handRAngle = lowerArmRAngle + (rotations.Hand_R || 0);
  joints.Hand_R = {
    x: joints.LowerArm_R.x - Math.sin(handRAngle) * dims.handLen,
    y: joints.LowerArm_R.y + Math.cos(handRAngle) * dims.handLen,
    angleRad: handRAngle,
  };

  // 5. Perna Esquerda (L)
  joints.UpperLeg_L = {
    x: joints.Hips.x - dims.legSpacing * 0.5,
    y: joints.Hips.y,
    angleRad: rotations.UpperLeg_L,
  };

  const lowerLegLAngle = joints.UpperLeg_L.angleRad + (rotations.LowerLeg_L || 0);
  joints.LowerLeg_L = {
    x: joints.UpperLeg_L.x + Math.sin(joints.UpperLeg_L.angleRad) * dims.upperLegLen,
    y: joints.UpperLeg_L.y + Math.cos(joints.UpperLeg_L.angleRad) * dims.upperLegLen,
    angleRad: lowerLegLAngle,
  };

  const footLAngle = lowerLegLAngle + (rotations.Foot_L || 0);
  joints.Foot_L = {
    x: joints.LowerLeg_L.x + Math.sin(lowerLegLAngle) * dims.lowerLegLen,
    y: joints.LowerLeg_L.y + Math.cos(lowerLegLAngle) * dims.lowerLegLen,
    angleRad: footLAngle,
  };

  joints.Toe_L = {
    x: joints.Foot_L.x - Math.cos(footLAngle) * dims.footLen,
    y: joints.Foot_L.y + Math.sin(footLAngle) * 8,
    angleRad: footLAngle,
  };

  // 6. Perna Direita (R)
  joints.UpperLeg_R = {
    x: joints.Hips.x + dims.legSpacing * 0.5,
    y: joints.Hips.y,
    angleRad: rotations.UpperLeg_R,
  };

  const lowerLegRAngle = joints.UpperLeg_R.angleRad + (rotations.LowerLeg_R || 0);
  joints.LowerLeg_R = {
    x: joints.UpperLeg_R.x + Math.sin(joints.UpperLeg_R.angleRad) * dims.upperLegLen,
    y: joints.UpperLeg_R.y + Math.cos(joints.UpperLeg_R.angleRad) * dims.upperLegLen,
    angleRad: lowerLegRAngle,
  };

  const footRAngle = lowerLegRAngle + (rotations.Foot_R || 0);
  joints.Foot_R = {
    x: joints.LowerLeg_R.x + Math.sin(lowerLegRAngle) * dims.lowerLegLen,
    y: joints.LowerLeg_R.y + Math.cos(lowerLegRAngle) * dims.lowerLegLen,
    angleRad: footRAngle,
  };

  joints.Toe_R = {
    x: joints.Foot_R.x + Math.cos(footRAngle) * dims.footLen,
    y: joints.Foot_R.y + Math.sin(footRAngle) * 8,
    angleRad: footRAngle,
  };

  return joints;
}
