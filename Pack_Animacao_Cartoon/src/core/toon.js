// ─────────────────────────────────────────────────────────────
//  ESTILO VISUAL: cel shader de 2 tons + sombra COLORIDA (não cinza)
//  + luz de borda quente (rim) + contorno "inverted hull" colorido.
//  Todos os materiais compartilham o objeto MOOD → trocar a "luz da cena"
//  (pôr do sol, chuva, noite...) muda todos os personagens de uma vez.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';

export const MOOD = {
  uLightDir: { value: new THREE.Vector3(0.55, 0.65, 0.55).normalize() },
  uShadeTint: { value: new THREE.Color('#a77fc0') },   // sombra roxa/rosada
  uRimColor: { value: new THREE.Color('#ffb36b') },    // borda laranja do pôr do sol
  uRimDir: { value: new THREE.Vector3(-0.7, 0.35, -0.4).normalize() },
  uRimStrength: { value: 0.55 },
  uAmbient: { value: new THREE.Color('#ffffff') },
  uThreshold: { value: 0.08 },
  uSoft: { value: 0.035 },
  uLineColor: { value: new THREE.Color('#2a1a2e') },
  uLineWidth: { value: 0.0065 },
};

export const MOOD_PRESETS = {
  'Pôr do sol': { light: [0.55, 0.65, 0.55], shade: '#a77fc0', rim: '#ffb36b', rimDir: [-0.7, 0.35, -0.4], rimStrength: 0.55, ambient: '#ffffff', line: '#2a1a2e' },
  'Dia claro': { light: [0.4, 0.85, 0.5], shade: '#9fa3d6', rim: '#fff1c9', rimDir: [-0.6, 0.5, -0.5], rimStrength: 0.3, ambient: '#ffffff', line: '#25213a' },
  'Hora dourada': { light: [-0.6, 0.45, 0.6], shade: '#b07aa0', rim: '#ffd27a', rimDir: [0.8, 0.3, -0.4], rimStrength: 0.65, ambient: '#fff3e2', line: '#2e1a1e' },
  'Tempestade': { light: [0.3, 0.8, 0.5], shade: '#5b6e9e', rim: '#ff7a6b', rimDir: [-0.8, 0.2, -0.3], rimStrength: 0.5, ambient: '#c9d3ea', line: '#141b2e' },
  'Noite': { light: [-0.3, 0.7, 0.6], shade: '#3e3f7a', rim: '#7fd0ff', rimDir: [0.7, 0.3, -0.5], rimStrength: 0.6, ambient: '#9aa5d8', line: '#0e0f22' },
};

export function applyMood(name) {
  const m = MOOD_PRESETS[name];
  if (!m) return;
  MOOD.uLightDir.value.set(...m.light).normalize();
  MOOD.uShadeTint.value.set(m.shade);
  MOOD.uRimColor.value.set(m.rim);
  MOOD.uRimDir.value.set(...m.rimDir).normalize();
  MOOD.uRimStrength.value = m.rimStrength;
  MOOD.uAmbient.value.set(m.ambient);
  MOOD.uLineColor.value.set(m.line);
}

const VERT = /* glsl */`
#include <common>
#include <skinning_pars_vertex>
attribute vec2 uvRef;     // UV na imagem de referência (projeção frontal) — só V2
attribute float aFront;   // 0..1: quanto este vértice usa a imagem de referência
varying vec3 vWN;
varying vec3 vWP;
varying vec2 vUv;
varying vec2 vUvRef;
varying float vFront;
#ifdef USE_COLOR
varying vec3 vAlbedo;
#endif
void main() {
  vUv = uv;
  vUvRef = uvRef;
  vFront = aFront;
  #ifdef USE_COLOR
  vAlbedo = color;
  #endif
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vec4 wp = modelMatrix * vec4(transformed, 1.0);
  vWP = wp.xyz;
  vWN = normalize(mat3(modelMatrix) * objectNormal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const FRAG = /* glsl */`
uniform vec3 uColor;
uniform sampler2D uMap;
uniform float uHasMap;
uniform vec3 uLightDir, uShadeTint, uRimColor, uRimDir, uAmbient;
uniform float uRimStrength, uThreshold, uSoft, uSpec, uShadeMix, uLitBias;
uniform vec3 uSpecColor;
uniform sampler2D uRef;
uniform float uHasRef;
varying vec3 vWN;
varying vec3 vWP;
varying vec2 vUv;
varying vec2 vUvRef;
varying float vFront;
#ifdef USE_COLOR
varying vec3 vAlbedo;
#endif
void main() {
  vec3 base = uColor;
  #ifdef USE_COLOR
  base *= vAlbedo;
  #endif
  if (uHasMap > 0.5) base *= texture2D(uMap, vUv).rgb;
  if (uHasRef > 0.5) base = mix(base, texture2D(uRef, vUvRef).rgb * uColor, clamp(vFront, 0.0, 1.0));
  vec3 N = normalize(vWN);
  if (!gl_FrontFacing) N = -N;
  vec3 L = normalize(uLightDir);
  float ndl = dot(N, L) + uLitBias;
  float lit = smoothstep(uThreshold - uSoft, uThreshold + uSoft, ndl);
  // sombra = cor base multiplicada por um tom colorido (roxo no pôr do sol)
  vec3 shade = base * mix(vec3(1.0), uShadeTint, uShadeMix);
  vec3 col = mix(shade, base, lit);
  vec3 V = normalize(cameraPosition - vWP);
  // brilho em faixa estreita (cabelo/sapatos), num tom mais claro da própria cor
  vec3 H = normalize(L + V);
  // "anel de anjo" (estilo anime): faixa horizontal de brilho voltada pra câmera
  float ny = N.y;
  float spec = (smoothstep(0.48, 0.52, ny) - smoothstep(0.64, 0.68, ny)) * smoothstep(0.25, 0.55, dot(N, V)) * step(0.001, uSpec) * lit;
  col = mix(col, uSpecColor, spec * clamp(uSpec * 1.5, 0.0, 1.0));
  // luz de borda quente vinda de trás
  float fres = 1.0 - max(dot(N, V), 0.0);
  float rim = smoothstep(0.58, 0.64, fres) * smoothstep(0.05, 0.3, dot(N, normalize(uRimDir)));
  col = mix(col, col + uRimColor * 0.6, rim * uRimStrength);
  if (!gl_FrontFacing) col *= 0.7;
  col *= uAmbient;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

const OUT_VERT = /* glsl */`
#include <common>
#include <skinning_pars_vertex>
uniform float uLineWidth, uWidth, uZBias;
void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vec4 wp = modelMatrix * vec4(transformed, 1.0);
  vec3 wn = normalize(mat3(modelMatrix) * objectNormal);
  float dist = length(cameraPosition - wp.xyz);
  // espessura quase constante na tela, mas engrossa um pouco em close (cara de desenho)
  float w = uLineWidth * uWidth * clamp(pow(dist / 3.0, 0.75), 0.35, 3.0);
  wp.xyz += wn * w;
  gl_Position = projectionMatrix * viewMatrix * wp;
  // recuo de profundidade: o traço só aparece na silhueta, não "fura" concavidades
  gl_Position.z += uZBias * gl_Position.w;
}`;

const OUT_FRAG = /* glsl */`
uniform vec3 uColor, uLineColor, uAmbient;
void main() {
  vec3 c = mix(uLineColor, uColor * 0.28, 0.35);
  gl_FragColor = vec4(c * uAmbient, 1.0);
  #include <colorspace_fragment>
}`;

/**
 * Material cel. opts: { color, map, spec(0-1), shadeMix(0-1), side, outline(largura relativa, 0 = sem) }
 */
export function toonMaterial({ color = '#ffffff', map = null, refMap = null, vertexColors = false, spec = 0, specColor = null, shadeMix = 1, litBias = 0, side = THREE.FrontSide, name = '' } = {}) {
  // cor "dominante" (para o contorno e para o brilho) — se tiver textura, usa a média dela
  const dominant = map ? averageColor(map.image) : new THREE.Color(color);
  const hsl = {}; dominant.getHSL(hsl);
  const sc = specColor ? new THREE.Color(specColor) : new THREE.Color().setHSL(hsl.h, Math.min(1, hsl.s * 0.8 + 0.1), Math.min(0.85, hsl.l + 0.22));
  const m = new THREE.ShaderMaterial({
    name,
    uniforms: {
      ...MOOD,
      uColor: { value: new THREE.Color(color) },
      uMap: { value: map },
      uHasMap: { value: map ? 1 : 0 },
      uSpec: { value: spec },
      uSpecColor: { value: sc },
      uShadeMix: { value: shadeMix },
      uLitBias: { value: litBias },
      uRef: { value: refMap },
      uHasRef: { value: refMap ? 1 : 0 },
    },
    vertexShader: VERT,
    fragmentShader: FRAG,
    vertexColors,
    side,
  });
  m.userData.toon = { color, spec };
  m.userData.dominant = dominant;
  return m;
}

/** média de cor de um canvas (Color linear) */
export function averageColor(canvas) {
  const c = document.createElement('canvas');
  c.width = c.height = 1;
  const ctx = c.getContext('2d');
  ctx.drawImage(canvas, 0, 0, 1, 1);
  const d = ctx.getImageData(0, 0, 1, 1).data;
  return new THREE.Color().setRGB(d[0] / 255, d[1] / 255, d[2] / 255, THREE.SRGBColorSpace);
}

export function outlineMaterial(colorHex, width = 1, zBias = 0) {
  return new THREE.ShaderMaterial({
    name: 'outline',
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uLineColor: MOOD.uLineColor,
      uLineWidth: MOOD.uLineWidth,
      uAmbient: MOOD.uAmbient,
      uWidth: { value: width },
      uZBias: { value: zBias },
    },
    vertexShader: OUT_VERT,
    fragmentShader: OUT_FRAG,
    side: THREE.BackSide,
  });
}

/** Textura de tecido/padrão desenhada num canvas. draw(ctx, w, h) */
export function paintTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.wrapS = THREE.RepeatWrapping;
  return t;
}
