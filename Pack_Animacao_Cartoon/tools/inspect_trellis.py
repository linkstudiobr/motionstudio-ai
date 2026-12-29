"""Inventário geométrico sem dependências 3D; não altera os GLBs originais."""
import json, struct
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
def load_glb(path):
    data = Path(path).read_bytes()
    jlen = struct.unpack_from('<I', data, 12)[0]
    doc = json.loads(data[20:20+jlen])
    binary = data[28+jlen:]
    def accessor(i):
        a = doc['accessors'][i]; v = doc['bufferViews'][a['bufferView']]
        dtype = {5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']]
        cols = {'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]
        offset = v.get('byteOffset',0)+a.get('byteOffset',0)
        return np.ndarray((a['count'],cols),dtype=dtype,buffer=binary,offset=offset,
            strides=(v.get('byteStride',np.dtype(dtype).itemsize*cols),np.dtype(dtype).itemsize)).copy()
    prim = doc['meshes'][0]['primitives'][0]
    return doc, {k:accessor(v) for k,v in prim['attributes'].items()}, accessor(prim['indices']).reshape(-1,3)

if __name__ == '__main__':
    result={}
    for cid in ['rafa','lua','beto','cida','kai']:
        doc,a,ix=load_glb(ROOT/f'assets/v2_trellis/modelos/{cid}/{cid}.glb')
        p=a['POSITION']; lo=p.min(0);hi=p.max(0)
        p=(p-np.array([(lo[0]+hi[0])/2,lo[1],(lo[2]+hi[2])/2]))/(hi[1]-lo[1])
        info={'vertices':len(p),'triangles':len(ix),'bbox':[p.min(0).tolist(),p.max(0).tolist()], 'slices':[]}
        for y in np.arange(.05,.96,.05):
            sl=p[np.abs(p[:,1]-y)<.004]
            if len(sl):info['slices'].append({'y':round(y,3),'xRange':np.round([sl[:,0].min(),sl[:,0].max()],4).tolist(),
                'zRange':np.round([sl[:,2].min(),sl[:,2].max()],4).tolist(),'gap':round(float(np.abs(sl[:,0]).min()),4)})
        result[cid]=info
    out=ROOT/'processo_de_criacao/V2_revisao_qualidade/01_diagnostico/geometria_original.json'
    out.write_text(json.dumps(result,indent=2),encoding='utf-8')
    print(json.dumps(result,indent=2))
