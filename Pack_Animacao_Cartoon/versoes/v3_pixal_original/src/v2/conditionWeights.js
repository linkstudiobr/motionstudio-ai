import * as THREE from 'three';

// Difusão pela conectividade REAL da malha, incluindo costuras de UV soldadas.
// Isso elimina saltos de peso em triângulos minúsculos junto à virilha, gola e axila.
export function conditionWeights(geo,rig,adj,q,H,{iterations=32}={}){
  const p=geo.attributes.position,n=p.count,B=rig.list.length,{weld,nb}=adj;
  let si=new Uint16Array(geo.attributes.skinIndex.array),sw=new Float32Array(geo.attributes.skinWeight.array);
  let nextI=new Uint16Array(si.length),nextW=new Float32Array(sw.length);
  const votes=new Float32Array(B),locked=new Uint8Array(n);
  for(let i=0;i<n;i++)if(p.getY(i)>=(q.head-.004)*H||(si[i*4]===rig.index.Head&&sw[i*4]>.999999))locked[i]=1;
  for(let it=0;it<iterations;it++){
    for(let i=0;i<n;i++){
      if(weld[i]!==i)continue;
      const offset=i*4;
      if(locked[i]||!nb[i].length){for(let k=0;k<4;k++){nextI[offset+k]=si[offset+k];nextW[offset+k]=sw[offset+k];}continue;}
      votes.fill(0);
      for(let k=0;k<4;k++)votes[si[offset+k]]+=sw[offset+k]*.35;
      const factor=.65/nb[i].length;
      for(const j of nb[i])for(let k=0;k<4;k++)votes[si[j*4+k]]+=sw[j*4+k]*factor;
      // Abaixo da virilha real, uma perna nunca recebe influência da outra.
      const y=p.getY(i)/H,x=p.getX(i)/H;
      if(y<(q.crotch??q.hip-.12)-.012){
        const coat=q.longCoat&&(Math.abs(x)>.070||p.getZ(i)/H<q.z-.035||p.getZ(i)/H>q.z+.044);
        if(!q.skirt&&!coat)for(let b=0;b<B;b++)if(/Leg|Foot|Toe/.test(rig.list[b].name)&&((x>=0&&rig.list[b].name.endsWith('_R'))||(x<0&&rig.list[b].name.endsWith('_L'))))votes[b]=0;
      }
      let sum=0;
      for(let k=0;k<4;k++){
        let best=0;for(let b=1;b<B;b++)if(votes[b]>votes[best])best=b;
        nextI[offset+k]=best;nextW[offset+k]=votes[best];sum+=votes[best];votes[best]=0;
      }
      for(let k=0;k<4;k++)nextW[offset+k]/=sum||1;
    }
    for(let i=0;i<n;i++)if(weld[i]!==i)for(let k=0;k<4;k++){nextI[i*4+k]=nextI[weld[i]*4+k];nextW[i*4+k]=nextW[weld[i]*4+k];}
    [si,nextI]=[nextI,si];[sw,nextW]=[nextW,sw];
  }
  geo.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));geo.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));
}
