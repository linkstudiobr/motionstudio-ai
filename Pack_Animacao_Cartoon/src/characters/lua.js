// LUA — artista, 20 e poucos. Capa de chuva amarela aberta, cabelo chanel com franja.
import * as THREE from 'three';
import { garment, V, ellipsoid, tube } from '../core/character.js';
import { P, loftRow } from './shared.js';

const C = {
  skin: '#c98a66', hair: '#1f1828', coat: '#f2b632', coatDark: '#d18f1e', shirt: '#2a2d5c', pants: '#e8705c', pantsDark: '#c9543f',
  shoe: '#f6f1ea', sole: '#e4dccf', ink: '#3b2414', string: '#f4efe8',
};

export default {
  id: 'lua',
  name: 'Lua',
  bio: 'Artista, 20 e poucos anos. Capa de chuva amarela, chanel com franja. Curiosa e animada, sempre com um caderno de desenho.',
  palette: C,
  dims: {
    ankleH: 0.07, lowerLeg: 0.4, upperLeg: 0.38, hipDrop: 0.045, legX: 0.085,
    spineLen: 0.12, chestLen: 0.17, neckBase: 0.1, neckLen: 0.075,
    head: { rx: 0.124, ry: 0.142, rz: 0.132, jaw: 0.26, neckR: 0.038 },
    shoulderInX: 0.04, shoulderY: 0.07, clavLen: 0.095, upperArm: 0.25, lowerArm: 0.23, handLen: 0.135, footLen: 0.23,
  },
  armSpread: 5,
  face: {
    ink: '#24141e', lineW: 6,
    eye: { type: 'oval', w: 0.034, h: 0.05, x: 0.19, y: 0.53, lashes: 2 },
    brow: { y: 0.405, w: 0.085, thick: 0.014, arch: 0.016, color: '#1c1420' },
    mouth: { y: 0.8, w: 0.14 },
    blush: { color: 'rgba(236,104,104,0.42)', x: 0.27, y: 0.66, r: 0.05 },
    defaultMouth: 'smile',
  },
  build(b) {
    const J = b.J, d = b.d;
    const skin = b.mat('pele', { color: C.skin });
    b.head({ skin: C.skin, face: this.face, nose: { type: 'button', size: 1.0, y: 0.66 }, ears: { size: 0.9 } });
    b.face.set({ mouth: 'smile' });

    // cabelo chanel: casca com janela do rosto, franja reta, pontas levemente pra fora
    const hairMat = b.mat('cabelo', { color: C.hair, spec: 0.55, side: THREE.DoubleSide });
    b.hairShell('cabelo_chanel', hairMat, (m) => {
      if (m.y < -0.62) return false;
      const face = m.z > 0.18 && Math.abs(m.x) < 0.66 && m.y < 0.3;
      return !face;
    }, {
      scale: 1.1,
      deform: (u) => { if (u.y < 0.1) { const k = (0.1 - u.y); u.x *= 1 + 0.25 * k * k; u.z *= 1 + 0.1 * k * k; } return u; },
    });

    // ── capa de chuva (parte de cima) ──
    const tk = [
      { y: J.Hips.y - 0.02, rx: 0.165, rz: 0.12, e: 2.3 },
      { y: J.Spine.y, rx: 0.15, rz: 0.11, e: 2.3 },
      { y: J.Chest.y, rx: 0.165, rz: 0.12, z: 0.008, e: 2.4 },
      { y: J.Shoulder_L.y, rx: 0.165, rz: 0.105, e: 2.5 },
      { y: J.Neck.y, rx: 0.11, rz: 0.085, e: 2.2 },
      { y: J.Neck.y + 0.03, rx: 0.062, rz: 0.06 },
    ];
    const row = loftRow(tk, 512);
    const coatTex = garment((ctx, w, h) => {
      P.fill(ctx, w, h, C.coat);
      const top = row(J.Neck.y), bot = h;
      P.poly(ctx, [[w * 0.43, 0], [w * 0.57, 0], [w * 0.555, bot], [w * 0.445, bot]], C.shirt);
      for (const s of [1, -1]) {
        P.poly(ctx, [[w * (0.5 + s * 0.065), top - 4], [w * (0.5 + s * 0.15), top + 6], [w * (0.5 + s * 0.085), row(J.Chest.y - 0.02)], [w * (0.5 + s * 0.06), row(J.Chest.y)]], C.coatDark, C.ink, 2.5);
        P.line(ctx, [[w * (0.5 + s * 0.058), row(J.Chest.y)], [w * (0.5 + s * 0.056), bot]], { color: C.ink, width: 3 });
        // cordinha do capuz
        P.line(ctx, [[w * (0.5 + s * 0.085), top + 8], [w * (0.5 + s * 0.09), row(J.Chest.y + 0.02)]], { color: C.string, width: 3 });
        P.dot(ctx, w * (0.5 + s * 0.09), row(J.Chest.y + 0.02) + 4, 3.5, C.string);
        // bolso
        P.line(ctx, [[w * (0.5 + s * 0.12), row(J.Hips.y + 0.06)], [w * (0.5 + s * 0.15), row(J.Hips.y - 0.01)]], { color: C.ink, width: 2.5 });
      }
      // botões
      P.dot(ctx, w * 0.43, row(J.Spine.y + 0.05), 5, C.shirt, C.ink);
      P.dot(ctx, w * 0.43, row(J.Hips.y + 0.04), 5, C.shirt, C.ink);
      P.wash(ctx, w * 0.25, h * 0.6, w * 0.1, h * 0.35, C.coatDark, 0.18);
      P.wash(ctx, w * 0.75, h * 0.6, w * 0.1, h * 0.35, C.coatDark, 0.18);
    });
    b.torso('capa', tk, b.mat('capa', { map: coatTex }), { power: 4 });
    // aba de baixo da capa (aberta na frente)
    const coatMat = b.mat('capa_aba', { color: C.coat, side: THREE.DoubleSide });
    b.coatSkirt('capa_aba', [
      { y: J.Hips.y - d.upperLeg * 0.62, rx: 0.205, rz: 0.165, e: 2.2 },
      { y: J.Hips.y - 0.08, rx: 0.18, rz: 0.14, e: 2.2 },
      { y: J.Hips.y + 0.0, rx: 0.168, rz: 0.124, e: 2.3 },
    ], coatMat, { gap: 0.32, legShare: 0.55 });
    // capuz caído atrás do pescoço
    b.add('capuz', ellipsoid(V(0, J.Neck.y + 0.01, -0.08), 0.12, 0.075, 0.07, { w: 20, h: 14 }), ['Chest', 'Neck'], b.mat('capuz', { color: C.coat }), { power: 4 });

    const sleeveTex = garment((ctx, w, h) => {
      P.fill(ctx, w, h, C.coat);
      P.line(ctx, [[0, h * 0.12], [w, h * 0.12]], { color: C.ink, width: 3 });
      P.band(ctx, w, 0, h * 0.12, C.coatDark);
      P.line(ctx, [[w * 0.42, h * 0.5], [w * 0.52, h * 0.47]], { color: C.coatDark, width: 2.5 });
    });
    const sleeveMat = b.mat('manga', { map: sleeveTex });
    for (const s of ['L', 'R']) {
      b.sleeve(s, sleeveMat, [0.06, 0.057, 0.055, 0.056, 0.06]);
      b.hand(s, skin, { size: 1 });
    }

    // ── calça pantalona coral ──
    const pantsTex = garment((ctx, w, h) => {
      P.fill(ctx, w, h, C.pants);
      P.line(ctx, [[w * 0.5, 0], [w * 0.5, h]], { color: C.pantsDark, width: 2.5 });
      P.wash(ctx, w * 0.3, h * 0.5, w * 0.08, h * 0.45, C.pantsDark, 0.25);
    });
    b.torso('calca_quadril', [
      { y: J.UpperLeg_L.y - 0.07, rx: 0.12, rz: 0.095 },
      { y: J.Hips.y, rx: 0.15, rz: 0.11 },
      { y: J.Spine.y - 0.01, rx: 0.135, rz: 0.1 },
    ], b.mat('calca_q', { color: C.pants }), { bones: ['Spine', 'Hips', 'UpperLeg_L', 'UpperLeg_R'], power: 4 });
    const pantsMat = b.mat('calca', { map: pantsTex });
    for (const s of ['L', 'R']) {
      b.leg(s, pantsMat, [0.082, 0.085, 0.09, 0.1, 0.112], { name: 'calca', bottom: 0.07 });
      // tornozelo (meia escura)
      b.add('meia_' + s, tube([b.J['Foot_' + s].clone().add(V(0, 0.0, 0)), b.J['Foot_' + s].clone().add(V(0, 0.09, 0))], [0.034, 0.034], { radial: 14, per: 2 }), ['LowerLeg_' + s, 'Foot_' + s], b.mat('meia', { color: '#3a2a3a' }), { outline: 0.6 });
      b.shoe(s, { color: C.shoe, sole: C.sole, style: 'sneaker', spec: 0.15 });
    }
  },
};
