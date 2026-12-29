// V3: os dados Pixal são fontes imutáveis. Somente transformação uniforme e skin.
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildRig,finalizeSkeleton} from '../core/rig.js';
import {Character} from '../core/character.js';
import {buildFaceAtlases,faceMaterial,FaceController} from '../core/face.js';
import {buildAllClips} from '../anim/clips.js';

export const IDS=['rafa','lua','beto','cida','kai'];
const smooth=(a,b,x)=>{const t=THREE.MathUtils.clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
export function dimensions(q){
 const H=q.H,J=Object.fromEntries(Object.entries(q.joints).map(([k,v])=>[k,v.map(x=>x*H)]));
 return {ankleH:q.ankle*H,upperLeg:(q.hip-q.knee)*H,lowerLeg:(q.knee-q.ankle)*H,hipDrop:0,legX:q.legX*H,
  spineLen:(q.chest-q.hip)*H*.46,chestLen:(q.chest-q.hip)*H*.54,neckBase:(q.neck-q.chest)*H,neckLen:(q.head-q.neck)*H,
  shoulderInX:q.shoulderX*H*.32,clavLen:q.shoulderX*H*.68,upperArm:(q.elbowX-q.shoulderX)*H,lowerArm:(q.wristX-q.elbowX)*H,handLen:q.hand*H,footLen:.12*H,
  head:{rx:q.face.width*H*.52,ry:(1-q.head)*H/1.85,rz:.10*H},jointPositions:J};
}
function faceGeometry(geo,q,skin){
 const p=geo.attributes.position,n=geo.attributes.normal,ix=geo.index.array,H=q.H,f=q.face;
 // Mapeamento independente: mesmas expressões, posições medidas em cada cabeça.
 const range=(f.eyeY-f.mouthY)/(.78-.45),top=f.eyeY+.45*range;
 const xmin=-f.width*.5,xmax=f.width*.5,ymin=top-range,ymax=top;
 const pos=[],norm=[],uv=[];
 for(let i=0;i<ix.length;i+=3){
  const a=ix[i],b=ix[i+1],c=ix[i+2];
  const x=(p.getX(a)+p.getX(b)+p.getX(c))/(3*H),y=(p.getY(a)+p.getY(b)+p.getY(c))/(3*H),z=(p.getZ(a)+p.getZ(b)+p.getZ(c))/(3*H);
  if(x<xmin-.005||x>xmax+.005||y<Math.max(ymin,q.head+.004)||y>ymax||z<q.joints.Head[2]||n.getZ(a)+n.getZ(b)+n.getZ(c)<.45||skin[a]+skin[b]+skin[c]<3)continue;
  for(const k of [a,b,c]){
   pos.push(p.getX(k),p.getY(k),p.getZ(k)+.00065*H);norm.push(n.getX(k),n.getY(k),n.getZ(k));
   uv.push((p.getX(k)/H-xmin)/f.width,(p.getY(k)/H-ymin)/range);
  }
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(norm,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
 const si=new Uint16Array(pos.length/3*4),sw=new Float32Array(si.length);for(let i=0;i<sw.length;i+=4){si[i]=5;sw[i]=1;}
 g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));return g;
}
export async function loadPixal(id){
 const q=await(await fetch(`/assets/v3_pixal/rig/${id}.json`)).json();
 const gltf=await new GLTFLoader().loadAsync('/assets/Modelos%20refeitos%20no%20Pixal/'+id[0].toUpperCase()+id.slice(1)+'.glb');
 gltf.scene.updateMatrixWorld(true);let source;gltf.scene.traverse(o=>{if(o.isMesh)source=o;});
 const geo=source.geometry.clone();geo.applyMatrix4(source.matrixWorld);
 const matrix=new THREE.Matrix4().makeScale(q.H/q.heightRaw,q.H/q.heightRaw,q.H/q.heightRaw);matrix.setPosition(...q.originRaw.map(x=>-x*q.H/q.heightRaw));geo.applyMatrix4(matrix);
 const [ib,wb,sb,tb]=await Promise.all(['indices','weights','faceSkin','triangles'].map(k=>fetch(`/assets/v3_pixal/rig/${id}.${k}.bin`).then(r=>r.arrayBuffer())));
 geo.setIndex(new THREE.Uint32BufferAttribute(new Uint32Array(tb),1));
 geo.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(new Uint16Array(ib),4));geo.setAttribute('skinWeight',new THREE.Float32BufferAttribute(new Float32Array(wb),4));
 const group=new THREE.Group();group.name='V3_'+id;
 const dims=dimensions(q),rig=buildRig(dims);group.add(rig.root);finalizeSkeleton(rig,group);
 const body=new THREE.SkinnedMesh(geo,source.material);body.name='corpo_pixal_original';body.frustumCulled=false;group.add(body);body.bind(rig.skeleton,new THREE.Matrix4());
 // Mantém albedo/ORM/normal, UVs, tangentes e todos os fatores PBR do Pixal.
 const f=q.face,range=(f.eyeY-f.mouthY)/.33;
 const style={ink:'#241d24',lineW:4.5,eye:{type:'oval',w:.022,h:.029,x:.165,y:.45},brow:{y:.45-(f.browY-f.eyeY)/range,w:.105,thick:.020,color:'#30242b'},mouth:{y:.78,w:.13},defaultMouth:'smile'};
 const atlases=buildFaceAtlases(style),fg=faceGeometry(geo,q,new Uint8Array(sb)),eyeMat=faceMaterial(atlases.eyes),mouthMat=faceMaterial(atlases.mouth);
 for(const [name,mat]of [['rosto_olhos',eyeMat],['rosto_boca',mouthMat]]){const m=new THREE.SkinnedMesh(fg,mat);m.name=name;m.frustumCulled=false;m.renderOrder=2;group.add(m);m.bind(rig.skeleton,new THREE.Matrix4());}
 const face=new FaceController(eyeMat,mouthMat,style);
 const def={id,name:id[0].toUpperCase()+id.slice(1),bio:'Pixal · textura original',dims,face:style,palette:{skin:'#e7b395',vest:'#4268ae'}};
 const c=new Character({def,group,rig,face,faceAtlases:atlases});c.version='v3';c.calibration=q;c.body=body;
 const clips=buildAllClips(rig,{armSpread:{beto:16,cida:12,rafa:8,lua:7,kai:3}[id]});
 // O clip original supunha joelho e quadril na mesma profundidade. Aqui o
 // deslocamento usa as juntas medidas e mantém a sola na mesma altura no assento.
 const sit=clips.find(c=>c.name==='sit'),track=sit.tracks.find(t=>t.name==='Hips.position');
 // Retarget da posição sentada: as pernas Pixal têm profundidades próprias no
 // repouso. Alinha o fêmur para frente, a canela para baixo e a sola horizontal.
 for(const side of ['L','R']){
  const sign=side==='L'?1:-1;
  const thigh=rig.joints['LowerLeg_'+side].clone().sub(rig.joints['UpperLeg_'+side]).normalize();
  const shin=rig.joints['Foot_'+side].clone().sub(rig.joints['LowerLeg_'+side]).normalize();
  const upper=new THREE.Quaternion().setFromUnitVectors(thigh,new THREE.Vector3(sign*.055,-.025,1).normalize());
  const worldShin=new THREE.Quaternion().setFromUnitVectors(shin,new THREE.Vector3(0,-1,0));
  const lower=upper.clone().invert().multiply(worldShin),foot=worldShin.clone().invert();
  for(const [bone,quat]of [['UpperLeg_',upper],['LowerLeg_',lower],['Foot_',foot]]){
   const t=sit.tracks.find(t=>t.name===bone+side+'.quaternion');for(let f=0;f<t.times.length;f++)quat.toArray(t.values,f*4);
  }
 }
 c.addClips(clips);
 // Contato da sola medido sobre a malha real em todos os frames do clip sentado.
 const foot=[];for(let i=0;i<geo.attributes.position.count;i+=7)if(geo.attributes.position.getY(i)<q.ankle*q.H*.65)foot.push(i);
 const v=new THREE.Vector3(),corrections=[];
 for(let f=0;f<track.times.length;f++){
  c.setPose('sit',Math.min(track.times[f],sit.duration-.00001));group.updateMatrixWorld(true);rig.skeleton.update();
  let min=Infinity;for(const k of foot){body.getVertexPosition(k,v);min=Math.min(min,v.y);}
  corrections.push(-min+.003);
 }
 for(let f=0;f<corrections.length;f++)track.values[f*3+1]+=corrections[f];
 c.seatCorrections=corrections;
 c.mixer.stopAllAction();rig.skeleton.pose();c.play('idle',{fade:0});
 // O assento recebe a base dos quadris; pernas do banco ficam fora da silhueta.
 c.stool.position.z=rig.joints.Hips.z-dims.upperLeg*.85;
 const seatShift=track.values[1]-rig.joints.Hips.y+dims.upperLeg+.06-.045*q.H;
 for(const o of c.stool.children)o.position.y+=seatShift;
 c.sourceMaterial=source.material;c.faceGeometry=fg;return c;
}
