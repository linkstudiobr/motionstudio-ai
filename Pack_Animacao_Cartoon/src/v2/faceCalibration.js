// Calibração da projeção original, medida uma vez nos GLBs preservados.
// Valores em fração da altura. Regenerar a malha exige recalibrar estes pontos.
export const FACE_CALIBRATION={
  rafa:{x:-.001646,y:.896335,rx:.062347,ry:.082121},
  lua:{x:-.002774,y:.900262,rx:.082968,ry:.071014},
  beto:{x:-.001881,y:.802667,rx:.178158,ry:.102330},
  cida:{x:-.001068,y:.816854,rx:.124906,ry:.095930},
  kai:{x:-.001085,y:.898004,rx:.053559,ry:.054631},
};

export function frontVisibility(geo,face,H){
  const size=256,depth=new Float32Array(size*size).fill(-Infinity),p=geo.attributes.position,ix=geo.index.array;
  const x0=face.c.x-face.rx*1.1,y0=face.c.y-face.ry*1.1,sx=size/(face.rx*2.2),sy=size/(face.ry*2.2);
  for(let t=0;t<ix.length;t+=3){
    const [a,b,c]=[ix[t],ix[t+1],ix[t+2]],ax=(p.getX(a)-x0)*sx,ay=(p.getY(a)-y0)*sy,
      bx=(p.getX(b)-x0)*sx,by=(p.getY(b)-y0)*sy,cx=(p.getX(c)-x0)*sx,cy=(p.getY(c)-y0)*sy;
    const den=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
    if(den<1e-10)continue;
    const minX=Math.max(0,Math.floor(Math.min(ax,bx,cx))),maxX=Math.min(size-1,Math.ceil(Math.max(ax,bx,cx))),
      minY=Math.max(0,Math.floor(Math.min(ay,by,cy))),maxY=Math.min(size-1,Math.ceil(Math.max(ay,by,cy)));
    for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){
      const u=((by-cy)*(x+.5-cx)+(cx-bx)*(y+.5-cy))/den,v=((cy-ay)*(x+.5-cx)+(ax-cx)*(y+.5-cy))/den;
      if(u<-.01||v<-.01||u+v>1.01)continue;
      const z=u*p.getZ(a)+v*p.getZ(b)+(1-u-v)*p.getZ(c),k=y*size+x;
      if(z>depth[k])depth[k]=z;
    }
  }
  return (x,y,z)=>{const u=Math.floor((x-x0)*sx),v=Math.floor((y-y0)*sy);return u>=0&&v>=0&&u<size&&v<size&&z>=depth[v*size+u]-.003*H;};
}
