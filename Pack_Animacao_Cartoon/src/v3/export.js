import * as THREE from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import {EYES,MOUTHS} from '../core/face.js';
export async function save(path,body){const r=await fetch('/save?path='+encodeURIComponent(path),{method:'POST',body});if(!r.ok)throw Error(await r.text());return r.json();}
export const jsonSave=(path,obj)=>save(path,JSON.stringify(obj,null,2));
export async function exportCharacter(c,{root='assets/v3_pixal/export',style=null}={}){
 const copy=SkeletonUtils.clone(c.group);copy.position.set(0,0,0);copy.rotation.set(0,0,0);copy.updateMatrixWorld(true);
 const remove=[];copy.traverse(o=>{if(o.name==='sombra_chao'||o.name==='banquinho'||o.userData.isOutline)remove.push(o);});remove.forEach(o=>o.removeFromParent());
 // Exportação no bind pose; as 18 ações continuam nos canais dos ossos.
 const body=copy.getObjectByName('corpo_pixal_original');body.skeleton.pose();copy.updateMatrixWorld(true);
 for(const [name,canvas,names,initial] of [['rosto_olhos',c.faceAtlases.eyes,EYES,'neutral'],['rosto_boca',c.faceAtlases.mouth,MOUTHS,'smile']]){
  const m=copy.getObjectByName(name),geo=m.geometry.clone(),uv=geo.attributes.uv,idx=names.indexOf(initial);
  for(let i=0;i<uv.count;i++)uv.setXY(i,((idx%4)+uv.getX(i))/4,(3-Math.floor(idx/4)+uv.getY(i))/4);
  m.geometry=geo;const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
  m.material=new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});m.material.name=name+'_atlas';
  m.userData={atlas:{grid:4,expressions:names,initial,uvCell:idx}};
 }
 const clips=Object.values(c.actions).map(a=>a.getClip());
 const result=await new GLTFExporter().parseAsync(copy,{binary:true,animations:clips,onlyVisible:false,maxTextureSize:Infinity});
 const dir=`${root}/${c.id}`;await save(`${dir}/${c.id}_v3.glb`,result);
 for(const key of ['eyes','mouth']){const blob=await new Promise(r=>c.faceAtlases[key].toBlob(r,'image/png'));await save(`${dir}/${key}.png`,blob);}
 const meta={id:c.id,version:'V3 Pixal',source:`assets/Modelos refeitos no Pixal/${c.name}.glb`,sourceSHA256:c.calibration.sourceSHA256,originalTexturesPreserved:true,calibration:c.calibration,atlas:{grid:4,eyes:EYES,mouth:MOUTHS,defaultEyes:'neutral',defaultMouth:'smile',meshes:['rosto_olhos','rosto_boca'],note:'O estúdio controla a célula do atlas e as expressões ao vivo. GLB abre com olhos neutros e sorriso; JSON conserva os eventos faciais.'},clips:clips.map(c=>({name:c.name,duration:c.duration,...c.userData}))};
 if(style)meta.renderStyle={...style,runtime:'src/style/cartoon.js',note:'GLB conserva materiais PBR e mapas originais. O preset companion aplica cel, contorno e retícula no estúdio; GLSL não é um canal padrão do GLB.'};
 await jsonSave(`${dir}/metadata.json`,meta);return {id:c.id,bytes:result.byteLength,clips:clips.length};
}
