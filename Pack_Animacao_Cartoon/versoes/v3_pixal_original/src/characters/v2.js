// V2 — mesmos personagens, malha gerada no Trellis 2 (ComfyUI) a partir das imagens em T-pose.
// Reaproveita da V1: estilo do rosto (atlas de expressões), paleta, bio e ajuste de braços.
import rafa from './rafa.js';
import lua from './lua.js';
import beto from './beto.js';
import cida from './cida.js';
import kai from './kai.js';

const base = (d, extra) => ({
  id: d.id, name: d.name, bio: d.bio, palette: d.palette, face: d.face, armSpread: d.armSpread || 0,
  glb: `assets/v2_trellis/modelos/${d.id}/${d.id}.glb`,
  ref: `assets/v2_trellis/entrada/${d.id}_entrada_limpa.png`, // imagem projetada de frente na malha
  refined: true,
  ...extra,
});

// faceRef: onde estavam olhos e boca na imagem de entrada (pixels, imagem 1024) — os mesmos
// pontos apagados em tools/face_clean.py. O rosto 2D animado é encaixado exatamente ali.
export const CHARACTER_DEFS_V2 = [
  base(rafa, { height: 1.78, faceRef: { eyes: [[493, 135], [531, 135]], mouth: [515, 184] } }),
  base(lua, { height: 1.6, faceRef: { eyes: [[487, 155], [537, 155]], mouth: [511, 185] } }),
  base(beto, { height: 1.42, faceRef: { eyes: [[474, 275], [549, 275]], mouth: [511, 312] } }),
  base(cida, { height: 1.44, faceRef: { eyes: [[477, 220], [547, 220]], mouth: [513, 260] }, skirt: true }),
  base(kai, { height: 1.9, faceRef: { eyes: [[496, 140], [529, 140]], mouth: [516, 165] } /* olhos estimados (na imagem estavam na sombra da franja) */ }),
];
