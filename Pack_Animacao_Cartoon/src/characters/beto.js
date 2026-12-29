// BETO — funcionário de escritório, baixinho e redondo. Colete azul, gravata, bolsa transversal.
import * as THREE from 'three';
import { garment, V, ellipsoid, tube, rbox, mergeGeometries } from '../core/character.js';
import { P, loftRow } from './shared.js';

const C = {
  skin: '#f3bc9c', hair: '#1c1a2c', vest: '#4268ae', vestDark: '#33528c', shirt: '#f6f2ec', tie: '#1d2246',
  pants: '#6d6c7c', pantsDark: '#56556a', shoe: '#23212c', bag: '#8d4d2a', bagDark: '#6d3a1e', ink: '#1f2140', nose: '#f08c7c',
};

export default {
  id: 'beto',
  name: 'Beto',
  bio: 'Funcionário de escritório, baixinho e redondo. Sempre emburrado, mas tem um coração mole. Leva a bolsa a todo lugar.',
  palette: C,
  armSpread: 14,
  dims: {
    ankleH: 0.07, lowerLeg: 0.27, upperLeg: 0.26, hipDrop: 0.05, legX: 0.105,
    spineLen: 0.12, chestLen: 0.17, neckBase: 0.075, neckLen: 0.03,
    head: { rx: 0.19, ry: 0.198, rz: 0.185, jaw: -0.12, back: 0.04, neckR: 0.07 },
    shoulderInX: 0.07, shoulderY: 0.055, clavLen: 0.13, upperArm: 0.21, lowerArm: 0.2, handLen: 0.15, footLen: 0.24,
  },
  face: {
    ink: '#1f2140', lineW: 7,
    eye: { type: 'oval', w: 0.022, h: 0.03, x: 0.15, y: 0.52 },
    brow: { y: 0.42, w: 0.105, thick: 0.034, tilt: 0.32, color: '#1c1a2c' },
    mouth: { y: 0.76, w: 0.13 },
    blush: { color: 'rgba(240,118,118,0.5)', x: 0.3, y: 0.64, r: 0.055 },
    defaultMouth: 'frown',
  },
  build(b) {
    const J = b.J, d = b.d, h = d.head, c = b.rig.headCenter;
    const skin = b.mat('pele', { color: C.skin });
    b.head({ skin: C.skin, face: this.face, nose: { type: 'round', size: 1.25, y: 0.62, color: C.nose }, ears: { size: 1.45 } });

    // cabelo curto com risca de lado
    const hairMat = b.mat('cabelo', { color: C.hair, spec: 0.35 });
    b.hairShell('cabelo', hairMat, (m) => {
      const hairline = m.z > 0.35 ? m.y > 0.5 - 0.12 * m.x : true;
      const top = m.y > 0.3 || (m.z < -0.25 && m.y > -0.55) || (Math.abs(m.x) > 0.8 && m.y > 0.12 && m.z < 0.25);
      return top && hairline;
    }, { scale: 1.05 });
    b.add('topete', ellipsoid(V(c.x - h.rx * 0.25, c.y + h.ry * 0.9, c.z + h.rz * 0.3), 0.1, 0.045, 0.08, { w: 18, h: 12 }), ['Head'], hairMat, { outline: 0.9 });
    // dois fios espetados (do concept)
    const top = V(c.x + h.rx * 0.12, c.y + h.ry * 1.03, c.z + h.rz * 0.05);
    b.add('fios', mergeGeometries([
      tube([top, top.clone().add(V(0.01, 0.035, 0.0)), top.clone().add(V(0.035, 0.05, 0))], [0.006, 0.004, 0.002], { radial: 8, per: 4, ref: V(0, 0, 1) }),
      tube([top.clone().add(V(-0.02, 0, 0)), top.clone().add(V(-0.015, 0.03, 0.005)), top.clone().add(V(0.005, 0.045, 0.01))], [0.006, 0.004, 0.002], { radial: 8, per: 4, ref: V(0, 0, 1) }),
    ], false), ['Head'], hairMat, { outline: 0.6 });

    // ── tronco: camisa + colete com barriga ──
    const tk = [
      { y: J.Hips.y - 0.03, rx: 0.205, rz: 0.18, e: 2.1 },
      { y: J.Spine.y - 0.02, rx: 0.228, rz: 0.205, e: 2.1 },
      { y: J.Chest.y - 0.02, rx: 0.22, rz: 0.175, e: 2.2 },
      { y: J.Shoulder_L.y, rx: 0.2, rz: 0.15, e: 2.3 },
      { y: J.Neck.y, rx: 0.13, rz: 0.105, e: 2.1 },
      { y: J.Neck.y + 0.025, rx: 0.085, rz: 0.085 },
    ];
    const row = loftRow(tk, 512);
    const vestTex = garment((ctx, w, hh) => {
      P.fill(ctx, w, hh, C.vest);
      const vTop = row(J.Neck.y) - 6, vBot = row(J.Spine.y + 0.06);
      // V do decote (camisa)
      P.poly(ctx, [[w * 0.39, 0], [w * 0.61, 0], [w * 0.61, vTop], [w * 0.5, vBot], [w * 0.39, vTop]], C.shirt);
      // gravata (recortada no V)
      ctx.save();
      ctx.beginPath(); ctx.moveTo(w * 0.39, 0); ctx.lineTo(w * 0.61, 0); ctx.lineTo(w * 0.61, vTop); ctx.lineTo(w * 0.5, vBot); ctx.lineTo(w * 0.39, vTop); ctx.closePath(); ctx.clip();
      P.poly(ctx, [[w * 0.485, vTop + 4], [w * 0.515, vTop + 4], [w * 0.525, vBot + 20], [w * 0.475, vBot + 20]], C.tie, C.ink, 2);
      P.poly(ctx, [[w * 0.48, vTop - 10], [w * 0.52, vTop - 10], [w * 0.515, vTop + 6], [w * 0.485, vTop + 6]], C.tie, C.ink, 2);
      ctx.restore();
      // gola da camisa
      for (const s of [1, -1]) P.poly(ctx, [[w * (0.5 + s * 0.012), vTop - 14], [w * (0.5 + s * 0.08), vTop - 18], [w * (0.5 + s * 0.05), vTop + 12]], C.shirt, C.ink, 2.5);
      // ribana do V
      for (const s of [1, -1]) P.line(ctx, [[w * (0.5 + s * 0.11), 0], [w * (0.5 + s * 0.11), vTop], [w * 0.5, vBot + 14]], { color: C.vestDark, width: 9 });
      P.line(ctx, [[w * 0.39, vTop], [w * 0.5, vBot], [w * 0.61, vTop]], { color: C.ink, width: 2.5 });
      // ribana de baixo
      P.band(ctx, w, row(J.Hips.y + 0.03), hh, C.vestDark, C.ink, 60);
      P.wash(ctx, w * 0.5, row(J.Spine.y), w * 0.25, 70, '#ffffff', 0.08);
    });
    b.torso('colete', tk, b.mat('colete', { map: vestTex }), { power: 4 });

    const sleeveTex = garment((ctx, w, hh) => {
      P.fill(ctx, w, hh, C.shirt);
      P.band(ctx, w, 0, hh * 0.12, '#e9e2d8');
      P.line(ctx, [[0, hh * 0.12], [w, hh * 0.12]], { color: C.ink, width: 2.5 });
      P.line(ctx, [[w * 0.42, hh * 0.45], [w * 0.55, hh * 0.42]], { color: '#c9c0d6', width: 2.5 });
    });
    const sleeveMat = b.mat('manga', { map: sleeveTex });
    for (const s of ['L', 'R']) {
      b.sleeve(s, sleeveMat, [0.075, 0.07, 0.063, 0.06, 0.06]);
      b.hand(s, skin, { size: 1.05 });
    }

    // ── calça ──
    const pantsTex = garment((ctx, w, hh) => {
      P.fill(ctx, w, hh, C.pants);
      P.line(ctx, [[w * 0.5, 0], [w * 0.5, hh]], { color: C.pantsDark, width: 3 });
    });
    b.torso('calca_quadril', [
      { y: J.UpperLeg_L.y - 0.07, rx: 0.16, rz: 0.13 },
      { y: J.Hips.y, rx: 0.195, rz: 0.165 },
      { y: J.Spine.y - 0.02, rx: 0.19, rz: 0.17 },
    ], b.mat('calca_q', { color: C.pants }), { bones: ['Spine', 'Hips', 'UpperLeg_L', 'UpperLeg_R'], power: 4 });
    const pantsMat = b.mat('calca', { map: pantsTex });
    for (const s of ['L', 'R']) {
      b.leg(s, pantsMat, [0.1, 0.095, 0.085, 0.082, 0.085], { name: 'calca', bottom: 0.05 });
      b.shoe(s, { color: C.shoe, sole: '#14131a', style: 'dress', spec: 0.6, scale: 1.05 });
    }

    // ── bolsa transversal ──
    // alça: do ombro direito até o quadril esquerdo, pela frente e por trás do tronco
    const surf = (x, y, front) => {
      // raio da elipse do tronco na altura y (interp. linear das chaves)
      let k = 0; while (k < tk.length - 2 && tk[k + 1].y < y) k++;
      const a = tk[k], bb = tk[k + 1], t = THREE.MathUtils.clamp((y - a.y) / (bb.y - a.y), 0, 1);
      const rx = a.rx + (bb.rx - a.rx) * t, rz = a.rz + (bb.rz - a.rz) * t;
      const z = rz * Math.sqrt(Math.max(0.02, 1 - (x / (rx * 1.02)) ** 2));
      return V(x, y, front * (z + 0.012));
    };
    const strapPts = (front) => {
      const pts = [];
      for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const x = -0.13 + t * 0.3, y = J.Shoulder_L.y + 0.02 - t * (J.Shoulder_L.y - J.Hips.y + 0.02);
        pts.push(surf(x, y, front));
      }
      return pts;
    };
    const strapMat = b.mat('bolsa', { color: C.bag, spec: 0.3 });
    const strapR = Array(9).fill([0.006, 0.02]);
    b.add('alca_frente', tube(strapPts(1), strapR, { radial: 12, per: 3, ref: V(0, 0, 1) }), ['Hips', 'Spine', 'Chest'], strapMat, { outline: 0.6, power: 3 });
    b.add('alca_costas', tube(strapPts(-1), strapR, { radial: 12, per: 3, ref: V(0, 0, 1) }), ['Hips', 'Spine', 'Chest'], strapMat, { outline: 0.6, power: 3 });
    const bagC = V(0.215, J.Hips.y - 0.02, 0.07);
    const rot = new THREE.Euler(0, 0.7, 0);
    b.add('bolsa', rbox(bagC, 0.2, 0.16, 0.06, 0.02, { rot }), ['Hips'], strapMat, { outline: 0.9 });
    b.add('bolsa_aba', rbox(bagC.clone().add(V(0.022, 0.035, 0.027)), 0.2, 0.09, 0.012, 0.006, { rot }), ['Hips'], b.mat('bolsa_aba', { color: C.bagDark }), { outline: 0.7 });
    b.add('fivela', rbox(bagC.clone().add(V(0.028, 0.0, 0.036)), 0.025, 0.03, 0.01, 0.004, { rot }), ['Hips'], b.mat('fivela', { color: '#d8a24a', spec: 0.6 }), { outline: 0.5 });
  },
};
