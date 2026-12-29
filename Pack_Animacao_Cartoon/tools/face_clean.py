"""Apaga olhos, sobrancelhas e boca das imagens de entrada do Trellis (mantém nariz, bigode, óculos).
Assim o modelo 3D sai com o rosto "liso" e o rosto animado (atlas de expressões) entra por cima.
Gera também um antes/depois para a pasta de processo.
"""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IN = os.path.join(ROOT, 'assets', 'v2_trellis', 'entrada')
PROC = os.path.join(ROOT, 'processo_de_criacao', 'V2_trellis', '01_entrada_tpose_rosto_limpo')

# (cx, cy, rx, ry) em pixels da imagem 1024 — marcados a partir de recortes com grade
FEATURES = {
    'rafa_tpose_a': [(492, 115, 20, 8), (536, 115, 20, 8), (493, 135, 8, 10), (531, 135, 8, 10), (515, 184, 14, 5)],
    'lua_tpose_a': [(485, 137, 15, 6), (538, 137, 15, 6), (487, 155, 7, 9), (537, 155, 7, 9), (511, 185, 14, 5)],
    'beto_tpose_a': [(472, 235, 18, 9), (550, 235, 18, 9), (474, 275, 13, 18), (549, 275, 13, 18), (511, 312, 25, 9)],
    'cida_tpose_a': [(478, 177, 15, 6), (545, 177, 15, 6), (477, 220, 8, 12), (547, 220, 8, 12), (513, 260, 17, 6)],
    'kai_tpose_a': [(517, 163, 14, 4)],
}

try:
    import cv2
except ImportError:
    cv2 = None


def clean(name, feats):
    im = Image.open(os.path.join(IN, name + '.png')).convert('RGB')
    mask = Image.new('L', im.size, 0)
    d = ImageDraw.Draw(mask)
    for k, (cx, cy, rx, ry) in enumerate(feats):
        # sobrancelhas (2 primeiras, exceto Kai) ficam coladas no cabelo → máscara mais justa
        sc, pad = ((1.15, 1) if k < 2 and name in ('rafa_tpose_a', 'lua_tpose_a') else (1.5, 4))
        rx2, ry2 = rx * sc + pad, ry * sc + pad
        d.ellipse([cx - rx2, cy - ry2, cx + rx2, cy + ry2], fill=255)
    if cv2 is not None:
        arr = cv2.cvtColor(np.array(im), cv2.COLOR_RGB2BGR)
        res = cv2.inpaint(arr, np.array(mask), 5, cv2.INPAINT_TELEA)
        out = Image.fromarray(cv2.cvtColor(res, cv2.COLOR_BGR2RGB))
    else:
        out = im.copy()
        for _ in range(40):  # difusão simples
            blur = out.filter(ImageFilter.GaussianBlur(4))
            out = Image.composite(blur, im, mask)
            im = out
    # suaviza a área preenchida para ficar igual à pele ao redor
    soft = out.filter(ImageFilter.GaussianBlur(2.5))
    feather = mask.filter(ImageFilter.GaussianBlur(3))
    out = Image.composite(soft, out, feather)
    dst = os.path.join(IN, name.replace('_tpose_a', '') + '_entrada_limpa.png')
    out.save(dst)
    return Image.open(os.path.join(IN, name + '.png')).convert('RGB'), out


os.makedirs(PROC, exist_ok=True)
pairs = []
for n, f in FEATURES.items():
    before, after = clean(n, f)
    pairs.append((n.split('_')[0], before, after))
    sbs = Image.new('RGB', (2048, 1024))
    sbs.paste(before, (0, 0)); sbs.paste(after, (1024, 0))
    sbs.save(os.path.join(PROC, f"{n.split('_')[0]}_antes_depois.png"))
    after.save(os.path.join(PROC, f"{n.split('_')[0]}_entrada_limpa.png"))
# folha de rostos (zoom) antes/depois
sheet = Image.new('RGB', (5 * 300, 600), 'white')
centers = {'rafa': (512, 150), 'lua': (512, 160), 'beto': (512, 270), 'cida': (512, 215), 'kai': (512, 140)}
for i, (cid, b, a) in enumerate(pairs):
    cx, cy = centers[cid]
    box = (cx - 75, cy - 75, cx + 75, cy + 75)
    sheet.paste(b.crop(box).resize((300, 300)), (i * 300, 0))
    sheet.paste(a.crop(box).resize((300, 300)), (i * 300, 300))
sheet.save(os.path.join(PROC, 'rostos_antes_depois.png'))
print('cv2' if cv2 else 'pil', 'ok')
