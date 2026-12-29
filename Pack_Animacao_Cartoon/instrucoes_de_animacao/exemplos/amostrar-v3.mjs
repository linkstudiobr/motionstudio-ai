import {EYES,MOUTHS} from '../../src/core/face.js';
// Adaptador isolado para o personagem retornado por loadPixal. Sem blend/root motion.
export function samplePose(c,{clip='idle',time=0,position=[0,0,0],yaw=0,eyes='neutral',mouth='smile',loop,showDemoSeat=false}={}){
 const action=c.actions[clip];if(!action)throw Error('Clip inexistente: '+clip);
 if(!EYES.includes(eyes)||!MOUTHS.includes(mouth))throw Error('Expressão inexistente');
 if(!Number.isFinite(time)||time<0||!Number.isFinite(yaw)||position.length!==3||!position.every(Number.isFinite))throw Error('Transformação/tempo inválido');
 const data=action.getClip(),repeat=loop??data.userData.loop!==false,t=repeat?time%data.duration:Math.min(time,Math.max(0,data.duration-1e-6));
 c.face.autoBlink=false;c.face.setTalking(false);c.face._blinking=0;
 c.setPose(clip,t);c.group.position.fromArray(position);c.group.rotation.set(0,yaw,0);
 // setPose pode aplicar um evento facial do clip; a direção facial explícita vence.
 c.faceTrack=null;c.face.autoBlink=false;c.face._blinking=0;c.face.setTalking(false);c.face.set({eyes,mouth});
 c.stool.visible=showDemoSeat&&!!data.userData.meta?.needsSeat;c.shadow.visible=false;
 if(c.skel)c.skel.visible=false;c.group.updateMatrixWorld(true);c.body.skeleton.update();return t;
}
