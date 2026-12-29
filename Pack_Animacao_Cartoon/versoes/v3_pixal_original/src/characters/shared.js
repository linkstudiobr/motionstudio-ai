// Helpers para "pintar" roupas nas texturas (linhas de tinta, bolsos, punhos, botões...).
// Convenção: canvas topo = topo da peça; x = w*0.5 é a frente (centro), x=0/w é as costas.
export const P = {
  fill(ctx, w, h, c) { ctx.fillStyle = c; ctx.fillRect(0, 0, w, h); },
  line(ctx, pts, { color = '#2a1a22', width = 3, close = false } = {}) {
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    if (close) ctx.closePath();
    ctx.stroke();
  },
  poly(ctx, pts, fill, stroke = null, width = 3) {
    ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
    ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.stroke(); }
  },
  band(ctx, w, y0, y1, color, ink = null, ribs = 0) {
    ctx.fillStyle = color; ctx.fillRect(0, y0, w, y1 - y0);
    if (ink) { P.line(ctx, [[0, y0], [w, y0]], { color: ink, width: 2.5 }); }
    if (ribs) {
      ctx.globalAlpha = 0.25;
      for (let x = 0; x < w; x += w / ribs) P.line(ctx, [[x, y0 + 3], [x, y1 - 3]], { color: ink || '#000', width: 1.5 });
      ctx.globalAlpha = 1;
    }
  },
  dot(ctx, x, y, r, c, ink) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill();
    if (ink) { ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.stroke(); }
  },
  // sombreamento pintado (dobra/sombra suave) — dá a cara de ilustração
  wash(ctx, x, y, rx, ry, color, alpha = 0.18) {
    ctx.globalAlpha = alpha; ctx.fillStyle = color;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  },
};

/** converte altura do mundo (m) para linha do canvas numa peça feita com loft */
export function loftRow(keys, h, { capTop = true, capBottom = true, capDepth = 0.35 } = {}) {
  const k0 = keys[0], k1 = keys[keys.length - 1];
  const yb = k0.y - (capBottom ? Math.min(k0.rx, k0.rz) * capDepth : 0);
  const yt = k1.y + (capTop ? Math.min(k1.rx, k1.rz) * capDepth : 0);
  return (y) => ((yt - y) / (yt - yb)) * h;
}
