import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {DecalGeometry} from 'three/addons/geometries/DecalGeometry.js';
import {buildFlatBeto,addButtonNose,celMaterial,outlineMesh} from '../v2/betoFlat.js';

const PROC='processo_de_criacao/Beto_cores_solidas',ASSET='assets/beto_cores_solidas';
const RAW=`${PROC}/04_modelos/seed_181/beto_181_00001.glb`;
const query=new URLSearchParams(location.search),production=query.has('producao');
const stage=document.querySelector('#stage'),status=document.querySelector('#status'),select=document.querySelector('#model'),material=document.querySelector('#material');
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.NoToneMapping;stage.append(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#f2efe8');
scene.add(new THREE.HemisphereLight('#ffffff','#a8a7a4',2));const key=new THREE.DirectionalLight('#ffffff',2.3);scene.add(key);
const floor=new THREE.Mesh(new THREE.CircleGeometry(1.8,96),new THREE.MeshBasicMaterial({color:'#e1ded6',transparent:true,opacity:.5}));floor.rotation.x=-Math.PI/2;floor.position.y=-.008;scene.add(floor);
const camera=new THREE.PerspectiveCamera(32,1,.01,100),controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;
let root=null,face=null,meshes=[],lines=[],version='new',mode='cel',angle=0,part='body',stats=null,noseInfo=null,serial=0;
const light=new THREE.Vector3(-.6,.8,.7).normalize();let lightSide='left';
const faceLayout={center:[0,1.578,.18],size:[.525,.307,.31],expression:'sorriso',image:'expressoes/sorriso.png',parts_2d:['eyes','eyebrows','mouth']};
function resize(){renderer.setSize(stage.clientWidth,stage.clientHeight);camera.aspect=stage.clientWidth/stage.clientHeight;camera.updateProjectionMatrix();}new ResizeObserver(resize).observe(stage);
function frame(a=angle,p=part){angle=a;part=p;const target=new THREE.Vector3(0,1,0);let d=4.8;
 if(p==='head'){target.set(0,1.66,.04);d=1.65;}if(p==='left'||p==='right'){target.set((p==='left'?1:-1)*.87,1.14,0);d=.85;}
 const rad=a*Math.PI/180;camera.position.set(target.x+Math.sin(rad)*d,target.y+d*.035,target.z+Math.cos(rad)*d);controls.target.copy(target);controls.update();}
function setLight(side){lightSide=side;light.set(side==='left'?-.65:.65,.7,.6).normalize();key.position.copy(light).multiplyScalar(5);}setLight('left');
function setMode(value){mode=value;material.value=value;
 for(const m of meshes)m.material=value==='cel'?m.userData.cel:value==='albedo'?m.userData.flat:value==='clay'?m.userData.clay:m.userData.pbr;
 for(const line of lines)line.visible=value==='cel'&&document.querySelector('#outlines').checked;
 if(face)face.visible=value!=='clay'&&document.querySelector('#expression').checked;
}
function prepare(m){
 const mats=Array.isArray(m.material)?m.material:[m.material];
 m.userData.pbr=m.material;
 const make=(f)=>{const result=mats.map(f);return Array.isArray(m.material)?result:result[0];};
 m.userData.flat=make(mat=>new THREE.MeshBasicMaterial({map:mat.map,color:mat.color,transparent:mat.transparent,opacity:mat.opacity,side:THREE.DoubleSide,toneMapped:false}));
 m.userData.cel=make(mat=>mat.map?mat.clone():celMaterial(mat.color,light));
 m.userData.clay=new THREE.MeshStandardMaterial({color:'#b7bec3',roughness:1,metalness:0,side:THREE.DoubleSide});
 meshes.push(m);const line=outlineMesh(m,m.name==='Nariz_3D'?.0028:.0058);scene.add(line);lines.push(line);
}
async function expression(){
 let texture;try{texture=await new THREE.TextureLoader().loadAsync('/'+ASSET+'/expressoes/sorriso.png');}catch{texture=await new THREE.TextureLoader().loadAsync('/'+ASSET+'/expressoes/sorriso.svg');}
 texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=8;
 const target=meshes.find(m=>m.name!=='Nariz_3D'&&(Array.isArray(m.userData.pbr)||m.userData.pbr.name==='skin'))||meshes[0];root.updateMatrixWorld(true);
 const center=new THREE.Vector3(...faceLayout.center);const hit=new THREE.Raycaster(new THREE.Vector3(center.x,center.y,3),new THREE.Vector3(0,0,-1)).intersectObject(target,false)[0];if(hit)center.z=hit.point.z-.04;
 const g=new DecalGeometry(target,center,new THREE.Euler(),new THREE.Vector3(...faceLayout.size)),p=g.attributes.position,n=g.attributes.normal;
 for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+n.getX(i)*.0012,p.getY(i)+n.getY(i)*.0012,p.getZ(i)+n.getZ(i)*.0012);
 face=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));face.name='Expressao_Sorriso_2D';face.renderOrder=2;scene.add(face);
}
async function load(){const id=++serial;version=select.value;status.textContent='Carregando…';
 const path=version==='old'?'assets/beto_estilo_simples/beto_com_sorriso.glb':production?RAW:ASSET+'/beto_base.glb';
 try{const gltf=await new GLTFLoader().loadAsync('/'+path);if(id!==serial)return;
 if(root)scene.remove(root);if(face)scene.remove(face);for(const l of lines)scene.remove(l);face=null;meshes=[];lines=[];
 if(version==='new'&&production){
  const reference=await new THREE.TextureLoader().loadAsync('/'+PROC+'/02_referencias/beto_referencia_lisa_95201.png');
  const built=buildFlatBeto(gltf,reference.image);stats=built.stats;root=new THREE.Group();root.name='Beto_Cores_Solidas_Base';root.add(built.body);const n=addButtonNose(built.body);root.add(n.nose);noseInfo=n.measurement;
 }else{root=gltf.scene;root.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(root),sz=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3()),s=2/sz.y;root.scale.multiplyScalar(s);root.position.set(-c.x*s,-b.min.y*s,-c.z*s);}
 scene.add(root);root.updateMatrixWorld(true);
 root.traverse(o=>{if(!o.isMesh)return;if(o.name.startsWith('Expressao_')){face=o;face.renderOrder=2;}else prepare(o);});
 // Outline geometry is already in world coordinates for exported identity-space assets.
 if(version==='new')await expression();setMode(mode);frame(35,'body');
 document.querySelector('#download').href='/'+(version==='new'?ASSET+'/beto_base.glb':path);
 status.textContent=version==='new'?'Nariz em geometria 3D\nOlhos, sobrancelhas e boca em PNG\nCores uniformes · sem rig':'Comparação: pintura anterior';
 }catch(e){status.textContent=e.stack;}
}
select.onchange=load;material.onchange=()=>setMode(material.value);
document.querySelector('#expression').onchange=()=>setMode(mode);document.querySelector('#outlines').onchange=()=>setMode(mode);
for(const b of document.querySelectorAll('[data-angle]'))b.onclick=()=>frame(Number(b.dataset.angle));for(const b of document.querySelectorAll('[data-part]'))b.onclick=()=>frame(angle,b.dataset.part);for(const b of document.querySelectorAll('[data-light]'))b.onclick=()=>setLight(b.dataset.light);
renderer.setAnimationLoop(()=>{controls.update();renderer.render(scene,camera);});
async function save(path,body){const r=await fetch('/save?path='+encodeURIComponent(path),{method:'POST',body});if(!r.ok)throw new Error(await r.text());}
async function png(canvas=renderer.domElement){return new Promise(resolve=>canvas.toBlob(resolve,'image/png'));}
if(production){const button=document.createElement('button');button.textContent='Exportar teste de cores sólidas';document.querySelector('aside').append(button);button.onclick=async()=>{
 button.disabled=true;try{
 const {GLTFExporter}=await import('three/addons/exporters/GLTFExporter.js');const old=mode;setMode('pbr');
 const held=[];root.traverse(o=>{held.push([o,o.userData]);o.userData={};});const exporter=new GLTFExporter();
 try{
  const base=await exporter.parseAsync(root,{binary:true,onlyVisible:true});await save(ASSET+'/beto_base.glb',new Uint8Array(base));await save(PROC+'/04_modelos/beto_base.glb',new Uint8Array(base));
  const group=new THREE.Group();group.name='Beto_Nariz_3D_Expressao_Separada';group.add(root);group.add(face);face.visible=true;
  try{const composed=await exporter.parseAsync(group,{binary:true,onlyVisible:true});await save(ASSET+'/beto_com_sorriso.glb',new Uint8Array(composed));await save(PROC+'/04_modelos/beto_com_sorriso.glb',new Uint8Array(composed));}finally{scene.add(root);scene.add(face);}
 }finally{for(const [o,d] of held)o.userData=d;}
 const c=document.createElement('canvas');c.width=2048;c.height=1200;c.getContext('2d').drawImage(face.material.map.image,0,0,c.width,c.height);await save(ASSET+'/expressoes/sorriso.png',await png(c));
 await save(ASSET+'/configuracao.json',JSON.stringify({palette:stats.colors,face:faceLayout,nose:noseInfo,cel:{threshold:.13,outline:.0058,light:leftVector()},static:true},null,2));
 await save(PROC+'/05_avaliacao/classificacao.json',JSON.stringify(stats,null,2));setMode(old);status.textContent='Base, nariz 3D, PNG e conjunto exportados';
 }catch(e){status.textContent=e.stack;button.disabled=false;}
};}
function leftVector(){return [-.65,.7,.6];}
document.querySelector('#capture').onclick=async()=>{if(!root)return;const oldMode=mode,oldLight=lightSide,folder=version==='new'?'novo':'anterior';status.textContent='Salvando vistas…';
 renderer.setPixelRatio(1);renderer.setSize(720,820,false);camera.aspect=720/820;camera.updateProjectionMatrix();
 try{
 const shots=[['frente',0,'body'],['tres_quartos',35,'body'],['perfil',90,'body'],['costas',180,'body'],['lateral_oposta',-90,'body'],['rosto',25,'head'],['nariz_perfil',90,'head'],['mao',15,'left']];
 for(const m of ['cel','albedo','clay']){setMode(m);for(const [name,a,p] of shots){frame(a,p);renderer.render(scene,camera);await save(`${PROC}/05_avaliacao/${folder}/${m}_${name}.png`,await png());}}
 setMode('cel');setLight('right');frame(35,'body');renderer.render(scene,camera);await save(`${PROC}/05_avaliacao/${folder}/cel_luz_direita.png`,await png());
 await save(`${PROC}/05_avaliacao/${folder}/viewer.json`,JSON.stringify({version,mode:'cel',light_flip_test:true,base_has_map:meshes.some(m=>(Array.isArray(m.userData.pbr)?m.userData.pbr:m.userData.pbr?[m.userData.pbr]:[]).some(mat=>!!mat.map)),meshes:meshes.map(m=>({name:m.name,triangles:(m.geometry.index?.count||m.geometry.attributes.position.count)/3})),face_mesh:face?.name},null,2));
 status.textContent='Vistas salvas · '+folder;
 }catch(e){status.textContent=e.stack;}finally{resize();renderer.setPixelRatio(Math.min(devicePixelRatio,2));setLight(oldLight);setMode(oldMode);frame(35,'body');}
};
await load();
