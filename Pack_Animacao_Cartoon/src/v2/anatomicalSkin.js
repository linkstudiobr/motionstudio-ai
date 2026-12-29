import * as THREE from 'three';
const sat=x=>Math.max(0,Math.min(1,x));
const smooth=(a,b,x)=>{const t=sat((x-a)/(b-a));return t*t*(3-2*t);};

export function anatomicalDimensions(profile,H) {
  const q=profile, hipY=q.hip*H, upperLeg=(q.hip-q.knee)*H,lowerLeg=(q.knee-q.ankle)*H;
  const spine=(q.chest-q.hip)*H*.46;
  const dims={ankleH:q.ankle*H,upperLeg,lowerLeg,hipDrop:0,legX:q.legX*H,
    spineLen:spine,chestLen:(q.chest-q.hip)*H-spine,neckBase:(q.neck-q.chest)*H,
    neckLen:(q.head-q.neck)*H,head:{rx:.085*H,ry:(1-q.head)*H/1.85,rz:.09*H},
    shoulderInX:q.shoulderX*H*.35,clavLen:q.shoulderX*H*.65,shoulderY:(q.armY-q.chest)*H,
    upperArm:(q.elbowX-q.shoulderX)*H,lowerArm:(q.wristX-q.elbowX)*H,handLen:q.hand*H,footLen:.125*H};
  const J={Hips:[0,hipY,q.z*H],Spine:[0,hipY+spine,q.z*H],Chest:[0,q.chest*H,q.z*H],
    Neck:[0,q.neck*H,q.z*H],Head:[0,q.head*H,q.z*H],HeadTop:[0,H,q.z*H]};
  for(const [s,sign] of [['L',1],['R',-1]]){
    J['Shoulder_'+s]=[sign*q.shoulderX*.35*H,q.armY*H,q.armZ*H];
    J['UpperArm_'+s]=[sign*q.shoulderX*H,q.armY*H,q.armZ*H];
    J['LowerArm_'+s]=[sign*q.elbowX*H,q.armY*H,q.armZ*H];
    J['Hand_'+s]=[sign*q.wristX*H,q.armY*H,q.armZ*H];
    J['UpperLeg_'+s]=[sign*q.legX*H,q.hip*H,q.z*H];
    J['LowerLeg_'+s]=[sign*q.legX*H,q.knee*H,q.z*H];
    J['Foot_'+s]=[sign*q.legX*H,q.ankle*H,q.z*H];
    J['Toe_'+s]=[sign*q.legX*H,q.ankle*.40*H,(q.z+.06)*H];
  }
  return {...dims,jointPositions:J};
}

// Separar regiões antes de interpolar: nenhum peso atravessa o vão entre as pernas.
export function anatomicalWeights(geo,rig,profile,H,semantic,id) {
  const p=geo.attributes.position, si=new Uint16Array(p.count*4),sw=new Float32Array(p.count*4),q=profile;
  const set=(i,pairs)=>{
    pairs=pairs.filter(([,w])=>w>1e-7).sort((a,b)=>b[1]-a[1]).slice(0,4);
    const sum=pairs.reduce((s,[,w])=>s+w,0);
    pairs.forEach(([b,w],j)=>{si[i*4+j]=rig.index[b];sw[i*4+j]=w/sum;});
  };
  for(let i=0;i<p.count;i++){
    const x=p.getX(i)/H,y=p.getY(i)/H,z=p.getZ(i)/H, ax=Math.abs(x), side=x>=0?'L':'R';
    const label=semantic?.keys[semantic.labels[i]];
    let pairs;
    if(y>=q.head-.006||label==='hair'||label==='hat'){pairs=[['Head',1]];}
    else if(y>q.neck-.012&&ax<q.shoulderX*.85){
      const head=smooth(q.neck-.003,q.head-.006,y);pairs=[['Neck',1-head],['Head',head]];
    }else if(ax>q.shoulderX*.88&&Math.abs(y-q.armY)<.085){
      const shoulder=smooth(q.shoulderX-.018,q.shoulderX+.028,ax);
      const elbow=smooth(q.elbowX-.028,q.elbowX+.028,ax);
      const wrist=smooth(q.wristX-.013,q.wristX+.010,ax);
      pairs=[['Chest',1-shoulder],['UpperArm_'+side,shoulder*(1-elbow)],['LowerArm_'+side,shoulder*elbow*(1-wrist)],['Hand_'+side,shoulder*elbow*wrist]];
    }else if((id==='cida'&&label==='skirt')||(id==='kai'&&y<q.hip&&label==='coat')){
      // Tecido contínuo: frente acompanha as coxas; costas preservam o assento.
      const front=smooth(q.z-.045,q.z+.045,z),sideMix=smooth(-.10,.10,x);
      const down=smooth(q.hip+.035,q.hip-.12,y);
      const follow=down*(id==='cida'?(.75+.25*front):(.12+.84*front));
      const lower=.92*smooth(q.knee+.03,q.knee-.06,y)*(id==='cida'?1:front);
      pairs=[['Hips',1-follow],['UpperLeg_L',follow*(1-lower)*sideMix],['UpperLeg_R',follow*(1-lower)*(1-sideMix)],
        ['LowerLeg_L',follow*lower*sideMix],['LowerLeg_R',follow*lower*(1-sideMix)]];
    }else if(y<q.hip+.012&&!(id==='beto'&&label==='bag')){
      const thigh=smooth(q.hip+.012,q.hip-.055,y);
      const knee=smooth(q.knee+.030,q.knee-.030,y);
      const ankle=smooth(q.ankle+.018,q.ankle-.008,y);
      pairs=[['Hips',1-thigh],['UpperLeg_'+side,thigh*(1-knee)],['LowerLeg_'+side,thigh*knee*(1-ankle)],['Foot_'+side,thigh*knee*ankle]];
    }else{
      const spine=smooth(q.hip+.025,(q.hip+q.chest)*.5,y),chest=smooth((q.hip+q.chest)*.5,q.chest,y);
      pairs=[['Hips',1-spine],['Spine',spine*(1-chest)],['Chest',spine*chest]];
    }
    set(i,pairs);
  }
  geo.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));
  geo.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));
}
