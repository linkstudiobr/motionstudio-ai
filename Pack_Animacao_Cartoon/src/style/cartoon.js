// Estilo compartilhado do elenco e dos cenários. As imagens originais não são editadas.
import * as THREE from 'three';

const declarations=`
uniform float uCartoon, uDots, uDotSpacing, uThreshold;
uniform vec3 uComicLight, uShadowTint, uDeepTint;
`;
const shading=`
vec3 comicL = normalize(mat3(viewMatrix) * uComicLight);
float comicN = dot(normalize(comicSurfaceNormal), comicL);
float comicShadow = step(0.5, getShadowMask());
float comicBand = step(uThreshold, comicN) * comicShadow;
float comicDeep = step(-0.48, comicN);
vec3 comicShade = mix(uDeepTint, uShadowTint, comicDeep);
vec3 comicColor = diffuseColor.rgb * mix(comicShade, vec3(1.0), comicBand);
// Retícula em espaço de tela: não pinta nem substitui o albedo/UV do asset.
vec2 paper = gl_FragCoord.xy / max(2.0, uDotSpacing);
paper = mat2(0.866,-0.5,0.5,0.866) * paper;
float radius = mix(0.26,0.19,comicDeep);
float dotDist = length(fract(paper)-0.5);
float dotAA = max(fwidth(dotDist),0.025);
float dots = 1.0-smoothstep(radius-dotAA,radius+dotAA,dotDist);
comicColor *= 1.0 - dots * uDots * (1.0-comicBand) * 0.5;
comicColor += totalEmissiveRadiance;
outgoingLight = mix(outgoingLight,comicColor,uCartoon);
`;
const outlineVert=`
#include <common>
#include <skinning_pars_vertex>
attribute vec3 aOutlineNormal;
uniform vec2 uViewport;
uniform float uInkWidth;
void main(){
 #include <beginnormal_vertex>
 objectNormal=aOutlineNormal;
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <begin_vertex>
 #include <skinning_vertex>
 vec4 mv=modelViewMatrix*vec4(transformed,1.0);
 vec4 clip=projectionMatrix*mv;
 vec3 vn=normalize(normalMatrix*objectNormal);
 vec2 dir=(projectionMatrix*vec4(vn,0.0)).xy;
 dir/=max(length(dir),0.0001);
 clip.xy+=dir*2.0*uInkWidth/uViewport*clip.w;
 clip.z+=0.00008*clip.w;
 gl_Position=clip;
}`;
const outlineFrag=`uniform vec3 uInk;void main(){gl_FragColor=vec4(uInk,1.0);#include <colorspace_fragment>}`.replace(';#include',';\n#include');

/** Normais para o casco de contorno: soldagem lógica, sem alterar as normais do corpo. */
export function inkNormals(geometry){
 const p=geometry.attributes.position,n=geometry.attributes.normal;
 const groups=new Map(),keys=new Array(p.count),out=new Float32Array(p.count*3);
 for(let i=0;i<p.count;i++){
  const k=`${Math.round(p.getX(i)*1e5)},${Math.round(p.getY(i)*1e5)},${Math.round(p.getZ(i)*1e5)}`;keys[i]=k;
  let a=groups.get(k);if(!a){a=[0,0,0];groups.set(k,a);}a[0]+=n.getX(i);a[1]+=n.getY(i);a[2]+=n.getZ(i);
 }
 for(let i=0;i<p.count;i++){const a=groups.get(keys[i]),length=Math.hypot(...a)||1;out.set(a.map(x=>x/length),i*3);}return out;
}

export class CartoonStyle{
 constructor({width=3.0,dots=.65,dotSpacing=7}={}){
  this.uniforms={uCartoon:{value:1},uDots:{value:dots},uDotSpacing:{value:dotSpacing},uThreshold:{value:.16},uComicLight:{value:new THREE.Vector3(-.6,.85,.7).normalize()},uShadowTint:{value:new THREE.Color().setRGB(.53,.46,.62)},uDeepTint:{value:new THREE.Color().setRGB(.32,.30,.43)}};
  this.ink={uViewport:{value:new THREE.Vector2(1280,720)},uInkWidth:{value:width},uInk:{value:new THREE.Color('#201923')}};
  this.width=width;this.spacing=dotSpacing;this.mode='comic';this.outline=true;this.entries=[];this.materials=new Map();this.geometries=new WeakMap();
 }
 material(source){
  if(this.materials.has(source))return this.materials.get(source);
  let m;
  if(source.isMeshStandardMaterial||source.isMeshPhysicalMaterial)m=source.clone();
  else if(source.isMeshBasicMaterial)m=new THREE.MeshStandardMaterial({color:source.color,map:source.map,transparent:source.transparent,opacity:source.opacity,side:source.side,emissive:source.color,emissiveIntensity:.12});
  else if(source.uniforms?.uColor)m=new THREE.MeshStandardMaterial({color:source.uniforms.uColor.value,map:source.uniforms.uMap?.value||null,roughness:1});
  else return source;
  m.name=(source.name||'material')+'_cartoon';m.userData={...source.userData,cartoon:true};
  m.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,this.uniforms);
   shader.fragmentShader=declarations+shader.fragmentShader.replace('#include <shadowmap_pars_fragment>','#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>').replace('#include <normal_fragment_maps>','vec3 comicSurfaceNormal=normal;\n#include <normal_fragment_maps>').replace('#include <opaque_fragment>',shading+'\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey=()=> 'cartoon-comic-v2';this.materials.set(source,m);return m;
 }
 apply(root,{normals=null,edges=false}={}){
  const meshes=[];root.traverse(o=>{if(o.isMesh&&!o.userData.isOutline&&o.material?.name!=='face'&&!o.userData.comicApplied)meshes.push(o);if(o.userData.isOutline)o.visible=false;});
  for(const mesh of meshes){
   mesh.material=Array.isArray(mesh.material)?mesh.material.map(m=>this.material(m)):this.material(mesh.material);mesh.userData.comicApplied=true;
   mesh.castShadow=true;mesh.receiveShadow=true;
   const original=mesh.geometry;if(!original.attributes.normal)original.computeVertexNormals();
   let g=this.geometries.get(original);
   if(!g){g=new THREE.BufferGeometry();for(const [key,attribute]of Object.entries(original.attributes))g.setAttribute(key,attribute);g.setIndex(original.index);g.setAttribute('aOutlineNormal',new THREE.Float32BufferAttribute(normals&&normals.length===original.attributes.position.count*3?normals:inkNormals(original),3));this.geometries.set(original,g);}
   const mat=new THREE.ShaderMaterial({name:'contorno_cartoon',vertexShader:outlineVert,fragmentShader:outlineFrag,uniforms:this.ink,side:THREE.BackSide,depthWrite:false});
   let ink;if(mesh.isSkinnedMesh){ink=new THREE.SkinnedMesh(g,mat);ink.bind(mesh.skeleton,mesh.bindMatrix.clone());}else ink=new THREE.Mesh(g,mat);
   ink.name=mesh.name+'_tinta';ink.userData.isOutline=true;ink.userData.comicInk=true;ink.frustumCulled=false;mesh.add(ink);
   this.entries.push(ink);ink.visible=this.outline&&this.mode!=='original';
   if(edges&&!mesh.isSkinnedMesh&&original.attributes.position.count<20000){
    const edge=new THREE.LineSegments(new THREE.EdgesGeometry(original,52),new THREE.LineBasicMaterial({color:'#302332',transparent:true,opacity:.38}));edge.name='linhas_arquitetura';edge.userData.isOutline=true;edge.userData.comicInk=true;mesh.add(edge);this.entries.push(edge);edge.visible=ink.visible;
   }
  }
 }
 setMode(mode){this.mode=mode;this.uniforms.uCartoon.value=mode==='original'?0:1;this.uniforms.uDots.value=mode==='comic'?.65:0;this.sync();}
 setOutline(on){this.outline=on;this.sync();}
 setWidth(px){this.width=px;}
 setDots(amount){this.uniforms.uDots.value=amount;}
 sync(){this.entries.forEach(o=>o.visible=this.outline&&this.mode!=='original');}
 update(renderer){renderer.getDrawingBufferSize(this.ink.uViewport.value);this.ink.uInkWidth.value=this.width*renderer.getPixelRatio();this.uniforms.uDotSpacing.value=this.spacing*renderer.getPixelRatio();}
 preset(name){const presets={Neutra:{light:[-.6,.85,.7],shadow:[.53,.46,.62]},Suave:{light:[-.3,.9,.7],shadow:[.65,.59,.71]},Dourada:{light:[-.8,.65,.5],shadow:[.56,.38,.50]},Noite:{light:[-.4,.9,.25],shadow:[.29,.36,.58]}};const p=presets[name]||presets.Neutra;this.uniforms.uComicLight.value.set(...p.light).normalize();this.uniforms.uShadowTint.value.setRGB(...p.shadow);}
 settings(){return {mode:this.mode,outline:this.outline,widthCSSPixels:this.width,halftone:this.uniforms.uDots.value,dotSpacingCSSPixels:this.spacing,shadowThreshold:this.uniforms.uThreshold.value};}
}
