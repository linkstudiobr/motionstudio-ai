import * as THREE from 'three';

// Classificação em espaço 3D: luz e sombras da imagem nunca entram na cor final.
// O RGB original só desempata cabelo/pele perto da linha do cabelo e do bigode.
export function cleanAlbedo(geo,image,q,id,H,adjacency){
  const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);
  const {data,width,height}=ctx.getImageData(0,0,canvas.width,canvas.height);
  const p=geo.attributes.position,uv=geo.attributes.uv,keys=Object.keys(q.colors),labels=new Uint8Array(p.count);
  for(let i=0;i<p.count;i++){
    const x=p.getX(i)/H,y=p.getY(i)/H,z=p.getZ(i)/H,ax=Math.abs(x),front=z>q.z+.022;
    const u=Math.min(width-1,Math.max(0,Math.floor(uv.getX(i)*width))),v=Math.min(height-1,Math.max(0,Math.floor(uv.getY(i)*height)));
    const o=(v*width+u)*4,r=data[o]/255,g=data[o+1]/255,b=data[o+2]/255,luma=.3*r+.59*g+.11*b;
    let k;
    if(y>=q.head-.008){
      k='skin';
      if(id==='rafa'){
        const face=ax<.075&&z>-.002&&y<.932;
        k=face?'skin':'hair';
        if(y>.915&&luma<.42)k='hair';
        if(y<.885&&y>.846&&ax<.046&&z>.044&&luma<.32)k='hair';
        if(ax>.072&&y<.906&&y>.854&&r>b+.12&&luma>.42)k='skin';
      }else if(id==='lua'){
        k=ax<.065&&z>.006&&y<.922?'skin':'hair';
        if(y>.898&&luma<.39)k='hair';
      }else if(id==='beto'){
        const line=.902-.23*x;
        k=y<line&&z>-.017?'skin':'hair';
        if(y<.856&&z>.024)k='skin';
        if(ax>.135&&y<.848&&y>.755&&z>-.035)k='skin';
      }else if(id==='cida'){
        k=r>b+.045&&r>g+.065?'skin':'hair';
        if(y<.855&&z>.050)k='skin';
        if(y>.905||z<-.015)k='hair';
        if(ax>.10&&y<.839&&y>.771&&z>.01)k='skin';
      }else{
        k=ax<.047&&z>-.007&&y<.927?'skin':'hair';
        if(y>.899&&luma<.32)k='hair';
        if(y>.946&&(r>g*1.23||y>.966))k='hat';
        if(ax>.043&&y<.920&&y>.871&&r>b+.10&&luma>.39)k='skin';
      }
      if(y<q.head+.022&&ax<(id==='beto'?.059:.035)&&z>q.z-.012)k='skin';
      if(id==='cida'&&y<.868&&ax<.080&&z>.075)k='skin';
    }else if(y>q.neck-.018&&ax<(id==='beto'?.060:.037)&&z>q.z-.020){
      k='skin';
    }else if(ax>q.shoulderX+.025&&Math.abs(y-q.armY)<.09){
      k=id==='beto'?'shirt':'coat';
      if(id==='kai'&&ax>q.wristX-.012)k='shirt';
    }else if(id==='rafa'){
      k=y<.080?'shoe':y<.514?'pants':'coat';
      if(y>.513&&front&&ax<(.043+(y-.55)*.014))k='shirt';
      if(y>q.neck-.035&&ax<.045&&front)k='skin';
    }else if(id==='lua'){
      k=y<.090?'shoe':y<.434?'pants':'coat';
      if(y>.434&&front&&ax<.033)k=y<.570?'pants':'shirt';
      if(y>q.neck-.025&&ax<.032&&front)k='skin';
    }else if(id==='beto'){
      k=y<.080?'shoe':y<.351?'pants':'vest';
      // Gola, gravata e correia são peças novas; o colete sob elas permanece uniforme.
      if(x<-.162&&y>.235&&y<.45)k='bag';
      if(y>q.neck-.018&&ax<.063)k='skin';
    }else if(id==='cida'){
      k=y<.068?'shoe':y<.135?'skin':y<.465?'skirt':'coat';
      if(y>.465&&front&&ax<.045)k='shirt';
      if(y>q.neck-.026&&ax<.040&&front)k='skin';
    }else{
      k=y<.033?'shoe':y<.407?'pants':'coat';
      if(y>.407&&front&&ax<.024)k='shirt';
      if(y>.778&&y<q.head-.008&&(ax<.065||(z<q.z-.025&&ax<.090)))k='shirt';
      if(y>q.neck-.016&&ax<.028)k='skin';
    }
    labels[i]=keys.indexOf(k);
  }
  const {weld,nb}=adjacency,next=new Uint8Array(p.count);
  for(let it=0;it<2;it++){
    for(let i=0;i<p.count;i++){
      if(weld[i]!==i)continue;
      const votes=new Uint16Array(keys.length);for(const j of nb[i])votes[labels[j]]++;
      let best=labels[i];for(let k=0;k<keys.length;k++)if(votes[k]>votes[best])best=k;
      next[i]=votes[labels[i]]===0&&votes[best]>=3?best:labels[i];
    }
    for(let i=0;i<p.count;i++)labels[i]=next[weld[i]];
  }
  const colors=new Float32Array(p.count*3),palette=keys.map(k=>new THREE.Color(q.colors[k]));
  for(let i=0;i<p.count;i++)palette[labels[i]].toArray(colors,i*3);
  // Antialias das fronteiras de material na topologia, sem alterar a silhueta nem a geometria.
  const colorNext=new Float32Array(colors.length);
  for(let it=0;it<1;it++){
    for(let i=0;i<p.count;i++){
      if(weld[i]!==i)continue;
      for(let c=0;c<3;c++){
        let sum=0;for(const j of nb[i])sum+=colors[j*3+c];
        colorNext[i*3+c]=nb[i].length?colors[i*3+c]*.85+sum/nb[i].length*.15:colors[i*3+c];
      }
    }
    for(let i=0;i<p.count;i++)for(let c=0;c<3;c++)colors[i*3+c]=colorNext[weld[i]*3+c];
  }
  geo.setAttribute('color',new THREE.BufferAttribute(colors,3));
  return {keys,labels,stats:Object.fromEntries(keys.map((k,j)=>[k,labels.reduce((s,v)=>s+(v===j),0)]))};
}
