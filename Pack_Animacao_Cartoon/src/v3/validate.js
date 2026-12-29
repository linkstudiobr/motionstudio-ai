import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {CLIP_NAMES} from '../anim/clips.js';
import {exportCharacter,jsonSave,save} from './export.js';
const DIR='processo_de_criacao/V3_Pixal';
const V=()=>new THREE.Vector3();
const times={idle:1,walk:.3,run:.25,wave:.8,talk:1,jump:.65,cheer:.4,think:1,point:1,dance:.5,sit:1,look_around:1,surprised:.4,angry:.4,shrug:.6,nod_yes:.25,shake_no:.22,sad:1};
function pose(c,name,t){c.setPose(name,t);c.face.autoBlink=false;c.face._blinking=0;c.face.update(0);c.group.updateMatrixWorld(true);c.rig.skeleton.update();}
export async function poseSheets(api,{directory=DIR+'/04_capturas'}={}){
 const {chars,renderer,scene,camera,controls}=api;const old={size:renderer.getSize(new THREE.Vector2()),ratio:renderer.getPixelRatio(),pos:camera.position.clone(),target:controls.target.clone(),aspect:camera.aspect};renderer.setPixelRatio(1);
 const W=380,H=520;
 async function sheet(name,rows,angles){const canvas=document.createElement('canvas');canvas.width=W*5;canvas.height=H*rows.length;const ctx=canvas.getContext('2d');renderer.setSize(W,H,false);camera.aspect=W/H;camera.updateProjectionMatrix();
  for(const [col,c]of chars.entries())for(const [row,action]of rows.entries()){
   chars.forEach(x=>{x.group.visible=x===c;x.skel.visible=false;x.group.position.set(0,0,0);x.group.rotation.y=0;});pose(c,action,times[action]||1);
   const angle=angles?.[row]||0,dist=c.calibration.H*2.85;controls.target.set(0,c.calibration.H*.49,0);camera.position.set(Math.sin(angle)*dist,c.calibration.H*.52,Math.cos(angle)*dist);controls.update();api.comic?.update(renderer);renderer.render(scene,camera);ctx.fillStyle='#eeece7';ctx.fillRect(col*W,row*H,W,H);ctx.drawImage(renderer.domElement,col*W,row*H);ctx.fillStyle='#302536';ctx.font='18px Segoe UI';ctx.fillText(c.name+' · '+action+(angle?' · perfil':''),col*W+12,row*H+26);
  }await save(`${directory}/${name}.png`,await new Promise(r=>canvas.toBlob(r,'image/png')));
 }
 await sheet('elenco_em_pe',['idle']);await sheet('sentados_frente_e_perfil',['sit','sit'],[0,Math.PI/2]);
 await sheet('movimentos',['wave','run','point','dance']);
 await sheet('acoes_fortes',['jump','cheer','think','shrug']);
 // Rosto em escala útil: desenho segue a superfície, com nariz/cabelo Pixal intactos.
 const canvas=document.createElement('canvas');canvas.width=380*5;canvas.height=440;const ctx=canvas.getContext('2d');renderer.setSize(380,440,false);camera.aspect=380/440;camera.updateProjectionMatrix();
 for(const [col,c]of chars.entries()){chars.forEach(x=>{x.group.visible=x===c;x.group.position.set(0,0,0);});pose(c,'idle',1);c.face.set({eyes:'neutral',mouth:'smile'});const y=c.calibration.H*(c.calibration.face.eyeY-.02);controls.target.set(0,y,0);camera.position.set(.1*c.calibration.H,y,c.calibration.H*.75);controls.update();api.comic?.update(renderer);renderer.render(scene,camera);ctx.fillStyle='#eeece7';ctx.fillRect(col*380,0,380,440);ctx.drawImage(renderer.domElement,col*380,0);ctx.fillStyle='#302536';ctx.font='20px Segoe UI';ctx.fillText(c.name,col*380+12,26);}await save(`${directory}/rostos.png`,await new Promise(r=>canvas.toBlob(r,'image/png')));
 const expressions=[['happy','grin'],['angry','grit'],['sad','frown'],['shocked','surprised'],['wink','smirk'],['cry','wavy']];const sheetFace=document.createElement('canvas');sheetFace.width=380*5;sheetFace.height=320*expressions.length;const fc=sheetFace.getContext('2d');renderer.setSize(380,320,false);camera.aspect=380/320;camera.updateProjectionMatrix();
 for(const [col,c]of chars.entries())for(const [row,[eyes,mouth]]of expressions.entries()){
  chars.forEach(x=>{x.group.visible=x===c;x.group.position.set(0,0,0);});pose(c,'idle',1);c.face.set({eyes,mouth});const y=c.calibration.H*(c.calibration.face.eyeY-.02);controls.target.set(0,y,0);camera.position.set(0,y,c.calibration.H*.70);controls.update();api.comic?.update(renderer);renderer.render(scene,camera);fc.fillStyle='#eeece7';fc.fillRect(col*380,row*320,380,320);fc.drawImage(renderer.domElement,col*380,row*320);fc.fillStyle='#302536';fc.font='16px Segoe UI';fc.fillText(c.name+' · '+eyes,col*380+10,row*320+22);
 }await save(`${directory}/expressoes.png`,await new Promise(r=>sheetFace.toBlob(r,'image/png')));
 renderer.setPixelRatio(old.ratio);renderer.setSize(old.size.x,old.size.y);camera.aspect=old.aspect;camera.updateProjectionMatrix();camera.position.copy(old.pos);controls.target.copy(old.target);controls.update();chars.forEach(c=>{c.face.set({eyes:'neutral',mouth:'smile'});c.face.autoBlink=true;c.play('idle',{fade:0});});
}
export async function validateV3(api){
 const result={date:new Date().toISOString(),checks:{},failures:[],characters:{}};
 const check=(condition,message)=>{if(!condition)result.failures.push(message);};
 for(const c of api.chars){
  api.status('Medindo '+c.name+'…');c.group.position.set(0,0,0);c.group.rotation.set(0,0,0);c.mixer.stopAllAction();c.rig.skeleton.pose();c.group.updateMatrixWorld(true);c.rig.skeleton.update();
  const geo=c.body.geometry,p=geo.attributes.position,si=geo.attributes.skinIndex,sw=geo.attributes.skinWeight,v=V();let bindError=0,sumError=0,nonfinite=0;for(let i=0;i<p.count;i++){let sum=0;for(let j=0;j<4;j++){sum+=sw.array[i*4+j];if(!Number.isFinite(sw.array[i*4+j])||si.array[i*4+j]>=23)nonfinite++;}sumError=Math.max(sumError,Math.abs(sum-1));if(i%127===0){c.body.getVertexPosition(i,v);bindError=Math.max(bindError,v.distanceTo(V().fromBufferAttribute(p,i)));}}
  check(bindError<.00001,c.id+': bind pose divergente');check(sumError<.000001&&!nonfinite,c.id+': pesos inválidos');
  const clips=[];for(const name of CLIP_NAMES){const clip=c.actions[name].getClip();let boundsMax=0,finite=true,motion=0;const before=[];pose(c,name,0);for(let i=0;i<p.count;i+=997){c.body.getVertexPosition(i,v);before.push(v.clone());}
   for(let s=0;s<=12;s++){pose(c,name,(clip.duration-.00001)*s/12);let j=0;for(let i=0;i<p.count;i+=997){c.body.getVertexPosition(i,v);finite&&=Number.isFinite(v.length());boundsMax=Math.max(boundsMax,v.length());motion=Math.max(motion,v.distanceTo(before[j++]));}}
   const r={name,duration:clip.duration,finite,boundsMax,motion};clips.push(r);check(finite&&boundsMax<c.calibration.H*2.5,c.id+': deformação inválida '+name);check(motion>.00001,c.id+': ação sem movimento '+name);
  }
  pose(c,'sit',1);const joint=n=>c.rig.bones[n].getWorldPosition(V()),sit={};
  for(const side of ['L','R']){const h=joint('UpperLeg_'+side),k=joint('LowerLeg_'+side),a=joint('Foot_'+side),thigh=k.clone().sub(h),shin=a.clone().sub(k);const angle=THREE.MathUtils.radToDeg(Math.acos(THREE.MathUtils.clamp(thigh.clone().normalize().dot(shin.clone().normalize()),-1,1)));sit[side]={hip:h.toArray(),knee:k.toArray(),ankle:a.toArray(),bendDegrees:angle,thighForward:thigh.z,shinDown:-shin.y};check(angle>70&&angle<105&&thigh.z>0&&shin.y<0,c.id+': perna sentada incorreta '+side);}
  let footMin=Infinity;for(let i=0;i<p.count;i+=11)if(p.getY(i)<c.calibration.ankle*c.calibration.H*.65){c.body.getVertexPosition(i,v);footMin=Math.min(footMin,v.y);}sit.footMin=footMin;check(footMin>-.007&&footMin<.012,c.id+': sola fora do chão ao sentar '+footMin);
  // Procura tiras/triângulos esticados entre regiões que deveriam ser independentes.
  const strain=[];const xyz=new Float32Array(p.count*3),indices=geo.index.array;
  for(const action of ['run','sit','wave','think']){
   pose(c,action,times[action]);for(let i=0;i<p.count;i++){c.body.getVertexPosition(i,v);v.toArray(xyz,i*3);}
   let max=0,stretched=0,edgeCount=0;const worst=[];
   for(let i=0;i<indices.length;i+=3)for(let e=0;e<3;e++){
    const a=indices[i+e],b=indices[i+(e+1)%3],dx=p.getX(a)-p.getX(b),dy=p.getY(a)-p.getY(b),dz=p.getZ(a)-p.getZ(b),rest=Math.hypot(dx,dy,dz);
    if(rest<c.calibration.H*.0005)continue;
    const length=Math.hypot(xyz[a*3]-xyz[b*3],xyz[a*3+1]-xyz[b*3+1],xyz[a*3+2]-xyz[b*3+2]),ratio=length/rest;max=Math.max(max,ratio);edgeCount++;if(ratio>8){stretched++;if(worst.length<8)worst.push({a,b,ratio,rest,point:[p.getX(a),p.getY(a),p.getZ(a)]});}
   }strain.push({action,maxRatio:max,stretchedOver8:stretched,edgeCount,worst});check(stretched===0,c.id+': arestas esticadas acima de 8x em '+action+' ('+stretched+')');
  }
  result.characters[c.id]={vertices:p.count,triangles:geo.index.count/3,bones:c.rig.list.length,bindError,sumError,nonfinite,clips,sit,seatCorrections:c.seatCorrections,strain};
  await new Promise(r=>setTimeout(r,0));
 }
 await poseSheets(api);
 for(const c of api.chars){api.status('Exportando e reabrindo '+c.name+'…');const exported=await exportCharacter(c);const gltf=await new GLTFLoader().loadAsync(`/assets/v3_pixal/export/${c.id}/${c.id}_v3.glb`);let mesh;gltf.scene.traverse(o=>{if(o.name==='corpo_pixal_original')mesh=o;});const r={...exported,reloadedClips:gltf.animations.length,reloadedBones:mesh?.skeleton?.bones.length,reloadedVertices:mesh?.geometry.attributes.position.count,originalMapCount:['map','normalMap','roughnessMap','metalnessMap','aoMap'].filter(k=>!!mesh?.material[k]).length};result.characters[c.id].export=r;check(r.reloadedClips===18&&r.reloadedBones===23&&r.reloadedVertices===c.body.geometry.attributes.position.count&&r.originalMapCount===5,c.id+': GLB reaberto incompleto');gltf.scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();const mats=Array.isArray(o.material)?o.material:[o.material];mats.forEach(m=>{for(const k in m)if(m[k]?.isTexture)m[k].dispose();m.dispose();});}});}
 result.checks={characters:api.chars.length,actionsPerCharacter:18,samplesPerAction:13,quantitativePass:!result.failures.length,visualReview:'Ver capturas: sentados frente/perfil, movimentos e rostos. Revisão humana do agente registrada em RELATORIO.md.'};
 await jsonSave(`${DIR}/03_validacao/relatorio.json`,result);return result;
}
