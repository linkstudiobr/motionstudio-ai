// KAI — adolescente alto e desengonçado. Gorro vinho, sobretudo preto, moletom cinza, fones no pescoço.
import * as THREE from 'three';
import { garment, V, ellipsoid, tube, torus, mergeGeometries } from '../core/character.js';
import { P, loftRow } from './shared.js';

const C = {
  skin: '#f1c4aa', hair: '#1b1622', beanie: '#8f2f38', beanieDark: '#6e2129', coat: '#2c2733', coatDark: '#1f1b25',
  hoodie: '#bdb5c9', hoodieDark: '#9c93ab', jeans: '#2a2942', jeansDark: '#1e1d33', shoe: '#f4f0f2', sole: '#ddd6dc',
  phones: '#f1ecef', phonesDark: '#2a2430', ink: '#1e1520',
};

export default {
  id: 'kai',
  name: 'Kai',
  bio: 'Adolescente alto e desengonçado. Gorro vinho, sobretudo preto e fones no pescoço. Fala pouco, observa tudo, humor seco.',
  palette: C,
  armSpread: 3,
  dims: {
    ankleH: 0.08, lowerLeg: 0.5, upperLeg: 0.47, hipDrop: 0.05, legX: 0.085,
    spineLen: 0.13, chestLen: 0.2, neckBase: 0.12, neckLen: 0.08,
    head: { rx: 0.118, ry: 0.142, rz: 0.13, jaw: 0.3, neckR: 0.04 },
    shoulderInX: 0.045, shoulderY: 0.08, clavLen: 0.1, upperArm: 0.31, lowerArm: 0.29, handLen: 0.16, footLen: 0.27,
  },
  face: {
    ink: '#1e1520', lineW: 5.5,
    eye: { type: 'lidded', w: 0.04, h: 0.027, x: 0.19, y: 0.53, white: true, iris: '#3a2a3a', lid: 0.42 },
    brow: { y: 0.42, w: 0.085, thick: 0.016, tilt: -0.05, color: '#1b1622' },
    mouth: { y: 0.8, w: 0.11 },
    blush: { color: 'rgba(236,120,130,0.22)', x: 0.27, y: 0.65, r: 0.05 },
    defaultMouth: 'flat',
  },
  build(b) {
    const J = b.J, d = b.d, h = d.head, c = b.rig.headCenter;
    const skin = b.mat('pele', { color: C.skin });
    b.head({ skin: C.skin, face: this.face, nose: { type: 'button', size: 1.0, y: 0.655 }, ears: { size: 0.95 } });

    // cabelo bagunçado: casca lisa + mechas pontudas (tubos afinando até a ponta)
    const hairMat = b.mat('cabelo', { color: C.hair, spec: 0.3, side: THREE.DoubleSide });
    b.hairShell('cabelo', hairMat, (m) => {
      if (m.y < (m.z < -0.2 ? -0.5 : -0.12)) return false;
      if (m.z > 0.25 && Math.abs(m.x) < 0.72 && m.y < 0.3) return false;
      return true;
    }, { scale: 1.06 });
    const locks = [];
    const sp = (u, v) => V(c.x + u.x * h.rx * 1.06, c.y + u.y * h.ry * 1.06, c.z + u.z * h.rz * 1.06);
    const lock = (dir, len, drop, side, r = 0.016) => {
      const u = dir.clone().normalize();
      const p0 = sp(u);
      const out = V(u.x, 0, u.z).normalize();
      const p1 = p0.clone().addScaledVector(out, 0.01).add(V(side * len * 0.35, -drop * 0.5, 0));
      const p2 = p0.clone().addScaledVector(out, 0.016).add(V(side * len * 0.75, -drop, 0));
      locks.push(tube([p0, p1, p2], [r, r * 0.6, 0.0015], { radial: 10, per: 4, capEnd: false }));
    };
    // franja: mechas caindo na testa
    [[-0.42, 0.5, -1], [-0.12, 0.52, 1], [0.2, 0.5, 1], [0.48, 0.45, 1]].forEach(([x, y, s]) =>
      lock(V(x, y, 0.8), 0.022, 0.045, s * 0.6, 0.014));
    // laterais e nuca: mechas apontando pra fora (só atrás das orelhas)
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * 0.55 + (i / 8) * Math.PI * 0.9;
      lock(V(Math.sin(a), 0.02, Math.cos(a)), 0.025, 0.045, Math.sign(Math.sin(a)) || 1, 0.016);
    }
    // costeletas finas na frente das orelhas
    for (const s of [1, -1]) lock(V(s * 0.93, 0.05, 0.3), 0.004, 0.05, s * 0.2, 0.012);
    b.add('cabelo_mechas', mergeGeometries(locks, false), ['Head'], hairMat, { outline: 0.7 });

    // gorro caído pra trás
    const beanieMat = b.mat('gorro', { color: C.beanie });
    const edge = (m) => 0.24 + 0.16 * m.z;
    b.hairShell('gorro', beanieMat, (m) => m.y > edge(m), {
      scale: 1.13,
      deform: (u) => { if (u.y > 0.55) { const k = u.y - 0.55; u.y += k * 0.5; u.z -= k * 0.55; } return u; },
    });
    // dobra (barra) do gorro: faixa justa na borda (alta e fina, não é aba de chapéu)
    const ring = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const dz = Math.cos(a), dx = Math.sin(a);
      const yy = 0.27 + 0.16 * dz;
      const r = Math.sqrt(Math.max(0, 1 - yy * yy));
      ring.push(V(c.x + dx * r * h.rx * 1.14, c.y + yy * h.ry * 1.14 + 0.006, c.z + dz * r * h.rz * 1.14));
    }
    b.add('gorro_barra', tube(ring, ring.map(() => [0.026, 0.009]), { radial: 12, per: 2, capStart: false, capEnd: false, ref: V(0, 1, 0) }), ['Head'], b.mat('gorro_barra', { color: C.beanieDark }), { outline: 0.9 });

    // ── sobretudo + moletom ──
    const tk = [
      { y: J.Hips.y - 0.02, rx: 0.155, rz: 0.115, e: 2.3 },
      { y: J.Spine.y, rx: 0.145, rz: 0.105, e: 2.3 },
      { y: J.Chest.y, rx: 0.17, rz: 0.115, z: 0.005, e: 2.5 },
      { y: J.Shoulder_L.y, rx: 0.175, rz: 0.105, e: 2.6 },
      { y: J.Neck.y, rx: 0.11, rz: 0.08, e: 2.2 },
      { y: J.Neck.y + 0.03, rx: 0.058, rz: 0.056 },
    ];
    const row = loftRow(tk, 512);
    const coatTex = garment((ctx, w, hh) => {
      P.fill(ctx, w, hh, C.coat);
      const top = row(J.Neck.y), bot = hh;
      P.poly(ctx, [[w * 0.42, 0], [w * 0.58, 0], [w * 0.565, bot], [w * 0.435, bot]], C.hoodie);
      // bolso canguru + cordões
      P.poly(ctx, [[w * 0.445, row(J.Spine.y + 0.03)], [w * 0.555, row(J.Spine.y + 0.03)], [w * 0.565, row(J.Hips.y + 0.05)], [w * 0.435, row(J.Hips.y + 0.05)]], C.hoodieDark, C.ink, 2);
      P.band(ctx, w, row(J.Hips.y + 0.03), hh, C.coat);
      P.poly(ctx, [[w * 0.44, row(J.Hips.y + 0.03)], [w * 0.56, row(J.Hips.y + 0.03)], [w * 0.565, hh], [w * 0.435, hh]], C.hoodieDark);
      P.poly(ctx, [[w * 0.44, row(J.Hips.y - 0.01)], [w * 0.56, row(J.Hips.y - 0.01)], [w * 0.565, hh], [w * 0.435, hh]], C.jeans);
      for (const s of [1, -1]) {
        P.line(ctx, [[w * (0.5 + s * 0.02), top + 8], [w * (0.5 + s * 0.025), row(J.Chest.y - 0.02)]], { color: '#f2eef4', width: 2.5 });
        // lapela do sobretudo
        P.poly(ctx, [[w * (0.5 + s * 0.075), top - 6], [w * (0.5 + s * 0.17), top + 10], [w * (0.5 + s * 0.1), row(J.Chest.y - 0.03)], [w * (0.5 + s * 0.072), row(J.Chest.y - 0.01)]], C.coatDark, '#0f0c14', 2.5);
        P.line(ctx, [[w * (0.5 + s * 0.072), 0], [w * (0.5 + s * 0.067), bot]], { color: '#0f0c14', width: 3 });
      }
    });
    b.torso('sobretudo', tk, b.mat('sobretudo', { map: coatTex }), { power: 4 });
    b.coatSkirt('sobretudo_aba', [
      { y: J.LowerLeg_L.y - 0.04, rx: 0.2, rz: 0.165, e: 2.2 },
      { y: J.Hips.y - 0.15, rx: 0.175, rz: 0.14, e: 2.2 },
      { y: J.Hips.y + 0.0, rx: 0.157, rz: 0.118, e: 2.3 },
    ], b.mat('sobretudo_aba', { color: C.coat, side: THREE.DoubleSide }), { gap: 0.36, legShare: 0.6 });
    // capuz do moletom atrás do pescoço
    b.add('capuz', ellipsoid(V(0, J.Neck.y + 0.015, -0.07), 0.11, 0.07, 0.065, { w: 20, h: 14 }), ['Chest', 'Neck'], b.mat('capuz', { color: C.hoodie }), { power: 4 });

    // fones no pescoço
    const phonesMat = b.mat('fones', { color: C.phones, spec: 0.5 });
    const ny = J.Neck.y + 0.05;
    const arc = [];
    for (let i = 0; i <= 16; i++) {
      const a = Math.PI * (0.15 + 0.7 * (i / 16));
      arc.push(V(Math.cos(a) * 0.085, ny + 0.012 * Math.sin(a), -Math.sin(a) * 0.075 + 0.012));
    }
    const arcR = arc.map(() => [0.01, 0.013]);
    b.add('fones_arco', tube(arc, arcR, { radial: 10, per: 2, ref: V(0, 1, 0) }), ['Neck', 'Chest'], phonesMat, { outline: 0.6, power: 3 });
    for (const s of [1, -1]) {
      const cp = V(s * 0.088, ny - 0.01, 0.045);
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.35, s * 0.9, 0));
      const cup = ellipsoid(V(0, 0, 0), 0.042, 0.042, 0.022, { w: 18, h: 12 });
      cup.applyQuaternion(q); cup.translate(cp.x, cp.y, cp.z);
      b.add('fone_' + s, cup, ['Neck', 'Chest'], phonesMat, { outline: 0.8, power: 3 });
      const pad = torus(V(0, 0, 0), 0.028, 0.012, { rs: 8, ts: 20 });
      pad.applyQuaternion(q); pad.translate(cp.x - s * 0.012, cp.y, cp.z - 0.008);
      b.add('fone_almofada_' + s, pad, ['Neck', 'Chest'], b.mat('fones_esc', { color: C.phonesDark }), { outline: 0.5, power: 3 });
    }

    const sleeveTex = garment((ctx, w, hh) => {
      P.fill(ctx, w, hh, C.coat);
      P.band(ctx, w, 0, hh * 0.1, C.coatDark);
      P.line(ctx, [[0, hh * 0.1], [w, hh * 0.1]], { color: '#0f0c14', width: 3 });
    });
    for (const s of ['L', 'R']) {
      b.sleeve(s, b.mat('manga', { map: sleeveTex }), [0.056, 0.053, 0.049, 0.047, 0.05]);
      b.hand(s, skin, { size: 1 });
    }

    // ── jeans skinny + tênis ──
    const jeansTex = garment((ctx, w, hh) => {
      P.fill(ctx, w, hh, C.jeans);
      P.line(ctx, [[w * 0.28, 0], [w * 0.28, hh]], { color: C.jeansDark, width: 3 });
      P.line(ctx, [[w * 0.72, 0], [w * 0.72, hh]], { color: C.jeansDark, width: 3 });
      for (let k = 0; k < 4; k++) P.line(ctx, [[w * 0.42, hh * (0.55 + k * 0.03)], [w * 0.58, hh * (0.56 + k * 0.03)]], { color: C.jeansDark, width: 2 });
    });
    b.torso('jeans_quadril', [
      { y: J.UpperLeg_L.y - 0.07, rx: 0.115, rz: 0.088 },
      { y: J.Hips.y, rx: 0.14, rz: 0.1 },
      { y: J.Spine.y - 0.01, rx: 0.13, rz: 0.095 },
    ], b.mat('jeans_q', { color: C.jeans }), { bones: ['Spine', 'Hips', 'UpperLeg_L', 'UpperLeg_R'], power: 4 });
    for (const s of ['L', 'R']) {
      b.leg(s, b.mat('jeans', { map: jeansTex }), [0.074, 0.066, 0.055, 0.05, 0.048], { name: 'jeans', bottom: 0.05 });
      b.shoe(s, { color: C.shoe, sole: C.sole, style: 'sneaker', spec: 0.15, scale: 1.0 });
    }
  },
};
