import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {DecalGeometry} from 'three/addons/geometries/DecalGeometry.js';
const proc='processo_de_criacao/Beto_estilo_simples';
const paths={simple:'assets/beto_estilo_simples/beto_base_sem_rosto.glb',conjunto:'assets/beto_estilo_simples/beto_com_sorriso.glb',original:'assets/v2_trellis/modelos/beto/beto.glb'};
const stage=document.querySelector('#stage'),status=document.querySelector('#status'),modelSelect=document.querySelector('#model'),materialSelect=document.querySelector('#material');
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
stage.append(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#f2efe8');
const pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.45;
scene.add(new THREE.HemisphereLight('#ffffff','#c9c5be',2.1));
const key=new THREE.DirectionalLight('#fff9ef',2.2);key.position.set(-2,4,5);scene.add(key);
const fill=new THREE.DirectionalLight('#ebf1ff',1.4);fill.position.set(3,2,-2);scene.add(fill);
const floor=new THREE.Mesh(new THREE.CircleGeometry(1.9,96),new THREE.MeshBasicMaterial({color:'#e3e0d8',transparent:true,opacity:.55}));floor.rotation.x=-Math.PI/2;floor.position.y=-.005;scene.add(floor);
const camera=new THREE.PerspectiveCamera(32,1,.01,100);const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.08;
let faceMesh=null,faceTexture=null,faceLayout={center:[.01,1.575,.2],size:[.52,.305,.3]},root=null, meshes=[],mode='albedo',angle=0,part='body',loadNumber=0;
const q=new URLSearchParams(location.search);modelSelect.value=q.get('versao')||'simple';
function resize(){renderer.setSize(stage.clientWidth,stage.clientHeight);camera.aspect=stage.clientWidth/stage.clientHeight;camera.updateProjectionMatrix();}
new ResizeObserver(resize).observe(stage);
function frame(a=angle,p=part){angle=a;part=p;const target=new THREE.Vector3(0,1,0);let distance=4.8;
 if(p==='head'){target.set(0,1.64,.06);distance=1.65;}
 if(p==='left'||p==='right'){target.set((p==='left'?1:-1)*.87,1.14,0);distance=.85;}
 const rad=a*Math.PI/180;camera.position.set(target.x+Math.sin(rad)*distance,target.y+distance*.035,target.z+Math.cos(rad)*distance);controls.target.copy(target);controls.update();
}
function setMaterial(value){mode=value;if(faceMesh)faceMesh.visible=value!=='clay'&&document.querySelector('#expression').checked;for(const m of meshes){
 if(value==='pbr')m.material=m.userData.pbr;
 else if(value==='albedo')m.material=m.userData.albedo;
 else m.material=m.userData.clay;
}materialSelect.value=value;}
async function load(){const n=++loadNumber;status.textContent='Carregando modelo…';const id=modelSelect.value,path=paths[id];
 try{const gltf=await new GLTFLoader().loadAsync('/'+path);if(n!==loadNumber)return;
 if(root)scene.remove(root);if(faceMesh)scene.remove(faceMesh);faceMesh=null;root=gltf.scene;meshes=[];
 root.updateMatrixWorld(true);let b=new THREE.Box3().setFromObject(root),size=b.getSize(new THREE.Vector3()),center=b.getCenter(new THREE.Vector3());
 const scale=2/size.y;root.scale.multiplyScalar(scale);root.position.set(-center.x*scale,-b.min.y*scale,-center.z*scale);root.updateMatrixWorld(true);
 let triangles=0;root.traverse(o=>{if(!o.isMesh)return;meshes.push(o);triangles+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3;
 const mat=o.material.clone();mat.envMapIntensity=.45;o.userData.pbr=mat;
 o.userData.albedo=new THREE.MeshBasicMaterial({map:mat.map,color:mat.color,vertexColors:mat.vertexColors,side:THREE.DoubleSide,toneMapped:false,transparent:mat.transparent,opacity:mat.opacity,alphaTest:mat.alphaTest,depthWrite:mat.depthWrite});
 o.userData.clay=new THREE.MeshStandardMaterial({color:'#bfc6cb',roughness:.8,metalness:0,side:THREE.DoubleSide});
 if(o.name==='Expressao_Sorriso_Textura_Separada')faceMesh=o;
 });scene.add(root);if(id==='simple'){try{faceLayout=await(await fetch('/assets/beto_estilo_simples/expressoes/posicionamento.json')).json();}catch{}await addExpression();}setMaterial(mode);frame(0,'body');
 document.querySelector('#download').href='/'+path;
 document.querySelector('#download').textContent=id==='conjunto'?'Baixar GLB com expressão':id==='original'?'Baixar GLB anterior':'Baixar base 3D';
 status.textContent=`${Math.round(triangles).toLocaleString('pt-BR')} triângulos\n${meshes.length} malha(s) · ${gltf.animations.length} animações\n${meshes.some(m=>m.isSkinnedMesh)?'Contém skin':'Sem skin e sem ossos'}\n${id==='simple'?'Trellis 2 · PNG de expressão separado':id==='conjunto'?'GLB exportado · expressão separada':'Versão anterior'}`;
 }catch(e){status.textContent='Não foi possível carregar esta versão: '+e.message;}
}
modelSelect.onchange=load;materialSelect.onchange=()=>setMaterial(materialSelect.value);
for(const btn of document.querySelectorAll('[data-angle]'))btn.onclick=()=>frame(Number(btn.dataset.angle));
for(const btn of document.querySelectorAll('[data-part]'))btn.onclick=()=>frame(angle,btn.dataset.part);
renderer.setAnimationLoop(()=>{controls.update();renderer.render(scene,camera);});
async function save(path,body){const r=await fetch('/save?path='+encodeURIComponent(path),{method:'POST',body});if(!r.ok)throw new Error(await r.text());}
async function addExpression(){
 if(faceMesh)scene.remove(faceMesh);
 if(!faceTexture){try{faceTexture=await new THREE.TextureLoader().loadAsync('/assets/beto_estilo_simples/expressoes/sorriso.png');}catch{faceTexture=await new THREE.TextureLoader().loadAsync('/assets/beto_estilo_simples/expressoes/sorriso.svg');}faceTexture.colorSpace=THREE.SRGBColorSpace;faceTexture.anisotropy=8;}
 const target=meshes[0];root.updateMatrixWorld(true);
 const center=new THREE.Vector3(...faceLayout.center);
 const ray=new THREE.Raycaster(new THREE.Vector3(center.x,center.y,3),new THREE.Vector3(0,0,-1));
 const hit=ray.intersectObject(target,false)[0];if(hit)center.z=hit.point.z-.04;
 const geometry=new DecalGeometry(target,center,new THREE.Euler(0,0,0),new THREE.Vector3(...faceLayout.size));
 const p=geometry.attributes.position,n=geometry.attributes.normal;for(let i=0;i<p.count;i++){p.setXYZ(i,p.getX(i)+n.getX(i)*.001,p.getY(i)+n.getY(i)*.001,p.getZ(i)+n.getZ(i)*.001);}
 const material=new THREE.MeshBasicMaterial({map:faceTexture,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false});
 faceMesh=new THREE.Mesh(geometry,material);faceMesh.name='Expressao_Sorriso_Textura_Separada';faceMesh.renderOrder=2;scene.add(faceMesh);
 faceMesh.visible=mode!=='clay'&&document.querySelector('#expression').checked;
}
document.querySelector('#expression').onchange=()=>{if(faceMesh)faceMesh.visible=mode!=='clay'&&document.querySelector('#expression').checked;};
if(q.has('producao')){
 const button=document.createElement('button');button.textContent='Preparar base e expressão separadas';document.querySelector('aside').append(button);
 button.onclick=async()=>{button.disabled=true;status.textContent='Preparando a base limpa e o PNG separado…';
  try{
   const {projectFrontTexture}=await import('../v2/projectTexture.js');
   const {GLTFExporter}=await import('three/addons/exporters/GLTFExporter.js');
   for(const m of meshes){
    const result=await projectFrontTexture(m.geometry,m.userData.pbr.map.image,`/${proc}/02_concepts/beto_base_sem_rosto_94102.png`,{size:4096,minNz:.02,fullNz:.3});
    const map=new THREE.CanvasTexture(result.canvas);map.flipY=false;map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=8;
    m.userData.pbr.map=map;m.userData.pbr.metalness=0;m.userData.pbr.roughness=.95;m.userData.pbr.metalnessMap=null;m.userData.pbr.roughnessMap=null;m.userData.pbr.needsUpdate=true;
    m.userData.albedo.map=map;m.userData.albedo.needsUpdate=true;
    await save(`${proc}/05_avaliacao/pintura/alinhamento_base.png`,await new Promise(r=>result.debug.toBlob(r,'image/png')));
    await save(`${proc}/05_avaliacao/pintura/albedo_base_limpa.png`,await new Promise(r=>result.canvas.toBlob(r,'image/png')));
    await save(`${proc}/05_avaliacao/pintura/registro_base.json`,JSON.stringify({method:'Visibility-tested UV projection from the blank AI concept. No expression is painted into the base.',painted:result.painted,alignment:result.box},(k,v)=>k==='mask'?undefined:v,2));
    const local=result.fromImg(512,272),a=result.fromImg(401,207),b=result.fromImg(623,337);
    const center=m.localToWorld(new THREE.Vector3(local[0],local[1],0));
    const sc=m.getWorldScale(new THREE.Vector3());faceLayout={center:center.toArray(),size:[Math.abs(b[0]-a[0])*sc.x,Math.abs(b[1]-a[1])*sc.y,.3],reference_box:[401,207,623,337],image:'sorriso.png',expression:'sorriso',independent:true};
   }
   await addExpression();
   const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=1200;canvas.getContext('2d').drawImage(faceTexture.image,0,0,canvas.width,canvas.height);
   await save('assets/beto_estilo_simples/expressoes/sorriso.png',await new Promise(r=>canvas.toBlob(r,'image/png')));
   await save('assets/beto_estilo_simples/expressoes/posicionamento.json',JSON.stringify(faceLayout,null,2));
   setMaterial('pbr');const held=[];root.traverse(o=>{held.push([o,o.userData]);o.userData={};});
   try{
    const exporter=new GLTFExporter();const base=await exporter.parseAsync(root,{binary:true,onlyVisible:true});
    await save('assets/beto_estilo_simples/beto_base_sem_rosto.glb',new Uint8Array(base));
    const composite=new THREE.Group();composite.name='Beto_Estilo_Simples_Sorriso';composite.add(root);composite.add(faceMesh);faceMesh.visible=true;
    try{const data=await exporter.parseAsync(composite,{binary:true,onlyVisible:true});await save('assets/beto_estilo_simples/beto_com_sorriso.glb',new Uint8Array(data));await save(`${proc}/04_modelos/beto_com_sorriso.glb`,new Uint8Array(data));}finally{scene.add(root);scene.add(faceMesh);}
   }finally{for(const [o,userData] of held)o.userData=userData;}
   setMaterial('albedo');frame(25,'head');status.textContent='Base, PNG transparente e prévia composta salvos';
  }catch(e){status.textContent=e.stack;button.disabled=false;}
 };
}
document.querySelector('#capture').onclick=async()=>{if(!root)return;const version=modelSelect.value,oldMode=mode;
 const w=720,h=820,pad=48;renderer.setPixelRatio(1);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
 const shots=[['Frente',0,'body'],['Três quartos',35,'body'],['Perfil',90,'body'],['Costas',180,'body'],['Mão esquerda',18,'left'],['Mão direita',-18,'right'],['Cabeça',25,'head']];
 const sheet=document.createElement('canvas');sheet.width=w*shots.length;sheet.height=(h+pad)*3;const ctx=sheet.getContext('2d');
 try{
 for(const [row,mat] of ['pbr','albedo','clay'].entries()){
  setMaterial(mat);
  for(const [col,[label,a,p]] of shots.entries()){
   frame(a,p);renderer.render(scene,camera);ctx.drawImage(renderer.domElement,col*w,row*(h+pad)+pad,w,h);
   ctx.fillStyle='#f2efe8';ctx.fillRect(col*w,row*(h+pad),w,pad);ctx.fillStyle='#303a40';ctx.font='22px system-ui';ctx.fillText(`${label} · ${mat}`,col*w+18,row*(h+pad)+31);
   const blob=await new Promise(r=>renderer.domElement.toBlob(r,'image/png'));await save(`${proc}/05_avaliacao/${version}/${mat}_${col}_${p}.png`,blob);
  }
 }
 await save(`${proc}/05_avaliacao/${version}/folha_completa.png`,await new Promise(r=>sheet.toBlob(r,'image/png')));
 const report={version,path:paths[version],static:!meshes.some(m=>m.isSkinnedMesh),meshes:meshes.map(m=>({vertices:m.geometry.attributes.position.count,triangles:(m.geometry.index?.count||m.geometry.attributes.position.count)/3,uv:!!m.geometry.attributes.uv,material:m.userData.pbr.type,map:!!m.userData.pbr.map}))};
 await save(`${proc}/05_avaliacao/${version}/viewer_report.json`,JSON.stringify(report,null,2));
 status.textContent='Vistas salvas · '+version;document.querySelector('#savepath').textContent=`${proc}/05_avaliacao/${version}/`;
 }catch(e){status.textContent=e.message;}finally{renderer.setPixelRatio(Math.min(devicePixelRatio,2));resize();setMaterial(oldMode);frame(35,'body');}
};
await load();
