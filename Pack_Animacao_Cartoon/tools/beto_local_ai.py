"""Workflows reproduzíveis da regeneração estática de Beto via ComfyUI local."""
import argparse, json, os, shutil, time, urllib.request, urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COMFY = Path(r'C:\Users\WillianIA\Documents\1. IA Local\ComfyUI_windows_portable\ComfyUI')
PROC = ROOT / 'processo_de_criacao/Beto_regeneracao_IA'
HOST = 'http://127.0.0.1:8188'

def api(path, data=None):
    req = urllib.request.Request(HOST+path, data=None if data is None else json.dumps(data).encode(), headers={'Content-Type':'application/json'})
    try:
        return json.load(urllib.request.urlopen(req, timeout=60))
    except urllib.error.HTTPError as e:
        raise RuntimeError(e.read().decode()) from e

def node(t, **inputs):
    return {'class_type':t,'inputs':inputs}

def ref_input(path):
    path=Path(path)
    dest=COMFY/'input/beto_regeneracao'/path.name
    dest.parent.mkdir(parents=True,exist_ok=True)
    if path.resolve()!=dest.resolve(): shutil.copy2(path,dest)
    return 'beto_regeneracao/'+path.name

def qwen_edit(path, prompt, seed=93051, steps=12):
    return {
      '1':node('UNETLoader',unet_name=r'qwen image\qwen_image_2.1_turbo_int8_convrot.safetensors',weight_dtype='default'),
      '2':node('CLIPLoader',clip_name=r'qwen image\qwen3vl_8b_int8_convrot.safetensors',type='qwen_image',device='default'),
      '3':node('VAELoader',vae_name='qwen_image_2.1_vae_bf16.safetensors'),
      '4':node('LoadImage',image=ref_input(path)),
      '5':node('TextEncodeQwenImage21',clip=['2',0],vae=['3',0],prompt=prompt,negative_prompt='',resolution=1024,**{'images.image_1':['4',0]}),
      '6':node('KSampler',model=['1',0],positive=['5',0],negative=['5',1],latent_image=['5',2],seed=seed,steps=steps,cfg=1.0,sampler_name='euler',scheduler='simple',denoise=1.0),
      '7':node('VAEDecode',samples=['6',0],vae=['3',0]),
      '8':node('SaveImage',images=['7',0],filename_prefix=f'Beto_regeneracao/referencia_{seed}'),
    }

FRONT = '''Edit the same stylized 3D cartoon office man in <image1> for an animation-ready character reference. Keep his exact recognizable silhouette, age, large round head, short stocky chubby proportions, black side-parted hair, small round nose and ears, blue knitted sweater vest, white long-sleeve collared shirt, navy tie, charcoal gray trousers, black leather shoes and brown crossbody messenger bag. Change the following: completely blank smooth face with NO eyes, NO eyebrows and NO mouth, but KEEP the modeled nose and ears. Arms extended horizontally in a symmetrical T pose, wrists straight. Rotate BOTH hands so their palms face the camera: show all five anatomically readable fingers on each hand, four slender tapered fingers with gently rounded tips and slightly different lengths, a compact flat palm and a slim wrist, thumb clearly separated below. Fingers softly spread with clear gaps, relaxed natural proportions, not inflated gloves or sausages. Keep hands small and proportionate to the arms, no giant hands. Legs straight with a clear open gap from crotch to ankles, feet apart. Clean collar, continuous neck surface. One single complete character, centered front view, orthographic camera, full body including both hands and both shoes, isolated plain light gray background. Neutral diffuse even studio lighting, matte clean base colors, very subtle fine knit detail, no dramatic shadows, no outlines, no text, no additional characters or views.'''

def run(graph, name, out_dir):
    wf=PROC/'03_workflows';wf.mkdir(parents=True,exist_ok=True)
    (wf/(name+'_api.json')).write_text(json.dumps(graph,ensure_ascii=False,indent=2),encoding='utf8')
    r=api('/prompt',{'prompt':graph,'client_id':'beto-regeneracao'});pid=r['prompt_id']
    (wf/(name+'_job.json')).write_text(json.dumps(r,indent=2),encoding='utf8')
    print('QUEUED',name,pid,flush=True);start=time.time()
    while True:
        h=api('/history/'+pid).get(pid,{})
        if h.get('status',{}).get('completed') or h.get('status',{}).get('status_str')=='error':break
        time.sleep(4)
    (wf/(name+'_history.json')).write_text(json.dumps(h,ensure_ascii=False,indent=2),encoding='utf8')
    print('FINISHED',h.get('status',{}).get('status_str'),round(time.time()-start),'s',flush=True)
    if h.get('status',{}).get('status_str')=='error':
        print(json.dumps(h['status'],ensure_ascii=False),flush=True);return None
    out=Path(out_dir);out.mkdir(parents=True,exist_ok=True)
    image_count=sum(len(output.get('images',[])) for output in h.get('outputs',{}).values())
    for nid,output in h.get('outputs',{}).items():
        for item in output.get('images',[]):
            query=urllib.parse.urlencode({k:item[k] for k in ('filename','subfolder','type')})
            dest=out/((name+'.png') if image_count==1 else item['filename'])
            urllib.request.urlretrieve(HOST+'/view?'+query,dest)
            print('SAVED',dest,flush=True)
    # Model output paths are explicitly returned by the Comfy 3D save nodes.
    copied=set()
    def copy_models(value):
        if isinstance(value,dict):
            if value.get('filename','').lower().endswith(('.glb','.obj')):
                source=COMFY/('temp' if value.get('type')=='temp' else 'output')/value.get('subfolder','')/value['filename']
                if source.exists() and str(source) not in copied:
                    shutil.copy2(source,out/source.name);copied.add(str(source));print('MODEL',out/source.name,flush=True)
            for v in value.values():copy_models(v)
        elif isinstance(value,list):
            for v in value:copy_models(v)
    copy_models(h.get('outputs',{}))
    return h

def trellis_static(path, seed=115, res=1024):
    """Native 1024 pass with 64³ structure; avoid smoothing/quad conversion of fingers."""
    old=json.loads((ROOT/'assets/v2_trellis/trellis_workflow_api.json').read_text(encoding='utf8'))
    keep=['3','15','40','87','91','92','93','98','108','117','118','119','125','126','199','279','299','312','325']
    g={k:old[k] for k in keep}
    g['40']['inputs']['unet_name']=r'3D\trellis_2_int8_convrot.safetensors'
    g['4']=node('LoadImage',image=ref_input(path))
    g['325']['inputs']['image']=['4',0]
    g['312']['inputs'].update(images=['4',0],masks=['325',1],pad_factor=1.0)
    g['299']['inputs']['image']=['312',0]
    g['3']['inputs'].update(seed=seed,steps=24)
    g['119']['inputs']['resolution']='64'
    g['23']=node('KSampler',model=['126',0],positive=['91',0],negative=['91',1],latent_image=['91',2],seed=seed,steps=32,cfg=7.5,sampler_name='euler',scheduler='normal',denoise=1.0)
    g['98']['inputs'].update(positive=['91',0],negative=['91',1])
    g['12']=node('KSampler',model=['40',0],positive=['98',0],negative=['98',1],latent_image=['98',2],seed=seed,steps=24,cfg=1.0,sampler_name='euler',scheduler='normal',denoise=1.0)
    g['200']=node('DecimateMesh',mesh=['92',0],target_face_count=250000,placement_mode='midpoint')
    g['201']=node('MeshSmoothNormals',mesh=['200',0],crease_angle=65)
    g['202']=node('UnwrapMesh',mesh=['201',0],segmenter='pec',resolution=4096,padding=8,weld_distance=0.0002)
    g['203']=node('BakeTextureFromVoxel',mesh=['202',0],voxel_colors=['93',0],reference_mesh=['92',0],texture_size=4096)
    g['204']=node('ApplyTextureToMesh',mesh=['202',0],base_color=['203',0],metallic=['203',1],roughness=['203',2])
    g['205']=node('MeshToFile3D',mesh=['204',0])
    g['206']=node('Save3DAdvanced',model_3d=['205',0],filename_prefix=f'Beto_regeneracao/trellis_static_{seed}',viewport_state={},width=1024,height=1024)
    g['207']=node('MeshToFile3D',mesh=['201',0])
    g['208']=node('Save3DAdvanced',model_3d=['207',0],filename_prefix=f'Beto_regeneracao/forma_{seed}',viewport_state={},width=1024,height=1024)
    return g

def ultratex(mesh, reference, seed=715, resolution=1024, views=10):
    """Installed UltraTex recipe: six canonical views plus four reprojected views."""
    g={
      '1':node('LoadImage',image=ref_input(reference)),
      '2':node('LoadBackgroundRemovalModel',bg_removal_name='birefnet.safetensors'),
      '3':node('RemoveBackground',bg_removal_model=['2',0],image=['1',0]),
      '4':node('UltraTexPrep',reference_image=['1',0],reference_mask=['3',0],mesh_path=str(Path(mesh).resolve()),render_size=4096,atlas_size=4096,uv_mode='keep_existing',reference_alignment='fit_front_silhouette',mask_meaning='foreground'),
      '5':node('UnetLoaderGGUF',unet_name='flux-2-klein-base-9b-Q8_0.gguf'),
      '6':node('CLIPLoader',clip_name='qwen_3_8b_fp8mixed.safetensors',type='flux2',device='default'),
      '7':node('VAELoader',vae_name='flux2-vae.safetensors'),
      '8':node('UltraTexForegroundDecoder',vae=['7',0],decoder_name='ultratex_flux2_decoder.pt'),
      '9':node('UltraTexTextEncode',clip=['6',0],text=''),
      '10':node('UltraTexLoraLoader',model=['5',0],lora_name='ultratex_flux2.safetensors',strength=1.0),
      '11':node('UltraTexLoraLoader',model=['5',0],lora_name='ultratex_flux2_mr.safetensors',strength=1.0),
    }
    common=dict(vae=['8',0],positive=['9',0],prep=['4',0],resolution=resolution,steps=25,seed=seed,guidance=4.0,drop_background_tokens=True,memory_factor=0.0,attention='ultratex_sparse',sparse_topk=.2,token_chunk=4096,denoise=1.0)
    g['12']=node('UltraTexSampler',model=['10',0],**common)
    g['13']=node('UltraTexSampler',model=['11',0],**{**common,'resolution':1024})
    bake=dict(prep=['4',0],albedo_views=['12',0],metallic_roughness_views=['13',0],texture_size=4096,filename_prefix=f'Beto_regeneracao/ultratex_{views}v_{seed}',view_weight_power=4.0,best_view_mix=.5,edge_feather_px=6.0,fusion='two_band',detail_sharpness=32.0,exposure_match=True,hole_fill='mesh',views_2_weight=.6)
    if views==10:
        g['14']=node('UltraTexRotateRig',prep=['4',0],azimuth=45.0,elevation=0.0,elevation_mode='per view')
        g['15']=node('UltraTexRenderViews',prep=['14',0],source_prep=['4',0],source_views=['12',0],resolution=resolution,keep_above=.75,keep_feather=.1)
        g['16']=node('UltraTexSampler',model=['10',0],**{**common,'prep':['14',0],'denoise':.6,'init_views':['15',0],'keep_mask':['15',1]})
        bake.update(prep_2=['14',0],albedo_views_2=['16',0],views_2_use='no top/bottom')
    g['20']=node('UltraTexBake',**bake)
    for k,key,source in [('21','albedo',['12',2]),('22','material',['13',2]),('23','preview',['20',2]),('24','atlas',['20',1])]:
        g[k]=node('SaveImage',images=source,filename_prefix=f'Beto_regeneracao/ultratex_{seed}_{key}')
    return g

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('mode',choices=['front','json']);p.add_argument('--seed',type=int,default=93051);p.add_argument('--input');p.add_argument('--name');a=p.parse_args()
    if a.mode=='front':
        g=qwen_edit(a.input or ROOT/'assets/v2_trellis/entrada/beto_entrada_limpa.png',FRONT,a.seed)
        run(g,a.name or f'beto_frente_{a.seed}',PROC/'02_referencias')
    else:run(json.loads(Path(a.input).read_text(encoding='utf8')),a.name,PROC/'02_referencias')
