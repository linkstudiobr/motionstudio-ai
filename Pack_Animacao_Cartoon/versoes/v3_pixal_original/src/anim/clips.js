// ─────────────────────────────────────────────────────────────
//  PACK DE ANIMAÇÕES UNIVERSAL
//  Poses em graus (Euler XYZ) por osso. Convenções (personagem olha p/ +Z):
//   Pernas:  X negativo = coxa p/ frente | LowerLeg X positivo = dobra joelho | Foot X negativo = ponta p/ cima
//   Braços:  UpperArm_L Z negativo = abaixa o braço | X negativo = balança p/ frente
//            LowerArm_L Y negativo = dobra cotovelo p/ frente | X = gira o antebraço
//   Coluna/cabeça: X positivo = inclina p/ frente | Y positivo = vira p/ esquerda do personagem
//   Lado direito (_R) = espelho: (x, -y, -z)  → use sym()
//  Posição do quadril ("hips") em metros, escalada pelo tamanho da perna.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';

const DEG = Math.PI / 180;
export const FPS = 30;

/** espelha L→R */
export function sym(o) {
  const out = {};
  for (const [k, v] of Object.entries(o)) {
    if (k.endsWith('_L')) {
      out[k] = v;
      out[k.slice(0, -2) + '_R'] = v.length > 3 ? [v[0], -v[1], -v[2], v[3]] : [v[0], -v[1], -v[2]];
    } else out[k] = v;
  }
  return out;
}
/** troca lados (para ciclos: 2ª metade do passo = espelho da 1ª) */
export function mirror(pose) {
  const out = {};
  for (const [k, v] of Object.entries(pose)) {
    let n = k;
    if (k.endsWith('_L')) n = k.slice(0, -2) + '_R';
    else if (k.endsWith('_R')) n = k.slice(0, -2) + '_L';
    out[n] = v.length > 3 ? [v[0], -v[1], -v[2], v[3]] : [v[0], -v[1], -v[2]];
  }
  return out;
}

// pose base em pé (braços relaxados ao lado do corpo)
export const BASE = sym({
  UpperArm_L: [4, 0, -72], LowerArm_L: [0, -12, 0], Hand_L: [0, 0, -6], Shoulder_L: [0, 0, 0],
  UpperLeg_L: [0, 0, 0], LowerLeg_L: [0, 0, 0], Foot_L: [0, 0, 0], Toe_L: [0, 0, 0],
  Spine: [0, 0, 0], Chest: [0, 0, 0], Neck: [0, 0, 0], Head: [0, 0, 0], Hips: [0, 0, 0],
});
const P = (o) => ({ ...BASE, ...o });

// ───────────── DEFINIÇÕES ─────────────
// Cada clipe: (d) => { name, label, duration, loop, keys:[{t, pose, hips:[x,y,z]}], face:[{t, eyes, mouth, talk}] }
// d = dimensões do personagem (pernas etc.), L = escala de perna relativa (1 = 0.82 m)

const CLIPS = {
  idle: (d) => ({
    label: 'Parado (respirando)', duration: 4, loop: true,
    keys: [
      { t: 0, pose: P({}), hips: [0, 0, 0] },
      { t: 1, pose: P({ Chest: [-2, 0, 0.5], Spine: [0, 1, 0.8], Head: [1.5, 2, -1], ...sym({ UpperArm_L: [4, 0, -70] }) }), hips: [0.004, 0.004, 0] },
      { t: 2, pose: P({ Chest: [0, 0, 0], Spine: [0, 0, 0], Head: [-1, 0, 0] }), hips: [0, 0, 0] },
      { t: 3, pose: P({ Chest: [-2, 0, -0.5], Spine: [0, -1, -0.8], Head: [1.5, -3, 1], ...sym({ UpperArm_L: [4, 0, -70] }) }), hips: [-0.004, 0.004, 0] },
      { t: 4, pose: P({}), hips: [0, 0, 0] },
    ],
  }),

  walk: (d) => {
    const A = P({
      Hips: [0, 6, 0], Spine: [3, -6, 0], Chest: [0, -3, 0], Head: [-2, 4, 0],
      UpperLeg_L: [-28, 0, 0], LowerLeg_L: [6, 0, 0], Foot_L: [-14, 0, 0],
      UpperLeg_R: [18, 0, 0], LowerLeg_R: [22, 0, 0], Foot_R: [18, 0, 0],
      UpperArm_L: [22, 0, -72], LowerArm_L: [0, -10, 0],
      UpperArm_R: [-24, 0, 72], LowerArm_R: [0, 28, 0],
    });
    const B = P({
      Hips: [0, 0, 0], Spine: [4, 0, 0], Head: [-3, 0, 0],
      UpperLeg_L: [6, 0, 0], LowerLeg_L: [6, 0, 0], Foot_L: [-4, 0, 0],
      UpperLeg_R: [-22, 0, 0], LowerLeg_R: [58, 0, 0], Foot_R: [-6, 0, 0],
      UpperArm_L: [2, 0, -72], LowerArm_L: [0, -14, 0], UpperArm_R: [2, 0, 72], LowerArm_R: [0, 16, 0],
    });
    return {
      label: 'Andar', duration: 1.0, loop: true,
      keys: [
        { t: 0, pose: A, hips: [0, -0.022, 0] },
        { t: 0.25, pose: B, hips: [0.012, 0.014, 0] },
        { t: 0.5, pose: { ...BASE, ...mirror(A) }, hips: [0, -0.022, 0] },
        { t: 0.75, pose: { ...BASE, ...mirror(B) }, hips: [-0.012, 0.014, 0] },
        { t: 1.0, pose: A, hips: [0, -0.022, 0] },
      ],
    };
  },

  run: (d) => {
    const A = P({
      Hips: [0, 10, 0], Spine: [14, -10, 0], Chest: [2, -6, 0], Head: [-10, 8, 0],
      UpperLeg_L: [-48, 0, 0], LowerLeg_L: [28, 0, 0], Foot_L: [-10, 0, 0],
      UpperLeg_R: [26, 0, 0], LowerLeg_R: [70, 0, 0], Foot_R: [20, 0, 0],
      UpperArm_L: [45, 0, -70], LowerArm_L: [0, -75, 0], Hand_L: [0, 0, 0],
      UpperArm_R: [-50, 0, 70], LowerArm_R: [0, 95, 0], Hand_R: [0, 0, 0],
    });
    const B = P({
      Hips: [0, 0, 0], Spine: [16, 0, 0], Head: [-12, 0, 0],
      UpperLeg_L: [0, 0, 0], LowerLeg_L: [20, 0, 0], Foot_L: [6, 0, 0],
      UpperLeg_R: [-30, 0, 0], LowerLeg_R: [110, 0, 0], Foot_R: [10, 0, 0],
      UpperArm_L: [5, 0, -70], LowerArm_L: [0, -85, 0], UpperArm_R: [0, 0, 70], LowerArm_R: [0, 85, 0],
    });
    return {
      label: 'Correr', duration: 0.64, loop: true,
      keys: [
        { t: 0, pose: A, hips: [0, -0.05, 0.02] },
        { t: 0.16, pose: B, hips: [0.015, 0.03, 0.02] },
        { t: 0.32, pose: { ...BASE, ...mirror(A) }, hips: [0, -0.05, 0.02] },
        { t: 0.48, pose: { ...BASE, ...mirror(B) }, hips: [-0.015, 0.03, 0.02] },
        { t: 0.64, pose: A, hips: [0, -0.05, 0.02] },
      ],
      face: [{ t: 0, eyes: 'neutral', mouth: 'E' }],
    };
  },

  wave: (d) => {
    const up = (z, hz) => P({
      UpperArm_R: [-20, 10, -28], LowerArm_R: [-90, 0, -70 + z, 'ZYX'], Hand_R: [0, 0, hz],
      Chest: [-2, 6, -3], Head: [0, 8, 6], Spine: [0, 0, -2],
    });
    return {
      label: 'Acenar', duration: 2.4, loop: true,
      keys: [
        { t: 0, pose: up(0, 0) },
        { t: 0.3, pose: up(14, -18) },
        { t: 0.6, pose: up(-14, 18) },
        { t: 0.9, pose: up(14, -18) },
        { t: 1.2, pose: up(-14, 18) },
        { t: 1.5, pose: up(14, -18) },
        { t: 1.8, pose: up(-14, 18) },
        { t: 2.1, pose: up(14, -18) },
        { t: 2.4, pose: up(0, 0) },
      ],
      face: [{ t: 0, eyes: 'happy', mouth: 'grin' }, { t: 1.2, eyes: 'neutral', mouth: 'smile' }],
    };
  },

  talk: (d) => {
    const g1 = P({
      ...sym({ UpperArm_L: [-18, 0, -64], LowerArm_L: [-40, -62, 0], Hand_L: [0, 0, 10] }),
      Chest: [-2, 4, 0], Head: [2, 6, 3],
    });
    const g2 = P({
      UpperArm_L: [-24, 0, -58], LowerArm_L: [-60, -78, 0], Hand_L: [0, 0, 18],
      UpperArm_R: [4, 0, 72], LowerArm_R: [0, 14, 0],
      Chest: [0, -6, 2], Head: [-3, -8, -3],
    });
    const g3 = P({
      ...sym({ UpperArm_L: [-30, 0, -55], LowerArm_L: [-70, -50, 0], Hand_L: [0, 0, 20] }),
      Chest: [-3, 0, 0], Head: [4, 0, 0],
    });
    return {
      label: 'Conversar (gestos + fala)', duration: 4, loop: true,
      keys: [
        { t: 0, pose: g1 }, { t: 1, pose: g2 }, { t: 1.8, pose: g3 }, { t: 2.6, pose: g1 }, { t: 3.3, pose: g2 }, { t: 4, pose: g1 },
      ],
      face: [{ t: 0, eyes: 'neutral', talk: true }, { t: 1.8, eyes: 'happy', talk: true }, { t: 2.4, eyes: 'neutral', talk: true }],
    };
  },

  jump: (d) => {
    const crouch = P({
      Spine: [18, 0, 0], Head: [-10, 0, 0],
      ...sym({ UpperLeg_L: [-55, 0, 0], LowerLeg_L: [95, 0, 0], Foot_L: [-38, 0, 0], UpperArm_L: [40, 0, -66], LowerArm_L: [0, -20, 0] }),
    });
    const air = P({
      Spine: [-6, 0, 0], Head: [-6, 0, 0],
      ...sym({ UpperLeg_L: [-35, 0, 0], LowerLeg_L: [60, 0, 0], Foot_L: [20, 0, 0], UpperArm_L: [-20, 0, 40], LowerArm_L: [0, -20, 0] }),
    });
    const L = (d.upperLeg + d.lowerLeg) / 0.82;
    return {
      label: 'Pular', duration: 1.4, loop: false,
      keys: [
        { t: 0, pose: P({}), hips: [0, 0, 0] },
        { t: 0.25, pose: crouch, hips: [0, -0.16 * L, -0.03] },
        { t: 0.45, pose: P({ ...sym({ UpperArm_L: [-30, 0, 50] }), Spine: [-4, 0, 0] }), hips: [0, 0.1 * L, 0] },
        { t: 0.65, pose: air, hips: [0, 0.32 * L, 0] },
        { t: 0.88, pose: P({ ...sym({ UpperArm_L: [-10, 0, -10], UpperLeg_L: [-15, 0, 0], LowerLeg_L: [20, 0, 0] }) }), hips: [0, 0.06 * L, 0] },
        { t: 1.0, pose: crouch, hips: [0, -0.14 * L, -0.03] },
        { t: 1.4, pose: P({}), hips: [0, 0, 0] },
      ],
      face: [{ t: 0, eyes: 'neutral', mouth: 'M' }, { t: 0.45, eyes: 'happy', mouth: 'laugh' }, { t: 1.1, eyes: 'happy', mouth: 'grin' }],
    };
  },

  cheer: (d) => {
    const up = (a, s) => P({
      ...sym({ UpperArm_L: [-10, 0, 62 + a], LowerArm_L: [0, -20 - a, 0], Hand_L: [0, 0, 0] }),
      Spine: [-6, 0, 0], Head: [-12, 0, s],
    });
    const L = (d.upperLeg + d.lowerLeg) / 0.82;
    return {
      label: 'Comemorar', duration: 1.6, loop: true,
      keys: [
        { t: 0, pose: up(0, 4), hips: [0, 0, 0] },
        { t: 0.4, pose: up(14, -4), hips: [0, 0.06 * L, 0] },
        { t: 0.8, pose: up(0, 4), hips: [0, 0, 0] },
        { t: 1.2, pose: up(14, -4), hips: [0, 0.06 * L, 0] },
        { t: 1.6, pose: up(0, 4), hips: [0, 0, 0] },
      ],
      face: [{ t: 0, eyes: 'happy', mouth: 'laugh' }],
    };
  },

  sad: (d) => {
    const s = (a) => P({
      Spine: [10 + a, 0, 0], Chest: [8 + a, 0, 0], Neck: [10, 0, 0], Head: [18 + a, 0, 3],
      ...sym({ UpperArm_L: [8, 0, -80], LowerArm_L: [0, -4, 0], Shoulder_L: [0, 0, -6] }),
    });
    return {
      label: 'Triste', duration: 4, loop: true,
      keys: [{ t: 0, pose: s(0), hips: [0, -0.01, 0] }, { t: 2, pose: s(3), hips: [0, -0.016, 0] }, { t: 4, pose: s(0), hips: [0, -0.01, 0] }],
      face: [{ t: 0, eyes: 'sad', mouth: 'frown' }, { t: 2.6, eyes: 'blink', mouth: 'frown' }, { t: 2.8, eyes: 'sad', mouth: 'frown' }],
    };
  },

  think: (d) => {
    const p = (h) => P({
      // pose resolvida numericamente para levar a mão ao queixo nos 5 personagens (otimização conjunta)
      UpperArm_R: [-35, 48, 81], LowerArm_R: [0, 141, 0], Hand_R: [0, 0, -20],
      UpperArm_L: [-25, -30, -58], LowerArm_L: [0, -95, 0], Hand_L: [0, 0, 0],
      Head: [-6 + h, -8, -10 + h], Chest: [2, 0, 0],
    });
    return {
      label: 'Pensar (mão no queixo)', duration: 4, loop: true,
      keys: [{ t: 0, pose: p(0) }, { t: 2, pose: p(4) }, { t: 4, pose: p(0) }],
      face: [{ t: 0, eyes: 'look_right', mouth: 'flat' }, { t: 1.6, eyes: 'neutral', mouth: 'M' }, { t: 3.0, eyes: 'look_right', mouth: 'flat' }],
    };
  },

  point: (d) => {
    const p = P({ UpperArm_R: [-82, 0, 8], LowerArm_R: [0, 8, 0], Hand_R: [0, 0, 0], Chest: [0, 14, 0], Head: [0, -6, 0], Spine: [0, 6, 0] });
    return {
      label: 'Apontar', duration: 2, loop: true,
      keys: [{ t: 0, pose: P({}) }, { t: 0.35, pose: p }, { t: 1.7, pose: p }, { t: 2, pose: P({}) }],
      face: [{ t: 0, eyes: 'neutral', mouth: 'o' }, { t: 0.4, eyes: 'surprised', mouth: 'grin' }, { t: 1.6, eyes: 'neutral', mouth: 'smile' }],
    };
  },

  dance: (d) => {
    const L = (d.upperLeg + d.lowerLeg) / 0.82;
    const a = P({
      Hips: [0, 0, -8], Spine: [0, 0, 10], Chest: [0, 10, 4], Head: [0, -6, -10],
      UpperLeg_L: [-10, 0, 8], LowerLeg_L: [25, 0, 0], UpperLeg_R: [0, 0, -4], LowerLeg_R: [10, 0, 0],
      UpperArm_L: [-30, 0, -40], LowerArm_L: [0, -95, 0], UpperArm_R: [20, 0, 60], LowerArm_R: [0, 80, 0],
    });
    return {
      label: 'Dançar', duration: 1.6, loop: true,
      keys: [
        { t: 0, pose: a, hips: [0.05 * L, -0.03, 0] },
        { t: 0.4, pose: P({ Spine: [4, 0, 0], ...sym({ UpperArm_L: [-10, 0, -55], LowerArm_L: [0, -90, 0], UpperLeg_L: [-6, 0, 0], LowerLeg_L: [20, 0, 0] }) }), hips: [0, -0.06 * L, 0] },
        { t: 0.8, pose: { ...BASE, ...mirror(a) }, hips: [-0.05 * L, -0.03, 0] },
        { t: 1.2, pose: P({ Spine: [4, 0, 0], ...sym({ UpperArm_L: [-10, 0, -55], LowerArm_L: [0, -90, 0], UpperLeg_L: [-6, 0, 0], LowerLeg_L: [20, 0, 0] }) }), hips: [0, -0.06 * L, 0] },
        { t: 1.6, pose: a, hips: [0.05 * L, -0.03, 0] },
      ],
      face: [{ t: 0, eyes: 'happy', mouth: 'grin' }, { t: 0.8, eyes: 'wink', mouth: 'tongue' }, { t: 1.2, eyes: 'happy', mouth: 'grin' }],
    };
  },

  nod_yes: () => ({
    label: 'Sim (acenar com a cabeça)', duration: 1.4, loop: true,
    keys: [
      { t: 0, pose: P({}) }, { t: 0.25, pose: P({ Head: [16, 0, 0], Neck: [6, 0, 0] }) }, { t: 0.5, pose: P({ Head: [-4, 0, 0] }) },
      { t: 0.75, pose: P({ Head: [16, 0, 0], Neck: [6, 0, 0] }) }, { t: 1.0, pose: P({ Head: [-2, 0, 0] }) }, { t: 1.4, pose: P({}) },
    ],
    face: [{ t: 0, eyes: 'happy', mouth: 'smile' }],
  }),

  shake_no: () => ({
    label: 'Não (balançar a cabeça)', duration: 1.4, loop: true,
    keys: [
      { t: 0, pose: P({}) }, { t: 0.22, pose: P({ Head: [4, 22, 0], Neck: [0, 8, 0] }) }, { t: 0.5, pose: P({ Head: [4, -22, 0], Neck: [0, -8, 0] }) },
      { t: 0.78, pose: P({ Head: [4, 20, 0], Neck: [0, 6, 0] }) }, { t: 1.05, pose: P({ Head: [2, -12, 0] }) }, { t: 1.4, pose: P({}) },
    ],
    face: [{ t: 0, eyes: 'sleepy', mouth: 'frown' }],
  }),

  sit: (d) => {
    const s = (b) => P({
      Spine: [-4 + b, 0, 0], Head: [2 - b, 0, 0],
      ...sym({ UpperLeg_L: [-88, 0, 4], LowerLeg_L: [86, 0, 0], Foot_L: [0, 0, 0], UpperArm_L: [-30, 0, -78], LowerArm_L: [0, -42, 0], Hand_L: [0, 0, -10] }),
    });
    return {
      label: 'Sentado', duration: 4, loop: true,
      keys: [
        { t: 0, pose: s(0), hips: [0, -d.upperLeg + 0.02, -d.upperLeg * 0.85] },
        { t: 2, pose: s(2), hips: [0, -d.upperLeg + 0.016, -d.upperLeg * 0.85] },
        { t: 4, pose: s(0), hips: [0, -d.upperLeg + 0.02, -d.upperLeg * 0.85] },
      ],
      face: [{ t: 0, eyes: 'neutral', mouth: 'smile' }],
      meta: { needsSeat: true },
    };
  },

  look_around: () => ({
    label: 'Olhar em volta', duration: 4, loop: true,
    keys: [
      { t: 0, pose: P({}) }, { t: 0.6, pose: P({ Head: [-4, 40, 0], Neck: [0, 10, 0], Chest: [0, 8, 0] }) }, { t: 1.6, pose: P({ Head: [-4, 40, 0], Neck: [0, 10, 0], Chest: [0, 8, 0] }) },
      { t: 2.3, pose: P({ Head: [-4, -40, 0], Neck: [0, -10, 0], Chest: [0, -8, 0] }) }, { t: 3.3, pose: P({ Head: [-4, -40, 0], Neck: [0, -10, 0], Chest: [0, -8, 0] }) }, { t: 4, pose: P({}) },
    ],
    face: [{ t: 0, eyes: 'neutral', mouth: 'flat' }, { t: 0.5, eyes: 'look_left', mouth: 'o' }, { t: 2.2, eyes: 'look_right', mouth: 'flat' }, { t: 3.6, eyes: 'neutral', mouth: 'flat' }],
  }),

  surprised: (d) => {
    const L = (d.upperLeg + d.lowerLeg) / 0.82;
    const shock = P({
      Spine: [-10, 0, 0], Head: [-8, 0, 0],
      ...sym({ UpperArm_L: [-30, 0, -30], LowerArm_L: [-60, -70, 0], Hand_L: [0, 0, 20], UpperLeg_L: [-6, 0, 0], LowerLeg_L: [12, 0, 0] }),
    });
    return {
      label: 'Susto', duration: 1.8, loop: false,
      keys: [
        { t: 0, pose: P({}), hips: [0, 0, 0] },
        { t: 0.15, pose: shock, hips: [0, 0.05 * L, -0.06] },
        { t: 0.35, pose: shock, hips: [0, -0.02, -0.07] },
        { t: 1.3, pose: shock, hips: [0, -0.02, -0.07] },
        { t: 1.8, pose: P({}), hips: [0, 0, 0] },
      ],
      face: [{ t: 0, eyes: 'neutral', mouth: 'neutral' }, { t: 0.12, eyes: 'shocked', mouth: 'surprised' }, { t: 1.2, eyes: 'surprised', mouth: 'o' }],
    };
  },

  angry: (d) => {
    const L = (d.upperLeg + d.lowerLeg) / 0.82;
    const a = (s) => P({
      Spine: [10, 0, 0], Head: [6, 0, 0], Chest: [4, 0, 0],
      ...sym({ UpperArm_L: [10, 0, -66], LowerArm_L: [0, -40, 0], Hand_L: [0, 0, 0], Shoulder_L: [0, 0, 6] }),
      UpperLeg_R: [-30 * s, 0, 0], LowerLeg_R: [50 * s, 0, 0],
    });
    return {
      label: 'Bravo (pisando forte)', duration: 1.6, loop: true,
      keys: [
        { t: 0, pose: a(0), hips: [0, -0.01, 0] }, { t: 0.4, pose: a(1), hips: [0, 0.02 * L, 0] }, { t: 0.55, pose: a(0), hips: [0, -0.03, 0] },
        { t: 1.2, pose: a(0), hips: [0, -0.01, 0] }, { t: 1.6, pose: a(0), hips: [0, -0.01, 0] },
      ],
      face: [{ t: 0, eyes: 'angry', mouth: 'grit' }],
    };
  },

  shrug: () => {
    const s = P({
      ...sym({ Shoulder_L: [0, 0, 14], UpperArm_L: [-10, 0, -62], LowerArm_L: [-85, -70, 0], Hand_L: [0, 0, 15] }),
      Head: [0, 0, 10], Chest: [-2, 0, 0],
    });
    return {
      label: 'Dar de ombros', duration: 1.8, loop: false,
      keys: [{ t: 0, pose: P({}) }, { t: 0.35, pose: s }, { t: 1.2, pose: s }, { t: 1.8, pose: P({}) }],
      face: [{ t: 0, eyes: 'neutral', mouth: 'flat' }, { t: 0.3, eyes: 'smug', mouth: 'smirk' }, { t: 1.4, eyes: 'neutral', mouth: 'flat' }],
    };
  },
};

export const CLIP_NAMES = Object.keys(CLIPS);
export const CLIP_DEFS = CLIPS;

// ───────────── construção (spline → 30 fps → tracks) ─────────────
function crv(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}
function sample(keys, getter, t, loop) {
  const n = keys.length;
  let i = 0;
  while (i < n - 2 && keys[i + 1].t <= t) i++;
  const k1 = keys[i], k2 = keys[i + 1];
  const s = (t - k1.t) / Math.max(k2.t - k1.t, 1e-6);
  const k0 = i > 0 ? keys[i - 1] : loop ? keys[n - 2] : k1;
  const k3 = i + 2 < n ? keys[i + 2] : loop ? keys[1] : k2;
  const a = getter(k0), b = getter(k1), c = getter(k2), e = getter(k3);
  return a.map((_, j) => crv(a[j], b[j], c[j], e[j], s));
}

/**
 * Cria um AnimationClip para um rig. opts.armSpread (graus) abre os braços de
 * personagens largos para não atravessar o corpo — ajuste por personagem.
 */
export function buildClip(name, rig, { armSpread = 0 } = {}) {
  const def = { name, ...CLIPS[name](rig.dims) };
  const keys = def.keys.map((k) => ({ ...k, pose: { ...BASE, ...k.pose } }));
  // As mãos revisadas têm duas articulações por dedo, com gesto próprio em cada ação.
  const fingers=rig.list.filter(b=>/^(Index|Middle|Ring|Pinky|Thumb)(Tip)?_[LR]$/.test(b.name));
  for(const k of keys)for(const b of fingers){
    const side=b.name.endsWith('_L')?1:-1,tip=b.name.includes('Tip'),thumb=b.name.startsWith('Thumb');
    let flex=(tip?9:6)+(thumb?0:3);
    if(name==='wave'||name==='cheer')flex=tip?3:2;
    if(name==='talk')flex+=4*Math.sin(k.t/def.duration*Math.PI*2);
    if(name==='point'&&side===-1){const hold=k.t>.1&&k.t<1.9;flex=hold?(b.name.startsWith('Index')?2:tip?66:48):6;}
    if(name==='angry')flex=tip?52:38;
    k.pose[b.name]=[0,flex*side,0];
  }
  const bones = new Set();
  keys.forEach((k) => Object.keys(k.pose).forEach((b) => bones.add(b)));
  const frames = Math.round(def.duration * FPS);
  const times = new Float32Array(frames + 1);
  for (let f = 0; f <= frames; f++) times[f] = f / FPS;
  const tracks = [];
  const e = new THREE.Euler(), q = new THREE.Quaternion();
  for (const b of bones) {
    if (!rig.bones[b]) continue;
    const vals = new Float32Array((frames + 1) * 4);
    let prev = null;
    // ordem de rotação opcional como 4º elemento (ex.: 'ZYX' = torce no próprio eixo antes de dobrar)
    const order = keys.map((k) => k.pose[b]?.[3]).find((o) => typeof o === 'string') || 'XYZ';
    for (let f = 0; f <= frames; f++) {
      const r = sample(keys, (k) => (k.pose[b] || [0, 0, 0]).slice(0, 3), times[f], def.loop);
      if (armSpread && b.startsWith('UpperArm_')) r[2] += b.endsWith('_L') ? armSpread : -armSpread;
      e.set(r[0] * DEG, r[1] * DEG, r[2] * DEG, order);
      q.setFromEuler(e);
      if(name==='wave'&&b==='Hand_R'&&fingers.length){
        const parentQ=new THREE.Quaternion(),partQ=new THREE.Quaternion();
        for(const parent of ['Hips','Spine','Chest','Shoulder_R','UpperArm_R','LowerArm_R']){
          const r0=sample(keys,k=>(k.pose[parent]||[0,0,0]).slice(0,3),times[f],def.loop);
          if(parent==='UpperArm_R')r0[2]-=armSpread;
          const order0=keys.map(k=>k.pose[parent]?.[3]).find(o=>typeof o==='string')||'XYZ';
          partQ.setFromEuler(new THREE.Euler(...r0.map(d=>d*DEG),order0));parentQ.multiply(partQ);
        }
        const target=new THREE.Vector3(0,0,1).applyQuaternion(parentQ.multiply(q).invert());
        q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),Math.atan2(-target.y,target.z)));
      }
      if (prev && prev.dot(q) < 0) q.set(-q.x, -q.y, -q.z, -q.w);
      prev = q.clone();
      q.toArray(vals, f * 4);
    }
    tracks.push(new THREE.QuaternionKeyframeTrack(`${b}.quaternion`, times, vals));
  }
  // posição do quadril
  const rest = rig.bones.Hips.position;
  const pv = new Float32Array((frames + 1) * 3);
  for (let f = 0; f <= frames; f++) {
    const o = sample(keys, (k) => k.hips || [0, 0, 0], times[f], def.loop);
    pv.set([rest.x + o[0], rest.y + o[1], rest.z + o[2]], f * 3);
  }
  tracks.push(new THREE.VectorKeyframeTrack('Hips.position', times, pv));
  const clip = new THREE.AnimationClip(name, def.duration, tracks);
  clip.userData = { label: def.label, loop: def.loop, face: def.face || null, meta: def.meta || {} };
  return clip;
}

export function buildAllClips(rig, opts) {
  return CLIP_NAMES.map((n) => buildClip(n, rig, opts));
}
