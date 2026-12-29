// ─────────────────────────────────────────────────────────────
//  ROSTO 2D SOBRE CABEÇA 3D
//  Olhos+sobrancelhas e boca são desenhados em código num atlas 4x4
//  (16 células cada). Um "decal" curvado na frente da cabeça mostra a
//  célula atual → expressões nítidas de desenho animado, troca instantânea,
//  piscar automático e boca de fala (A/E/O/U/M).
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { MOOD } from './toon.js';

export const EYES = ['neutral', 'blink', 'happy', 'sad', 'angry', 'surprised', 'sleepy', 'worried',
  'wink', 'look_left', 'look_right', 'smug', 'shocked', 'love', 'dizzy', 'cry'];
export const MOUTHS = ['neutral', 'smile', 'grin', 'laugh', 'frown', 'flat', 'smirk', 'o',
  'A', 'E', 'U', 'M', 'surprised', 'grit', 'wavy', 'tongue'];

// nomes em português (para UI / documentação)
export const EYES_PT = { neutral: 'neutro', blink: 'piscando', happy: 'feliz', sad: 'triste', angry: 'bravo', surprised: 'surpreso', sleepy: 'sonolento', worried: 'preocupado', wink: 'piscadinha', look_left: 'olha p/ esquerda', look_right: 'olha p/ direita', smug: 'convencido', shocked: 'chocado', love: 'apaixonado', dizzy: 'tonto', cry: 'chorando' };
export const MOUTHS_PT = { neutral: 'neutra', smile: 'sorriso', grin: 'sorrisão', laugh: 'gargalhada', frown: 'emburrada', flat: 'reta', smirk: 'sorriso de canto', o: 'o', A: 'fala A', E: 'fala E', U: 'fala U', M: 'fala M', surprised: 'espanto', grit: 'dentes cerrados', wavy: 'nervosa', tongue: 'língua' };

const CELL = 256, GRID = 4;
export const FACE_SPAN = 0.88; // fração do raio da cabeça coberta pelo decal

// ───────────── desenho ─────────────
function path(ctx, fn) { ctx.beginPath(); fn(); }

function drawBrow(ctx, cx, cy, side, st, ex) {
  const b = st.brow;
  if (!b) return;
  const w = b.w * CELL, th = b.thick * CELL;
  const tilt = (ex.browTilt ?? 0) + (b.tilt ?? 0);
  const dy = ((ex.browDy ?? 0) + b.y - st.eye.y) * CELL;
  const inner = cx - side * w * 0.5, outer = cx + side * w * 0.5;
  const yIn = cy + dy + tilt * w * 0.5, yOut = cy + dy - tilt * w * 0.3;
  const arch = ((ex.browArch ?? 0) + (b.arch ?? 0)) * CELL;
  ctx.strokeStyle = b.color || st.ink;
  ctx.lineWidth = th;
  ctx.lineCap = 'round';
  path(ctx, () => {
    ctx.moveTo(inner, yIn);
    ctx.quadraticCurveTo((inner + outer) / 2, (yIn + yOut) / 2 - arch, outer, yOut);
  });
  ctx.stroke();
  if (ex.wavyBrow) {
    // linha extra de preocupação
    ctx.lineWidth = th * 0.35;
    path(ctx, () => { ctx.moveTo(inner - side * 4, yIn + th * 1.2); ctx.lineTo(inner + side * 6, yIn + th * 1.6); });
    ctx.stroke();
  }
}

function eyeShape(ctx, cx, cy, rx, ry, type) {
  if (type === 'lidded') {
    // amêndoa
    ctx.moveTo(cx - rx, cy);
    ctx.bezierCurveTo(cx - rx * 0.5, cy - ry * 1.15, cx + rx * 0.5, cy - ry * 1.15, cx + rx, cy);
    ctx.bezierCurveTo(cx + rx * 0.5, cy + ry * 0.95, cx - rx * 0.5, cy + ry * 0.95, cx - rx, cy);
  } else {
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  }
}

function drawEye(ctx, cx, cy, side, st, ex) {
  const e = st.eye;
  const s = ex.scale ?? 1;
  const rx = e.w * CELL * s, ry = e.h * CELL * s * (ex.scaleY ?? 1);
  const ink = st.ink;
  const shape = (side === 1 ? ex.shapeL : ex.shapeR) || ex.shape || 'open';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (shape === 'closed') {
    ctx.strokeStyle = ink; ctx.lineWidth = st.lineW * 1.1;
    path(ctx, () => { ctx.moveTo(cx - rx * 1.25, cy); ctx.quadraticCurveTo(cx, cy + ry * 0.75, cx + rx * 1.25, cy); });
    ctx.stroke();
    if (e.lashes) { path(ctx, () => { ctx.moveTo(cx + side * rx * 1.2, cy); ctx.lineTo(cx + side * rx * 1.6, cy - ry * 0.2); }); ctx.stroke(); }
    return;
  }
  if (shape === 'happy') {
    ctx.strokeStyle = ink; ctx.lineWidth = st.lineW * 1.15;
    path(ctx, () => { ctx.moveTo(cx - rx * 1.2, cy + ry * 0.25); ctx.quadraticCurveTo(cx, cy - ry * 1.1, cx + rx * 1.2, cy + ry * 0.25); });
    ctx.stroke();
    return;
  }
  if (shape === 'cry') {
    ctx.strokeStyle = ink; ctx.lineWidth = st.lineW * 1.1;
    path(ctx, () => { ctx.moveTo(cx - rx * 1.2, cy - ry * 0.1); ctx.quadraticCurveTo(cx, cy + ry * 0.7, cx + rx * 1.2, cy - ry * 0.1); });
    ctx.stroke();
    ctx.fillStyle = 'rgba(120,190,255,0.85)';
    path(ctx, () => { ctx.ellipse(cx + side * rx * 0.4, cy + ry * 1.9, rx * 0.35, ry * 1.4, 0, 0, Math.PI * 2); });
    ctx.fill();
    return;
  }
  if (shape === 'heart') {
    ctx.fillStyle = '#e8435a';
    const r = Math.max(rx, ry) * 1.15;
    path(ctx, () => {
      ctx.moveTo(cx, cy + r * 0.9);
      ctx.bezierCurveTo(cx - r * 1.6, cy - r * 0.2, cx - r * 0.6, cy - r * 1.3, cx, cy - r * 0.45);
      ctx.bezierCurveTo(cx + r * 0.6, cy - r * 1.3, cx + r * 1.6, cy - r * 0.2, cx, cy + r * 0.9);
    });
    ctx.fill();
    ctx.strokeStyle = ink; ctx.lineWidth = st.lineW * 0.5; ctx.stroke();
    return;
  }
  if (shape === 'spiral') {
    ctx.strokeStyle = ink; ctx.lineWidth = st.lineW * 0.6;
    path(ctx, () => {
      const r0 = Math.max(rx, ry) * 1.2;
      for (let a = 0; a < Math.PI * 6; a += 0.15) {
        const r = r0 * (a / (Math.PI * 6));
        const x = cx + Math.cos(a * side) * r, y = cy + Math.sin(a * side) * r;
        if (a === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
    });
    ctx.stroke();
    return;
  }
  if (shape === 'shocked') {
    ctx.fillStyle = '#fffaf2';
    ctx.strokeStyle = ink; ctx.lineWidth = st.lineW * 0.7;
    const r = Math.max(rx, ry) * 1.35;
    path(ctx, () => ctx.ellipse(cx, cy, r * 0.85, r, 0, 0, Math.PI * 2));
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = ink;
    path(ctx, () => ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2));
    ctx.fill();
    return;
  }

  // olho aberto (com pálpebra opcional)
  const lid = ex.lid ?? (e.type === 'lidded' ? e.lid ?? 0.45 : 0);
  const lidTilt = (ex.lidTilt ?? 0) * side; // + = canto externo mais baixo (triste)
  const top = cy - ry * 1.1;
  const lidY = top + lid * ry * 2.2;
  ctx.save();
  // recorte: só abaixo da linha da pálpebra
  path(ctx, () => {
    const xi = cx - side * rx * 1.6, xo = cx + side * rx * 1.6;
    ctx.moveTo(xi, lidY - lidTilt * ry * 0.9);
    ctx.lineTo(xo, lidY + lidTilt * ry * 0.9);
    ctx.lineTo(xo, cy + ry * 3);
    ctx.lineTo(xi, cy + ry * 3);
    ctx.closePath();
  });
  ctx.clip();
  const px = (ex.pupilX ?? 0) * CELL, py = (ex.pupilY ?? 0) * CELL;
  if (e.white) {
    ctx.fillStyle = '#fff8ef';
    path(ctx, () => eyeShape(ctx, cx, cy, rx, ry, e.type));
    ctx.fill();
    ctx.save();
    path(ctx, () => eyeShape(ctx, cx, cy, rx, ry, e.type));
    ctx.clip();
    ctx.fillStyle = e.iris || ink;
    path(ctx, () => ctx.arc(cx + px, cy + py + ry * 0.1, ry * 0.95, 0, Math.PI * 2));
    ctx.fill();
    ctx.fillStyle = ink;
    path(ctx, () => ctx.arc(cx + px, cy + py + ry * 0.1, ry * 0.5, 0, Math.PI * 2));
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = ink; ctx.lineWidth = st.lineW * 0.55;
    path(ctx, () => eyeShape(ctx, cx, cy, rx, ry, e.type));
    ctx.stroke();
  } else {
    ctx.fillStyle = e.iris || ink;
    path(ctx, () => ctx.ellipse(cx + px, cy + py, rx, ry, 0, 0, Math.PI * 2));
    ctx.fill();
  }
  if (e.highlight !== false) {
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    const hx = cx + px - rx * 0.32, hy = cy + py - ry * 0.38;
    path(ctx, () => ctx.arc(hx, hy, Math.max(rx, ry) * 0.27, 0, Math.PI * 2));
    ctx.fill();
  }
  ctx.restore();
  // linha da pálpebra
  if (lid > 0.04 || Math.abs(lidTilt) > 0.01 || e.type === 'lidded') {
    ctx.strokeStyle = ink; ctx.lineWidth = st.lineW * (e.type === 'lidded' ? 1.0 : 0.8);
    path(ctx, () => {
      const xi = cx - side * rx * 1.15, xo = cx + side * rx * 1.2;
      ctx.moveTo(xi, lidY - lidTilt * ry * 0.65);
      ctx.lineTo(xo, lidY + lidTilt * ry * 0.65 + (e.type === 'lidded' ? ry * 0.15 : 0));
    });
    ctx.stroke();
  }
  // cílios
  if (e.lashes) {
    ctx.strokeStyle = ink; ctx.lineWidth = st.lineW * 0.6;
    const ly = Math.max(lidY, cy - ry);
    for (let k = 0; k < e.lashes; k++) {
      path(ctx, () => {
        const x0 = cx + side * rx * (0.7 + k * 0.18), y0 = ly + k * ry * 0.18;
        ctx.moveTo(x0, y0);
        ctx.lineTo(x0 + side * rx * 0.55, y0 - ry * 0.35);
      });
      ctx.stroke();
    }
  }
}

function drawMouth(ctx, st, name) {
  const m = st.mouth;
  const cx = CELL * 0.5 + (m.x ?? 0) * CELL, cy = m.y * CELL, w = m.w * CELL;
  const ink = st.ink, inside = m.inside || '#5b1f2e', tongue = m.tongue || '#e8707e', teeth = '#fffaf0';
  ctx.strokeStyle = ink; ctx.lineWidth = st.lineW * 0.9; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const curve = (x0, x1, y, k) => path(ctx, () => { ctx.moveTo(cx + x0, cy + y); ctx.quadraticCurveTo(cx + (x0 + x1) / 2, cy + y + k, cx + x1, cy + y); });
  const open = (rx, top, bot, { teethTop = false, tng = false, teethBot = false } = {}) => {
    path(ctx, () => {
      ctx.moveTo(cx - rx, cy);
      ctx.quadraticCurveTo(cx, cy - top, cx + rx, cy);
      ctx.quadraticCurveTo(cx, cy + bot, cx - rx, cy);
    });
    ctx.fillStyle = inside; ctx.fill();
    ctx.save(); ctx.clip();
    if (teethTop) { ctx.fillStyle = teeth; ctx.fillRect(cx - rx, cy - top, rx * 2, top * 0.55 + 3); }
    if (teethBot) { ctx.fillStyle = teeth; ctx.fillRect(cx - rx, cy + bot * 0.3, rx * 2, bot); }
    if (tng) { ctx.fillStyle = tongue; path(ctx, () => ctx.ellipse(cx, cy + bot * 0.55, rx * 0.6, bot * 0.45, 0, 0, Math.PI * 2)); ctx.fill(); }
    ctx.restore();
    path(ctx, () => {
      ctx.moveTo(cx - rx, cy);
      ctx.quadraticCurveTo(cx, cy - top, cx + rx, cy);
      ctx.quadraticCurveTo(cx, cy + bot, cx - rx, cy);
    });
    ctx.stroke();
  };
  switch (name) {
    case 'neutral': curve(-w * 0.42, w * 0.42, 0, w * 0.06); ctx.stroke(); break;
    case 'smile':
      curve(-w * 0.5, w * 0.5, -w * 0.04, w * 0.32); ctx.stroke();
      ctx.lineWidth = st.lineW * 0.6;
      path(ctx, () => { ctx.moveTo(cx - w * 0.55, cy - w * 0.1); ctx.lineTo(cx - w * 0.47, cy - w * 0.01); }); ctx.stroke();
      path(ctx, () => { ctx.moveTo(cx + w * 0.55, cy - w * 0.1); ctx.lineTo(cx + w * 0.47, cy - w * 0.01); }); ctx.stroke();
      break;
    case 'grin': open(w * 0.5, -w * 0.06, w * 0.55, { teethTop: true }); break;
    case 'laugh': open(w * 0.55, -w * 0.08, w * 0.85, { teethTop: true, tng: true }); break;
    case 'frown': curve(-w * 0.4, w * 0.4, w * 0.06, -w * 0.22); ctx.stroke(); break;
    case 'flat': path(ctx, () => { ctx.moveTo(cx - w * 0.32, cy); ctx.lineTo(cx + w * 0.32, cy); }); ctx.stroke(); break;
    case 'smirk':
      path(ctx, () => { ctx.moveTo(cx - w * 0.35, cy + w * 0.02); ctx.quadraticCurveTo(cx + w * 0.1, cy + w * 0.12, cx + w * 0.45, cy - w * 0.12); });
      ctx.stroke(); break;
    case 'o': path(ctx, () => ctx.ellipse(cx, cy, w * 0.13, w * 0.17, 0, 0, Math.PI * 2)); ctx.fillStyle = inside; ctx.fill(); ctx.stroke(); break;
    case 'A': open(w * 0.38, w * 0.18, w * 0.5, { tng: true, teethTop: true }); break;
    case 'E': open(w * 0.48, w * 0.08, w * 0.22, { teethTop: true }); break;
    case 'U': path(ctx, () => ctx.ellipse(cx, cy, w * 0.11, w * 0.12, 0, 0, Math.PI * 2)); ctx.fillStyle = inside; ctx.fill(); ctx.stroke(); break;
    case 'M':
      ctx.lineWidth = st.lineW * 1.1;
      path(ctx, () => { ctx.moveTo(cx - w * 0.3, cy); ctx.quadraticCurveTo(cx, cy - w * 0.04, cx + w * 0.3, cy); }); ctx.stroke(); break;
    case 'surprised': path(ctx, () => ctx.ellipse(cx, cy + w * 0.06, w * 0.24, w * 0.32, 0, 0, Math.PI * 2)); ctx.fillStyle = inside; ctx.fill(); ctx.stroke(); break;
    case 'grit': {
      const rx = w * 0.45, ry = w * 0.16;
      path(ctx, () => ctx.roundRect(cx - rx, cy - ry, rx * 2, ry * 2, ry * 0.6));
      ctx.fillStyle = teeth; ctx.fill(); ctx.stroke();
      ctx.lineWidth = st.lineW * 0.45;
      path(ctx, () => { ctx.moveTo(cx - rx, cy); ctx.lineTo(cx + rx, cy); }); ctx.stroke();
      for (let k = -2; k <= 2; k++) { path(ctx, () => { ctx.moveTo(cx + k * rx * 0.36, cy - ry); ctx.lineTo(cx + k * rx * 0.36, cy + ry); }); ctx.stroke(); }
      break;
    }
    case 'wavy':
      path(ctx, () => {
        for (let k = 0; k <= 24; k++) {
          const x = cx - w * 0.45 + (k / 24) * w * 0.9, y = cy + Math.sin(k / 24 * Math.PI * 4) * w * 0.05;
          if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
      });
      ctx.stroke(); break;
    case 'tongue':
      curve(-w * 0.45, w * 0.45, -w * 0.03, w * 0.26); ctx.stroke();
      ctx.fillStyle = tongue;
      path(ctx, () => { ctx.moveTo(cx + w * 0.02, cy + w * 0.14); ctx.quadraticCurveTo(cx + w * 0.16, cy + w * 0.48, cx + w * 0.3, cy + w * 0.1); });
      ctx.fill(); ctx.lineWidth = st.lineW * 0.6; ctx.stroke();
      break;
  }
}

// descrição de cada expressão de olhos
const EYE_EX = {
  neutral: {},
  blink: { shape: 'closed', browDy: 0.008 },
  happy: { shape: 'happy', browDy: -0.015, browArch: 0.012 },
  sad: { lidTilt: 0.6, lid: 0.15, browTilt: -0.55, browDy: 0.005, scaleY: 0.92 },
  angry: { lidTilt: -0.7, lid: 0.18, browTilt: 0.6, browDy: 0.02 },
  surprised: { scale: 1.2, lid: 0, browDy: -0.045, browArch: 0.02 },
  sleepy: { lid: 0.55, browDy: 0.012 },
  worried: { scale: 0.85, lid: 0.05, lidTilt: 0.4, browTilt: -0.6, wavyBrow: true },
  wink: { shapeR: 'happy', browDy: -0.01 },
  look_left: { pupilX: 0.018 },
  look_right: { pupilX: -0.018 },
  smug: { lid: 0.45, lidTilt: 0.1, browDy: 0.0, browTiltL: -0.3 },
  shocked: { shape: 'shocked', browDy: -0.055, browArch: 0.02 },
  love: { shape: 'heart', browDy: -0.02 },
  dizzy: { shape: 'spiral', browDy: -0.01 },
  cry: { shape: 'cry', browTilt: -0.55, browDy: 0.0 },
};

function drawEyesCell(ctx, st, name) {
  const ex = EYE_EX[name] || {};
  const cy = st.eye.y * CELL;
  for (const side of [1, -1]) { // 1 = olho esquerdo do personagem (lado direito da textura)
    const cx = CELL * 0.5 + side * st.eye.x * CELL;
    const exS = { ...ex };
    if (name === 'smug' && side === 1) exS.browTilt = -0.35, exS.browDy = -0.02;
    if (st.eye.type === 'lidded' && ex.lid === undefined && !ex.shape && !ex.shapeR) exS.lid = st.eye.lid ?? 0.45;
    if (st.eye.type === 'lidded' && name === 'surprised') exS.lid = 0.05;
    drawEye(ctx, cx, cy, side, st, exS);
    drawBrow(ctx, cx, cy, side, st, exS);
  }
  // extras
  if (st.blush) {
    ctx.fillStyle = st.blush.color;
    for (const side of [1, -1]) {
      path(ctx, () => ctx.ellipse(CELL * 0.5 + side * st.blush.x * CELL, st.blush.y * CELL, st.blush.r * CELL * 1.25, st.blush.r * CELL * 0.75, 0, 0, Math.PI * 2));
      ctx.fill();
    }
  }
  if (st.wrinkles) {
    ctx.strokeStyle = st.ink; ctx.globalAlpha = 0.45; ctx.lineWidth = st.lineW * 0.4;
    for (const side of [1, -1]) {
      const x = CELL * 0.5 + side * (st.eye.x + st.eye.w * 1.9) * CELL, y = st.eye.y * CELL;
      for (let k = -1; k <= 1; k++) { path(ctx, () => { ctx.moveTo(x, y + k * 5); ctx.lineTo(x + side * 7, y + k * 7); }); ctx.stroke(); }
    }
    ctx.globalAlpha = 1;
  }
  if (name === 'worried') {
    ctx.fillStyle = 'rgba(140,200,255,0.9)';
    const x = CELL * 0.5 + (st.eye.x + 0.13) * CELL, y = (st.brow?.y ?? 0.36) * CELL - 4;
    path(ctx, () => { ctx.moveTo(x, y - 14); ctx.quadraticCurveTo(x + 9, y + 2, x, y + 6); ctx.quadraticCurveTo(x - 9, y + 2, x, y - 14); });
    ctx.fill();
  }
  if (name === 'angry') {
    ctx.strokeStyle = '#d23c4b'; ctx.lineWidth = 3.5;
    const x = CELL * 0.5 - (st.eye.x + 0.12) * CELL, y = (st.brow?.y ?? 0.36) * CELL - 14;
    for (const [a, b] of [[[-6, -2], [-2, -2]], [[2, -2], [6, -2]], [[-6, 2], [-2, 2]], [[2, 2], [6, 2]]]) {
      path(ctx, () => { ctx.moveTo(x + a[0], y + a[1] * 2.5); ctx.quadraticCurveTo(x, y, x + b[0], y + b[1] * 2.5); });
      ctx.stroke();
    }
  }
}

function drawMouthCell(ctx, st, name) {
  if (st.stubble) {
    // sombra de barba por fazer
    ctx.fillStyle = st.stubble;
    path(ctx, () => ctx.ellipse(CELL * 0.5, st.mouth.y * CELL + 18, CELL * 0.28, CELL * 0.14, 0, 0, Math.PI * 2));
    ctx.fill();
  }
  drawMouth(ctx, st, name);
}

/** Gera os dois atlas (olhos, boca) para o estilo de rosto de um personagem. */
export function buildFaceAtlases(style) {
  const make = (list, drawCell) => {
    const c = document.createElement('canvas');
    c.width = c.height = CELL * GRID;
    const ctx = c.getContext('2d');
    list.forEach((name, i) => {
      const col = i % GRID, row = Math.floor(i / GRID);
      ctx.save();
      ctx.translate(col * CELL, row * CELL);
      ctx.beginPath(); ctx.rect(2, 2, CELL - 4, CELL - 4); ctx.clip();
      drawCell(ctx, style, name);
      ctx.restore();
    });
    return c;
  };
  return { eyes: make(EYES, drawEyesCell), mouth: make(MOUTHS, drawMouthCell) };
}

// ───────────── material do decal ─────────────
const FVERT = /* glsl */`
#include <common>
#include <skinning_pars_vertex>
varying vec2 vUv; varying vec3 vWN;
void main(){
  vUv = uv;
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vWN = normalize(mat3(modelMatrix) * objectNormal);
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(transformed, 1.0);
}`;
const FFRAG = /* glsl */`
uniform sampler2D uAtlas; uniform vec2 uCell;
uniform vec3 uLightDir, uShadeTint, uAmbient; uniform float uThreshold, uSoft;
varying vec2 vUv; varying vec3 vWN;
void main(){
  vec2 uv = (vec2(uCell.x, 3.0 - uCell.y) + clamp(vUv, 0.003, 0.997)) / 4.0;
  vec4 t = texture2D(uAtlas, uv);
  if (t.a < 0.03) discard;
  float lit = smoothstep(uThreshold - uSoft, uThreshold + uSoft, dot(normalize(vWN), normalize(uLightDir)));
  vec3 col = t.rgb * mix(mix(vec3(1.0), uShadeTint, 0.6), vec3(1.0), lit);
  gl_FragColor = vec4(col * uAmbient, t.a);
  #include <colorspace_fragment>
}`;

export function faceMaterial(canvas) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return new THREE.ShaderMaterial({
    name: 'face',
    uniforms: { uAtlas: { value: tex }, uCell: { value: new THREE.Vector2(0, 0) }, uLightDir: MOOD.uLightDir, uShadeTint: MOOD.uShadeTint, uAmbient: MOOD.uAmbient, uThreshold: MOOD.uThreshold, uSoft: MOOD.uSoft },
    vertexShader: FVERT, fragmentShader: FFRAG,
    transparent: true, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
}

/** Controlador do rosto: expressão, piscar automático, fala. */
export class FaceController {
  constructor(eyeMat, mouthMat, style) {
    this.eyeMat = eyeMat; this.mouthMat = mouthMat; this.style = style;
    this.eyes = 'neutral'; this.mouth = style.defaultMouth || 'neutral';
    this.autoBlink = true; this._blinkT = 2 + Math.random() * 2; this._blinking = 0;
    this.talking = false; this._talkT = 0; this._talkShape = 'M';
    this._apply();
  }
  _cell(mat, list, name) {
    const i = Math.max(0, list.indexOf(name));
    mat.uniforms.uCell.value.set(i % GRID, Math.floor(i / GRID));
  }
  _apply() {
    const blinkable = !['blink', 'happy', 'love', 'dizzy', 'cry', 'shocked'].includes(this.eyes);
    this._cell(this.eyeMat, EYES, this._blinking > 0 && blinkable ? 'blink' : this.eyes);
    this._cell(this.mouthMat, MOUTHS, this.talking ? this._talkShape : this.mouth);
  }
  set({ eyes, mouth } = {}) { if (eyes) this.eyes = eyes; if (mouth) this.mouth = mouth; this._apply(); }
  setTalking(on) { this.talking = on; this._apply(); }
  update(dt) {
    if (this.autoBlink) {
      this._blinkT -= dt;
      if (this._blinkT <= 0) { this._blinking = 0.12; this._blinkT = 2.2 + Math.random() * 3.5; }
    }
    if (this._blinking > 0) this._blinking -= dt;
    if (this.talking) {
      this._talkT -= dt;
      if (this._talkT <= 0) {
        const shapes = ['A', 'E', 'o', 'M', 'U', 'A', 'E', 'neutral'];
        let n; do { n = shapes[(Math.random() * shapes.length) | 0]; } while (n === this._talkShape);
        this._talkShape = n; this._talkT = 0.07 + Math.random() * 0.08;
      }
    }
    this._apply();
  }
}
