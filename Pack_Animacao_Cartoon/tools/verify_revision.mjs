// Verificação independente dos arquivos salvos, fora do runtime Three.js.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const root=path.resolve(import.meta.dirname,'..');
const base='processo_de_criacao/V2_revisao_qualidade';
const read=p=>fs.readFileSync(path.join(root,p));
const rig=JSON.parse(read(`${base}/03_validacao/relatorio.json`));
const roundtrip=JSON.parse(read(`${base}/03_validacao/glbs_recarregados.json`));
assert.equal(rig.failures.length,0,'ensaio do rig reprovado');
assert.equal(roundtrip.failures.length,0,'GLB recarregado diverge');
const manifest={date:new Date().toISOString(),files:[],models:[]};
for(const id of ['rafa','lua','beto','cida','kai']){
  const file=`assets/v2_trellis/export_revisado/${id}.glb`,buf=read(file);
  assert.equal(buf.readUInt32LE(0),0x46546c67);assert.equal(buf.readUInt32LE(4),2);assert.equal(buf.readUInt32LE(8),buf.length);
  const size=buf.readUInt32LE(12),g=JSON.parse(buf.subarray(20,20+size).toString());
  assert.equal(g.animations.length,18);
  const joints=new Set(g.skins.flatMap(s=>s.joints));assert.equal(joints.size,43);
  const names=[...joints].map(j=>g.nodes[j].name);assert(names.includes('IndexTip_L')&&names.includes('ThumbTip_R'));
  let colored=0,vertices=0;
  for(const mesh of g.meshes)for(const p of mesh.primitives){
    vertices+=g.accessors[p.attributes.POSITION].count;
    assert(p.attributes.JOINTS_0!==undefined&&p.attributes.WEIGHTS_0!==undefined,`${id}: malha sem skin`);
    if(p.attributes.COLOR_0!==undefined)colored++;
  }
  assert(colored>0,`${id}: cores ausentes no arquivo`);
  const r=rig.characters.find(c=>c.id===id),e=roundtrip.characters.find(c=>c.id===id);
  assert.equal(r.clips.length,18);assert(r.clips.every(c=>c.samples===4&&c.finite&&c.motionH>1e-6));
  assert(r.maxEdgeStretch<=6);assert(r.weightError<=2e-6);assert(r.bindError<=1e-6);assert(e.maxPoseDifferenceH<=1e-5);
  for(const part of ['olhos','boca'])assert(read(`assets/v2_trellis/export_revisado/faces/${id}_${part}.png`).length>100);
  const hash=crypto.createHash('sha256').update(buf).digest('hex');
  manifest.models.push({id,bytes:buf.length,vertices,joints:joints.size,clips:g.animations.length,sha256:hash});
  manifest.files.push({path:file,sha256:hash});
}
for(const dir of ['src/v2','src/preview','src/anim'])for(const name of fs.readdirSync(path.join(root,dir))){
  if(!name.endsWith('.js'))continue;const file=`${dir}/${name}`;
  manifest.files.push({path:file,sha256:crypto.createHash('sha256').update(read(file)).digest('hex')});
}
fs.writeFileSync(path.join(root,base,'03_validacao','manifesto_final.json'),JSON.stringify(manifest,null,2));
console.log('REVISAO_VERIFICADA: 5 GLBs, 43 juntas e 18 clipes por personagem; 360 poses amostradas; paridade de exportação confirmada.');
