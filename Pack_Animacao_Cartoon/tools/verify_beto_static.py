"""Read actual GLB data: finite geometry, UVs, materials, static structure and hashes."""
import json,sys,struct,hashlib
from pathlib import Path
import numpy as np
from inspect_trellis import load_glb

def verify(path):
    path=Path(path);j,attrs,indices=load_glb(path)
    pos=attrs['POSITION'];bounds=np.stack([pos.min(0),pos.max(0)])
    report={
      'file':str(path.resolve()),'bytes':path.stat().st_size,
      'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),
      'vertices':len(pos),'triangles':indices.size//3,
      'bounds':bounds.tolist(),'finite_attributes':{k:bool(np.isfinite(v).all()) for k,v in attrs.items()},
      'skins':len(j.get('skins',[])),'animations':len(j.get('animations',[])),
      'joints_attributes':any('JOINTS_0' in p.get('attributes',{}) for m in j['meshes'] for p in m['primitives']),
      'uv':bool('TEXCOORD_0' in attrs),'normals':bool('NORMAL' in attrs),
      'materials':j.get('materials',[]),'images':len(j.get('images',[])),
      'meshes':[{'name':m.get('name'),'primitives':len(m['primitives'])} for m in j['meshes']],
      'node_names':[n.get('name','') for n in j.get('nodes',[])],
      'index_range_valid':bool(indices.min()>=0 and indices.max()<len(pos)),
    }
    report['pass']=all(report['finite_attributes'].values()) and report['index_range_valid'] and report['uv'] and report['normals'] and report['skins']==0 and report['animations']==0 and not report['joints_attributes']
    return report

if __name__=='__main__':
    report=verify(sys.argv[1]);text=json.dumps(report,ensure_ascii=False,indent=2)
    if len(sys.argv)>2:Path(sys.argv[2]).write_text(text,encoding='utf8')
    print(text)
    if not report['pass']:sys.exit(1)
