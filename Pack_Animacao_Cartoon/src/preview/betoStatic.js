import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const proc='processo_de_criacao/Beto_regeneracao_IA';
const paths={trellis:`${proc}/04_modelos/trellis_115_limpo/trellis_beto_limpo_115_00001.glb`,raw:`${proc}/04_modelos/trellis_115/trellis_static_115_00001.glb`,final:'assets/beto_regenerado/beto_estatico.glb',original:'assets/v2_trellis/modelos/beto/beto.glb'};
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
let root=null, meshes=[],mode='pbr',angle=0,part='body',loadNumber=0;
const q=new URLSearchParams(location.search);modelSelect.value=q.get('versao')||'trellis';
function resize(){renderer.setSize(stage.clientWidth,stage.clientHeight);camera.aspect=stage.clientWidth/stage.clientHeight;camera.updateProjectionMatrix();}
new ResizeObserver(resize).observe(stage);
function frame(a=angle,p=part){angle=a;part=p;const target=new THREE.Vector3(0,1,0);let distance=4.8;
 if(p==='head'){target.set(0,1.64,.06);distance=1.65;}
 if(p==='left'||p==='right'){target.set((p==='left'?1:-1)*.91,1.27,0);distance=.85;}
 const rad=a*Math.PI/180;camera.position.set(target.x+Math.sin(rad)*distance,target.y+distance*.035,target.z+Math.cos(rad)*distance);controls.target.copy(target);controls.update();
}
function setMaterial(value){mode=value;for(const m of meshes){
 if(value==='pbr')m.material=m.userData.pbr;
 else if(value==='albedo')m.material=m.userData.albedo;
 else m.material=m.userData.clay;
}materialSelect.value=value;}
async function load(){const n=++loadNumber;status.textContent='Carregando modelo…';const id=modelSelect.value,path=paths[id];
 try{const gltf=await new GLTFLoader().loadAsync('/'+path);if(n!==loadNumber)return;
 if(root)scene.remove(root);root=gltf.scene;meshes=[];
 root.updateMatrixWorld(true);let b=new THREE.Box3().setFromObject(root),size=b.getSize(new THREE.Vector3()),center=b.getCenter(new THREE.Vector3());
 const scale=2/size.y;root.scale.multiplyScalar(scale);root.position.set(-center.x*scale,-b.min.y*scale,-center.z*scale);root.updateMatrixWorld(true);
 let triangles=0;root.traverse(o=>{if(!o.isMesh)return;meshes.push(o);triangles+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3;
 const mat=o.material.clone();mat.envMapIntensity=.45;o.userData.pbr=mat;
 o.userData.albedo=new THREE.MeshBasicMaterial({map:mat.map,color:mat.color,vertexColors:mat.vertexColors,side:THREE.DoubleSide});
 o.userData.clay=new THREE.MeshStandardMaterial({color:'#bfc6cb',roughness:.8,metalness:0,side:THREE.DoubleSide});
 });scene.add(root);setMaterial(mode);frame(0,'body');
 document.querySelector('#download').href='/'+path;
 status.textContent=`${Math.round(triangles).toLocaleString('pt-BR')} triângulos\n${meshes.length} malha(s) · ${gltf.animations.length} animações\n${meshes.some(m=>m.isSkinnedMesh)?'Contém skin':'Sem skin e sem ossos'}\n${id==='final'?'UltraTex aplicado':id==='trellis'?'Textura inicial do Trellis':'Versão anterior'}`;
 }catch(e){status.textContent='Não foi possível carregar esta versão: '+e.message;}
}
modelSelect.onchange=load;materialSelect.onchange=()=>setMaterial(materialSelect.value);
for(const btn of document.querySelectorAll('[data-angle]'))btn.onclick=()=>frame(Number(btn.dataset.angle));
for(const btn of document.querySelectorAll('[data-part]'))btn.onclick=()=>frame(angle,btn.dataset.part);
renderer.setAnimationLoop(()=>{controls.update();renderer.render(scene,camera);});
async function save(path,body){const r=await fetch('/save?path='+encodeURIComponent(path),{method:'POST',body});if(!r.ok)throw new Error(await r.text());}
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
