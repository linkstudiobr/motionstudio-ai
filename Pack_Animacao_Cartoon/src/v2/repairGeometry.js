import * as THREE from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {ellipsoid,tube,loft,smoothSeams} from '../core/geo.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);

// Recorte de triângulos com interpolação de TODOS os atributos; não deixa pontas serrilhadas no punho.
function clip(poly,distance,attributes){
  const out=[];
  for(let i=0;i<poly.length;i++){
    const a=poly[i],b=poly[(i+1)%poly.length],da=distance(a.position),db=distance(b.position);
    if(da>=0)out.push(a);
    if((da>=0)!==(db>=0)){
      const t=da/(da-db),v={};
      for(const [name,n] of attributes)v[name]=a[name].map((x,k)=>x+(b[name][k]-x)*t);
      out.push(v);
    }
  }
  return out;
}
export function repairBody(geo,profile,H,id,semantic){
  const attributes=Object.entries(geo.attributes).map(([name,a])=>[name,a.itemSize]);
  const arrays=Object.fromEntries(attributes.map(([n])=>[n,[]]));
  const ix=geo.index?.array||Array.from({length:geo.attributes.position.count},(_,i)=>i), p=geo.attributes.position;
  let removedPants=0;
  for(let t=0;t<ix.length;t+=3){
    const indices=[ix[t],ix[t+1],ix[t+2]];
    if(id==='beto'){
      const cy=indices.reduce((s,i)=>s+p.getY(i)/H,0)/3,cx=indices.reduce((s,i)=>s+p.getX(i)/H,0)/3;
      if(cy>.647&&cy<.700&&Math.abs(cx)<.110)continue;
    }
    if(profile.rebuildPants){
      const cy=indices.reduce((s,i)=>s+p.getY(i)/H,0)/3;
      const pants=indices.filter(i=>semantic.keys[semantic.labels[i]]==='pants').length;
      if((cy>.090&&cy<.435)||(cy<.57&&cy>.090&&pants>=2)){removedPants++;continue;}
    }
    let poly=indices.map(i=>Object.fromEntries(attributes.map(([name,n])=>[name,Array.from({length:n},(_,k)=>geo.attributes[name].getComponent(i,k))])));
    const wrist=profile.wristX*H;
    poly=clip(poly,p=>wrist-p[0],attributes);poly=clip(poly,p=>wrist+p[0],attributes);
    for(let j=1;j<poly.length-1;j++)for(const vertex of [poly[0],poly[j],poly[j+1]])for(const [name]of attributes)arrays[name].push(...vertex[name]);
  }
  const out=new THREE.BufferGeometry();
  for(const [name,n]of attributes)out.setAttribute(name,new THREE.Float32BufferAttribute(arrays[name],n));
  out.computeVertexNormals();smoothSeams(out,H*1e-5);
  return {geo:mergeVertices(out,H*1e-6),removedPants};
}

// Palma orientada para +Z em T-pose: os quatro dedos são visíveis de frente, com espaço real entre eles.
// Dedos e polegar têm juntas próprias; geometria fechada com pontas arredondadas.
export function handGeometry(profile,H,side){
  const sign=side==='L'?1:-1,L=profile.hand*H, wrist=V(sign*profile.wristX*H,profile.armY*H,profile.armZ*H);
  const point=(x,y,z)=>wrist.clone().add(V(sign*x*L,y*L,z*L));
  const palm=ellipsoid(point(.22,0,0),L*.285,L*.215,L*.105,{w:24,h:16});
  const parts=[{name:'palma_'+side,geo:palm,bone:'Hand_'+side}];
  const joints=[];
  const ys=[.19,.061,-.067,-.195],lengths=[.43,.50,.46,.35],names=['Index','Middle','Ring','Pinky'];
  ys.forEach((y,i)=>{
    const start=point(.40,y,0),end=point(.40+lengths[i],y+(i-1.5)*-.012,-.015);
    const direction=end.clone().sub(start).normalize();
    const mid=start.clone().lerp(end,.52).add(V(0,0,-L*.018));
    // Comprimento até a junta distal; pequena curva natural sem unir os dedos.
    const geo=tube([start.clone().addScaledVector(direction,-L*.06),mid,end],[L*.055,L*.052,L*.045],{radial:12,per:5,ref:V(0,0,1),cap:true});
    const tip=ellipsoid(end,L*.045,L*.045,L*.045,{w:12,h:10});
    const bone=`${names[i]}_${side}`;
    const distal=`${names[i]}Tip_${side}`;
    joints.push({name:bone,position:start,tail:mid},{name:distal,position:mid,tail:end,parent:bone});
    parts.push({name:`dedo_${names[i]}_${side}`,geo:mergeGeometries([geo,tip]),bones:[bone,distal]});
  });
  const start=point(.11,-.18,.015),mid=point(.28,-.32,.035),end=point(.49,-.35,.025);
  const thumb=tube([start,mid,end],[L*.075,L*.066,L*.052],{radial:12,per:5,ref:V(0,0,1)});
  parts.push({name:'polegar_'+side,geo:mergeGeometries([thumb,ellipsoid(end,L*.052,L*.052,L*.052,{w:12,h:10})]),bones:['Thumb_'+side,'ThumbTip_'+side]});
  joints.push({name:'Thumb_'+side,position:start,tail:mid},{name:'ThumbTip_'+side,position:mid,tail:end,parent:'Thumb_'+side});
  return {parts,joints,wrist};
}

export function pantsGeometry(q,H){
  const parts=[];
  for(const [side,s]of [['L',1],['R',-1]]){
    const x=s*q.legX*H,z=q.z*H;
    const rows=[
      {y:.087*H,rx:.048*H,rz:.052*H,x,z},
      {y:.095*H,rx:.050*H,rz:.054*H,x,z},
      {y:.25*H,rx:.047*H,rz:.055*H,x,z},
      {y:.40*H,rx:.049*H,rz:.057*H,x,z},
      {y:.49*H,rx:.057*H,rz:.060*H,x,z},
      {y:.535*H,rx:.059*H,rz:.060*H,x:x*.83,z},
    ];
    parts.push({name:'calca_reconstruida_'+side,geo:loft(rows,{radial:40,per:8}),side});
  }
  return parts;
}

export function betoCollarGeometry(H){
  const neck=loft([{y:.645*H,rx:.043*H,rz:.043*H,z:-.012*H},{y:.682*H,rx:.045*H,rz:.045*H,z:-.012*H},
    {y:.719*H,rx:.045*H,rz:.047*H,z:-.012*H}],{radial:40,per:7});
  const band=loft([{y:.650*H,rx:.116*H,rz:.085*H,z:-.024*H},{y:.666*H,rx:.077*H,rz:.063*H,z:-.022*H},
    {y:.687*H,rx:.058*H,rz:.054*H,z:-.014*H}],{radial:48,per:7,capTop:false,capBottom:false});
  const parts=[{name:'pescoco_reconstruido',geo:neck,material:'skin'},{name:'colarinho_base',geo:band,material:'shirt'}];
  for(const sign of [-1,1]){
    const p=new Float32Array([.018*sign,.684,.043,.093*sign,.652,.067,.038*sign,.612,.104,.012*sign,.650,.079].map(v=>v*H));
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));
    g.setIndex(sign===1?[0,1,2,0,2,3]:[0,2,1,0,3,2]);g.computeVertexNormals();
    parts.push({name:'colarinho_aba_'+sign,geo:g,material:'shirt'});
  }
  return parts;
}

export function betoAccessories(geo,H){
  const ray=new THREE.Raycaster(),surface=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));surface.updateMatrixWorld(true);
  const front=(x,y)=>{
    ray.set(V(x*H,y*H,H),V(0,0,-1));
    let z=ray.intersectObject(surface,false)[0]?.point.z??.075*H;
    // O recorte da gola não deve fazer a correia saltar até a parede traseira do tronco.
    if(y>.610)z=Math.max(z,H*(.105-(y-.55)*.45));
    return z+H*.003;
  };
  const pos=[],uv=[],ix=[],steps=36,width=.012;
  for(let i=0;i<=steps;i++){
    const t=i/steps,y=.350+t*.302,x=(y-.35)*.98-.145;
    for(const s of [-1,1]){
      const px=x+s*width*.715,py=y-s*width*.700;
      pos.push(px*H,py*H,front(px,py));uv.push((s+1)/2,t);
    }
    if(i<steps){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2);}
  }
  const ribbon=new THREE.BufferGeometry();ribbon.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));ribbon.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));ribbon.setIndex(ix);ribbon.computeVertexNormals();
  const polygon=points=>{
    const g=new THREE.BufferGeometry(),p=points.flatMap(([x,y])=>[x*H,y*H,front(x,y)+H*.003]);
    g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(points.flatMap(([x,y])=>[x,y]),2));
    const ix=[];for(let i=1;i<points.length-1;i++)ix.push(0,i,i+1);g.setIndex(ix);g.computeVertexNormals();return g;
  };
  const knot=polygon([[0,.674],[-.012,.664],[-.008,.651],[.008,.651],[.012,.664]]);
  const blade=polygon([[-.007,.652],[-.015,.605],[0,.592],[.015,.605],[.007,.652]]);
  surface.material.dispose();
  return [{name:'correia_bolsa',geo:ribbon,material:'bag'},{name:'gravata_no',geo:knot,material:'tie'},{name:'gravata_lamina',geo:blade,material:'tie'}];
}
