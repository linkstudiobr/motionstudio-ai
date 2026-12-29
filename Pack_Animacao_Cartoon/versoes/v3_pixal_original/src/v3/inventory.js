import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const names=['Rafa','Lua','Beto','Cida','Kai'];
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(1);renderer.setSize(innerWidth,innerHeight-65);renderer.outputColorSpace=THREE.SRGBColorSpace;document.body.append(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#ebe9e4');scene.add(new THREE.HemisphereLight('#ffffff','#aaaaaa',2));const key=new THREE.DirectionalLight('#ffffff',2.5);key.position.set(-3,5,4);scene.add(key);
const camera=new THREE.PerspectiveCamera(30,innerWidth/(innerHeight-65),.01,100);camera.position.set(0,1.1,11);const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,1,0);
const models=[];
for(const [i,name]of names.entries()){
 const gltf=await new GLTFLoader().loadAsync('/assets/Modelos%20refeitos%20no%20Pixal/'+name+'.glb');const root=gltf.scene;root.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(root),s=2/(b.max.y-b.min.y),c=b.getCenter(new THREE.Vector3());root.scale.multiplyScalar(s);root.position.set(-c.x*s+(i-2)*1.5,-b.min.y*s,-c.z*s);scene.add(root);models.push({name,root});document.querySelector('#status').textContent=`${models.length}/5 · ${name}`;
}
document.querySelector('#status').textContent='Originais carregados';renderer.setAnimationLoop(()=>{controls.update();renderer.render(scene,camera);});
document.querySelector('#capture').onclick=async()=>{
 const W=520,H=760;renderer.setSize(W,H,false);camera.aspect=W/H;camera.updateProjectionMatrix();
 const sheet=document.createElement('canvas');sheet.width=W*5;sheet.height=H*3;const ctx=sheet.getContext('2d');
 for(const [col,model]of models.entries())for(const [row,angle]of [0,90,180].entries()){
  models.forEach(m=>m.root.visible=m===model);const x=(col-2)*1.5;controls.target.set(x,1,0);camera.position.set(x+Math.sin(angle*Math.PI/180)*4.8,1.1,Math.cos(angle*Math.PI/180)*4.8);controls.update();renderer.render(scene,camera);ctx.drawImage(renderer.domElement,col*W,row*H);ctx.fillStyle='#302720';ctx.font='23px system-ui';ctx.fillText(model.name+' · '+angle+'°',col*W+15,row*H+30);
  const blob=await new Promise(r=>renderer.domElement.toBlob(r,'image/png'));await fetch('/save?path='+encodeURIComponent(`processo_de_criacao/V3_Pixal/01_inventario/${model.name.toLowerCase()}_${angle}.png`),{method:'POST',body:blob});
 }
 const blob=await new Promise(r=>sheet.toBlob(r,'image/png'));await fetch('/save?path=processo_de_criacao/V3_Pixal/01_inventario/elenco_original.png',{method:'POST',body:blob});document.querySelector('#status').textContent='Vistas originais salvas';models.forEach(m=>m.root.visible=true);renderer.setSize(innerWidth,innerHeight-65);camera.aspect=innerWidth/(innerHeight-65);camera.updateProjectionMatrix();controls.target.set(0,1,0);camera.position.set(0,1.1,11);
};
