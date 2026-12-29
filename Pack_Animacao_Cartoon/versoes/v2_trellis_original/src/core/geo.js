// ─────────────────────────────────────────────────────────────
//  GEOMETRIA PROCEDURAL
//  Tudo é gerado em código, na T-pose, em coordenadas do personagem.
//  Formas lisas (normais contínuas) para o contorno "inverted hull" não rachar.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const spow = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);

// Catmull-Rom escalar
function cr(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
}

/** Interpola "anéis-chave" com spline para gerar anéis densos e suaves. */
export function densify(keys, per = 6) {
  if (keys.length < 2) return keys;
  const out = [];
  const num = Object.keys(keys[0]).filter((k) => typeof keys[0][k] === 'number');
  for (let i = 0; i < keys.length - 1; i++) {
    const k0 = keys[Math.max(i - 1, 0)], k1 = keys[i], k2 = keys[i + 1], k3 = keys[Math.min(i + 2, keys.length - 1)];
    for (let s = 0; s < per; s++) {
      const t = s / per;
      const r = { ...k1 };
      for (const n of num) r[n] = cr(k0[n], k1[n], k2[n], k3[n], t);
      if (k1.c) {
        r.c = V(cr(k0.c.x, k1.c.x, k2.c.x, k3.c.x, t), cr(k0.c.y, k1.c.y, k2.c.y, k3.c.y, t), cr(k0.c.z, k1.c.z, k2.c.z, k3.c.z, t));
      }
      out.push(r);
    }
  }
  out.push({ ...keys[keys.length - 1] });
  return out;
}

/**
 * Malha a partir de anéis. Cada anel: { c:Vector3, N:Vector3 (frente, u=0.5), B:Vector3 (lado), rN, rB, e (superelipse) }
 * fn(a, ringIdx, ring) => multiplicador do raio (formas tipo barriga/peito).
 */
export function ringsMesh(rings, { radial = 28, fn = null, arc = null } = {}) {
  const pos = [], uv = [], idx = [];
  // comprimento acumulado para v
  const len = [0];
  for (let i = 1; i < rings.length; i++) len.push(len[i - 1] + rings[i].c.distanceTo(rings[i - 1].c) + 1e-6);
  const L = len[len.length - 1] || 1;
  rings.forEach((r, i) => {
    const e = 2 / (r.e ?? 2);
    for (let j = 0; j <= radial; j++) {
      const u = j / radial;
      const a = arc ? arc[0] + u * (arc[1] - arc[0]) : (u - 0.5) * Math.PI * 2;
      const m = fn ? fn(a, i, r) : 1;
      const cn = spow(Math.cos(a), e) * r.rN * m, sb = spow(Math.sin(a), e) * r.rB * m;
      const p = r.c.clone().addScaledVector(r.N, cn).addScaledVector(r.B, sb);
      pos.push(p.x, p.y, p.z);
      uv.push(u, 1 - len[i] / L);
    }
  });
  const row = radial + 1;
  for (let i = 0; i < rings.length - 1; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * row + j, b = a + 1, c = a + row, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  orientOutward(g, rings, row);
  return smoothSeams(g);
}

// garante normais apontando para fora (testa um vértice do meio)
function orientOutward(g, rings, row) {
  const mid = Math.floor(rings.length / 2);
  const i = mid * row + Math.floor(row / 4);
  const p = V().fromBufferAttribute(g.attributes.position, i);
  const n = V().fromBufferAttribute(g.attributes.normal, i);
  if (n.dot(p.sub(rings[mid].c)) < 0) {
    const ix = g.index.array;
    for (let k = 0; k < ix.length; k += 3) { const t = ix[k + 1]; ix[k + 1] = ix[k + 2]; ix[k + 2] = t; }
    g.index.needsUpdate = true;
    g.computeVertexNormals();
  }
}

/** Média de normais em vértices coincidentes (costuras de UV) → contorno sem rachaduras. */
export function smoothSeams(g, eps = 1e-4) {
  const p = g.attributes.position, n = g.attributes.normal;
  const map = new Map();
  const key = (i) => `${Math.round(p.getX(i) / eps)}_${Math.round(p.getY(i) / eps)}_${Math.round(p.getZ(i) / eps)}`;
  for (let i = 0; i < p.count; i++) {
    const k = key(i);
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(i);
  }
  const t = V();
  for (const list of map.values()) {
    if (list.length < 2) continue;
    t.set(0, 0, 0);
    for (const i of list) t.add(V(n.getX(i), n.getY(i), n.getZ(i)));
    t.normalize();
    for (const i of list) n.setXYZ(i, t.x, t.y, t.z);
  }
  n.needsUpdate = true;
  return g;
}

/**
 * LOFT vertical (troncos, saias, casacos). keys: [{y, rx, rz, x?, z?, e?}] de baixo p/ cima.
 * capBottom/capTop fecham as pontas (malha fechada = contorno limpo).
 */
export function loft(keys, { radial = 32, per = 6, capBottom = true, capTop = true, fn = null, capDepth = 0.35, arc = null } = {}) {
  const ks = keys.map((k) => ({ c: V(k.x || 0, k.y, k.z || 0), rN: k.rz, rB: k.rx, e: k.e ?? 2.2 }));
  let rings = densify(ks, per).map((r) => ({ ...r, N: V(0, 0, 1), B: V(1, 0, 0) }));
  rings = addCaps(rings, V(0, 1, 0), capBottom, capTop, capDepth);
  return ringsMesh(rings, { radial, fn, arc });
}

/**
 * TUBO ao longo de pontos (membros, mangas, pernas de calça, alças).
 * radii: número por ponto, ou [rN, rB] por ponto. ref: vetor que define a "frente" do tubo.
 */
export function tube(points, radii, { radial = 20, per = 6, ref = V(0, 0, 1), capStart = true, capEnd = true, e = 2, capDepth = 0.9 } = {}) {
  const keys = points.map((p, i) => {
    const r = radii[i];
    const [rN, rB] = Array.isArray(r) ? r : [r, r];
    return { c: p.clone(), rN, rB, e };
  });
  const dense = densify(keys, per);
  const rings = dense.map((r, i) => {
    const a = dense[Math.max(i - 1, 0)].c, b = dense[Math.min(i + 1, dense.length - 1)].c;
    const T = b.clone().sub(a).normalize();
    let B = V().crossVectors(ref, T);
    if (B.lengthSq() < 1e-6) B = V().crossVectors(V(0, 1, 0), T);
    B.normalize();
    const N = V().crossVectors(T, B).normalize();
    return { ...r, N, B, T };
  });
  return ringsMesh(addCapsAlong(rings, capStart, capEnd, capDepth), { radial });
}

function addCaps(rings, axis, bottom, top, depth) {
  const out = [...rings];
  const steps = 5;
  if (bottom) {
    const r = rings[0];
    const pre = [];
    for (let k = steps; k >= 1; k--) {
      const ang = (k / steps) * Math.PI / 2;
      const s = Math.max(Math.cos(ang), 0.02);
      pre.push({ ...r, c: r.c.clone().addScaledVector(axis, -Math.sin(ang) * Math.min(r.rN, r.rB) * depth), rN: r.rN * s, rB: r.rB * s });
    }
    out.unshift(...pre);
  }
  if (top) {
    const r = rings[rings.length - 1];
    for (let k = 1; k <= steps; k++) {
      const ang = (k / steps) * Math.PI / 2;
      const s = Math.max(Math.cos(ang), 0.02);
      out.push({ ...r, c: r.c.clone().addScaledVector(axis, Math.sin(ang) * Math.min(r.rN, r.rB) * depth), rN: r.rN * s, rB: r.rB * s });
    }
  }
  return out;
}
function addCapsAlong(rings, start, end, depth) {
  const out = [...rings];
  const steps = 5;
  if (start) {
    const r = rings[0];
    const pre = [];
    for (let k = steps; k >= 1; k--) {
      const ang = (k / steps) * Math.PI / 2;
      const s = Math.max(Math.cos(ang), 0.02);
      pre.push({ ...r, c: r.c.clone().addScaledVector(r.T, -Math.sin(ang) * Math.min(r.rN, r.rB) * depth), rN: r.rN * s, rB: r.rB * s });
    }
    out.unshift(...pre);
  }
  if (end) {
    const r = rings[rings.length - 1];
    for (let k = 1; k <= steps; k++) {
      const ang = (k / steps) * Math.PI / 2;
      const s = Math.max(Math.cos(ang), 0.02);
      out.push({ ...r, c: r.c.clone().addScaledVector(r.T, Math.sin(ang) * Math.min(r.rN, r.rB) * depth), rN: r.rN * s, rB: r.rB * s });
    }
  }
  return out;
}

/** Elipsoide com deformação opcional fn(p:Vector3 unitário)->Vector3 */
export function ellipsoid(center, rx, ry, rz, { w = 28, h = 20, deform = null } = {}) {
  const g = new THREE.SphereGeometry(1, w, h);
  const p = g.attributes.position;
  const t = V();
  for (let i = 0; i < p.count; i++) {
    t.fromBufferAttribute(p, i);
    if (deform) deform(t);
    p.setXYZ(i, center.x + t.x * rx, center.y + t.y * ry, center.z + t.z * rz);
  }
  g.computeVertexNormals();
  return smoothSeams(g);
}

/**
 * Casca parcial de esfera (cabelos, toucas, gorros). keep(dirUnit) decide quais triângulos ficam.
 * thickness>0 gera uma borda dobrada para dentro (dá espessura de papel recortado).
 */
export function shell(center, rx, ry, rz, keep, { w = 150, h = 110, deform = null, smoothEdge = 8 } = {}) {
  const src = new THREE.SphereGeometry(1, w, h).toNonIndexed();
  const p = src.attributes.position;
  const keepTri = [];
  const a = V(), b = V(), c = V(), m = V();
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
    m.copy(a).add(b).add(c).divideScalar(3).normalize();
    if (keep(m)) keepTri.push(i);
  }
  const pos = new Float32Array(keepTri.length * 9);
  keepTri.forEach((i, k) => {
    for (let v = 0; v < 3; v++) {
      a.fromBufferAttribute(p, i + v);
      const u = a.clone();
      if (deform) deform(u, a);
      pos.set([center.x + u.x * rx, center.y + u.y * ry, center.z + u.z * rz], k * 9 + v * 3);
    }
  });
  let g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g = mergeByPosition(g);
  if (smoothEdge) smoothBoundary(g, smoothEdge);
  g.computeVertexNormals();
  return g;
}

/**
 * Suaviza a borda de uma malha recortada (tira o "serrilhado" de triângulos):
 * acha as arestas de borda e faz média dos vizinhos ao longo da borda.
 */
export function smoothBoundary(g, iters = 8) {
  const ix = g.index.array, p = g.attributes.position;
  const edges = new Map();
  const key = (a, b) => (a < b ? a + '_' + b : b + '_' + a);
  for (let i = 0; i < ix.length; i += 3) {
    for (const [a, b] of [[ix[i], ix[i + 1]], [ix[i + 1], ix[i + 2]], [ix[i + 2], ix[i]]]) {
      const k = key(a, b);
      edges.set(k, (edges.get(k) || 0) + 1);
    }
  }
  const nb = new Map();
  for (const [k, n] of edges) {
    if (n !== 1) continue;
    const [a, b] = k.split('_').map(Number);
    if (!nb.has(a)) nb.set(a, []);
    if (!nb.has(b)) nb.set(b, []);
    nb.get(a).push(b); nb.get(b).push(a);
  }
  const tmp = new Map();
  for (let it = 0; it < iters; it++) {
    for (const [v, list] of nb) {
      if (list.length !== 2) continue;
      const [a, b] = list;
      tmp.set(v, [
        p.getX(v) * 0.5 + (p.getX(a) + p.getX(b)) * 0.25,
        p.getY(v) * 0.5 + (p.getY(a) + p.getY(b)) * 0.25,
        p.getZ(v) * 0.5 + (p.getZ(a) + p.getZ(b)) * 0.25,
      ]);
    }
    for (const [v, q] of tmp) p.setXYZ(v, q[0], q[1], q[2]);
    tmp.clear();
  }
  p.needsUpdate = true;
  return g;
}

/** junta vértices iguais (para normais suaves numa malha recortada) */
export function mergeByPosition(g, eps = 1e-5) {
  const p = g.attributes.position;
  const map = new Map();
  const verts = [];
  const index = [];
  for (let i = 0; i < p.count; i++) {
    const k = `${Math.round(p.getX(i) / eps)}_${Math.round(p.getY(i) / eps)}_${Math.round(p.getZ(i) / eps)}`;
    let id = map.get(k);
    if (id === undefined) { id = verts.length / 3; map.set(k, id); verts.push(p.getX(i), p.getY(i), p.getZ(i)); }
    index.push(id);
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  out.setIndex(index);
  return out;
}

/** Caixa arredondada (bolsas, solas, fivelas) */
export function rbox(center, sx, sy, sz, radius = 0.01, { rot = null } = {}) {
  const g = new RoundedBoxGeometry(sx, sy, sz, 3, radius);
  if (rot) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(rot));
  g.translate(center.x, center.y, center.z);
  g.deleteAttribute('normal');
  const m = mergeByPosition(g, 1e-4);
  m.computeVertexNormals();
  return m;
}

/** Toro (aros de óculos, fones, alças) orientado por quaternion */
export function torus(center, R, r, { quat = null, rs = 10, ts = 32, arc = Math.PI * 2 } = {}) {
  const g = new THREE.TorusGeometry(R, r, rs, ts, arc);
  if (quat) g.applyQuaternion(quat);
  g.translate(center.x, center.y, center.z);
  return smoothSeams(g);
}

export function ensureUV(g) {
  if (!g.attributes.uv) {
    const n = g.attributes.position.count;
    g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2));
  }
  return g;
}

export { V };
