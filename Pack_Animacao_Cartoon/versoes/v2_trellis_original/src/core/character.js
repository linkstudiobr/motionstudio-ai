// ─────────────────────────────────────────────────────────────
//  CONSTRUTOR DE PERSONAGENS + RUNTIME
//  Cada personagem = definição (proporções, cores, roupas, rosto)
//  → malhas SkinnedMesh presas ao MESMO tipo de esqueleto universal.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildRig, finalizeSkeleton, skinGeometry } from './rig.js';
import { toonMaterial, outlineMaterial, paintTexture } from './toon.js';
import { tube, loft, ellipsoid, shell, rbox, torus, ensureUV, V, mergeByPosition } from './geo.js';
import { buildFaceAtlases, faceMaterial, FaceController, FACE_SPAN } from './face.js';

export function mulberry(seed) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const clamp = THREE.MathUtils.clamp;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/** Textura de roupa: canvas 512, topo do canvas = topo da peça (flipY=false), u=0.5 = frente. */
export function garment(draw, w = 512, h = 512) {
  const t = paintTexture(w, h, (ctx) => {
    draw(ctx, w, h);
    // grão sutil de pincel/papel (dá cara de ilustração)
    const img = ctx.getImageData(0, 0, w, h);
    const r = mulberry(7);
    for (let i = 0; i < img.data.length; i += 4) {
      const n = (r() - 0.5) * 10;
      img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n;
    }
    ctx.putImageData(img, 0, 0);
  });
  t.flipY = false;
  return t;
}

export class CharacterBuilder {
  constructor(def) {
    this.def = def;
    this.rig = buildRig(def.dims);
    this.J = this.rig.joints;
    this.d = this.rig.dims;
    this.group = new THREE.Group();
    this.group.name = def.id;
    this.group.add(this.rig.root);
    finalizeSkeleton(this.rig, this.group);
    this.parts = [];
    this.materials = {};
  }

  mat(key, opts) {
    // pele recebe "luz de rosto": sombra só no lado bem oposto à luz (rosto limpo, estilo anime)
    if (key === 'pele' && opts.litBias === undefined) opts = { ...opts, litBias: 0.3 };
    if (!this.materials[key]) this.materials[key] = toonMaterial({ name: key, ...opts });
    return this.materials[key];
  }

  /** Adiciona uma peça: geometria + ossos (rígido/auto/função) + material + contorno */
  add(name, geo, bones, material, { outline = 1, power = 5, bias, lineColor } = {}) {
    ensureUV(geo);
    if (!geo.attributes.normal) geo.computeVertexNormals();
    skinGeometry(geo, this.rig, bones, { power, bias });
    const mesh = new THREE.SkinnedMesh(geo, material);
    mesh.name = name;
    mesh.frustumCulled = false;
    this.group.add(mesh);
    mesh.bind(this.rig.skeleton, new THREE.Matrix4());
    this.parts.push(mesh);
    if (outline) {
      const col = lineColor || (material.userData.dominant ? '#' + material.userData.dominant.getHexString() : '#222');
      const o = new THREE.SkinnedMesh(geo, outlineMaterial(col, outline));
      o.name = name + '_contorno';
      o.userData.isOutline = true;
      o.frustumCulled = false;
      this.group.add(o);
      o.bind(this.rig.skeleton, new THREE.Matrix4());
    }
    return mesh;
  }

  // ─────────── CABEÇA ───────────
  headDeform() {
    const jaw = this.d.head.jaw ?? 0.15;
    const back = this.d.head.back ?? 0.08;
    return (t) => {
      if (t.y < 0) { const k = t.y * t.y; t.x *= 1 - jaw * k; t.z *= 1 - jaw * 0.35 * k; }
      if (t.z < 0) t.z *= 1 + back * (1 - Math.abs(t.y));
      return t;
    };
  }

  /** ponto 3D sobre a superfície do rosto a partir de coordenadas da célula da textura (0..1) */
  facePoint(cu, cv, out = 0) {
    const h = this.d.head, c = this.rig.headCenter, jaw = h.jaw ?? 0.15;
    const xd = (cu - 0.5) * 2 * FACE_SPAN; // em unidades do raio
    const ty = (0.5 - cv) * 2 * FACE_SPAN;
    const tx = xd / (ty < 0 ? 1 - jaw * ty * ty : 1);
    const tz = Math.sqrt(Math.max(0.0001, 1 - tx * tx - ty * ty)) * (ty < 0 ? 1 - jaw * 0.35 * ty * ty : 1);
    const p = V(c.x + xd * h.rx, c.y + ty * h.ry, c.z + tz * h.rz);
    const n = V(xd / h.rx, ty / h.ry, tz / h.rz).normalize();
    return p.addScaledVector(n, out);
  }

  head({ skin, face, nose = {}, ears = {} }) {
    const h = this.d.head, c = this.rig.headCenter;
    const deform = this.headDeform();
    const skinMat = this.mat('pele', { color: skin, litBias: 0.3 });
    this.add('cabeca', ellipsoid(c, h.rx, h.ry, h.rz, { w: 48, h: 36, deform }), ['Head'], skinMat);
    // pescoço
    this.add('pescoco', tube([this.J.Neck.clone().add(V(0, -0.03, 0)), this.J.Head.clone().add(V(0, 0.05, 0.0))], [h.neckR ?? 0.045, (h.neckR ?? 0.045) * 0.95], { radial: 16 }), ['Chest', 'Neck', 'Head'], skinMat, { power: 4 });
    // orelhas
    const es = ears.size ?? 1;
    for (const s of [1, -1]) {
      const g = ellipsoid(V(c.x + s * h.rx * 0.97, c.y - h.ry * 0.08, c.z - h.rz * 0.08), 0.022 * es, 0.04 * es, 0.03 * es, { w: 14, h: 10 });
      this.add('orelha_' + (s > 0 ? 'L' : 'R'), g, ['Head'], skinMat, { outline: 0.8 });
    }
    // nariz
    const ns = nose.size ?? 1;
    const np = this.facePoint(0.5, nose.y ?? 0.63, 0.004);
    let ng;
    if (nose.type === 'long') ng = ellipsoid(np.clone().add(V(0, -0.006, 0.012 * ns)), 0.019 * ns, 0.03 * ns, 0.022 * ns, { w: 16, h: 12, deform: (t) => { if (t.y < 0) t.z *= 1.25; return t; } });
    else if (nose.type === 'button') ng = ellipsoid(np.clone().add(V(0, 0, 0.006 * ns)), 0.016 * ns, 0.013 * ns, 0.013 * ns, { w: 14, h: 10 });
    else ng = ellipsoid(np.clone().add(V(0, 0, 0.01 * ns)), 0.022 * ns, 0.019 * ns, 0.02 * ns, { w: 16, h: 12 });
    const noseMat = nose.color ? this.mat('nariz', { color: nose.color }) : skinMat;
    this.add('nariz', ng, ['Head'], noseMat, { outline: 0.7 });

    // decal do rosto (olhos+sobrancelhas, boca)
    const atlases = buildFaceAtlases(face);
    this.faceAtlases = atlases;
    const patch = this.facePatch(deform);
    const eyeMat = faceMaterial(atlases.eyes);
    const mouthMat = faceMaterial(atlases.mouth);
    this.add('rosto_olhos', patch, ['Head'], eyeMat, { outline: 0 });
    this.add('rosto_boca', patch.clone(), ['Head'], mouthMat, { outline: 0 });
    this.face = new FaceController(eyeMat, mouthMat, face);
  }

  facePatch(deform) {
    const h = this.d.head, c = this.rig.headCenter;
    const src = new THREE.SphereGeometry(1, 80, 60).toNonIndexed();
    const p = src.attributes.position;
    const pos = [], uv = [];
    const a = V(), m = V();
    for (let i = 0; i < p.count; i += 3) {
      m.set(0, 0, 0);
      for (let k = 0; k < 3; k++) m.add(a.fromBufferAttribute(p, i + k));
      m.divideScalar(3).normalize();
      if (m.z < 0.05 || Math.abs(m.x) > 0.93 || Math.abs(m.y) > 0.93) continue;
      for (let k = 0; k < 3; k++) {
        a.fromBufferAttribute(p, i + k);
        deform(a);
        const x = a.x * h.rx, y = a.y * h.ry, z = a.z * h.rz;
        pos.push(c.x + x * 1.012, c.y + y * 1.012, c.z + z * 1.012);
        uv.push(0.5 + a.x / (2 * FACE_SPAN), 0.5 + a.y / (2 * FACE_SPAN));
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    return g;
  }

  /** casca de cabelo/gorro em volta da cabeça. keep(m) usa direção unitária */
  hairShell(name, material, keep, { scale = 1.08, sy = null, deform = null, outline = 1, bones = ['Head'], offset = V() } = {}) {
    const h = this.d.head, c = this.rig.headCenter.clone().add(offset);
    const hd = this.headDeform();
    const g = shell(c, h.rx * scale, h.ry * (sy ?? scale), h.rz * scale, keep, {
      deform: (u) => { hd(u); if (deform) deform(u); return u; },
    });
    return this.add(name, g, bones, material, { outline });
  }

  // ─────────── CORPO ───────────
  /** tronco/peça vertical. keys: [{y, rx, rz, z?, e?}] */
  torso(name, keys, material, { bones = ['Hips', 'Spine', 'Chest', 'Neck', 'Shoulder_L', 'Shoulder_R'], fn = null, capTop = true, capBottom = true, power = 4, outline = 1, radial = 40 } = {}) {
    return this.add(name, loft(keys, { fn, capTop, capBottom, radial }), bones, material, { power, outline });
  }

  /** manga / braço. r = [ombro, meio-braço, cotovelo, antebraço, punho] */
  sleeve(side, material, r = [0.06, 0.055, 0.048, 0.045, 0.042], { endInset = 0.015, name = 'manga', startOff = 0 } = {}) {
    const s = side === 'L' ? 1 : -1;
    const J = this.J;
    const sh = J['Shoulder_' + side].clone().add(V(s * startOff, 0, 0)), ua = J['UpperArm_' + side], la = J['LowerArm_' + side], hd = J['Hand_' + side];
    const pts = [sh, ua.clone().lerp(la, 0.45), la, la.clone().lerp(hd, 0.5), hd.clone().add(V(-s * endInset, 0, 0))];
    const g = tube(pts, r, { radial: 22, per: 5 });
    return this.add(name + '_' + side, g, ['Chest', 'Shoulder_' + side, 'UpperArm_' + side, 'LowerArm_' + side, 'Hand_' + side], material, { power: 5 });
  }

  /** punho/barra de manga (anel) */
  cuff(side, material, r = 0.05, len = 0.04, at = 0.02) {
    const s = side === 'L' ? 1 : -1;
    const hd = this.J['Hand_' + side];
    const p0 = hd.clone().add(V(-s * (at + len), 0, 0)), p1 = hd.clone().add(V(-s * at, 0, 0));
    return this.add('punho_' + side, tube([p0, p1], [r, r * 1.02], { radial: 20, per: 2, capDepth: 0.25 }), ['LowerArm_' + side, 'Hand_' + side], material, { power: 6 });
  }

  /** perna de calça (ou perna nua). r = [coxa, meio, joelho, canela, barra] */
  leg(side, material, r = [0.085, 0.078, 0.066, 0.062, 0.068], { name = 'perna', bottom = 0.02, top = 0.04 } = {}) {
    const J = this.J;
    const ul = J['UpperLeg_' + side], ll = J['LowerLeg_' + side], ft = J['Foot_' + side];
    const pts = [ul.clone().add(V(0, top, 0)), ul.clone().lerp(ll, 0.5), ll, ll.clone().lerp(ft, 0.5), ft.clone().add(V(0, bottom, 0))];
    const g = tube(pts, r, { radial: 24, per: 5, ref: V(0, 0, 1) });
    return this.add(name + '_' + side, g, ['Hips', 'UpperLeg_' + side, 'LowerLeg_' + side, 'Foot_' + side], material, { power: 5 });
  }

  /** mão estilizada: palma + 4 dedos + polegar (rígida no osso Hand) */
  hand(side, material, { size = 1, fingers = 4, mitten = false } = {}) {
    const s = side === 'L' ? 1 : -1;
    const L = this.d.handLen * size;
    const hj = this.J['Hand_' + side];
    const dir = V(s, 0, 0);
    const palmC = hj.clone().addScaledVector(dir, L * 0.32);
    const geos = [ellipsoid(palmC, L * 0.34, L * 0.15, L * 0.27, { w: 20, h: 14 })];
    const fr = L * 0.075;
    if (mitten) {
      geos.push(ellipsoid(palmC.clone().addScaledVector(dir, L * 0.32).add(V(0, -L * 0.04, 0)), L * 0.22, L * 0.13, L * 0.25, { w: 18, h: 12 }));
    } else {
      const zs = fingers === 4 ? [-0.18, -0.06, 0.06, 0.18] : [-0.14, 0, 0.14];
      const lens = fingers === 4 ? [0.78, 0.95, 1.0, 0.88] : [0.85, 1, 0.9];
      zs.forEach((z, i) => {
        const l = L * 0.42 * lens[i];
        const p0 = palmC.clone().addScaledVector(dir, L * 0.22).add(V(0, 0, z * L));
        const p1 = p0.clone().addScaledVector(dir, l * 0.5).add(V(0, -l * 0.08, 0));
        const p2 = p1.clone().addScaledVector(dir, l * 0.4).add(V(0, -l * 0.35, 0));
        geos.push(tube([p0, p1, p2], [fr, fr * 0.95, fr * 0.85], { radial: 10, per: 4, ref: V(0, 1, 0) }));
      });
    }
    // polegar (para a frente, +Z, na T-pose com palma para baixo)
    const t0 = palmC.clone().addScaledVector(dir, -L * 0.05).add(V(0, -L * 0.02, L * 0.2));
    const t1 = t0.clone().addScaledVector(dir, L * 0.16).add(V(0, -L * 0.03, L * 0.14));
    const t2 = t1.clone().addScaledVector(dir, L * 0.14).add(V(0, -L * 0.06, L * 0.04));
    geos.push(tube([t0, t1, t2], [fr * 1.2, fr * 1.05, fr * 0.95], { radial: 10, per: 4, ref: V(0, 1, 0) }));
    const g = mergeGeometries(geos.map((x) => { ensureUV(x); return x.index ? x : x; }), false);
    return this.add('mao_' + side, g, ['Hand_' + side], material, { outline: 0.85 });
  }

  /** sapato: 'sneaker' | 'boot' | 'flat' | 'dress' */
  shoe(side, { color, sole = '#f4efe6', style = 'sneaker', spec = 0.3, scale = 1, shaft = 0 } = {}) {
    const J = this.J;
    const f = J['Foot_' + side];
    const L = this.d.footLen * scale;
    const H = this.d.ankleH;
    const mat = this.mat('sapato_' + color, { color, spec });
    const w = (style === 'flat' ? 0.048 : 0.056) * scale;
    const body = ellipsoid(V(f.x, H * 0.62, f.z + L * 0.2), w, H * (style === 'flat' ? 0.5 : 0.78), L * 0.55, {
      w: 26, h: 18,
      deform: (t) => { if (t.y < -0.55) t.y = -0.55 - (t.y + 0.55) * 0.15; if (t.z > 0.3) t.y *= 1 - (t.z - 0.3) * 0.5; return t; },
    });
    const geos = [body];
    if (style === 'boot' || shaft > 0) {
      const top = H + (shaft || 0.09);
      geos.push(tube([V(f.x, H * 0.5, f.z - 0.005), V(f.x, top, f.z - 0.005)], [w * 0.95, w * 0.9], { radial: 18, per: 2 }));
    }
    const g = mergeGeometries(geos.map(ensureUV), false);
    const m = this.add('sapato_' + side, g, ['Foot_' + side, 'Toe_' + side], mat, { power: 6 });
    if (sole) {
      const sg = rbox(V(f.x, H * 0.14, f.z + L * 0.2), w * 2.05, H * 0.28, L * 1.12, 0.012);
      this.add('sola_' + side, sg, ['Foot_' + side, 'Toe_' + side], this.mat('sola_' + sole, { color: sole }), { power: 6, outline: 0.8 });
    }
    return m;
  }

  /** pesos de saia/casaco longo: quadril → coxas conforme desce */
  skirtWeights(topY, bottomY, legShare = 0.65) {
    const kneeY = this.J.LowerLeg_L.y;
    return (p) => {
      const t = clamp((topY - p.y) / (topY - bottomY), 0, 1);
      // transição larga entre as pernas: o tecido estica no meio em vez de rasgar
      const side = smooth(-0.13, 0.13, p.x);
      // frente acompanha as coxas; a parte de trás fica mais presa ao quadril (sentar não vira a saia)
      const front = 0.3 + 0.7 * smooth(-0.12, 0.08, p.z);
      const lw = Math.min(0.97, legShare * Math.pow(t, 1.2) * front);
      // abaixo do joelho: passa a seguir a canela (ao sentar, cai dos joelhos)
      const k = 0.75 * smooth(kneeY + 0.03, kneeY - 0.1, p.y);
      const up = lw * (1 - k), low = lw * k;
      return [['Hips', 1 - lw], ['UpperLeg_L', up * side], ['UpperLeg_R', up * (1 - side)], ['LowerLeg_L', low * side], ['LowerLeg_R', low * (1 - side)]];
    };
  }

  /** aba de casaco aberto (parte de baixo), com abertura na frente (arco limpo, sem serrilhado) */
  coatSkirt(name, keys, material, { gap = 0.5, legShare = 0.6 } = {}) {
    const topY = keys[keys.length - 1].y, botY = keys[0].y;
    const g = loft(keys, { capTop: false, capBottom: false, radial: 40, arc: [gap, Math.PI * 2 - gap] });
    return this.add(name, g, this.skirtWeights(topY, botY, legShare), material, { outline: 1 });
  }

  finish() {
    this.group.userData.character = this.def.id;
    return this;
  }
}

// ─────────────────────────────────────────────────────────────
//  RUNTIME: personagem pronto para animar
// ─────────────────────────────────────────────────────────────
export class Character {
  constructor(builder) {
    this.def = builder.def;
    this.id = builder.def.id;
    this.name = builder.def.name;
    this.group = builder.group;
    this.rig = builder.rig;
    this.face = builder.face;
    this.faceAtlases = builder.faceAtlases;
    this.mixer = new THREE.AnimationMixer(this.group);
    this.actions = {};
    this.current = null;
    this.faceTrack = null;
    this.clipTime = 0;
    // não-enumerável: não entra em clone()/exportação
    Object.defineProperty(this.group.userData, 'runtime', { value: this, enumerable: false });
    // sombra "de desenho" no chão (elipse)
    const sh = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: 0x3a2050, transparent: true, opacity: 0.28, depthWrite: false }));
    sh.rotation.x = -Math.PI / 2;
    sh.scale.set(this.rig.dims.legX * 2.6 + 0.08, (this.rig.dims.footLen * 1.3), 1);
    sh.position.y = 0.002;
    sh.name = 'sombra_chao';
    sh.renderOrder = -1;
    this.shadow = sh;
    this.group.add(sh);
    // banquinho (aparece nas animações que pedem assento)
    const d = this.rig.dims;
    const seatY = this.rig.hipY - d.upperLeg - 0.06;
    const stool = new THREE.Group();
    stool.name = 'banquinho';
    const wood = toonMaterial({ color: '#a8673f', name: 'banquinho' });
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 32), wood);
    seat.position.y = seatY - 0.025;
    stool.add(seat);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.5;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, seatY - 0.05, 10), wood);
      leg.position.set(Math.sin(a) * 0.11, (seatY - 0.05) / 2, Math.cos(a) * 0.11);
      stool.add(leg);
    }
    stool.children.slice().forEach((m) => {
      const o = new THREE.Mesh(m.geometry, outlineMaterial('#a8673f', 1));
      o.position.copy(m.position); o.userData.isOutline = true;
      stool.add(o);
    });
    stool.position.z = -d.upperLeg * 0.85 - 0.02;
    stool.visible = false;
    this.stool = stool;
    this.group.add(stool);
  }

  addClips(clips) {
    for (const c of clips) {
      const a = this.mixer.clipAction(c);
      a.clampWhenFinished = true;
      this.actions[c.name] = a;
    }
  }

  play(name, { fade = 0.3, once = null } = {}) {
    const next = this.actions[name];
    if (!next) return;
    const info = next.getClip().userData || {};
    const loop = once === null ? info.loop !== false : !once;
    next.reset();
    next.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, Infinity);
    next.enabled = true;
    next.setEffectiveWeight(1);
    if (this.current && this.current !== next) next.crossFadeFrom(this.current, fade, true);
    next.play();
    this.current = next;
    this.stool.visible = !!info.meta?.needsSeat;
    this.faceTrack = info.face || null;
    this._faceIdx = -1;
    if (!this.faceTrack) { this.face.setTalking(false); }
  }

  /** congela o personagem num instante exato de um clipe (para prints/poses estáticas) */
  setPose(name, t) {
    this.mixer.stopAllAction();
    const a = this.actions[name];
    if (!a) return;
    a.reset();
    a.setEffectiveWeight(1);
    a.play();
    a.time = t;
    this.current = a;
    this.mixer.update(0);
    const info = a.getClip().userData || {};
    this.stool.visible = !!info.meta?.needsSeat;
    this.faceTrack = info.face || null;
    this._faceIdx = -1;
    this.face.setTalking(false);
    this.update(0);
  }

  update(dt) {
    this.mixer.update(dt);
    if (this.faceTrack && this.current) {
      const t = this.current.time;
      let k = -1;
      for (let i = 0; i < this.faceTrack.length; i++) if (this.faceTrack[i].t <= t + 1e-4) k = i;
      if (k !== this._faceIdx && k >= 0) {
        const f = this.faceTrack[k];
        this.face.set({ eyes: f.eyes, mouth: f.mouth });
        if (f.talk !== undefined) this.face.setTalking(f.talk);
        this._faceIdx = k;
      }
    }
    this.face.update(dt);
    // sombra segue o quadril
    const hp = this.rig.bones.Hips.getWorldPosition(new THREE.Vector3());
    this.group.worldToLocal(hp);
    this.shadow.position.x = hp.x;
    this.shadow.position.z = hp.z;
    const lift = Math.max(0, hp.y - this.rig.hipY);
    const s = 1 / (1 + lift * 2.5);
    this.shadow.scale.set((this.rig.dims.legX * 2.6 + 0.08) * s, this.rig.dims.footLen * 1.3 * s, 1);
  }
}

export function buildCharacter(def) {
  const b = new CharacterBuilder(def);
  def.build(b);
  return new Character(b.finish());
}

export { V, tube, loft, ellipsoid, shell, rbox, torus, mergeGeometries, smooth, clamp };
