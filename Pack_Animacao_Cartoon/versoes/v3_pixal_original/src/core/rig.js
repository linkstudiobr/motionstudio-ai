// ─────────────────────────────────────────────────────────────
//  RIG UNIVERSAL
//  Mesma hierarquia, mesmos nomes e rotações de repouso = identidade
//  em TODOS os personagens. Só os comprimentos mudam. Por isso qualquer
//  clipe de animação (rotações) funciona em qualquer personagem.
//  Pose de repouso: T-pose, personagem olhando para +Z, esquerda = +X.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';

export const BONE_PARENT = {
  Root: null,
  Hips: 'Root',
  Spine: 'Hips',
  Chest: 'Spine',
  Neck: 'Chest',
  Head: 'Neck',
  HeadTop: 'Head',
  Shoulder_L: 'Chest', UpperArm_L: 'Shoulder_L', LowerArm_L: 'UpperArm_L', Hand_L: 'LowerArm_L',
  Shoulder_R: 'Chest', UpperArm_R: 'Shoulder_R', LowerArm_R: 'UpperArm_R', Hand_R: 'LowerArm_R',
  UpperLeg_L: 'Hips', LowerLeg_L: 'UpperLeg_L', Foot_L: 'LowerLeg_L', Toe_L: 'Foot_L',
  UpperLeg_R: 'Hips', LowerLeg_R: 'UpperLeg_R', Foot_R: 'LowerLeg_R', Toe_R: 'Foot_R',
};
export const BONE_NAMES = Object.keys(BONE_PARENT);

// filho "principal" que define o segmento do osso (para pesos automáticos)
const SEGMENT_CHILD = {
  Hips: 'Spine', Spine: 'Chest', Chest: 'Neck', Neck: 'Head', Head: 'HeadTop',
  Shoulder_L: 'UpperArm_L', UpperArm_L: 'LowerArm_L', LowerArm_L: 'Hand_L',
  Shoulder_R: 'UpperArm_R', UpperArm_R: 'LowerArm_R', LowerArm_R: 'Hand_R',
  UpperLeg_L: 'LowerLeg_L', LowerLeg_L: 'Foot_L', Foot_L: 'Toe_L',
  UpperLeg_R: 'LowerLeg_R', LowerLeg_R: 'Foot_R', Foot_R: 'Toe_R',
};

/**
 * Proporções (metros). Valores padrão = adulto médio estilizado (~5 cabeças).
 */
export const DEFAULT_DIMS = {
  ankleH: 0.075, lowerLeg: 0.40, upperLeg: 0.38, hipDrop: 0.05, legX: 0.095,
  spineLen: 0.12, chestLen: 0.18, neckBase: 0.11, neckLen: 0.07,
  head: { rx: 0.145, ry: 0.165, rz: 0.152, jaw: 0.18 },
  shoulderInX: 0.045, shoulderY: 0.075, clavLen: 0.11,
  upperArm: 0.27, lowerArm: 0.25, handLen: 0.15,
  footLen: 0.24,
};

export function buildRig(dimsIn = {}) {
  const d = { ...DEFAULT_DIMS, ...dimsIn, head: { ...DEFAULT_DIMS.head, ...(dimsIn.head || {}) } };
  const J = {};
  const v = (x, y, z) => new THREE.Vector3(x, y, z);
  const hipY = d.ankleH + d.lowerLeg + d.upperLeg + d.hipDrop;
  J.Root = v(0, 0, 0);
  J.Hips = v(0, hipY, 0);
  J.Spine = J.Hips.clone().add(v(0, d.spineLen, 0));
  J.Chest = J.Spine.clone().add(v(0, d.chestLen, 0));
  J.Neck = J.Chest.clone().add(v(0, d.neckBase, 0));
  J.Head = J.Neck.clone().add(v(0, d.neckLen, 0));
  J.HeadTop = J.Head.clone().add(v(0, d.head.ry * 1.85, 0));
  for (const [s, sx] of [['L', 1], ['R', -1]]) {
    J['Shoulder_' + s] = J.Chest.clone().add(v(sx * d.shoulderInX, d.shoulderY, 0));
    J['UpperArm_' + s] = J['Shoulder_' + s].clone().add(v(sx * d.clavLen, 0, 0));
    J['LowerArm_' + s] = J['UpperArm_' + s].clone().add(v(sx * d.upperArm, 0, 0));
    J['Hand_' + s] = J['LowerArm_' + s].clone().add(v(sx * d.lowerArm, 0, 0));
    J['UpperLeg_' + s] = v(sx * d.legX, hipY - d.hipDrop, 0);
    J['LowerLeg_' + s] = J['UpperLeg_' + s].clone().add(v(0, -d.upperLeg, 0));
    J['Foot_' + s] = J['LowerLeg_' + s].clone().add(v(0, -d.lowerLeg, 0));
    J['Toe_' + s] = J['Foot_' + s].clone().add(v(0, -d.ankleH * 0.65, d.footLen * 0.5));
  }
  // Posições anatômicas medidas na malha importada. A V1 mantém suas dimensões originais.
  for (const [name, xyz] of Object.entries(d.jointPositions || {})) {
    if (J[name]) J[name].set(...xyz);
  }
  // pontas (bones-folha) para o cálculo de segmentos
  const tails = {
    HeadTop: J.HeadTop.clone().add(v(0, 0.02, 0)),
    Hand_L: J.Hand_L.clone().add(v(d.handLen, 0, 0)),
    Hand_R: J.Hand_R.clone().add(v(-d.handLen, 0, 0)),
    Toe_L: J.Toe_L.clone().add(v(0, 0, d.footLen * 0.35)),
    Toe_R: J.Toe_R.clone().add(v(0, 0, d.footLen * 0.35)),
    Root: J.Hips.clone(),
  };
  for (const [b, c] of Object.entries(SEGMENT_CHILD)) tails[b] = J[c];

  const bones = {};
  const list = [];
  for (const name of BONE_NAMES) {
    const b = new THREE.Bone();
    b.name = name;
    const p = BONE_PARENT[name];
    b.position.copy(p ? J[name].clone().sub(J[p]) : J[name]);
    if (p) bones[p].add(b);
    bones[name] = b;
    list.push(b);
  }
  const index = Object.fromEntries(list.map((b, i) => [b.name, i]));
  // centro da cabeça (a cabeça é desenhada em volta deste ponto)
  const headCenter = J.Head.clone().add(v(0, d.head.ry * 0.82, 0.01));
  return { dims: d, joints: J, tails, bones, list, index, root: bones.Root, headCenter, hipY };
}

/** Finaliza: cria o Skeleton a partir do estado de repouso. Chamar com o root já no grupo. */
export function finalizeSkeleton(rig, group) {
  group.updateMatrixWorld(true);
  rig.skeleton = new THREE.Skeleton(rig.list);
  return rig.skeleton;
}

// ───────────── pesos automáticos ─────────────
const _ab = new THREE.Vector3(), _ap = new THREE.Vector3();
function distToSegment(p, a, b) {
  _ab.subVectors(b, a);
  _ap.subVectors(p, a);
  const t = THREE.MathUtils.clamp(_ap.dot(_ab) / Math.max(_ab.lengthSq(), 1e-9), 0, 1);
  return _ap.sub(_ab.multiplyScalar(t)).length();
}

/**
 * Escreve skinIndex/skinWeight na geometria.
 * bonesSpec: ['Hand_L'] (rígido) | ['UpperArm_L','LowerArm_L'] (auto) | função (pos)=>[[nome,peso],...]
 */
export function skinGeometry(geo, rig, bonesSpec, { power = 5, bias = {} } = {}) {
  const pos = geo.attributes.position;
  const n = pos.count;
  const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
  const p = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    p.fromBufferAttribute(pos, i);
    let pairs;
    if (typeof bonesSpec === 'function') pairs = bonesSpec(p);
    else if (bonesSpec.length === 1) pairs = [[bonesSpec[0], 1]];
    else {
      pairs = bonesSpec.map((name) => {
        const d = distToSegment(p, rig.joints[name], rig.tails[name]) + 0.004;
        return [name, (bias[name] ?? 1) / Math.pow(d, power)];
      });
    }
    pairs.sort((a, b) => b[1] - a[1]);
    pairs = pairs.slice(0, 4);
    const sum = pairs.reduce((s, q) => s + q[1], 0) || 1;
    pairs.forEach(([name, w], k) => {
      si[i * 4 + k] = rig.index[name];
      sw[i * 4 + k] = w / sum;
    });
  }
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
  return geo;
}
