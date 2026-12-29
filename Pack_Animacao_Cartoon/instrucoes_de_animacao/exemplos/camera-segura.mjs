import * as THREE from 'three';
// Grade de raios contra piso + parede de fundo + parede esquerda.
// Checagem parcial: não representa móveis, atores, materiais ou um cenário infinito.
export function roomCoverage(camera,{width=8,depth=6,height=2.85,columns=11,rows=9}={}){
 const origin=camera.getWorldPosition(new THREE.Vector3());
 if(origin.x<=-width/2+.03||origin.z<=-depth/2+.03||origin.y<=.03)return {pass:false,reason:'Câmera atrás da parede ou abaixo do piso',uncovered:columns*rows,samples:columns*rows};
 camera.updateMatrixWorld(true);const raycaster=new THREE.Raycaster(),point=new THREE.Vector3();let uncovered=0;
 const inside=(v,a,b)=>v>=a-1e-7&&v<=b+1e-7;
 function hit(ray,axis,value,bounds){const d=ray.direction[axis];if(Math.abs(d)<1e-9)return false;const distance=(value-origin[axis])/d;if(distance<camera.near||distance>camera.far)return false;ray.at(distance,point);return bounds.every(([a,lo,hi])=>inside(point[a],lo,hi));}
 for(let iy=0;iy<rows;iy++)for(let ix=0;ix<columns;ix++){
  raycaster.setFromCamera(new THREE.Vector2(ix/(columns-1)*2-1,iy/(rows-1)*2-1),camera);const ray=raycaster.ray;
  const covered=hit(ray,'y',0,[['x',-width/2,width/2],['z',-depth/2,depth/2]])||hit(ray,'z',-depth/2,[['x',-width/2,width/2],['y',0,height]])||hit(ray,'x',-width/2,[['z',-depth/2,depth/2],['y',0,height]]);
  if(!covered)uncovered++;
 }
 return {pass:uncovered===0,uncovered,samples:columns*rows,reason:uncovered?'Parte da grade vê além do conjunto':'Grade coberta pelo piso/paredes; revisão visual ainda necessária'};
}
export function makeCamera({position,target,fov=38},aspect=16/9){const camera=new THREE.PerspectiveCamera(fov,aspect,.03,100);camera.position.fromArray(position);camera.lookAt(new THREE.Vector3().fromArray(target));camera.updateMatrixWorld(true);return camera;}
