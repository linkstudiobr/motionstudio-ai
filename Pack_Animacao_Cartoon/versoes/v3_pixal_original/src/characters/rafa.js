// RAFA — o viajante tranquilo. Jaqueta de camurça, bigode, cabelo cacheado.
import * as THREE from 'three';
import { garment, V, ellipsoid, tube, mergeGeometries, mulberry } from '../core/character.js';
import { P, loftRow } from './shared.js';

const C = {
  skin: '#e2a17c', hair: '#2b1b1a', jacket: '#9e4c2b', jacketDark: '#7c3720', jacketLight: '#b1603a',
  tee: '#f0e4c8', pants: '#636e38', pantsDark: '#4f592b', boots: '#4b2a1f', sole: '#2a1a15', ink: '#3a1a14',
};

export default {
  id: 'rafa',
  name: 'Rafa',
  bio: 'Viajante tranquilo, 30 e poucos anos. Jaqueta de camurça, bigode e cabelo cacheado. Fala devagar, sempre de bom humor.',
  palette: C,
  dims: {
    ankleH: 0.08, lowerLeg: 0.44, upperLeg: 0.42, hipDrop: 0.05, legX: 0.1,
    spineLen: 0.13, chestLen: 0.2, neckBase: 0.11, neckLen: 0.07,
    head: { rx: 0.128, ry: 0.15, rz: 0.14, jaw: 0.12, neckR: 0.05 },
    shoulderInX: 0.05, shoulderY: 0.08, clavLen: 0.12, upperArm: 0.29, lowerArm: 0.26, handLen: 0.17, footLen: 0.27,
  },
  face: {
    ink: '#2b1a1c', lineW: 6.5,
    eye: { type: 'oval', w: 0.028, h: 0.04, x: 0.19, y: 0.5 },
    brow: { y: 0.39, w: 0.12, thick: 0.03, arch: 0.012, color: '#3a2117' },
    mouth: { y: 0.855, w: 0.16 },
    stubble: 'rgba(96,62,90,0.07)',
  },
  build(b) {
    const J = b.J, d = b.d;
    const skin = b.mat('pele', { color: C.skin });
    b.head({ skin: C.skin, face: this.face, nose: { type: 'long', size: 0.92, y: 0.62 }, ears: { size: 1.05 } });

    // bigode 3D (silhueta de perfil + contorno)
    const fp = (u, v) => b.facePoint(u, v, 0.006);
    const must = tube([fp(0.35, 0.78), fp(0.42, 0.72), fp(0.5, 0.705), fp(0.58, 0.72), fp(0.65, 0.78)],
      [[0.004, 0.005], [0.009, 0.014], [0.01, 0.015], [0.009, 0.014], [0.004, 0.005]], { radial: 14, per: 6 });
    b.add('bigode', must, ['Head'], b.mat('cabelo', { color: C.hair }), { outline: 0.8 });

    // cabelo cacheado = muitos "cachos" esféricos (o contorno de cada um desenha os cachos)
    const hairMat = b.mat('cabelo', { color: C.hair });
    b.hairShell('cabelo_base', hairMat, (m) => (m.y > 0.42 || (m.z < 0.15 && m.y > -0.3) || (m.z < -0.2 && m.y > -0.72) || (Math.abs(m.x) > 0.8 && m.y > 0.0 && m.z < 0.35)) && !(m.z > 0.35 && m.y < 0.5), { scale: 1.04 });
    const rnd = mulberry(42);
    const curls = [];
    const h = d.head, c = b.rig.headCenter;
    const N = 130;
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
      const m = V(Math.cos(th) * r, y, Math.sin(th) * r);
      const ok = (m.y > 0.4 || (m.z < 0.1 && m.y > -0.28) || (m.z < -0.3 && m.y > -0.62) || (Math.abs(m.x) > 0.82 && m.y > 0.05 && m.z < 0.3)) && !(m.z > 0.3 && m.y < 0.55);
      if (!ok) continue;
      const rr = 0.034 + rnd() * 0.02;
      const lift = 1.06 + (m.y > 0.6 ? 0.1 : 0.03) + rnd() * 0.05;
      curls.push(ellipsoid(V(c.x + m.x * h.rx * lift, c.y + m.y * h.ry * lift + 0.01, c.z + m.z * h.rz * lift - 0.005), rr, rr * 0.95, rr, { w: 12, h: 9 }));
    }
    b.add('cabelo_cachos', mergeGeometries(curls, false), ['Head'], hairMat, { outline: 0.75 });
    // costeletas
    for (const s of [1, -1]) {
      b.add('costeleta_' + s, ellipsoid(V(c.x + s * h.rx * 0.93, c.y - h.ry * 0.2, c.z + h.rz * 0.12), 0.014, 0.05, 0.03, { w: 10, h: 8 }), ['Head'], hairMat, { outline: 0.6 });
    }

    // ── jaqueta (tronco) ──
    const tk = [
      { y: J.Hips.y + 0.03, rx: 0.172, rz: 0.125, e: 2.4 },
      { y: J.Spine.y, rx: 0.162, rz: 0.115, e: 2.4 },
      { y: J.Chest.y, rx: 0.188, rz: 0.13, z: 0.008, e: 2.5 },
      { y: J.Shoulder_L.y, rx: 0.19, rz: 0.118, e: 2.6 },
      { y: J.Neck.y, rx: 0.125, rz: 0.09, e: 2.2 },
      { y: J.Neck.y + 0.03, rx: 0.07, rz: 0.068 },
    ];
    const row = loftRow(tk, 512);
    const jacketTex = garment((ctx, w, hh) => {
      P.fill(ctx, w, hh, C.jacket);
      P.wash(ctx, w * 0.5, hh * 0.55, w * 0.3, hh * 0.25, C.jacketDark, 0.15);
      const top = row(J.Neck.y), bot = row(J.Hips.y + 0.03);
      // camiseta aparecendo na abertura
      P.poly(ctx, [[w * 0.43, 0], [w * 0.57, 0], [w * 0.555, bot], [w * 0.445, bot]], C.tee);
      P.line(ctx, [[w * 0.45, top + 4], [w * 0.5, top + 14], [w * 0.55, top + 4]], { color: '#c9b693', width: 2 });
      // lapelas
      for (const s of [1, -1]) {
        const x0 = w * (0.5 + s * 0.07), x1 = w * (0.5 + s * 0.17), x2 = w * (0.5 + s * 0.075);
        P.poly(ctx, [[x0, top - 6], [x1, top + 8], [w * (0.5 + s * 0.11), row(J.Chest.y)], [x2, row(J.Chest.y - 0.05)]], C.jacketLight, C.ink, 3);
        P.line(ctx, [[x2, row(J.Chest.y - 0.05)], [w * (0.5 + s * 0.058), bot]], { color: C.ink, width: 3.5 });
        // bolso
        P.line(ctx, [[w * (0.5 + s * 0.13), row(J.Spine.y + 0.04)], [w * (0.5 + s * 0.17), row(J.Spine.y - 0.02)]], { color: C.ink, width: 3 });
      }
      P.band(ctx, w, row(J.Hips.y + 0.06), bot + 30, C.jacketDark, C.ink);
      P.poly(ctx, [[w * 0.44, row(J.Hips.y + 0.06) - 1], [w * 0.56, row(J.Hips.y + 0.06) - 1], [w * 0.555, bot + 30], [w * 0.445, bot + 30]], C.tee);
      P.line(ctx, [[w * 0.25, top], [w * 0.25, bot]], { color: C.jacketDark, width: 2 });
      P.line(ctx, [[w * 0.75, top], [w * 0.75, bot]], { color: C.jacketDark, width: 2 });
    });
    b.torso('jaqueta', tk, b.mat('jaqueta', { map: jacketTex }), { power: 4 });

    // mangas da jaqueta (barra dobrada no punho)
    const sleeveTex = garment((ctx, w, hh) => {
      P.fill(ctx, w, hh, C.jacket);
      P.band(ctx, w, 0, hh * 0.16, C.jacketDark);
      P.line(ctx, [[0, hh * 0.16], [w, hh * 0.16]], { color: C.ink, width: 3 });
      P.line(ctx, [[w * 0.45, hh * 0.5], [w * 0.55, hh * 0.47]], { color: C.jacketDark, width: 2.5 });
      P.line(ctx, [[w * 0.44, hh * 0.55], [w * 0.53, hh * 0.53]], { color: C.jacketDark, width: 2 });
    });
    const sleeveMat = b.mat('manga', { map: sleeveTex });
    for (const s of ['L', 'R']) {
      b.sleeve(s, sleeveMat, [0.066, 0.062, 0.055, 0.054, 0.056]);
      b.hand(s, skin, { size: 1 });
    }

    // ── calça ──
    const pantsTex = garment((ctx, w, hh) => {
      P.fill(ctx, w, hh, C.pants);
      P.line(ctx, [[w * 0.5, 0], [w * 0.5, hh]], { color: C.pantsDark, width: 2.5 });
      P.wash(ctx, w * 0.5, hh * 0.3, w * 0.12, hh * 0.3, C.pantsDark, 0.2);
    });
    const pantsMat = b.mat('calca', { map: pantsTex });
    const pk = [
      { y: J.UpperLeg_L.y - 0.07, rx: 0.13, rz: 0.1 },
      { y: J.Hips.y, rx: 0.165, rz: 0.115 },
      { y: J.Spine.y - 0.01, rx: 0.152, rz: 0.106 },
    ];
    b.torso('calca_quadril', pk, b.mat('calca_q', { color: C.pants }), { bones: ['Spine', 'Hips', 'UpperLeg_L', 'UpperLeg_R'], capTop: true, power: 4 });
    for (const s of ['L', 'R']) {
      b.leg(s, pantsMat, [0.088, 0.083, 0.072, 0.074, 0.08], { name: 'calca', bottom: 0.06 });
      b.shoe(s, { color: C.boots, sole: C.sole, style: 'boot', spec: 0.5, shaft: 0.1 });
    }
  },
};
