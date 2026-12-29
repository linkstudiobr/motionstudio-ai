"""Verifica preservação das fontes e round-trip dos materiais/atributos exportados."""
from pathlib import Path
import json,struct,io,hashlib
import numpy as np
from PIL import Image
from inspect_trellis import ROOT

def read(path):
 data=Path(path).read_bytes();jl=struct.unpack_from('<I',data,12)[0];doc=json.loads(data[20:20+jl]);binary=data[28+jl:]
 def acc(i):
  a=doc['accessors'][i];b=doc['bufferViews'][a['bufferView']];dt=np.dtype({5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']]);n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]
  return np.ndarray((a['count'],n),dt,buffer=binary,offset=b.get('byteOffset',0)+a.get('byteOffset',0),strides=(b.get('byteStride',dt.itemsize*n),dt.itemsize)).copy()
 def image_at(texture):
  img=doc['images'][doc['textures'][texture]['source']];b=doc['bufferViews'][img['bufferView']];return np.array(Image.open(io.BytesIO(binary[b.get('byteOffset',0):b.get('byteOffset',0)+b['byteLength']])).convert('RGBA'))
 return doc,acc,image_at

report={};failures=[];initial=json.loads((ROOT/'processo_de_criacao/V3_Pixal/01_inventario/fontes.json').read_text(encoding='utf8'))
for cid in ['rafa','lua','beto','cida','kai']:
 src=ROOT/f'assets/Modelos refeitos no Pixal/{cid.title()}.glb';dst=ROOT/f'assets/v3_pixal/export/{cid}/{cid}_v3.glb';q=json.loads((ROOT/f'assets/v3_pixal/rig/{cid}.json').read_text())
 sd,sa,sim=read(src);ed,ea,eim=read(dst)
 sp=sd['meshes'][0]['primitives'][0];node=next(n for n in ed['nodes'] if n.get('name')=='corpo_pixal_original');ep=ed['meshes'][node['mesh']]['primitives'][0];sm=sd['materials'][sp['material']];em=ed['materials'][ep['material']]
 hashes=hashlib.sha256(src.read_bytes()).hexdigest()==q['sourceSHA256']==initial[cid.title()]['sha256']
 attrs={}
 for k in ['TEXCOORD_0','NORMAL','TANGENT']:
  orig=sa(sp['attributes'][k]);exp=ea(ep['attributes'][k]);attrs[k]={'shape':list(exp.shape),'maxAbsError':float(np.abs(orig-exp).max()),'exact':bool(np.array_equal(orig,exp))}
  if k=='NORMAL':
   length=np.linalg.norm(orig,axis=1);unit=orig/np.maximum(length[:,None],1e-30);unit[length==0]=[1,0,0]
   attrs[k].update(sourceZeroNormals=int(np.sum(length==0)),unitNormalMaxError=float(np.abs(unit-exp).max()),note='O exportador glTF normaliza normais de vértice e substitui vetores zero por (1,0,0). Mapa normal sem alteração.')
 raw=sa(sp['attributes']['POSITION']);expected=(raw-np.array(q['originRaw']))*(q['H']/q['heightRaw']);positionError=float(np.abs(expected-ea(ep['attributes']['POSITION'])).max())
 tex={}
 for label,sourceTex,exportTex in [('baseColor',sm['pbrMetallicRoughness']['baseColorTexture']['index'],em['pbrMetallicRoughness']['baseColorTexture']['index']),('ORM',sm['pbrMetallicRoughness']['metallicRoughnessTexture']['index'],em['pbrMetallicRoughness']['metallicRoughnessTexture']['index']),('normal',sm['normalTexture']['index'],em['normalTexture']['index']),('occlusion',sm['occlusionTexture']['index'],em['occlusionTexture']['index'])]:
  s,e=sim(sourceTex),eim(exportTex);tex[label]={'originalShape':list(s.shape),'exportShape':list(e.shape),'pixelsEqual':bool(np.array_equal(s,e)),'maxChannelDifference':int(np.abs(s.astype(int)-e.astype(int)).max()) if s.shape==e.shape else None}
 factors={key:em.get('pbrMetallicRoughness',{}).get(key,1 if key.endswith('Factor') else None) for key in ['metallicFactor','roughnessFactor']}
 r={'sourceSHA256Unchanged':hashes,'attributes':attrs,'normalizedPositionMaxError':positionError,'textures':tex,'factors':factors,'sourceTriangles':q['triangles'],'preparedTriangles':ea(ep['indices']).size//3,'separatedBridgeTriangles':q['separatedCentralBridgeTriangles'],'exportAnimations':[a['name'] for a in ed['animations']]}
 if not hashes or positionError>1e-6 or attrs['TEXCOORD_0']['maxAbsError']>0 or attrs['NORMAL']['unitNormalMaxError']>1e-6 or attrs['TANGENT']['maxAbsError']>1e-6 or not all(t['pixelsEqual'] for t in tex.values()):failures.append(cid)
 report[cid]=r;print(cid,'UV',attrs['TEXCOORD_0']['exact'],'normal',attrs['NORMAL']['maxAbsError'],'textures',{k:v['pixelsEqual'] for k,v in tex.items()},'position',positionError)
out={'characters':report,'failures':failures};(ROOT/'processo_de_criacao/V3_Pixal/03_validacao/preservacao.json').write_text(json.dumps(out,indent=2),encoding='utf8');print('FAILURES',failures)
