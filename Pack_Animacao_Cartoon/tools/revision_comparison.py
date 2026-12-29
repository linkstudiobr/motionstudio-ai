"""Monta comparação com câmeras e tempos iguais; não altera os renders de origem."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
root=Path(__file__).resolve().parents[1]/'processo_de_criacao/V2_revisao_qualidade/02_comparacoes'
before=Image.open(root/'antes.png').convert('RGB')
after=Image.open(root/'depois.png').convert('RGB')
out=Image.new('RGB',(2520,610),'#f3dcc8');draw=ImageDraw.Draw(out)
font=ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf',25)
small=ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf',21)
for i,(title,col,row) in enumerate([('Kai: rosto e cabelo',2,4),('Beto: quadril ao sentar',3,2),('Lua: pernas separadas',1,1)]):
    x=i*840;draw.text((x+20,10),title,font=font,fill='#302035')
    for j,(im,label) in enumerate([(before,'Antes'),(after,'Depois')]):
        crop=im.crop((col*420,row*520,(col+1)*420,(row+1)*520))
        # Retira apenas o título da célula antiga, preservando o enquadramento do personagem.
        crop.paste('#f3dcc8',(0,0,420,36));out.paste(crop,(x+j*420,80))
        draw.text((x+j*420+20,51),label,font=small,fill='#302035')
out.save(root/'comparacao_principais_correcoes.png')
print(root/'comparacao_principais_correcoes.png')
