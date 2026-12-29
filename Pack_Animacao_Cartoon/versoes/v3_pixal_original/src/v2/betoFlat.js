import * as THREE from 'three';

export const BETO_PALETTE={skin:'#f2b77f',hair:'#39332d',vest:'#386e9f',shirt:'#f4ead6',tie:'#28384c',pants:'#686962',shoe:'#292724',bag:'#85552d'};

// Reference colors identify garment regions; depth rules distinguish face and back hair.
// The result contains only constant material colors, without any RGB projection or UV blend.
export function buildFlatBeto(gltf,reference){
 gltf.scene.updateMatrixWorld(true);let source;
 gltf.scene.traverse(o=>{if(o.isMesh&&!source)source=o;});
 const geo=source.geometry.clone().applyMatrix4(source.matrixWorld);geo.computeBoundingBox();
 const b=geo.boundingBox,center=b.getCenter(new THREE.Vector3()),height=b.max.y-b.min.y;
 geo.translate(-center.x,-b.min.y,-center.z);geo.scale(2/height,2/height,2/height);
 const p=geo.attributes.position,ix=geo.index.array,keys=Object.keys(BETO_PALETTE),labels=new Uint8Array(ix.length/3);
 const canvas=document.createElement('canvas');canvas.width=reference.width;canvas.height=reference.height;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(reference,0,0);const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;
 let x0=canvas.width,y0=canvas.height,x1=0,y1=0;
 for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){const o=(y*canvas.width+x)*4;if(765-pixels[o]-pixels[o+1]-pixels[o+2]>65){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}}
 const bounds=new THREE.Box3().setFromBufferAttribute(p);
 const rgb=(x,y)=>{const sx=Math.max(0,Math.min(canvas.width-1,Math.round(x0+(x*2-bounds.min.x)/(bounds.max.x-bounds.min.x)*(x1-x0)))),sy=Math.max(0,Math.min(canvas.height-1,Math.round(y0+(1-y)*(y1-y0)))),o=(sy*canvas.width+sx)*4;return [pixels[o]/255,pixels[o+1]/255,pixels[o+2]/255];};
 for(let f=0;f<labels.length;f++){
  const ids=[ix[f*3],ix[f*3+1],ix[f*3+2]];
  const x=ids.reduce((s,i)=>s+p.getX(i),0)/6,y=ids.reduce((s,i)=>s+p.getY(i),0)/6,z=ids.reduce((s,i)=>s+p.getZ(i),0)/6,ax=Math.abs(x);
  const [r,g,bl]=rgb(x,y),luma=.3*r+.59*g+.11*bl;
  const peach=r>g+.075&&r>bl+.15&&luma>.43;
  const brown=r>g*1.16&&g>bl*1.12&&r-bl>.12&&luma<.62;
  let k='vest';
  if(y>.675&&ax<.20){
   k=luma<.33?'hair':'skin';
   if(y>.955)k='hair';
   if(z<-.018&&y>.765)k='hair';
   if(y<.745&&z>-.04)k='skin';
   if(peach&&ax>.124&&y<.86)k='skin';
  }else if(ax>.185&&y>.485&&y<.667){
   k=peach||ax>.418?'skin':'shirt';
  }else if(y<.15){k=luma<.27?'shoe':'pants';
  }else if(y<.338){k=brown&&x<-.12&&y>.23?'bag':'pants';
  }else{
   if(brown)k='bag';
   else if(y>.595&&luma>.70)k='shirt';
   else if(y>.598&&ax<.052&&z>.015&&luma<.34)k='tie';
   else if(y>.66&&ax<.060)k='skin';
  }
  labels[f]=keys.indexOf(k);
 }
 // Weld only for region connectivity. The AI-generated positions and triangles stay intact.
 const welded=new Uint32Array(p.count),map=new Map();let count=0;
 for(let i=0;i<p.count;i++){const key=`${Math.round(p.getX(i)*1e5)},${Math.round(p.getY(i)*1e5)},${Math.round(p.getZ(i)*1e5)}`;if(!map.has(key))map.set(key,count++);welded[i]=map.get(key);}
 const edges=new Map(),neighbors=Array.from({length:labels.length},()=>[]);
 for(let f=0;f<labels.length;f++)for(let e=0;e<3;e++){
  const a=welded[ix[f*3+e]],b=welded[ix[f*3+(e+1)%3]],key=Math.min(a,b)*count+Math.max(a,b),old=edges.get(key);
  if(old!==undefined){neighbors[f].push(old);neighbors[old].push(f);}else edges.set(key,f);
 }
 const visited=new Uint8Array(labels.length);let removed=0;
 for(let f=0;f<labels.length;f++){
  if(visited[f])continue;const label=labels[f],component=[f],votes=new Uint32Array(keys.length);visited[f]=1;
  for(let at=0;at<component.length;at++)for(const n of neighbors[component[at]]){
   if(labels[n]===label){if(!visited[n]){visited[n]=1;component.push(n);}}else votes[labels[n]]++;
  }
  if(component.length<16){let best=label;for(let k=0;k<keys.length;k++)if(votes[k]>votes[best])best=k;if(votes[best])for(const n of component){labels[n]=best;removed++;}}
 }
 const grouped=keys.map(()=>[]);for(let f=0;f<labels.length;f++)grouped[labels[f]].push(ix[f*3],ix[f*3+1],ix[f*3+2]);
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',p.clone());geometry.setAttribute('normal',geo.attributes.normal.clone());geometry.setIndex(grouped.flat());
 let start=0;for(let k=0;k<keys.length;k++){if(grouped[k].length)geometry.addGroup(start,grouped[k].length,k);start+=grouped[k].length;}
 const materials=keys.map(name=>new THREE.MeshStandardMaterial({name,color:BETO_PALETTE[name],roughness:1,metalness:0,side:THREE.DoubleSide}));
 const body=new THREE.Mesh(geometry,materials);body.name='Beto_Cores_Solidas';
 return {body,keys,stats:{triangles:labels.length,vertices:p.count,small_region_faces_cleaned:removed,reference_box:[x0,y0,x1,y1],parts:Object.fromEntries(keys.map((k,i)=>[k,grouped[i].length/3])),colors:BETO_PALETTE,has_base_color_textures:false}};
}

export function addButtonNose(body){
 body.updateMatrixWorld(true);
 const y=1.555,x=0,ray=new THREE.Raycaster(new THREE.Vector3(x,y,3),new THREE.Vector3(0,0,-1));
 const hit=ray.intersectObject(body,false)[0];if(!hit)throw new Error('Não foi possível localizar a superfície do rosto para o nariz.');
 const geometry=new THREE.SphereGeometry(1,32,24);geometry.scale(.049,.045,.061);geometry.translate(x,y,hit.point.z+.013);
 const nose=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({name:'pele_nariz',color:BETO_PALETTE.skin,roughness:1,metalness:0}));nose.name='Nariz_3D';
 return {nose,measurement:{surface_z:hit.point.z,tip_z:hit.point.z+.074,protrusion:.074,center:[x,y,hit.point.z+.013],radii:[.049,.045,.061]}};
}

export function celMaterial(color,light){
 return new THREE.ShaderMaterial({uniforms:{base:{value:new THREE.Color(color)},light:{value:light}},
  vertexShader:'varying vec3 nWorld; void main(){nWorld=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 base; uniform vec3 light; varying vec3 nWorld; void main(){vec3 n=normalize(nWorld);if(!gl_FrontFacing)n=-n;float d=dot(n,normalize(light));float lit=smoothstep(.12,.145,d);vec3 shade=base*vec3(.62,.67,.76);gl_FragColor=vec4(mix(shade,base,lit),1.);\n#include <colorspace_fragment>\n}',side:THREE.DoubleSide,toneMapped:false});
}

export function outlineMesh(mesh,width=.006){
 const g=mesh.geometry.clone(),p=g.attributes.position,n=g.attributes.normal;
 for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+n.getX(i)*width,p.getY(i)+n.getY(i)*width,p.getZ(i)+n.getZ(i)*width);
 g.clearGroups();const a=g.index.array;for(let i=0;i<a.length;i+=3){const t=a[i+1];a[i+1]=a[i+2];a[i+2]=t;}
 const line=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:'#171411',side:THREE.FrontSide,toneMapped:false}));line.name=mesh.name+'_Contorno';
 return line;
}
