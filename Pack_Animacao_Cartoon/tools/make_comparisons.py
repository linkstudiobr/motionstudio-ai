"""Monta imagens comparativas V1 x V2 (cenas, rostos, folhas) em processo_de_criacao/COMPARACAO_V1_vs_V2."""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(ROOT, 'processo_de_criacao')
V1, V2, OUT = os.path.join(P, 'V1_procedural_sem_IA_3D'), os.path.join(P, 'V2_trellis'), os.path.join(P, 'COMPARACAO_V1_vs_V2')
os.makedirs(OUT, exist_ok=True)
try:
    FONT = ImageFont.truetype('segoeuib.ttf', 40)
except OSError:
    FONT = ImageFont.load_default()


def label(im, text):
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([20, 20, 40 + len(text) * 22, 82], 14, fill=(29, 23, 36))
    d.text((34, 26), text, font=FONT, fill=(255, 156, 107))
    return im


def stack(a, b, out, horizontal=False):
    A, B = Image.open(a).convert('RGB'), Image.open(b).convert('RGB')
    if horizontal:
        B = B.resize((int(B.width * A.height / B.height), A.height))
        o = Image.new('RGB', (A.width + B.width, A.height))
        o.paste(label(A, 'V1 - procedural'), (0, 0)); o.paste(label(B, 'V2 - Trellis 2'), (A.width, 0))
    else:
        B = B.resize((A.width, int(B.height * A.width / B.width)))
        o = Image.new('RGB', (A.width, A.height + B.height))
        o.paste(label(A, 'V1 - procedural'), (0, 0)); o.paste(label(B, 'V2 - Trellis 2'), (0, A.height))
    o.save(os.path.join(OUT, out))
    print('ok', out)


for sc in ['cena_estrada_por_do_sol', 'cena_cidade_elenco', 'cena_tempestade_beto']:
    stack(os.path.join(V1, '06_cenas_finais', sc + '.png'), os.path.join(V2, '06_cenas_finais', sc + '.png'), f'{sc}_v1_x_v2.png')
for c in ['rafa', 'lua', 'beto', 'cida', 'kai']:
    stack(os.path.join(V1, '02_expressoes', f'expressoes_3d_{c}.png'), os.path.join(V2, '02_expressoes', f'expressoes_3d_{c}.png'), f'expressoes_{c}_v1_x_v2.png')
    stack(os.path.join(V1, '04_modelos_turnaround', f'turnaround_{c}.png'), os.path.join(V2, '04_modelos_turnaround', f'turnaround_{c}.png'), f'turnaround_{c}_v1_x_v2.png')
