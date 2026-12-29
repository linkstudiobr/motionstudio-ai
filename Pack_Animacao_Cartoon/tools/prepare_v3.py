"""Rig V3: mede os GLBs Pixal e grava pesos sem alterar atributos ou imagens.
Executar com Python + numpy. Fontes são somente leitura.
"""
import json, hashlib, struct,io,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
import numpy as np
from PIL import Image
from inspect_trellis import load_glb, ROOT

OUT=ROOT/'assets/v3_pixal/rig'
OUT.mkdir(parents=True,exist_ok=True)
NAMES=['Root','Hips','Spine','Chest','Neck','Head','HeadTop','Shoulder_L','UpperArm_L','LowerArm_L','Hand_L','Shoulder_R','UpperArm_R','LowerArm_R','Hand_R','UpperLeg_L','LowerLeg_L','Foot_L','Toe_L','UpperLeg_R','LowerLeg_R','Foot_R','Toe_R']
# Frações da altura: marcos conferidos nas vistas frontais/laterais dos originais.
PROFILES={
 'rafa':dict(H=1.85,hip=.505,knee=.282,ankle=.060,crotch=.445,chest=.702,neck=.775,head=.803,shoulderX=.118,elbowX=.264,wristX=.402,hand=.073,face=dict(eyeY=.874,mouthY=.819,browY=.894,width=.220)),
 'lua':dict(H=1.76,hip=.503,knee=.282,ankle=.077,crotch=.450,chest=.732,neck=.792,head=.817,shoulderX=.100,elbowX=.256,wristX=.402,hand=.073,face=dict(eyeY=.893,mouthY=.855,browY=.909,width=.174)),
 'beto':dict(H=1.48,hip=.341,knee=.196,ankle=.064,crotch=.271,chest=.580,neck=.666,head=.696,shoulderX=.167,elbowX=.318,wristX=.479,hand=.067,face=dict(eyeY=.837,mouthY=.755,browY=.864,width=.320)),
 'cida':dict(H=1.58,hip=.432,knee=.245,ankle=.064,crotch=.286,chest=.621,neck=.690,head=.713,shoulderX=.143,elbowX=.265,wristX=.392,hand=.063,face=dict(eyeY=.812,mouthY=.746,browY=.835,width=.255)),
 'kai':dict(H=1.98,hip=.489,knee=.278,ankle=.054,crotch=.415,chest=.726,neck=.795,head=.825,shoulderX=.087,elbowX=.255,wristX=.402,hand=.071,face=dict(eyeY=.885,mouthY=.858,browY=.901,width=.155)),
}
def smooth(a,b,x):
 t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def center(points):
 return (np.quantile(points,.01,axis=0)+np.quantile(points,.99,axis=0))/2

report={}
for cid,q in PROFILES.items():
 src=ROOT/f'assets/Modelos refeitos no Pixal/{cid.title()}.glb'
 doc,a,ix=load_glb(src); raw=a['POSITION'];lo=raw.min(0);hi=raw.max(0);rh=float(hi[1]-lo[1])
 origin=np.array([(lo[0]+hi[0])/2,lo[1],(lo[2]+hi[2])/2]);p=(raw-origin)/rh
 x,y,z=p.T; ax=np.abs(x);n=len(p)
 data=src.read_bytes();jl=struct.unpack_from('<I',data,12)[0];binary=data[28+jl:];bv=doc['bufferViews'][doc['images'][0]['bufferView']]
 img=np.asarray(Image.open(io.BytesIO(binary[bv.get('byteOffset',0):bv.get('byteOffset',0)+bv['byteLength']])).convert('RGB'))
 uv=a['TEXCOORD_0'];rgb=img[np.clip((uv[:,1]*img.shape[0]).astype(int),0,img.shape[0]-1),np.clip((uv[:,0]*img.shape[1]).astype(int),0,img.shape[1]-1)].astype(float)
 skin=(rgb[:,0]>70)&(rgb[:,0]>rgb[:,1]*1.10)&(rgb[:,0]>rgb[:,2]*1.12)&(rgb[:,1]>rgb[:,2]*1.01)
 (OUT/f'{cid}.faceSkin.bin').write_bytes(skin.astype('u1').tobytes())
 # Registro de pontes originais entre as pernas: apenas triângulos na costura
 # central abaixo da virilha podem ser separados na cópia preparada para skin.
 tris=p[ix];cross=(tris[:,:,0].min(1)<-.00001)&(tris[:,:,0].max(1)>.00001)&(tris[:,:,1].max(1)<q['crotch']-.015)
 print(cid,'central bridges',int(cross.sum()),'bbox',np.round([tris[cross].min((0,1)),tris[cross].max((0,1))],4).tolist() if cross.any() else [])
 keep=~cross if cid=='lua' else np.ones(len(ix),bool)
 (OUT/f'{cid}.triangles.bin').write_bytes(ix[keep].astype('<u4').ravel().tobytes())
 q['preparedTriangles']=int(keep.sum());q['separatedCentralBridgeTriangles']=int((~keep).sum())
 J={'Root':[0,0,0]}
 core=lambda yy: center(p[(np.abs(y-yy)<.01)&(ax<q['shoulderX']*.6)])[2]
 hipz=float(core(q['hip']));chestz=float(core(q['chest']))
 J.update(Hips=[0,q['hip'],hipz],Spine=[0,q['hip']+(q['chest']-q['hip'])*.46,(hipz+chestz)/2],Chest=[0,q['chest'],chestz],Neck=[0,q['neck'],float(core(q['neck']))],Head=[0,q['head'],float(core(q['head']))],HeadTop=[0,1,0])
 for side,sgn in [('L',1),('R',-1)]:
  for name,xx in [('UpperArm',q['shoulderX']),('LowerArm',q['elbowX']),('Hand',q['wristX'])]:
   sl=p[(np.abs(x-sgn*xx)<.006)&(np.abs(y-(q['chest']+.015))<.11)]
   c=center(sl);J[name+'_'+side]=[sgn*xx,float(c[1]),float(c[2])]
  sh=J['UpperArm_'+side];el=J['LowerArm_'+side]
  # O corte no ombro inclui a axila/torso; o eixo da manga é dado pelo braço externo.
  sh[1]=el[1]-.003;sh[2]=el[2]
  J['Shoulder_'+side]=[sgn*q['shoulderX']*.32,sh[1],sh[2]]
  legsl=p[(np.abs(y-q['knee'])<.006)&(x*sgn>.007)&(ax<.17)]
  c=center(legsl);lx=float(c[0]);kz=float(c[2])
  asl=p[(np.abs(y-(q['ankle']+.025))<.006)&(x*sgn>.007)&(ax<.17)]
  ac=center(asl)
  thighsl=p[(np.abs(y-(q['hip']-.025))<.007)&(np.abs(x-lx)<.026)]
  thighz=float(center(thighsl)[2])
  J['UpperLeg_'+side]=[lx,q['hip'],thighz]
  J['LowerLeg_'+side]=[lx,q['knee'],kz]
  J['Foot_'+side]=[float(ac[0]),q['ankle'],float(ac[2])]
  J['Toe_'+side]=[float(ac[0]),q['ankle']*.36,float(ac[2])+.055]
 q['joints']=J;q['sourceSHA256']=hashlib.sha256(src.read_bytes()).hexdigest();q['originRaw']=origin.tolist();q['heightRaw']=rh
 q['legX']=abs(J['LowerLeg_L'][0]-J['LowerLeg_R'][0])/2
 W=np.zeros((n,len(NAMES)),np.float32)
 def add(name,v):W[:,NAMES.index(name)]+=v
 # Tronco contínuo, com cabeça rígida (orelhas/cabelo preservados).
 spine=smooth(q['hip']+.025,(q['hip']+q['chest'])*.5,y)
 chest=smooth((q['hip']+q['chest'])*.5,q['chest'],y)
 neck=smooth(q['neck']-.025,q['neck']+.005,y)
 head=smooth(q['head']-.020,q['head']+.004,y)
 add('Hips',(1-spine)*(1-neck));add('Spine',spine*(1-chest)*(1-neck));add('Chest',spine*chest*(1-neck));add('Neck',neck*(1-head));add('Head',head*neck)
 # Braços: juntas medidas no interior de cada manga, não na borda da silhueta.
 for side,sgn in [('L',1),('R',-1)]:
  sh,el,wr=[np.array(J[k+'_'+side]) for k in ['UpperArm','LowerArm','Hand']]
  sy=np.interp(ax,[sh[0]*sgn,el[0]*sgn,wr[0]*sgn],[sh[1],el[1],wr[1]])
  outer=smooth(q['shoulderX']+.012,q['shoulderX']+.055,ax)
  region=(x*sgn>0)*np.maximum(outer,smooth(.105,.040,np.abs(y-sy)))*smooth(q['head']+.004,q['head']-.020,y)
  arm=smooth(q['shoulderX']-.020,q['shoulderX']+.040,ax)*region
  W*=1-arm[:,None]
  elbow=smooth(q['elbowX']-.028,q['elbowX']+.028,ax);wrist=smooth(q['wristX']-.014,q['wristX']+.010,ax)
  add('UpperArm_'+side,arm*(1-elbow));add('LowerArm_'+side,arm*elbow*(1-wrist));add('Hand_'+side,arm*elbow*wrist)
 # Pernas separadas: nenhum peso da perna contrária abaixo da virilha.
 leg=smooth(q['hip']+.035,q['hip']-.046,y)
 # Bolsa de Beto: painel rígido preso ao quadril. Identificação espacial + cor original.
 if cid=='beto':
  bag=smooth(.115,.160,-x)*smooth(.490,.440,y)*smooth(.220,.240,y)
  leg*=1-bag;W*=1-bag[:,None];add('Hips',bag)
 W*=1-leg[:,None]
 knee=smooth(q['knee']+.030,q['knee']-.030,y);ankle=smooth(q['ankle']+.012,q['ankle']-.013,y)
 # Centro da calça mistura só no painel pélvico. Vão das pernas mantém lados isolados.
 sideWidth=.055*smooth(q['crotch']-.055,q['crotch']+.020,y)
 t=np.where(sideWidth>1e-7,smooth(-np.maximum(sideWidth,1e-7),np.maximum(sideWidth,1e-7),x),(x>=0).astype(float))
 for side,sidew in [('L',t),('R',1-t)]:
  add('UpperLeg_'+side,leg*(1-knee)*sidew);add('LowerLeg_'+side,leg*knee*(1-ankle)*sidew);add('Foot_'+side,leg*knee*ankle*sidew)
 # Cauda de casaco: dobra com as coxas, sem puxar o tecido para os joelhos.
 cloth=np.zeros(n,dtype=bool)
 if cid in ['lua','kai']:
  hem=.450 if cid=='lua' else .390
  clothFactor=smooth(hem-.025,hem+.020,y)*smooth(q['hip']+.055,q['hip']+.010,y)*np.maximum.reduce([smooth(.055,.095,ax),smooth(.030,.065,hipz-z),smooth(.035,.070,z-hipz)])
  cloth=clothFactor>.000001
  follow=smooth(q['hip']+.035,hem-.015,y)*.92
  W*=1-clothFactor[:,None];add('Hips',clothFactor*(1-follow))
  st=smooth(-.022,.022,x)
  add('UpperLeg_L',clothFactor*follow*st);add('UpperLeg_R',clothFactor*follow*(1-st))
 # O painel da virilha mistura as duas coxas; segue o movimento médio ao sentar,
 # sem ficar preso na bacia. A largura dessa mistura desaparece abaixo da virilha.
 # Mesmos pesos nos vértices duplicados de costuras UV. Não altera topologia/UV.
 keys=np.round(p*1e6).astype(np.int32);uniqueKeys,inv=np.unique(keys,axis=0,return_inverse=True)
 counts=np.bincount(inv)
 for b in range(len(NAMES)):
  W[:,b]=(np.bincount(inv,weights=W[:,b])/counts)[inv]
 # Difusão na topologia soldada, inclusive nas costuras de UV. Transições de
 # influência são contínuas, sem degraus no ombro ou na borda de uma roupa.
 from scipy.sparse import coo_matrix,diags
 m=len(counts);welded=np.zeros((m,len(NAMES)),np.float32)
 for b in range(len(NAMES)):welded[:,b]=np.bincount(inv,weights=W[:,b])/counts
 wi=inv[ix[keep]];edges=np.vstack([wi[:,[0,1]],wi[:,[1,2]],wi[:,[2,0]]]);edges=np.unique(np.sort(edges,axis=1),axis=0)
 rr=np.concatenate([edges[:,0],edges[:,1]]);cc=np.concatenate([edges[:,1],edges[:,0]])
 adj=coo_matrix((np.ones(len(rr),np.float32),(rr,cc)),shape=(m,m)).tocsr();degree=np.asarray(adj.sum(1)).ravel();norm=diags(1/np.maximum(degree,1))@adj
 clothMean=np.bincount(inv,weights=cloth.astype(float))/counts
 blocks=[]
 for side,sgn in [('L',1),('R',-1)]:
  mask=(uniqueKeys[:,1]/1e6<q['crotch']-.060)&(uniqueKeys[:,0]*sgn<0)&(clothMean<.5)
  blocks.append((mask,[NAMES.index(b+'_'+side) for b in ['UpperLeg','LowerLeg','Foot','Toe']]))
 for iteration in range(85):
  welded=.60*welded+.40*(norm@welded)
  for mask,bones in blocks:
   for b in bones:
    welded[mask,NAMES.index('Hips')]+=welded[mask,b];welded[mask,b]=0
 W=welded[inv]
 si=np.argsort(-W,axis=1,kind='stable')[:,:4].astype('<u2');sw=np.take_along_axis(W,si,axis=1);sw/=sw.sum(1,keepdims=True)
 sw=sw.astype('<f4');(OUT/f'{cid}.indices.bin').write_bytes(si.tobytes());(OUT/f'{cid}.weights.bin').write_bytes(sw.tobytes())
 q['vertices']=n;q['triangles']=len(ix);q['boneNames']=NAMES
 (OUT/f'{cid}.json').write_text(json.dumps(q,indent=2),encoding='utf8')
 below=(y<q['crotch']-.060)&~cloth;wrong=np.zeros(n)
 for k,ids in enumerate(si.T):
  wrong+=sw[:,k]*(((x>0)&np.isin(ids,[NAMES.index(b+'_R') for b in ['UpperLeg','LowerLeg','Foot','Toe']]))|((x<0)&np.isin(ids,[NAMES.index(b+'_L') for b in ['UpperLeg','LowerLeg','Foot','Toe']])))
 report[cid]={'vertices':n,'triangles':len(ix),'weightSumMaxError':float(np.abs(sw.sum(1)-1).max()),'wrongLegWeightBelowCrotchTransition':float(wrong[below].max()),'crotchTransitionEndsAt':q['crotch']-.060,'diffusionIterations':85,'joints':J,'sourceSHA256':q['sourceSHA256']}
 print(cid, 'knee',J['LowerLeg_L'],'hip',J['Hips'],'arm',J['UpperArm_L'],'wrongLeg',report[cid]['wrongLegWeightBelowCrotchTransition'])
(ROOT/'processo_de_criacao/V3_Pixal/02_calibracao/rig_e_pesos.json').write_text(json.dumps(report,indent=2),encoding='utf8')
