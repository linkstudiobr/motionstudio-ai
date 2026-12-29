"""Recorta a região da cabeça com grade de coordenadas (para marcar onde estão olhos/boca)."""
import sys
from PIL import Image, ImageDraw

src, cx, cy, half, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
im = Image.open(src).convert('RGB')
box = (cx - half, cy - half, cx + half, cy + half)
c = im.crop(box).resize((half * 4, half * 4), Image.NEAREST)
d = ImageDraw.Draw(c)
for v in range(0, half * 2 + 1, 10):
    col = (255, 0, 0) if v % 50 == 0 else (255, 180, 180)
    d.line([(v * 2, 0), (v * 2, half * 4)], fill=col, width=1)
    d.line([(0, v * 2), (half * 4, v * 2)], fill=col, width=1)
    if v % 50 == 0:
        d.text((v * 2 + 2, 2), str(box[0] + v), fill=(0, 0, 255))
        d.text((2, v * 2 + 2), str(box[1] + v), fill=(0, 0, 255))
c.save(out)
