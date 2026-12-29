import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {jsonSave,save,glb,png} from './export.js';
const DIR='processo_de_criacao/Cartoon_e_Cenarios';
const nextFrame=()=>new Promise(r=>setTimeout(r,0));
const blob=canvas=>new Promise(r=>canvas.toBlob(r,'image/png'));
function meshStats(root){let meshes=0,triangles=0,finite=true;root.traverse(o=>{if(o.isMesh&&!o.userData.isOutline){meshes++;const p=o.geometry.attributes.position;triangles+=(o.geometry.index?.count||p.count)/3;for(let i=0;i<p.array.length;i++)if(!Number.isFinite(p.array[i]))finite=false;}});const b=new THREE.Box3().setFromObject(root);return {meshes,triangles,finite,size:b.getSize(new THREE.Vector3()).toArray(),min:b.min.toArray(),max:b.max.toArray()};}
export async function validateScenery(api){
 const {renderer,camera,controls,comic,scene}=api,initial=api.serialize(),old={ratio:renderer.getPixelRatio(),size:renderer.getSize(new THREE.Vector2()),aspect:camera.aspect},report={date:new Date().toISOString(),assets:[],presets:[],failures:[]};
 const check=(condition,message)=>{if(!condition)report.failures.push(message);};
 api.transform.detach();api.grid.visible=false;await api.setReference('none');renderer.setPixelRatio(1);
 const W=320,H=260,sheet=document.createElement('canvas');sheet.width=W*6;sheet.height=(H+32)*Math.ceil(api.LIBRARY.length/6);const ctx=sheet.getContext('2d');ctx.fillStyle='#ede3d5';ctx.fillRect(0,0,sheet.width,sheet.height);
 try{
  renderer.setSize(W,H,false);camera.aspect=W/H;camera.updateProjectionMatrix();scene.background=new THREE.Color('#e7dfd1');comic.setMode('comic');comic.setWidth(2.2);comic.setDots(.65);
  for(const [i,a]of api.LIBRARY.entries()){
   api.status(`Catálogo: ${i+1}/${api.LIBRARY.length} · ${a.label}`);api.clear();const root=api.addAsset({id:a.id});api.previewFloor.visible=true;api.fit(root);api.render();
   await png(renderer,`assets/cenarios/miniaturas/${a.id}.png`);const col=i%6,row=Math.floor(i/6);ctx.drawImage(renderer.domElement,col*W,row*(H+32));ctx.fillStyle='#302332';ctx.font='16px Segoe UI';ctx.fillText(a.label,col*W+10,row*(H+32)+H+22,W-15);
   const stats=meshStats(root),data=await glb(root,`assets/cenarios/export/pecas/${a.id}.glb`,comic.settings()),reloaded=await new GLTFLoader().parseAsync(data,'');const read=meshStats(reloaded.scene),error=Math.max(...stats.size.map((v,i)=>Math.abs(v-read.size[i])));
   check(stats.finite&&stats.size.every(x=>Number.isFinite(x)&&x>0),a.id+': dimensão ou vértice inválido');check(read.meshes===stats.meshes&&error<.0001,a.id+': exportação divergente');
   report.assets.push({id:a.id,origin:a.origin,...stats,glbBytes:data.byteLength,reloadedMeshes:read.meshes,dimensionError:error});await nextFrame();
  }
  await save(`${DIR}/05_capturas/catalogo_61_pecas.png`,await blob(sheet));
  renderer.setSize(1600,1000,false);camera.aspect=1.6;camera.updateProjectionMatrix();comic.setWidth(3);const sceneSheet=document.createElement('canvas');sceneSheet.width=1600;sceneSheet.height=1500;const sc=sceneSheet.getContext('2d');sc.fillStyle='#302332';sc.fillRect(0,0,1600,1500);
  for(const [i,p]of api.PRESETS.entries()){
   api.status(`Ambiente ${i+1}/6 · ${p.label}`);await api.setPreset(p.id);await api.setReference('rafa');api.transform.detach();api.previewFloor.visible=false;api.render();
   await png(renderer,`${DIR}/05_capturas/${p.id}.png`);sc.drawImage(renderer.domElement,i%2*800,Math.floor(i/2)*500,800,500);sc.fillStyle='#302332dd';sc.fillRect(i%2*800,Math.floor(i/2)*500+460,800,40);sc.fillStyle='#ffbb92';sc.font='22px Segoe UI';sc.fillText(p.label,i%2*800+20,Math.floor(i/2)*500+488);
   const composition=api.serialize();await jsonSave(`assets/cenarios/cenas/${p.id}.json`,composition);const before=meshStats(api.world),data=await glb(api.world,`assets/cenarios/export/cenas/${p.id}.glb`,comic.settings()),reloaded=await new GLTFLoader().parseAsync(data,''),after=meshStats(reloaded.scene),error=Math.max(...before.size.map((v,i)=>Math.abs(v-after.size[i])));
   check(error<.001&&before.meshes===after.meshes,p.id+': GLB da cena divergente');await api.restore(JSON.parse(JSON.stringify(composition)));const reopened=api.serialize();check(JSON.stringify(reopened.objects)===JSON.stringify(composition.objects),p.id+': JSON reaberto divergente');report.presets.push({id:p.id,objects:composition.objects.length,meshes:before.meshes,glbBytes:data.byteLength,dimensionError:error,jsonRoundTrip:true});await nextFrame();
  }
  await save(`${DIR}/05_capturas/seis_ambientes.png`,await blob(sceneSheet));
  report.scale={units:'meters',rafa:1.85,kai:1.98,newDoorHeight:2.27,schoolDoorLeafHeight:2.22,chairSeatTop:.485,schoolSeatTop:.485,diningTableTop:.79,schoolDeskTop:.77,note:'A referência visual permanece no estúdio. Assentos de adulto em 0,43–0,49 m; personagens menores podem precisar de cadeira elevada ou apoio de pés na encenação.'};
  report.summary={assets:report.assets.length,imported:report.assets.filter(a=>a.origin==='reaproveitado').length,new:report.assets.filter(a=>a.origin==='novo').length,presets:report.presets.length,skyBackdrops:3,pass:report.failures.length===0};await jsonSave(`${DIR}/04_validacao/cenarios.json`,report);
  if(report.failures.length)throw Error(report.failures.join('; '));
 }finally{renderer.setPixelRatio(old.ratio);renderer.setSize(old.size.x,old.size.y);camera.aspect=old.aspect;camera.updateProjectionMatrix();await api.restore(initial);api.refresh();}
 return report;
}
