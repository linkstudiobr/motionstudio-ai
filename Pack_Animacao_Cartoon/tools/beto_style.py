"""Beto: teste de estilo simples, mãos arredondadas e uma expressão sorridente."""
import argparse,json,shutil
from pathlib import Path
import beto_local_ai as ai

PROC=ai.ROOT/'processo_de_criacao/Beto_estilo_simples'
ai.PROC=PROC
STYLE=Path(r'C:\Users\WILLIA~1\AppData\Local\Temp\codex-clipboard-66193679-2596-4208-a83d-fcbcffd6a791.png')
PROMPT='''Redesign ONLY the office man Beto from <image1> in the appealing simplified stylized 3D character art style of <image2>. Image1 is the character identity and outfit reference; image2 is ONLY the art style, rounded hand shape and expressive painted face reference. Keep Beto recognizable as a short stocky adult office man with a large broad round head, peach skin, black side-parted hair, blue sweater vest, white collared long sleeve shirt, navy tie, gray trousers, black shoes and a small brown messenger bag on a diagonal shoulder strap. Do not give him the reference child's hat, shorts, bandage, boots or clothes.
Use simple clean low-poly volumes with broad softly faceted surfaces and flat hand-painted colors, warm peach skin, warm dark brown thin contours, a few deliberately placed geometric highlights on the hair and clothes, slight paper paint texture. No realistic knit, pores or noisy photorealistic texture, no glossy toy plastic. Make both hands small simple rounded peach-colored polygonal balls, like the stylized hand in image2, with a narrower wrist and a compact blunt oval silhouette. Absolutely no separated fingers, no thumb lobes, no glove seams, no inflated rubber glove shapes. The rounded hands are an intentional coherent character design.
Give Beto ONE beautiful friendly amused smiling facial expression. The eyes are large painted cream-white rounded rectangular almond shapes, very dark warm brown pupils with a tiny cream catchlight, expressive dark brown upper eyelids and curved eyebrows. Both eyes look slightly to the viewer's left. The eyes must have visible white areas around the pupils, not black dot eyes. Add soft muted terracotta round cheek blush, a small modeled rounded peach nose, and a neat curved dark smiling mouth with expressive lifted corners. Keep the face clean, charming and readable like image2, age appropriate for an adult office man.
Single complete character only, exact front orthographic view, arms angled slightly down and away from the body in a symmetrical A pose, hands clearly separate from the hips and sleeves. Legs straight and feet separated by a clear gap. Both feet point forward. Full body fits inside the image including hands and shoes, centered, isolated on a pure warm white background. Gentle even diffuse light, no dramatic directional shadows, no floor shadow, no pedestal, no text, no panels, no turnaround sheet, no extra objects or characters. This should look like a polished low-poly game character with an illustrated expressive face.'''

def concept(seed=94101):
    g=ai.qwen_edit(ai.ROOT/'assets/v2_trellis/entrada/beto_tpose_a.png',PROMPT,seed,12)
    g['20']=ai.node('LoadImage',image=ai.ref_input(STYLE))
    g['5']['inputs']['images.image_2']=['20',0]
    g['8']['inputs']['filename_prefix']=f'Beto_estilo_simples/concept_{seed}'
    return g

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('mode',choices=['concept','trellis']);p.add_argument('--seed',type=int,default=94101);p.add_argument('--input');a=p.parse_args()
    if a.mode=='concept':
        (PROC/'01_referencias').mkdir(parents=True,exist_ok=True)
        shutil.copy2(STYLE,PROC/'01_referencias/estilo_enviado_pelo_usuario.png')
        ai.run(concept(a.seed),f'beto_concept_{a.seed}',PROC/'02_concepts')
    else:
        g=ai.trellis_static(Path(a.input),seed=a.seed)
        # Clean the generated shape without introducing new hands or face geometry.
        g['210']=ai.node('RemeshMesh',mesh=['92',0],resolution=768,sign_mode='udf',band=1.,project_back=.65,fix_poles=True,smooth_iters=2,drop_small_components=.00005,precluster_max_verts=20000000,**{'sign_mode.qef':False,'sign_mode.drop_inverted_components':True,'sign_mode.drop_enclosed_components':False})
        g['200']['inputs'].update(mesh=['210',0],target_face_count=100000)
        g['201']['inputs']['crease_angle']=180
        g['209']=ai.node('MeshSmoothNormals',mesh=['204',0],crease_angle=180)
        g['205']['inputs']['mesh']=['209',0]
        g['206']['inputs']['filename_prefix']=f'Beto_estilo_simples/beto_sorrindo_{a.seed}'
        g['208']['inputs']['filename_prefix']=f'Beto_estilo_simples/forma_{a.seed}'
        ai.run(g,f'trellis_beto_simples_{a.seed}',PROC/f'04_modelos/seed_{a.seed}')
