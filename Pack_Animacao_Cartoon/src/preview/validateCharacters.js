import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

const point=new THREE.Vector3();
const skinned=c=>{const out=[];c.group.traverse(o=>{if(o.isSkinnedMesh&&!o.userData.isOutline&&o.material.name!=='face')out.push(o);});return out;};
const positions=(meshes)=>meshes.flatMap(m=>{
  const out=[];for(let i=0;i<m.geometry.attributes.position.count;i+=Math.max(1,Math.floor(m.geometry.attributes.position.count/600)))out.push(m.getVertexPosition(i,new THREE.Vector3()));return out;
});

export async function validateCharacters(chars){
  const result={date:new Date().toISOString(),characters:[],failures:[]};
  const fail=(id,message)=>result.failures.push(`${id}: ${message}`);
  for(const c of chars){
    const H=c.def.height,meshes=skinned(c),q=c.measured.profile;
    const row={id:c.id,joints:c.rig.list.length,meshes:meshes.length,vertices:0,weightError:0,invalidIndices:0,
      bindError:0,oppositeLegInfluences:0,clips:[],minSitY:Infinity,maxEdgeStretch:0};
    c.group.position.set(0,0,0);c.group.rotation.set(0,0,0);c.mixer.stopAllAction();
    for(const b of c.rig.list){b.quaternion.identity();b.position.copy(c.rig.joints[b.name]).sub(b.parent?.isBone?c.rig.joints[b.parent.name]:new THREE.Vector3());}
    c.group.updateMatrixWorld(true);
    for(const mesh of meshes){
      const g=mesh.geometry,p=g.attributes.position,si=g.attributes.skinIndex,sw=g.attributes.skinWeight;row.vertices+=p.count;
      for(let i=0;i<p.count;i++){
        let sum=0;
        for(let j=0;j<4;j++){
          const w=sw.getComponent(i,j),index=si.getComponent(i,j);sum+=w;
          if(!Number.isFinite(w)||w<0||index>=c.rig.list.length)row.invalidIndices++;
          const bone=c.rig.list[index]?.name;
          const cloth=q.longCoat&&(Math.abs(p.getX(i)/H)>.070||p.getZ(i)/H<q.z-.035||p.getZ(i)/H>q.z+.044);
          if(!q.skirt&&!cloth&&p.getY(i)<(q.crotch-.012)*H&&Math.abs(p.getX(i))>.012*H&&w>1e-5&&/Leg|Foot|Toe/.test(bone)){
            if((p.getX(i)>0&&bone.endsWith('_R'))||(p.getX(i)<0&&bone.endsWith('_L')))row.oppositeLegInfluences++;
          }
        }
        row.weightError=Math.max(row.weightError,Math.abs(sum-1));
        if(i%19===0)row.bindError=Math.max(row.bindError,mesh.getVertexPosition(i,point).distanceTo(new THREE.Vector3().fromBufferAttribute(p,i))/H);
      }
    }
    if(row.invalidIndices)fail(c.id,'pesos ou índices inválidos');
    if(row.weightError>2e-6)fail(c.id,`normalização ${row.weightError}`);
    if(row.bindError>1e-6)fail(c.id,`repouso não cancela bind: ${row.bindError}`);
    if(row.oppositeLegInfluences)fail(c.id,'influência da perna oposta');
    const body=c.group.getObjectByName('corpo_trellis'),p=body.geometry.attributes.position,ix=body.geometry.index.array;
    // Arestas em todas as regiões, amostradas de forma determinística. Ignorar arestas degeneradas.
    const edges=[];
    for(let t=0;t<ix.length;t+=Math.max(3,Math.floor(ix.length/1800/3)*3)){
      const a=ix[t],b=ix[t+1],len=new THREE.Vector3().fromBufferAttribute(p,a).distanceTo(new THREE.Vector3().fromBufferAttribute(p,b));
      if(len>H*.0005)edges.push([a,b,len]);
    }
    const pa=new THREE.Vector3(),pb=new THREE.Vector3();
    for(const [name,action]of Object.entries(c.actions)){
      const clip=action.getClip(),times=[0,.23,.51,.79].map(f=>clip.duration*f);
      let first=null,motion=0,finite=true,maxStretch=0,worstEdge=null;
      for(const t of times){
        c.setPose(name,t);c.group.updateMatrixWorld(true);
        const now=positions(meshes);
        if(!first)first=now;
        for(let i=0;i<now.length;i++){
          if(!now[i].toArray().every(Number.isFinite))finite=false;
          motion=Math.max(motion,now[i].distanceTo(first[i])/H);
        }
        for(const [a,b,len]of edges){body.getVertexPosition(a,pa);body.getVertexPosition(b,pb);const ratio=pa.distanceTo(pb)/len;
          if(ratio>maxStretch){maxStretch=ratio;worstEdge={t,a,b,rest:[a,b].map(i=>new THREE.Vector3().fromBufferAttribute(p,i).divideScalar(H).toArray()),
            weights:[a,b].map(i=>Array.from({length:4},(_,k)=>[c.rig.list[body.geometry.attributes.skinIndex.getComponent(i,k)].name,body.geometry.attributes.skinWeight.getComponent(i,k)]))};}}
      }
      if(!finite||motion<1e-6)fail(c.id,`${name}: deformação inválida ou sem movimento medido`);
      if(maxStretch>6)fail(c.id,`${name}: aresta esticada ${maxStretch.toFixed(2)}×`);
      row.clips.push({name,samples:times.length,finite,motionH:motion,maxEdgeStretch:maxStretch,worstEdge});
      row.maxEdgeStretch=Math.max(row.maxEdgeStretch,maxStretch);
      await new Promise(r=>setTimeout(r,0));
    }
    c.setPose('sit',1);c.group.updateMatrixWorld(true);
    for(const mesh of meshes)for(let i=0;i<mesh.geometry.attributes.position.count;i+=3){mesh.getVertexPosition(i,point);row.minSitY=Math.min(row.minSitY,point.y/H);}
    for(const side of ['L','R']){
      const hip=c.rig.bones['UpperLeg_'+side].getWorldPosition(new THREE.Vector3()),knee=c.rig.bones['LowerLeg_'+side].getWorldPosition(new THREE.Vector3()),ankle=c.rig.bones['Foot_'+side].getWorldPosition(new THREE.Vector3());
      const a=hip.clone().sub(knee).normalize(),b=ankle.clone().sub(knee).normalize(),angle=THREE.MathUtils.radToDeg(a.angleTo(b));
      row['sitKneeAngle'+side]=angle;
      if(angle<80||angle>108)fail(c.id,`joelho ${side} ao sentar: ${angle}`);
    }
    if(row.minSitY<-.035)fail(c.id,`malha atravessa chão ao sentar (${row.minSitY.toFixed(4)}H)`);
    result.characters.push(row);
  }
  return result;
}

export async function validateExports(chars){
  const report={characters:[],failures:[]};
  for(const c of chars){
    const url=`assets/v2_trellis/export_revisado/${c.id}.glb`,gltf=await new GLTFLoader().loadAsync(url);
    const row={id:c.id,animations:gltf.animations.length,joints:0,colorMeshes:0,maxPoseDifferenceH:0};
    gltf.scene.traverse(o=>{if(o.isBone)row.joints++;if(o.isMesh&&o.geometry.attributes.color)row.colorMeshes++;});
    const mixer=new THREE.AnimationMixer(gltf.scene);
    for(const name of ['idle','sit','walk','wave','point','run']){
      const clip=gltf.animations.find(a=>a.name===name);
      if(!clip){report.failures.push(`${c.id}: falta ${name}`);continue;}
      mixer.stopAllAction();const action=mixer.clipAction(clip);action.play();action.time=clip.duration*.23;mixer.update(0);
      c.setPose(name,clip.duration*.23);c.group.updateMatrixWorld(true);gltf.scene.updateMatrixWorld(true);
      for(const src of skinned(c)){
        const target=gltf.scene.getObjectByName(src.name);
        if(!target){report.failures.push(`${c.id}: falta malha ${src.name}`);continue;}
        for(let i=0;i<src.geometry.attributes.position.count;i+=Math.max(1,Math.floor(src.geometry.attributes.position.count/100))){
          const a=src.getVertexPosition(i,new THREE.Vector3()),b=target.getVertexPosition(i,new THREE.Vector3());
          row.maxPoseDifferenceH=Math.max(row.maxPoseDifferenceH,a.distanceTo(b)/c.def.height);
        }
      }
    }
    if(row.animations!==18||row.joints!==c.rig.list.length||!row.colorMeshes||row.maxPoseDifferenceH>1e-5)report.failures.push(`${c.id}: GLB não coincide com o estúdio`);
    report.characters.push(row);
    gltf.scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();const mats=Array.isArray(o.material)?o.material:[o.material];mats.forEach(m=>m.dispose());}});
  }
  return report;
}
