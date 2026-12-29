import * as THREE from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {save,jsonSave} from '../v3/export.js';
export {save,jsonSave};
export function cleanCopy(root){
 const copy=root.clone(true),remove=[];copy.traverse(o=>{if(o.userData.isOutline||o.userData.isReference)remove.push(o);});remove.forEach(o=>o.removeFromParent());
 copy.traverse(o=>{o.userData=JSON.parse(JSON.stringify(o.userData,(_,v)=>typeof v==='function'?undefined:v));if(o.isMesh){o.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone();}});copy.updateMatrixWorld(true);return copy;
}
export async function glb(root,path,style){
 const copy=cleanCopy(root),data=await new GLTFExporter().parseAsync(copy,{binary:true,onlyVisible:true,maxTextureSize:2048});await save(path,data);
 await jsonSave(path.replace(/\.glb$/,'.style.json'),{units:'meters',front:'+Z',renderStyle:style,runtime:'src/style/cartoon.js',note:'GLB conserva a geometria e os materiais PBR. Cel, contorno e retícula são aplicados pelo runtime compartilhado; não são canais padrão do GLB.'});return data;
}
export async function png(renderer,path){return save(path,await new Promise(r=>renderer.domElement.toBlob(r,'image/png')));}
