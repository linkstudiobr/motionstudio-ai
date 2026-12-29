// DONA CIDA — avó doce. Coque prateado, óculos redondos dourados, cardigã lilás, saia longa.
import * as THREE from 'three';
import { garment, V, ellipsoid, tube, torus, loft, mergeGeometries } from '../core/character.js';
import { P, loftRow } from './shared.js';

const C = {
  skin: '#f0b496', hair: '#d3cbe4', cardigan: '#9a86c6', cardiganDark: '#7d69ab', blouse: '#f8eedc', skirt: '#2f7072', skirtDark: '#245a5c',
  stocking: '#e6a688', shoe: '#6b3a2a', glasses: '#d9a441', ink: '#3a2230',
};

export default {
  id: 'cida',
  name: 'Dona Cida',
  bio: 'Avó doce e sábia. Coque prateado, óculos redondos e cardigã lilás. Conta histórias e sempre tem um bolo saindo do forno.',
  palette: C,
  armSpread: 8,
  dims: {
    ankleH: 0.06, lowerLeg: 0.3, upperLeg: 0.29, hipDrop: 0.04, legX: 0.085,
    spineLen: 0.11, chestLen: 0.17, neckBase: 0.08, neckLen: 0.05,
    head: { rx: 0.152, ry: 0.162, rz: 0.15, jaw: 0.1, neckR: 0.048 },
    shoulderInX: 0.05, shoulderY: 0.06, clavLen: 0.1, upperArm: 0.22, lowerArm: 0.2, handLen: 0.13, footLen: 0.2,
  },
  face: {
    ink: '#3a2230', lineW: 5.5,
    eye: { type: 'oval', w: 0.024, h: 0.031, x: 0.17, y: 0.53 },
    brow: { y: 0.42, w: 0.08, thick: 0.013, arch: 0.02, color: '#9a8fae' },
    mouth: { y: 0.775, w: 0.13 },
    blush: { color: 'rgba(240,110,110,0.5)', x: 0.28, y: 0.65, r: 0.06 },
    wrinkles: true,
    defaultMouth: 'smile',
  },
  build(b) {
    const J = b.J, d = b.d, h = d.head, c = b.rig.headCenter;
    const skin = b.mat('pele', { color: C.skin });
    b.head({ skin: C.skin, face: this.face, nose: { type: 'round', size: 1.05, y: 0.645 }, ears: { size: 1.1 } });

    // cabelo puxado pra trás + coque
    const hairMat = b.mat('cabelo', { color: C.hair, spec: 0.35 });
    b.hairShell('cabelo', hairMat, (m) => {
      if (m.z > 0.3) return m.y > 0.42 - 0.12 * Math.abs(m.x);
      if (Math.abs(m.x) > 0.75 && m.z > -0.1) return m.y > 0.05;
      return m.y > (m.z < -0.2 ? -0.55 : -0.3);
    }, { scale: 1.06 });
    const bunC = V(c.x, c.y + h.ry * 0.95, c.z - h.rz * 0.42);
    b.add('coque', ellipsoid(bunC, 0.078, 0.068, 0.075, { w: 24, h: 16 }), ['Head'], hairMat, { outline: 1 });
    b.add('coque_anel', torus(bunC.clone().add(V(0, -0.045, 0.01)), 0.055, 0.012, { quat: new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2 + 0.5, 0, 0)) }), ['Head'], hairMat, { outline: 0.6 });

    // óculos redondos
    const gMat = b.mat('oculos', { color: C.glasses, spec: 0.6 });
    const eyeX = this.face.eye.x, eyeY = this.face.eye.y;
    const cellW = 2 * 0.88 * h.rx;
    const R = cellW * 0.115;
    const lens = [];
    const centers = [];
    for (const s of [1, -1]) {
      const p = b.facePoint(0.5 + s * eyeX, eyeY, 0.022);
      centers.push(p);
      const n = p.clone().sub(c).normalize();
      n.y = 0; n.normalize();
      const q = new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), n.clone().lerp(V(0, 0, 1), 0.6).normalize());
      lens.push(torus(p, R, 0.0045, { quat: q, rs: 8, ts: 36 }));
    }
    // ponte e hastes
    const [pl, pr] = centers;
    lens.push(tube([pl.clone().add(V(-R, 0.004, 0)), V(0, pl.y + 0.008, pl.z + 0.004), pr.clone().add(V(R, 0.004, 0))], [0.0035, 0.0035, 0.0035], { radial: 8, per: 4 }));
    for (const s of [1, -1]) {
      const p = s > 0 ? pl : pr;
      lens.push(tube([p.clone().add(V(s * R, 0.004, -0.004)), V(c.x + s * h.rx * 1.0, p.y + 0.004, c.z + h.rz * 0.25), V(c.x + s * h.rx * 1.0, p.y - 0.01, c.z - h.rz * 0.15)], [0.0035, 0.0035, 0.0035], { radial: 8, per: 4 }));
    }
    b.add('oculos', mergeGeometries(lens, false), ['Head'], gMat, { outline: 0.45 });

    // ── cardigã + blusa ──
    const tk = [
      { y: J.Hips.y - 0.05, rx: 0.19, rz: 0.15, e: 2.2 },
      { y: J.Spine.y, rx: 0.168, rz: 0.135, e: 2.2 },
      { y: J.Chest.y, rx: 0.188, rz: 0.15, z: 0.012, e: 2.2 },
      { y: J.Shoulder_L.y, rx: 0.17, rz: 0.125, e: 2.3 },
      { y: J.Neck.y, rx: 0.105, rz: 0.088, e: 2.1 },
      { y: J.Neck.y + 0.025, rx: 0.068, rz: 0.066 },
    ];
    const row = loftRow(tk, 512);
    const cardTex = garment((ctx, w, hh) => {
      P.fill(ctx, w, hh, C.cardigan);
      const top = row(J.Neck.y);
      P.poly(ctx, [[w * 0.42, 0], [w * 0.58, 0], [w * 0.56, hh], [w * 0.44, hh]], C.blouse);
      P.poly(ctx, [[w * 0.44, row(J.Spine.y - 0.02)], [w * 0.56, row(J.Spine.y - 0.02)], [w * 0.56, hh], [w * 0.44, hh]], C.skirt);
      P.line(ctx, [[w * 0.44, row(J.Spine.y - 0.02)], [w * 0.56, row(J.Spine.y - 0.02)]], { color: C.ink, width: 2.5 });
      // gola redonda da blusa
      for (const s of [1, -1]) {
        ctx.beginPath(); ctx.ellipse(w * (0.5 + s * 0.035), top + 10, w * 0.04, 16, 0, 0, Math.PI * 2);
        ctx.fillStyle = C.blouse; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.stroke();
      }
      P.line(ctx, [[w * 0.48, top + 30], [w * 0.48, row(J.Chest.y - 0.04)]], { color: '#d9cbb5', width: 2 });
      P.line(ctx, [[w * 0.52, top + 30], [w * 0.52, row(J.Chest.y - 0.04)]], { color: '#d9cbb5', width: 2 });
      // faixas de ribana na abertura + botões
      for (const s of [1, -1]) {
        P.poly(ctx, [[w * (0.5 + s * 0.065), 0], [w * (0.5 + s * 0.085), 0], [w * (0.5 + s * 0.08), hh], [w * (0.5 + s * 0.06), hh]], C.cardiganDark);
        P.line(ctx, [[w * (0.5 + s * 0.06), 0], [w * (0.5 + s * 0.06), hh]], { color: C.ink, width: 2.5 });
      }
      for (let k = 0; k < 3; k++) P.dot(ctx, w * 0.428, row(J.Chest.y - 0.02) + k * 50, 5, C.cardiganDark, C.ink);
      P.band(ctx, w, row(J.Hips.y - 0.01), hh, C.cardiganDark, C.ink, 50);
      P.poly(ctx, [[w * 0.44, row(J.Hips.y - 0.01)], [w * 0.56, row(J.Hips.y - 0.01)], [w * 0.56, hh], [w * 0.44, hh]], C.skirt);
    });
    b.torso('cardiga', tk, b.mat('cardiga', { map: cardTex }), { power: 4 });

    const sleeveTex = garment((ctx, w, hh) => {
      P.fill(ctx, w, hh, C.cardigan);
      P.band(ctx, w, 0, hh * 0.16, C.cardiganDark, C.ink, 40);
      P.line(ctx, [[0, hh * 0.16], [w, hh * 0.16]], { color: C.ink, width: 2.5 });
    });
    const sleeveMat = b.mat('manga', { map: sleeveTex });
    for (const s of ['L', 'R']) {
      b.sleeve(s, sleeveMat, [0.066, 0.064, 0.058, 0.055, 0.052]);
      b.hand(s, skin, { size: 1 });
    }

    // ── saia longa (aberta embaixo, segue as coxas ao andar) ──
    const skirtTop = J.Spine.y + 0.01, skirtBot = d.ankleH + 0.11;
    const skirtTex = garment((ctx, w, hh) => {
      P.fill(ctx, w, hh, C.skirt);
      for (const x of [0.18, 0.34, 0.66, 0.82]) P.line(ctx, [[w * x, hh * 0.15], [w * (x + (x - 0.5) * 0.08), hh * 0.95]], { color: C.skirtDark, width: 3 });
      P.band(ctx, w, 0, hh * 0.06, C.skirtDark);
    });
    const skirtKeys = [
      { y: skirtBot, rx: 0.255, rz: 0.22 },
      { y: J.Hips.y - 0.22, rx: 0.215, rz: 0.185 },
      { y: J.Hips.y, rx: 0.185, rz: 0.15 },
      { y: skirtTop, rx: 0.158, rz: 0.128 },
    ];
    b.add('saia', loft(skirtKeys, { capTop: true, capBottom: false, radial: 40 }), b.skirtWeights(J.Hips.y + 0.02, skirtBot, 1.0), b.mat('saia', { map: skirtTex, side: THREE.DoubleSide }), { outline: 1 });

    for (const s of ['L', 'R']) {
      b.leg(s, b.mat('meia', { color: C.stocking }), [0.042, 0.042, 0.04, 0.044, 0.04], { name: 'perna', bottom: 0.04 });
      b.shoe(s, { color: C.shoe, sole: '#3a2018', style: 'flat', spec: 0.5, scale: 0.95 });
    }
  },
};
