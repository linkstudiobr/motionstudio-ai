import fs from 'node:fs';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {CLIP_NAMES} from '../src/anim/clips.js';
import {makeCamera,roomCoverage} from '../instrucoes_de_animacao/exemplos/camera-segura.mjs';
import {samplePose} from '../instrucoes_de_animacao/exemplos/amostrar-v3.mjs';
import {minimumJerk,criticalSpring,track,hash,progress,vector,smooth} from '../instrucoes_de_animacao/exemplos/movimento.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const library=read('assets/cenarios/catalogo.json'),plan=read('instrucoes_de_animacao/exemplos/planejamento_sala.json');
assert.equal(plan.kind,'planning-example');assert.equal(plan.shots[0].start,0);assert.equal(plan.shots.at(-1).end,plan.duration);
for(const a of plan.actors)assert.ok(['rafa','lua','beto','cida','kai'].includes(a.id));for(const id of plan.assets)assert.ok(library.assets.some(a=>a.id===id));
let cameraSamples=0;
for(const [index,shot]of plan.shots.entries()){
 assert.ok(CLIP_NAMES.includes(shot.clip));assert.ok(shot.end>shot.start);if(index)assert.equal(shot.start,plan.shots[index-1].end);
 for(const aspect of [16/9,9/16])for(let frame=0;frame<=Math.ceil((shot.end-shot.start)*60);frame++){
  const u=minimumJerk(frame/((shot.end-shot.start)*60)),spec={position:vector(shot.cameraFrom.position,shot.cameraTo.position,u),target:vector(shot.cameraFrom.target,shot.cameraTo.target,u),fov:shot.cameraFrom.fov};
  const result=roomCoverage(makeCamera(spec,aspect));assert.ok(result.pass,`${shot.id}, aspecto ${aspect}, frame ${frame}: ${JSON.stringify(result)}`);cameraSamples++;
 }
}
// Controles negativos: o check tem de detectar céu aberto e câmera atrás da parede.
assert.equal(roomCoverage(makeCamera({position:[0,2,2],target:[0,7,-3],fov:70})).pass,false);
assert.equal(roomCoverage(makeCamera({position:[-5,1,0],target:[0,1,0]})).pass,false);
assert.equal(minimumJerk(0),0);assert.equal(minimumJerk(1),1);for(let i=0;i<100;i++)assert.ok(minimumJerk(i/100)<=minimumJerk((i+1)/100));
assert.equal(criticalSpring(0),0);assert.ok(Math.abs(criticalSpring(3)-1)<1e-10);assert.throws(()=>progress(1,2,2));assert.throws(()=>track(1,[[1,0],[0,1]]));
const keys=[[0,0],[.5,1],[1.2,.4]],times=[0,2,.7,1.2,.2,2];const expected=times.map(t=>[track(t,keys),hash(Math.floor(t*60),12),smooth(t)]);for(let i=times.length-1;i>=0;i--)assert.deepEqual([track(times[i],keys),hash(Math.floor(times[i]*60),12),smooth(times[i])],expected[i]);
// Teste de contrato do adaptador; não substitui render/avaliação da malha real.
const fake={actions:{idle:{getClip:()=>({duration:4,userData:{loop:true}})}},face:{setTalking(v){this.talking=v;},set(v){this.value={...v};}},group:{position:{fromArray(v){fake.position=[...v];}},rotation:{set(...v){fake.rotation=v;}},updateMatrixWorld(){}},body:{skeleton:{update(){}}},stool:{},shadow:{},setPose(clip,time){this.sample={clip,time};this.face._blinking=.1;this.face.talking=true;}};
samplePose(fake,{time:4.7});assert.ok(Math.abs(fake.sample.time-.7)<1e-10);assert.equal(fake.face.talking,false);assert.equal(fake.face.autoBlink,false);assert.equal(fake.face._blinking,0);assert.deepEqual(fake.face.value,{eyes:'neutral',mouth:'smile'});assert.throws(()=>samplePose(fake,{clip:'missing'}));assert.throws(()=>samplePose(fake,{eyes:'missing'}));
for(const f of ['AGENTS.md','INICIAR_AQUI.md','USO_E_CREDITOS.md','instrucoes_de_animacao/README.md','instrucoes_de_animacao/PROMPT_PARA_O_AGENTE.md','node_modules/three/LICENSE'])assert.ok(fs.existsSync(path.join(root,f)),f);
console.log(JSON.stringify({pass:true,shots:plan.shots.length,cameraSamples,raySamplesPerCamera:99,formats:['16:9','9:16'],negativeControls:2,math:'deterministic',adapter:'contract tested with fake character; real film not rendered',scope:'Geometria parcial do cômodo; sem teste de oclusão por atores/móveis ou qualidade artística'},null,2));
