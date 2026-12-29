"""Beto com cores sólidas: referência local, Trellis estático e registro reproduzível."""
import argparse
from pathlib import Path
import beto_local_ai as ai

PROC=ai.ROOT/'processo_de_criacao/Beto_cores_solidas'
ai.PROC=PROC
PROMPT='''Use the EXACT same character, pose, framing and proportions as <image1>. Prepare a flat base-color reference for 3D reconstruction, as if viewing an unlit material ID pass. One single full-body adult cartoon office man Beto, black side-parted hair, a large round peach head, blue sleeveless sweater vest over a warm ivory-white collared shirt, dark navy tie, medium gray trousers, black shoes and brown leather crossbody messenger bag. Small compact rounded hands with no fingers. Keep the arms stretched sideways and the legs and feet clearly separate. Keep the same collar, bag, strap, hair silhouette and body design.
Replace ALL painterly textures and lighting with perfectly smooth SOLID flat colors. Each garment and material is filled with ONE completely uniform color, identical at every point across its surface. Hair solid dark warm brown-black. Skin solid warm peach. Vest solid medium blue. Shirt solid warm ivory. Tie solid navy. Trousers solid medium gray. Shoes solid charcoal black. Bag and strap solid medium brown. Absolutely NO shading, NO shadows, NO ambient occlusion, NO gradients, NO reflections, NO highlights, NO specular light, NO texture grain, NO knit stitches, NO fine fabric, NO mottling, NO outlines and NO painted fold lines. The silhouette and material boundaries alone define the form. No black lines or border strokes. Treat this as an albedo-only render, not a shaded beauty render.
The face is entirely blank smooth peach: NO eyes, NO eyebrows, NO mouth, NO cheek blush and NO darker colored nose circle or patch. Keep the ears. A small round button nose, if modeled, has exactly the same flat peach color as the face and no painted shadow or outline. The final nose will be actual 3D geometry. Do not put any facial expression in this image. No text, no panels, no props, no pedestal, no floor shadow. Exact front orthographic view on a pure white background, character completely visible including both hands and shoes. Preserve the identity and silhouette of image1.'''

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('mode',choices=['reference','trellis']);p.add_argument('--seed',type=int,default=95201);p.add_argument('--input');a=p.parse_args()
    if a.mode=='reference':
        src=ai.ROOT/'processo_de_criacao/Beto_estilo_simples/02_concepts/beto_base_sem_rosto_94102.png'
        g=ai.qwen_edit(src,PROMPT,a.seed,12);g['8']['inputs']['filename_prefix']=f'Beto_cores_solidas/albedo_{a.seed}'
        ai.run(g,f'beto_referencia_lisa_{a.seed}',PROC/'02_referencias')
    else:
        g=ai.trellis_static(Path(a.input),seed=a.seed)
        g['210']=ai.node('RemeshMesh',mesh=['92',0],resolution=768,sign_mode='udf',band=1.,project_back=.65,fix_poles=True,smooth_iters=2,drop_small_components=.00005,precluster_max_verts=20000000,**{'sign_mode.qef':False,'sign_mode.drop_inverted_components':True,'sign_mode.drop_enclosed_components':False})
        g['200']['inputs'].update(mesh=['210',0],target_face_count=100000)
        g['201']['inputs']['crease_angle']=180
        g['209']=ai.node('MeshSmoothNormals',mesh=['204',0],crease_angle=180)
        g['205']['inputs']['mesh']=['209',0]
        g['206']['inputs']['filename_prefix']=f'Beto_cores_solidas/beto_{a.seed}'
        g['208']['inputs']['filename_prefix']=f'Beto_cores_solidas/forma_{a.seed}'
        ai.run(g,f'trellis_beto_liso_{a.seed}',PROC/f'04_modelos/seed_{a.seed}')
