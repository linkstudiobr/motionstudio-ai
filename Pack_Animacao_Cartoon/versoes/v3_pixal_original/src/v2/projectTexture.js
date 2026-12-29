// ─────────────────────────────────────────────────────────────
//  PROJEÇÃO DA IMAGEM DE ENTRADA SOBRE A MALHA DO TRELLIS
//  A textura que o Trellis "assa" tem erros (manchas, cores trocadas).
//  A imagem frontal em T-pose é a referência perfeita → projetamos ela de
//  frente na malha (só onde a superfície está visível e virada pra frente)
//  e mantemos a textura do Trellis nas costas e laterais.
// ─────────────────────────────────────────────────────────────
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

async function loadImageData(url) {
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0);
  return ctx.getImageData(0, 0, img.width, img.height);
}

/** máscara do personagem (fundo cinza liso) → bbox */
function subjectBox(im) {
  const { width: w, height: h, data: d } = im;
  const mask = new Uint8Array(w * h);
  const rowCount = new Int32Array(h), colCount = new Int32Array(w);
  const B = 10;
  for (let y = 0; y < h; y++) {
    // fundo da linha: média das bordas esquerda e direita (o cinza tem degradê)
    const L = [0, 0, 0], R = [0, 0, 0];
    for (let k = 0; k < B; k++) for (let c = 0; c < 3; c++) { L[c] += d[(y * w + k) * 4 + c] / B; R[c] += d[(y * w + w - 1 - k) * 4 + c] / B; }
    for (let x = 0; x < w; x++) {
      const t = x / (w - 1), i = (y * w + x) * 4;
      let diff = 0;
      for (let c = 0; c < 3; c++) diff += Math.abs(d[i + c] - (L[c] * (1 - t) + R[c] * t));
      if (diff > 36) { mask[y * w + x] = 1; rowCount[y]++; colCount[x]++; }
    }
  }
  // bbox ignorando ruído/sombra fraca: linhas/colunas com poucos pixels
  const minRow = 3, minCol = 3;
  let y0 = 0; while (y0 < h - 1 && rowCount[y0] < minRow) y0++;
  let y1 = h - 1; while (y1 > 0 && rowCount[y1] < minRow) y1--;
  let x0 = 0; while (x0 < w - 1 && colCount[x0] < minCol) x0++;
  let x1 = w - 1; while (x1 > 0 && colCount[x1] < minCol) x1--;
  return { x0, x1, y0, y1, mask };
}

/**
 * @param geo  geometria em repouso (posição já normalizada, normal, uv, index)
 * @param baseImage  textura original do Trellis (HTMLImageElement/ImageBitmap)
 * @param refUrl  imagem de entrada (frente, T-pose)
 * @returns { canvas, debug } textura nova + imagem de conferência do alinhamento
 */
export async function projectFrontTexture(geo, baseImage, refUrl, { size = 2048, minNz = -0.08, fullNz = 0.28, priorityBox = null, paint = true } = {}) {
  const ref = await loadImageData(refUrl);
  const box = subjectBox(ref);
  const P = geo.attributes.position, N = geo.attributes.normal, UV = geo.attributes.uv;
  const ix = geo.index.array;
  // bbox da malha (vista de frente)
  let mx0 = Infinity, mx1 = -Infinity, my0 = Infinity, my1 = -Infinity;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i); mx0 = Math.min(mx0, x); mx1 = Math.max(mx1, x); my0 = Math.min(my0, y); my1 = Math.max(my1, y); }
  // alinhamento: começa pelo bbox e refina (escala/deslocamento) maximizando a sobreposição das silhuetas
  let T = { x0: box.x0, x1: box.x1, y0: box.y0, y1: box.y1 };
  const toImgT = (t, x, y) => [t.x0 + ((x - mx0) / (mx1 - mx0)) * (t.x1 - t.x0), t.y0 + ((my1 - y) / (my1 - my0)) * (t.y1 - t.y0)];
  {
    const S = 4, w4 = Math.floor(ref.width / S), h4 = Math.floor(ref.height / S);
    const imgM = new Uint8Array(w4 * h4);
    for (let y = 0; y < h4; y++) for (let x = 0; x < w4; x++) imgM[y * w4 + x] = box.mask[(y * S) * ref.width + x * S];
    const meshMask = (t) => {
      const m = new Uint8Array(w4 * h4);
      for (let k = 0; k < ix.length; k += 3) {
        const pts = [ix[k], ix[k + 1], ix[k + 2]].map((v) => toImgT(t, P.getX(v), P.getY(v)).map((q) => q / S));
        const [[ax, ay], [bx, by], [cx, cy]] = pts;
        const den = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
        if (Math.abs(den) < 1e-9) continue;
        for (let y = Math.max(0, Math.floor(Math.min(ay, by, cy))); y <= Math.min(h4 - 1, Math.ceil(Math.max(ay, by, cy))); y++)
          for (let x = Math.max(0, Math.floor(Math.min(ax, bx, cx))); x <= Math.min(w4 - 1, Math.ceil(Math.max(ax, bx, cx))); x++) {
            const w1 = ((by - cy) * (x + 0.5 - cx) + (cx - bx) * (y + 0.5 - cy)) / den, w2 = ((cy - ay) * (x + 0.5 - cx) + (ax - cx) * (y + 0.5 - cy)) / den;
            if (w1 >= 0 && w2 >= 0 && w1 + w2 <= 1) m[y * w4 + x] = 1;
          }
      }
      return m;
    };
    const iou = (t) => { const m = meshMask(t); let a = 0, b = 0; for (let i = 0; i < m.length; i++) { if (m[i] && imgM[i]) a++; if (m[i] || imgM[i]) b++; } return a / b; };
    let best = iou(T);
    for (const step of [12, 6, 3]) {
      let improved = true;
      while (improved) {
        improved = false;
        for (const k of ['x0', 'x1', 'y0', 'y1']) for (const s of [-step, step]) {
          const t2 = { ...T, [k]: T[k] + s };
          const v = iou(t2);
          if (v > best + 1e-4) { best = v; T = t2; improved = true; }
        }
      }
    }
    box.iou = best;
  }
  const toImg = (x, y) => toImgT(T, x, y);

  // 1) mapa de profundidade frontal (rasterização na resolução da imagem)
  const W = ref.width, H = ref.height;
  const depth = new Float32Array(W * H).fill(-Infinity);
  const sp = new Float32Array(P.count * 2);
  for (let i = 0; i < P.count; i++) { const [a, b] = toImg(P.getX(i), P.getY(i)); sp[i * 2] = a; sp[i * 2 + 1] = b; }
  for (let t = 0; t < ix.length; t += 3) {
    const a = ix[t], b = ix[t + 1], c = ix[t + 2];
    const ax = sp[a * 2], ay = sp[a * 2 + 1], bx = sp[b * 2], by = sp[b * 2 + 1], cx = sp[c * 2], cy = sp[c * 2 + 1];
    const minX = Math.max(0, Math.floor(Math.min(ax, bx, cx))), maxX = Math.min(W - 1, Math.ceil(Math.max(ax, bx, cx)));
    const minY = Math.max(0, Math.floor(Math.min(ay, by, cy))), maxY = Math.min(H - 1, Math.ceil(Math.max(ay, by, cy)));
    const den = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
    if (Math.abs(den) < 1e-9) continue;
    const za = P.getZ(a), zb = P.getZ(b), zc = P.getZ(c);
    // só faces viradas para a câmera (as de costas são descartadas no render e não devem tapar nada)
    const e1x = P.getX(b) - P.getX(a), e1y = P.getY(b) - P.getY(a), e2x = P.getX(c) - P.getX(a), e2y = P.getY(c) - P.getY(a);
    if (e1x * e2y - e1y * e2x <= 0) continue;
    for (let y = minY; y <= maxY; y++) for (let x = minX; x <= maxX; x++) {
      const px = x + 0.5, py = y + 0.5;
      const w1 = ((by - cy) * (px - cx) + (cx - bx) * (py - cy)) / den;
      const w2 = ((cy - ay) * (px - cx) + (ax - cx) * (py - cy)) / den;
      const w3 = 1 - w1 - w2;
      if (w1 < -0.01 || w2 < -0.01 || w3 < -0.01) continue;
      const z = w1 * za + w2 * zb + w3 * zc;
      const k = y * W + x;
      if (z > depth[k]) depth[k] = z;
    }
  }
  const eps = (my1 - my0) * 0.012;
  const rd = ref.data;
  const sample = (x, y) => {
    const xi = Math.min(W - 2, Math.max(0, Math.floor(x))), yi = Math.min(H - 2, Math.max(0, Math.floor(y)));
    const fx = x - xi, fy = y - yi, o = [0, 0, 0];
    for (const [dx, dy, w] of [[0, 0, (1 - fx) * (1 - fy)], [1, 0, fx * (1 - fy)], [0, 1, (1 - fx) * fy], [1, 1, fx * fy]]) {
      const i = ((yi + dy) * W + xi + dx) * 4;
      o[0] += rd[i] * w; o[1] += rd[i + 1] * w; o[2] += rd[i + 2] * w;
    }
    return o;
  };
  const colorAt0 = (x, y) => { const [sx, sy] = toImg(x, y); return sample(sx - 0.5, sy - 0.5); };
  const fromImg0 = (px, py) => [mx0 + ((px - T.x0) / (T.x1 - T.x0)) * (mx1 - mx0), my1 - ((py - T.y0) / (T.y1 - T.y0)) * (my1 - my0)];
  const makeDebug = () => {
    const dbg = document.createElement('canvas'); dbg.width = W; dbg.height = H;
    const dctx = dbg.getContext('2d');
    dctx.putImageData(ref, 0, 0);
    const ov = dctx.getImageData(0, 0, W, H);
    for (let k = 0; k < W * H; k++) if (depth[k] > -Infinity) { ov.data[k * 4] = ov.data[k * 4] * 0.5 + 127; ov.data[k * 4 + 1] *= 0.5; ov.data[k * 4 + 2] *= 0.5; }
    dctx.putImageData(ov, 0, 0);
    return dbg;
  };
  if (!paint) {
    // MODO POR VÉRTICE: a imagem vira uma 2ª textura com UV própria (projeção frontal) e um peso
    // por vértice diz o quanto usar a imagem (visível de frente) vs. a textura do Trellis.
    // Sem bake → sem problema com UV sobreposta, e na resolução total da imagem.
    const uvRef = new Float32Array(P.count * 2), front = new Float32Array(P.count);
    const eps2 = (my1 - my0) * 0.02;
    for (let i = 0; i < P.count; i++) {
      const [sx, sy] = toImg(P.getX(i), P.getY(i));
      uvRef[i * 2] = sx / W; uvRef[i * 2 + 1] = sy / H;
      const di = Math.min(H - 1, Math.max(0, Math.round(sy - 0.5))) * W + Math.min(W - 1, Math.max(0, Math.round(sx - 0.5)));
      const vis = P.getZ(i) >= depth[di] - eps2 ? 1 : 0;
      front[i] = vis * smooth(minNz, fullNz, Math.abs(N.getZ(i))) * (box.mask[di] ? 1 : 0);
    }
    const visibleAt = (x,y,z,tolerance=(my1-my0)*.003) => {
      const [sx,sy]=toImg(x,y);
      const di=Math.min(H-1,Math.max(0,Math.floor(sy)))*W+Math.min(W-1,Math.max(0,Math.floor(sx)));
      return z>=depth[di]-tolerance;
    };
    return { uvRef, front, box, colorAt: colorAt0, fromImg: fromImg0, visibleAt, debug: makeDebug(), refCanvas: (() => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').putImageData(ref, 0, 0); return c; })() };
  }
  // MODO BAKE (alternativo): pinta a projeção dentro da textura do Trellis
  const out = document.createElement('canvas'); out.width = out.height = size;
  const octx = out.getContext('2d');
  octx.drawImage(baseImage, 0, 0, size, size);
  const od = octx.getImageData(0, 0, size, size);
  const d = od.data;
  // cobertura: quais texels pertencem a alguma ilha de UV (para a dilatação não invadir ilhas vizinhas)
  const covered = new Uint8Array(size * size);
  for (let t = 0; t < ix.length; t += 3) {
    const u = [ix[t], ix[t + 1], ix[t + 2]].map((k) => [UV.getX(k) * size, UV.getY(k) * size]);
    const [[ax, ay], [bx, by], [cx, cy]] = u;
    const den = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
    if (Math.abs(den) < 1e-12) continue;
    for (let y = Math.max(0, Math.floor(Math.min(ay, by, cy))); y <= Math.min(size - 1, Math.ceil(Math.max(ay, by, cy))); y++)
      for (let x = Math.max(0, Math.floor(Math.min(ax, bx, cx))); x <= Math.min(size - 1, Math.ceil(Math.max(ax, bx, cx))); x++) {
        const w1 = ((by - cy) * (x + 0.5 - cx) + (cx - bx) * (y + 0.5 - cy)) / den, w2 = ((cy - ay) * (x + 0.5 - cx) + (ax - cx) * (y + 0.5 - cy)) / den;
        if (w1 >= -0.001 && w2 >= -0.001 && w1 + w2 <= 1.001) covered[y * size + x] = 1;
      }
  }
  let painted = 0;
  // a UV do Trellis tem ilhas sobrepostas: em conflito, vence a superfície mais frontal
  const best = new Float32Array(size * size).fill(-1);
  const orig = new Uint8ClampedArray(d);
  for (let t = 0; t < ix.length; t += 3) {
    const v = [ix[t], ix[t + 1], ix[t + 2]];
    const u = v.map((k) => [UV.getX(k) * size, UV.getY(k) * size]);
    const nzAvg = Math.abs(N.getZ(v[0]) + N.getZ(v[1]) + N.getZ(v[2])) / 3; // abs: normais invertidas da malha (o teste de profundidade garante a frente)
    if (nzAvg < minNz - 0.1) continue;
    const [[ax, ay], [bx, by], [cx, cy]] = u;
    const den = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
    if (Math.abs(den) < 1e-12) continue;
    const pad = 4;
    const minX = Math.max(0, Math.floor(Math.min(ax, bx, cx)) - pad), maxX = Math.min(size - 1, Math.ceil(Math.max(ax, bx, cx)) + pad);
    const minY = Math.max(0, Math.floor(Math.min(ay, by, cy)) - pad), maxY = Math.min(size - 1, Math.ceil(Math.max(ay, by, cy)) + pad);
    const edgeTol = pad / Math.max(8, Math.sqrt(Math.abs(den)));
    for (let y = minY; y <= maxY; y++) for (let x = minX; x <= maxX; x++) {
      const px = x + 0.5, py = y + 0.5;
      let w1 = ((by - cy) * (px - cx) + (cx - bx) * (py - cy)) / den;
      let w2 = ((cy - ay) * (px - cx) + (ax - cx) * (py - cy)) / den;
      let w3 = 1 - w1 - w2;
      const inside = w1 >= -0.001 && w2 >= -0.001 && w3 >= -0.001;
      // fora do triângulo: só pinta se o texel não pertence a nenhuma ilha (dilatação da borda)
      if (!inside) {
        if (covered[y * size + x] || w1 < -edgeTol || w2 < -edgeTol || w3 < -edgeTol) continue;
        w1 = Math.max(0, w1); w2 = Math.max(0, w2); w3 = Math.max(0, w3);
        const s = w1 + w2 + w3; w1 /= s; w2 /= s; w3 /= s;
      }
      const X = w1 * P.getX(v[0]) + w2 * P.getX(v[1]) + w3 * P.getX(v[2]);
      const Y = w1 * P.getY(v[0]) + w2 * P.getY(v[1]) + w3 * P.getY(v[2]);
      const Z = w1 * P.getZ(v[0]) + w2 * P.getZ(v[1]) + w3 * P.getZ(v[2]);
      const nz = Math.abs(w1 * N.getZ(v[0]) + w2 * N.getZ(v[1]) + w3 * N.getZ(v[2]));
      const wgt = smooth(minNz, fullNz, nz);
      if (wgt <= 0) continue;
      const [sx, sy] = toImg(X, Y);
      const di = Math.min(H - 1, Math.max(0, Math.round(sy - 0.5))) * W + Math.min(W - 1, Math.max(0, Math.round(sx - 0.5)));
      if (Z < depth[di] - eps) continue; // escondido atrás de outra parte
      if (!box.mask[di]) continue;
      const col = sample(sx - 0.5, sy - 0.5);
      const o = (y * size + x) * 4;
      const pb = priorityBox;
      const inPrio = pb && sx > pb[0] && sx < pb[2] && sy > pb[1] && sy < pb[3] && Z > depth[di] - eps * 0.5;
      const score = nz + (inside ? 1 : 0) + (inPrio ? 4 : 0);
      if (score <= best[y * size + x]) continue;
      best[y * size + x] = score;
      d[o] = orig[o] * (1 - wgt) + col[0] * wgt;
      d[o + 1] = orig[o + 1] * (1 - wgt) + col[1] * wgt;
      d[o + 2] = orig[o + 2] * (1 - wgt) + col[2] * wgt;
      painted++;
    }
  }
  octx.putImageData(od, 0, 0);

  // imagem de conferência: silhueta da malha (vermelho) sobre a imagem de entrada
  const dbg = document.createElement('canvas'); dbg.width = W; dbg.height = H;
  const dctx = dbg.getContext('2d');
  dctx.putImageData(ref, 0, 0);
  const ov = dctx.getImageData(0, 0, W, H);
  for (let k = 0; k < W * H; k++) if (depth[k] > -Infinity) { ov.data[k * 4] = ov.data[k * 4] * 0.5 + 127; ov.data[k * 4 + 1] *= 0.5; ov.data[k * 4 + 2] *= 0.5; }
  dctx.putImageData(ov, 0, 0);
  // cor da referência num ponto 3D (para achar pele, cabelo etc.)
  const colorAt = (x, y) => { const [sx, sy] = toImg(x, y); return sample(sx - 0.5, sy - 0.5); };
  // inverso: pixel da imagem → (x, y) no espaço do personagem
  const fromImg = (px, py) => [mx0 + ((px - T.x0) / (T.x1 - T.x0)) * (mx1 - mx0), my1 - ((py - T.y0) / (T.y1 - T.y0)) * (my1 - my0)];
  return { canvas: out, debug: dbg, painted, box, colorAt, fromImg, _dbg: { depth, W, H, toImg, eps } };
}
