// ─────────────────────────────────────────────────────────────
//  V2 — PERSONAGENS GERADOS NO TRELLIS 2 (IA 3D) + O MESMO SISTEMA DA V1
//  GLB do Trellis (malha + textura) →
//   1) normaliza (altura, chão, centro)
//   2) mede o corpo e encaixa o MESMO esqueleto universal da V1
//   3) calcula pesos (distância aos ossos + regiões + suavização na malha)
//   4) cel shader + contorno + rosto 2D com expressões (decal na cabeça real)
//  Resultado: mesmos clipes de animação e mesmas expressões da V1.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { buildRig, finalizeSkeleton } from '../core/rig.js';
import { toonMaterial, outlineMaterial } from '../core/toon.js';
import { buildFaceAtlases, faceMaterial, FaceController, FACE_SPAN } from '../core/face.js';
import { Character } from '../core/character.js';
import { smoothSeams } from '../core/geo.js';
import { projectFrontTexture } from './projectTexture.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = THREE.MathUtils.clamp;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/** junta todas as malhas do GLB numa geometria só (em coordenadas do mundo) */
export function collect(gltf) {
  const geos = [];
  let map = null;
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry.clone();
    g.applyMatrix4(o.matrixWorld);
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    geos.push(g);
    map = map || o.material.map;
  });
  if (geos.length !== 1) console.warn('Trellis GLB com', geos.length, 'malhas — usando a primeira');
  return { geo: geos[0], map };
}

/** soldagem por posição → lista de vizinhos (para suavizar pesos) */
export function adjacency(geo) {
  const p = geo.attributes.position, n = p.count;
  const key = new Map(), weld = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    const k = `${Math.round(p.getX(i) * 1e4)}_${Math.round(p.getY(i) * 1e4)}_${Math.round(p.getZ(i) * 1e4)}`;
    if (!key.has(k)) key.set(k, i);
    weld[i] = key.get(k);
  }
  const nb = Array.from({ length: n }, () => new Set());
  const ix = geo.index ? geo.index.array : [...Array(n).keys()];
  for (let i = 0; i < ix.length; i += 3) {
    const a = weld[ix[i]], b = weld[ix[i + 1]], c = weld[ix[i + 2]];
    nb[a].add(b).add(c); nb[b].add(a).add(c); nb[c].add(a).add(b);
  }
  return { weld, nb: nb.map((s) => [...s]) };
}

/**
 * Mede o corpo na T-pose e devolve as dimensões do rig universal.
 * fit: overrides em fração da altura (ex.: { crotch: 0.46, neck: 0.8 })
 */
export function measure(geo, H, fit = {}) {
  const p = geo.attributes.position;
  const pts = [];
  for (let i = 0; i < p.count; i += 1) pts.push([p.getX(i), p.getY(i), p.getZ(i)]);
  const span = pts.reduce((m, q) => Math.max(m, Math.abs(q[0])), 0);
  // linha dos braços: vértices bem para o lado
  const armPts = pts.filter((q) => Math.abs(q[0]) > span * 0.55);
  const armY = fit.armY != null ? fit.armY * H : armPts.reduce((s, q) => s + q[1], 0) / Math.max(armPts.length, 1);
  // largura do tronco logo abaixo das axilas
  const chestSlice = pts.filter((q) => Math.abs(q[1] - (armY - 0.09 * H)) < 0.015 * H);
  const torsoHalf = fit.torsoHalf != null ? fit.torsoHalf * H : chestSlice.reduce((m, q) => Math.max(m, Math.abs(q[0])), 0.1 * H) * 0.98;
  // virilha: maior altura em que há um vão em x≈0 na frente (pernas separadas)
  let crotch = null;
  for (let y = 0.15 * H; y < 0.6 * H; y += 0.005 * H) {
    const sl = pts.filter((q) => Math.abs(q[1] - y) < 0.004 * H && q[2] > 0);
    if (sl.length < 10) continue;
    const gap = !sl.some((q) => Math.abs(q[0]) < 0.012 * H);
    if (gap) crotch = y; else if (crotch !== null) break;
  }
  if (fit.crotch != null) crotch = fit.crotch * H;
  if (crotch == null) crotch = 0.45 * H;
  // pescoço: fatia mais estreita entre os ombros e o topo
  let neckY = fit.neck != null ? fit.neck * H : null;
  if (neckY == null) {
    let best = Infinity;
    for (let y = armY + 0.02 * H; y < 0.93 * H; y += 0.004 * H) {
      const sl = pts.filter((q) => Math.abs(q[1] - y) < 0.004 * H && Math.abs(q[0]) < torsoHalf);
      if (sl.length < 8) continue;
      const w = sl.reduce((m, q) => Math.max(m, q[0]), -1e9) - sl.reduce((m, q) => Math.min(m, q[0]), 1e9);
      if (w < best) { best = w; neckY = y; }
    }
  }
  // pernas: x médio na altura do joelho
  const kneeY = (crotch + 0.05 * H) / 2;
  const legSl = pts.filter((q) => Math.abs(q[1] - kneeY) < 0.01 * H && q[0] > 0);
  const legX = fit.legX != null ? fit.legX * H : (legSl.length ? legSl.reduce((s, q) => s + q[0], 0) / legSl.length : 0.06 * H);
  // cabeça
  const headPts = pts.filter((q) => q[1] > neckY && Math.abs(q[0]) < torsoHalf * 1.2);
  const top = headPts.reduce((m, q) => Math.max(m, q[1]), -1e9);
  const ankleH = (fit.ankle ?? 0.045) * H;
  const hipY = crotch + (fit.hipAbove ?? 0.035) * H;
  const hipDrop = (fit.hipDrop ?? 0.03) * H;
  const legLen = hipY - hipDrop - ankleH;
  const upperLeg = legLen * (fit.thighRatio ?? 0.5), lowerLeg = legLen - upperLeg;
  const shoulderJointX = torsoHalf * (fit.shoulderIn ?? 0.82);
  const tip = span;
  const handLen = (fit.hand ?? 0.1) * H;
  const armLen = tip - handLen - shoulderJointX;
  const neckLen = (fit.neckLen ?? 0.03) * H;
  const headJointY = neckY + neckLen * 0.4;
  const chestY = armY - (fit.shoulderY ?? 0.035) * H;
  const spineLen = (chestY - hipY) * 0.42, chestLen = (chestY - hipY) * 0.58;
  const neckBase = Math.max(0.01, headJointY - neckLen - chestY);
  const headRy = (top - headJointY) / 1.85;
  return {
    measured: { span, armY, torsoHalf, crotch, neckY, legX, top, H },
    dims: {
      ankleH, lowerLeg, upperLeg, hipDrop, legX,
      spineLen, chestLen, neckBase, neckLen,
      head: { rx: headRy * 0.9, ry: headRy, rz: headRy * 0.95, jaw: 0.15 },
      shoulderInX: shoulderJointX * 0.35, shoulderY: (fit.shoulderY ?? 0.035) * H, clavLen: shoulderJointX * 0.65,
      upperArm: armLen * 0.52, lowerArm: armLen * 0.48, handLen,
      footLen: (fit.foot ?? 0.13) * H,
    },
  };
}

/** pesos: distância aos segmentos (só ossos plausíveis por região) + suavização na malha */
function computeWeights(geo, rig, adj, opts) {
  const p = geo.attributes.position, n = p.count;
  const J = rig.joints, T = rig.tails;
  const names = rig.list.map((b) => b.name).filter((b) => b !== 'Root' && b !== 'HeadTop');
  const segs = names.map((b) => [b, J[b], T[b]]);
  const hc = opts.headCenter, hr = opts.headR;
  const neckY = J.Neck.y + (J.Head.y - J.Neck.y) * 0.6;
  const W = names.map(() => new Float32Array(n));
  const ab = V(), ap = V(), q = V();
  const dist = (pt, a, b) => {
    ab.subVectors(b, a); ap.subVectors(pt, a);
    const t = clamp(ap.dot(ab) / Math.max(ab.lengthSq(), 1e-9), 0, 1);
    return ap.sub(ab.multiplyScalar(t)).length();
  };
  const armStart = J.UpperArm_L.x * 0.75;
  const crotch = J.UpperLeg_L.y - 0.02;
  for (let i = 0; i < n; i++) {
    q.fromBufferAttribute(p, i);
    const ax = Math.abs(q.x), side = q.x >= 0 ? 'L' : 'R';
    // região da cabeça (elipsoide em volta da cabeça): rígida
    const inHead = ((q.x - hc.x) / (hr.x * 1.35)) ** 2 + ((q.y - hc.y) / (hr.y * 1.3)) ** 2 + ((q.z - hc.z) / (hr.z * 1.45)) ** 2 < 1 && q.y > neckY - 0.01;
    const headW = inHead ? 1 : 0;
    // máscaras suaves por região
    const armM = smooth(armStart * 0.85, armStart * 1.15, ax) * (1 - smooth(0.0, 0.06, Math.abs(q.y - J.UpperArm_L.y) - opts.armR));
    const legM = smooth(crotch + 0.04, crotch - 0.04, q.y) * (opts.skirt ? 0.85 : 1);
    for (let k = 0; k < segs.length; k++) {
      const [b, a, t] = segs[k];
      const isArm = /Arm|Hand/.test(b), isLeg = /Leg|Foot|Toe/.test(b);
      const bSide = b.endsWith('_L') ? 'L' : b.endsWith('_R') ? 'R' : null;
      if (bSide && bSide !== side && (isArm || isLeg || b.startsWith('Shoulder'))) continue;
      let gate = 1;
      if (isArm) gate = armM;
      else if (isLeg) gate = legM;
      else if (b === 'Head') gate = 1;
      else gate = 1 - Math.max(armM * 0.9, legM * 0.9);
      if (headW && b !== 'Head' && b !== 'Neck') gate *= 0.0;
      if (gate <= 0.001) continue;
      const d = dist(q, a, t) + 0.006;
      W[k][i] = gate / Math.pow(d, 4);
    }
    if (headW) W[names.indexOf('Head')][i] += 1e6;
  }
  // normaliza
  const norm = () => {
    for (let i = 0; i < n; i++) {
      let s = 0; for (let k = 0; k < names.length; k++) s += W[k][i];
      if (s > 0) for (let k = 0; k < names.length; k++) W[k][i] /= s;
    }
  };
  norm();
  // suavização (Laplaciano) sobre a malha soldada → transições macias, sem rasgos
  const { weld, nb } = adj;
  const iters = opts.smoothIters ?? 12;
  const tmp = new Float32Array(n);
  for (let it = 0; it < iters; it++) {
    for (let k = 0; k < names.length; k++) {
      const w = W[k];
      for (let i = 0; i < n; i++) {
        const r = weld[i];
        if (r !== i) continue;
        const l = nb[r];
        if (!l.length) { tmp[i] = w[i]; continue; }
        let s = 0; for (const j of l) s += w[j];
        tmp[i] = w[i] * 0.5 + (s / l.length) * 0.5;
      }
      for (let i = 0; i < n; i++) w[i] = weld[i] === i ? tmp[i] : w[i];
    }
  }
  for (let k = 0; k < names.length; k++) for (let i = 0; i < n; i++) W[k][i] = W[k][weld[i]];
  norm();
  // top-4 por vértice
  const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    const pairs = [];
    for (let k = 0; k < names.length; k++) if (W[k][i] > 0.002) pairs.push([k, W[k][i]]);
    pairs.sort((a, b) => b[1] - a[1]);
    const top = pairs.slice(0, 4);
    const s = top.reduce((a, b) => a + b[1], 0) || 1;
    top.forEach(([k, w], j) => { si[i * 4 + j] = rig.index[names[k]]; sw[i * 4 + j] = w / s; });
    if (!top.length) { si[i * 4] = rig.index.Hips; sw[i * 4] = 1; }
  }
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
}

/** decal do rosto: copia os triângulos da frente da cabeça, afasta 1,5 mm e projeta UV planar */
export function faceDecal(geo, face, { skinOnly = null, visibleAt = null } = {}) {
  const p = geo.attributes.position, nrm = geo.attributes.normal;
  const ix = geo.index ? geo.index.array : [...Array(p.count).keys()];
  const { c, rx, ry } = face;
  const pos = [], uv = [], nn = [];
  const a = V(), m = V(), nv = V();
  for (let i = 0; i < ix.length; i += 3) {
    m.set(0, 0, 0);
    let nz = 0;
    for (let k = 0; k < 3; k++) { m.add(a.fromBufferAttribute(p, ix[i + k])); nz += nrm.getZ(ix[i + k]); }
    m.divideScalar(3);
    if (skinOnly && [ix[i],ix[i+1],ix[i+2]].some(v=>!skinOnly(v))) continue;
    if (visibleAt && !visibleAt(m.x,m.y,m.z)) continue;
    if (nz / 3 < 0.15) continue;
    if (Math.abs(m.x - c.x) > rx * FACE_SPAN * 1.02 || Math.abs(m.y - c.y) > ry * FACE_SPAN * 1.02) continue;
    if (m.z < c.z - 0.02) continue;
    for (let k = 0; k < 3; k++) {
      const vi = ix[i + k];
      a.fromBufferAttribute(p, vi); nv.fromBufferAttribute(nrm, vi);
      a.addScaledVector(nv, 0.0015);
      pos.push(a.x, a.y, a.z); nn.push(nv.x, nv.y, nv.z);
      uv.push(0.5 + (a.x - c.x) / (2 * FACE_SPAN * rx), 0.5 + (a.y - c.y) / (2 * FACE_SPAN * ry));
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return g;
}

/**
 * Carrega um personagem V2. def: { id, name, glb, height, rotY, fit, face(estilo V1), faceFit:{x,y,z,rx,ry}, armSpread, palette, bio }
 */
export async function loadTrellisCharacter(def) {
  if (def.refined) return (await import('./refinedCharacter.js')).loadRefinedCharacter(def);
  const gltf = await new GLTFLoader().loadAsync(def.glb);
  let { geo, map } = collect(gltf);
  // orientação → personagem olhando para +Z, de pé em Y
  if (def.preRotate) geo.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...def.preRotate.map((d) => d * Math.PI / 180))));
  geo.computeBoundingBox();
  let bb = geo.boundingBox;
  const s = def.height / (bb.max.y - bb.min.y);
  geo.translate(-(bb.max.x + bb.min.x) / 2, -bb.min.y, -(bb.max.z + bb.min.z) / 2);
  geo.scale(s, s, s);
  geo.computeBoundingBox();
  // normais recalculadas pela ordem dos triângulos (as do GLB às vezes vêm invertidas) e soldadas nas costuras de UV
  geo.computeVertexNormals();
  smoothSeams(geo, 1e-5);

  const H = def.height;
  const { dims, measured } = measure(geo, H, def.fit || {});
  const rig = buildRig(dims);
  const group = new THREE.Group();
  group.name = def.id + '_v2';
  group.add(rig.root);
  finalizeSkeleton(rig, group);

  // textura: projeção da imagem de entrada (frente) + textura do Trellis (costas/laterais)
  let projection = null, refMap = null;
  if (map && def.ref) {
    // região do rosto na imagem (a partir dos olhos/boca): tem prioridade quando a UV se sobrepõe
    let priorityBox = null;
    if (def.faceRef) {
      const [[ax, ay], [bx, by]] = def.faceRef.eyes, [mx, my] = def.faceRef.mouth;
      const ed = Math.abs(bx - ax);
      priorityBox = [Math.min(ax, bx) - ed * 0.9, Math.min(ay, by) - ed * 0.8, Math.max(ax, bx) + ed * 0.9, my + ed * 0.6];
    }
    projection = await projectFrontTexture(geo, map.image, def.ref, { priorityBox, paint: def.bakeProjection === true });
    if (projection.canvas) {
      const t = new THREE.CanvasTexture(projection.canvas);
      t.flipY = false; t.anisotropy = 8;
      map = t;
    } else {
      geo.setAttribute('uvRef', new THREE.BufferAttribute(projection.uvRef, 2));
      // suaviza o peso da projeção pela malha (tira manchinhas isoladas)
      {
        const { weld, nb } = adjacency(geo);
        const f = projection.front, tmp = new Float32Array(f.length);
        for (let i = 0; i < f.length; i++) if (weld[i] !== i) f[weld[i]] = Math.max(f[weld[i]], f[i]);
        for (let it = 0; it < 4; it++) {
          for (let i = 0; i < f.length; i++) {
            if (weld[i] !== i) continue;
            const l = nb[i]; if (!l.length) { tmp[i] = f[i]; continue; }
            let s = 0; for (const j of l) s += f[j];
            tmp[i] = f[i] * 0.4 + (s / l.length) * 0.6;
          }
          for (let i = 0; i < f.length; i++) if (weld[i] === i) f[i] = tmp[i];
        }
        for (let i = 0; i < f.length; i++) f[i] = Math.min(1, f[weld[i]] * 1.15);
      }
      geo.setAttribute('aFront', new THREE.BufferAttribute(projection.front, 1));
      refMap = new THREE.CanvasTexture(projection.refCanvas);
      refMap.flipY = false; refMap.colorSpace = THREE.SRGBColorSpace; refMap.anisotropy = 8;
    }
  }

  // rosto: âncora = ponta do nariz (ponto mais à frente no meio da cabeça, com COR DE PELE
  // na imagem de referência — senão a franja ou o bigode "ganham" do nariz)
  const ff = def.faceFit || {};
  const p = geo.attributes.position;
  const hy0 = measured.neckY + (measured.top - measured.neckY) * (ff.noseMin ?? 0.2);
  const hy1 = measured.neckY + (measured.top - measured.neckY) * (ff.noseMax ?? 0.65);
  const nose = V(0, (hy0 + hy1) / 2, -1);
  const isSkin = (x, y) => {
    if (!projection) return true;
    const [r, g, b] = projection.colorAt(x, y);
    return 0.3 * r + 0.59 * g + 0.11 * b > 105 && r > b + 15;
  };
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), z = p.getZ(i), x = p.getX(i);
    if (y > hy0 && y < hy1 && Math.abs(x) < 0.018 * H && z > nose.z && isSkin(x, y)) nose.set(x, y, z);
  }
  let fry = (ff.ry ?? 0.07) * H, frx = (ff.rx ?? 0.062) * H;
  // no atlas, o nariz fica em v≈0.63 (olhos em 0.5) → centro do rosto um pouco acima do nariz
  const hc = V(ff.x != null ? ff.x * H : nose.x, nose.y + (ff.dy ?? 0) * H + (0.63 - 0.5) * 2 * FACE_SPAN * fry, 0);
  // MELHOR: se sabemos onde estavam olhos e boca na imagem de entrada, o rosto 2D é encaixado
  // exatamente ali (posição + escala), convertendo os pixels para 3D pela mesma projeção
  if (def.faceRef && projection) {
    const st = def.face;
    const [eL, eR] = def.faceRef.eyes.map(([x, y]) => projection.fromImg(x, y));
    const m = projection.fromImg(...def.faceRef.mouth);
    const eyeY = (eL[1] + eR[1]) / 2, eyeDist = Math.abs(eL[0] - eR[0]);
    frx = eyeDist / 2 / (st.eye.x * 2 * FACE_SPAN);
    fry = (eyeY - m[1]) / ((st.mouth.y - st.eye.y) * 2 * FACE_SPAN);
    hc.x = (eL[0] + eR[0]) / 2;
    hc.y = eyeY - (0.5 - st.eye.y) * 2 * FACE_SPAN * fry;
  }
  // frente do rosto: maior z perto do centro dos olhos
  let zf = -1;
  for (let i = 0; i < p.count; i++) if (Math.abs(p.getX(i) - hc.x) < frx * 0.5 && Math.abs(p.getY(i) - hc.y) < fry * 0.4 && isSkin(p.getX(i), p.getY(i))) zf = Math.max(zf, p.getZ(i));
  hc.z = ff.z != null ? ff.z * H : (zf > -1 ? zf : nose.z) - fry * 1.1;
  const headR = V(frx * 1.05, (measured.top - measured.neckY) / 2, frx * 1.1);
  const headCenter = V(0, (measured.top + measured.neckY) / 2, hc.z);

  const adj = adjacency(geo);
  computeWeights(geo, rig, adj, { headCenter, headR, armR: (def.fit?.armR ?? 0.035) * H, skirt: def.skirt, smoothIters: def.smoothIters });

  if (map) { map.colorSpace = THREE.SRGBColorSpace; map.flipY = false; }
  const mat = toonMaterial({ name: def.id + '_trellis', map, refMap, litBias: 0.12, shadeMix: 0.85 });
  const mesh = new THREE.SkinnedMesh(geo, mat);
  mesh.name = 'corpo_trellis';
  mesh.frustumCulled = false;
  group.add(mesh);
  mesh.bind(rig.skeleton, new THREE.Matrix4());
  // contorno: mesma skin, normais soldadas (sem rachar nas costuras de UV)
  const og = geo.clone();
  smoothSeams(og, 1e-4);
  const outline = new THREE.SkinnedMesh(og, outlineMaterial(def.lineTint || '#2a1a22', def.outline ?? 0.75, def.outlineZBias ?? 0.0025));
  outline.name = 'corpo_trellis_contorno';
  outline.userData.isOutline = true;
  outline.frustumCulled = false;
  group.add(outline);
  outline.bind(rig.skeleton, new THREE.Matrix4());

  // rosto
  const atlases = buildFaceAtlases(def.face);
  const fg = faceDecal(geo, { c: hc, rx: frx, ry: fry });
  const n = fg.attributes.position.count;
  const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { si[i * 4] = rig.index.Head; sw[i * 4] = 1; }
  fg.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
  fg.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
  const eyeMat = faceMaterial(atlases.eyes), mouthMat = faceMaterial(atlases.mouth);
  for (const [nm, m] of [['rosto_olhos', eyeMat], ['rosto_boca', mouthMat]]) {
    const fm = new THREE.SkinnedMesh(nm === 'rosto_olhos' ? fg : fg.clone(), m);
    fm.name = nm; fm.frustumCulled = false;
    group.add(fm);
    fm.bind(rig.skeleton, new THREE.Matrix4());
  }
  const face = new FaceController(eyeMat, mouthMat, def.face);

  rig.headCenter = headCenter;
  const builder = { def: { ...def, dims }, group, rig, face, faceAtlases: atlases };
  const c = new Character(builder);
  c.version = 'v2';
  c.measured = measured;
  c.faceFit = { c: hc, rx: frx, ry: fry };
  c.trellisMap = map;
  c.projection = projection;
  c.nose = nose;
  return c;
}
