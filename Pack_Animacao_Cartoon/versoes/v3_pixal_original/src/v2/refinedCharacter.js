import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildRig,finalizeSkeleton,skinGeometry} from '../core/rig.js';
import {toonMaterial,outlineMaterial} from '../core/toon.js';
import {smoothSeams} from '../core/geo.js';
import {buildFaceAtlases,faceMaterial,FaceController,FACE_SPAN} from '../core/face.js';
import {Character} from '../core/character.js';
import {collect,adjacency,faceDecal} from './trellis.js';
import {FACE_CALIBRATION,frontVisibility} from './faceCalibration.js';
import {QUALITY_PROFILES} from './qualityProfiles.js';
import {cleanAlbedo} from './cleanAlbedo.js';
import {anatomicalDimensions,anatomicalWeights} from './anatomicalSkin.js';
import {repairBody,handGeometry,pantsGeometry,betoCollarGeometry,betoAccessories} from './repairGeometry.js';
import {conditionWeights} from './conditionWeights.js';

export async function loadRefinedCharacter(def){
  const progress=async stage=>{
    def.onProgress?.(stage);
    await new Promise(r=>setTimeout(r,0));
  };
  await progress('abrindo GLB');
  const H=def.height,q=QUALITY_PROFILES[def.id];
  let {geo,map}=collect(await new GLTFLoader().loadAsync(def.glb));
  if(def.preRotate)geo.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...def.preRotate.map(d=>d*Math.PI/180))));
  geo.computeBoundingBox();const bb=geo.boundingBox,s=H/(bb.max.y-bb.min.y);
  geo.translate(-(bb.max.x+bb.min.x)/2,-bb.min.y,-(bb.max.z+bb.min.z)/2);geo.scale(s,s,s);
  geo.computeVertexNormals();smoothSeams(geo,H*1e-5);
  await progress('classificando materiais');
  const semantic=cleanAlbedo(geo,map.image,q,def.id,H,adjacency(geo));
  await progress('usando âncoras calibradas');
  // Usar as âncoras já medidas evita repetir a otimização frontal a cada abertura do estúdio.
  const calibration=FACE_CALIBRATION[def.id];
  await progress('recortando malha');
  const repaired=repairBody(geo,q,H,def.id,semantic);geo=repaired.geo;
  const palette=semantic.keys.map(k=>new THREE.Color(q.colors[k]));
  const labels=new Uint8Array(geo.attributes.position.count),col=geo.attributes.color;
  for(let i=0;i<labels.length;i++){
    let best=Infinity;
    palette.forEach((c,k)=>{const d=(col.getX(i)-c.r)**2+(col.getY(i)-c.g)**2+(col.getZ(i)-c.b)**2;if(d<best){best=d;labels[i]=k;}});
  }
  const cleanSemantic={keys:semantic.keys,labels};
  const dims=anatomicalDimensions(q,H),rig=buildRig(dims),group=new THREE.Group();
  group.name=def.id+'_v2_revisado';group.add(rig.root);
  // Juntas dos dedos acrescentadas à lista de joints ANTES de calcular inverse binds.
  const hands=['L','R'].map(side=>({side,...handGeometry(q,H,side)}));
  for(const hand of hands)for(const j of hand.joints){
    const parent=j.parent||'Hand_'+hand.side;
    const b=new THREE.Bone();b.name=j.name;b.position.copy(j.position).sub(rig.joints[parent]);
    rig.bones[parent].add(b);rig.index[b.name]=rig.list.length;rig.list.push(b);rig.bones[b.name]=b;
    rig.joints[b.name]=j.position;rig.tails[b.name]=j.tail||j.position.clone();
  }
  finalizeSkeleton(rig,group);
  await progress('pesos e mãos');
  anatomicalWeights(geo,rig,q,H,cleanSemantic,def.id);
  conditionWeights(geo,rig,adjacency(geo),q,H,{iterations:def.id==='beto'?64:def.id==='rafa'?48:32});
  const add=(name,g,material,line=.55)=>{
    const mesh=new THREE.SkinnedMesh(g,material);mesh.name=name;mesh.frustumCulled=false;group.add(mesh);mesh.bind(rig.skeleton,new THREE.Matrix4());
    if(line){const outline=new THREE.SkinnedMesh(g,outlineMaterial(def.lineTint||'#30212b',line,.0045));
      outline.name=name+'_contorno';outline.userData.isOutline=true;outline.frustumCulled=false;group.add(outline);outline.bind(rig.skeleton,new THREE.Matrix4());}
    return mesh;
  };
  add('corpo_trellis',geo,toonMaterial({name:def.id+'_albedo_limpo',vertexColors:true,litBias:.18,shadeMix:.65}),.60);
  const skin=toonMaterial({name:'pele_maos',color:q.colors.skin,litBias:.34,shadeMix:.48});
  for(const hand of hands)for(const part of hand.parts){
    skinGeometry(part.geo,rig,part.bones||[part.bone],{power:5});add(part.name,part.geo,skin,part.name.startsWith('palma')?.30:.22);
  }
  if(q.rebuildPants){
    const mat=toonMaterial({name:'calca_lua_reconstruida',color:q.colors.pants,litBias:.18,shadeMix:.58});
    for(const part of pantsGeometry(q,H)){
      anatomicalWeights(part.geo,rig,q,H,null,def.id);add(part.name,part.geo,mat,.48);
    }
  }
  if(def.id==='beto'){
    for(const part of [...betoCollarGeometry(H),...betoAccessories(geo,H)]){
      anatomicalWeights(part.geo,rig,q,H,{keys:[part.material],labels:new Uint8Array(part.geo.attributes.position.count)},def.id);
      const material=toonMaterial({name:part.name,color:q.colors[part.material],litBias:.26,shadeMix:.55,side:THREE.DoubleSide});
      add(part.name,part.geo,material,part.material==='skin'?0:.15);
    }
  }
  if(def.id==='kai'){
    // A textura antiga descrevia as almofadas. Reconstruir o volume mantém os fones legíveis
    // mesmo com o albedo chapado, sem pintar uma mancha branca sobre os ombros do casaco.
    const shell=toonMaterial({name:'fones_carcaça',color:'#e8e3dc',litBias:.12,shadeMix:.7});
    const padding=toonMaterial({name:'fones_almofada',color:'#797785',litBias:.15,shadeMix:.65});
    for(const [side,sign]of [['L',1],['R',-1]]){
      const x=sign*.085*H,y=.800*H,z=.079*H;
      const ring=new THREE.TorusGeometry(.024*H,.007*H,12,48);ring.scale(.85,1,1);ring.translate(x,y,z);
      skinGeometry(ring,rig,['Chest']);add('fone_aro_'+side,ring,shell,.18);
      const cushion=new THREE.CircleGeometry(.020*H,40);cushion.scale(.85,1,1);cushion.translate(x,y,z-.002*H);
      skinGeometry(cushion,rig,['Chest']);add('fone_almofada_'+side,cushion,padding,0);
    }
    const points=[[-.085,.800,.075],[-.088,.812,.012],[-.065,.818,-.053],[0,.820,-.066],[.065,.818,-.053],[.088,.812,.012],[.085,.800,.075]].map(p=>new THREE.Vector3(...p.map(v=>v*H)));
    const band=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),72,.0045*H,10,false);
    skinGeometry(band,rig,['Chest']);add('fones_arco_pescoco',band,shell,.18);
  }
  const st=def.face,rx=calibration.rx*H,ry=calibration.ry*H;
  const hc=new THREE.Vector3(calibration.x*H,calibration.y*H,0);
  const eyeDist=rx*st.eye.x*4*FACE_SPAN,eyeY=hc.y+(.5-st.eye.y)*2*FACE_SPAN*ry;
  const eL=[hc.x+eyeDist/2,eyeY],eR=[hc.x-eyeDist/2,eyeY];
  let zf=-Infinity;const p=geo.attributes.position;
  for(let i=0;i<p.count;i++)if(cleanSemantic.keys[labels[i]]==='skin'&&Math.abs(p.getX(i)-hc.x)<rx*.5&&Math.abs(p.getY(i)-hc.y)<ry*.5)zf=Math.max(zf,p.getZ(i));
  hc.z=(Number.isFinite(zf)?zf:.07*H)-ry*1.1;
  const visibleAt=frontVisibility(geo,{c:hc,rx,ry},H);
  const fg=faceDecal(geo,{c:hc,rx,ry},{skinOnly:i=>cleanSemantic.keys[labels[i]]==='skin',visibleAt});
  await progress('rosto');
  skinGeometry(fg,rig,['Head']);
  const atlases=buildFaceAtlases(st),eyeMat=faceMaterial(atlases.eyes),mouthMat=faceMaterial(atlases.mouth);
  add('rosto_olhos',fg,eyeMat,0);add('rosto_boca',fg.clone(),mouthMat,0);
  if(def.id==='cida'){
    // A armação anterior estava pintada na textura. Aqui ela tem volume e segue a cabeça.
    const ray=new THREE.Raycaster(),surface=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));
    surface.updateMatrixWorld(true);
    const frontAt=(x,y)=>{ray.set(new THREE.Vector3(x,y,H),new THREE.Vector3(0,0,-1));return ray.intersectObject(surface,false)[0]?.point.z??zf;};
    const gold=toonMaterial({name:'armacao_oculos',color:q.colors.glasses,shadeMix:.45,litBias:.3});
    const radius=eyeDist*.43;
    for(const [i,eye]of [eL,eR].entries()){
      const points=[];
      for(let j=0;j<64;j++){
        const a=j/64*Math.PI*2,x=eye[0]+Math.cos(a)*radius,y=eye[1]+Math.sin(a)*radius;
        points.push(new THREE.Vector3(x,y,frontAt(x,y)+H*.003));
      }
      const ring=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points,true),96,H*.0016,8,true);
      skinGeometry(ring,rig,['Head']);add('oculos_aro_'+i,ring,gold,.12);
    }
    const left=Math.min(eL[0],eR[0])+radius,right=Math.max(eL[0],eR[0])-radius;
    const bridgePoints=[];for(let j=0;j<=8;j++){const x=left+(right-left)*j/8,y=eyeY+Math.sin(j/8*Math.PI)*H*.004;bridgePoints.push(new THREE.Vector3(x,y,frontAt(x,y)+H*.004));}
    const bridge=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bridgePoints),24,H*.0015,8,false);
    skinGeometry(bridge,rig,['Head']);add('oculos_ponte',bridge,gold,.12);
    surface.material.dispose();
  }
  const face=new FaceController(eyeMat,mouthMat,st);
  await progress('runtime');
  rig.headCenter.set(0,(q.head+1)*H/2,q.z*H);
  const c=new Character({def:{...def,dims},group,rig,face,faceAtlases:atlases});
  c.version='v2';c.faceFit={c:hc,rx,ry};c.projection={calibration:'src/v2/faceCalibration.js'};
  c.measured={H,profile:q,headCenter:rig.headCenter.toArray()};
  c.quality={revision:1,albedo:'cores lineares por vértice, sem iluminação pintada',materials:semantic.stats,removedPants:repaired.removedPants,
    handParts:hands.reduce((n,h)=>n+h.parts.length,0),fingerJoints:20};
  return c;
}
