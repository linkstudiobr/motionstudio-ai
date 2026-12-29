// Ensaio reproduzível: executado pela página revisao.html, sem controlar o estúdio pelo console.
const frame = document.querySelector('iframe');
const status = document.querySelector('#status'), report = document.querySelector('#report');
const phase = new URLSearchParams(location.search).get('fase') || 'depois';
if (phase === 'antes') frame.src = 'versoes/v2_trellis_original/index.html';
const root = 'processo_de_criacao/V2_revisao_qualidade';
const studio = async () => {
  for (let i = 0; i < 180; i++) {
    const s = frame.contentWindow.studio;
    if (s?.v2Loaded?.length === 5) return s;
    await new Promise(r => setTimeout(r, 500));
  }
  throw new Error('Os cinco personagens não carregaram.');
};
studio().then(() => status.textContent = `Pronto — ${phase}`).catch(e => status.textContent = e.message);

async function capture(s) {
  s.setVersion('v2');
  s.applyMood('Dia claro');
  const W = 420, H = 520;
  const out = document.createElement('canvas'); out.width = W * 6; out.height = H * 5;
  const ctx = out.getContext('2d');
  s.renderer.setPixelRatio(1); s.renderer.setSize(W,H,false); s.camera.aspect=W/H; s.camera.updateProjectionMatrix();
  const shots = ['Repouso','Parado','Rosto 3/4','Sentado perfil','Andando','Mão acenando'];
  for (const [row,c] of s.v2.entries()) {
    s.select(c.id);
    s.renderer.setSize(W,H,false); s.camera.aspect=W/H; s.camera.updateProjectionMatrix();
    c.face.autoBlink=false;
    for (let col=0;col<6;col++) {
      c.group.rotation.y=0;
      s.restPose(c);
      const h=c.def.height;
      let angle=col===2?30:col===3?78:col===4?25:0;
      if(col>0)c.setPose(col===3?'sit':col===4?'walk':col===5?'wave':'idle',col===5?.3:col===4?0:1);
      c.group.updateMatrixWorld(true);
      let target=new s.THREE.Vector3(0,h*.5,0),distance=h*2.5;
      if(col===2){target.copy(c.rig.bones.Head.getWorldPosition(new s.THREE.Vector3()));target.y+=h*.07;distance=h*.85;}
      if(col===5){const hands=['L','R'].map(side=>c.rig.bones['Hand_'+side].getWorldPosition(new s.THREE.Vector3()));target.copy(hands.sort((a,b)=>b.y-a.y)[0]);distance=h*.55;angle=12;}
      s.controls.target.copy(target);
      const a=angle*Math.PI/180;
      s.camera.position.set(target.x+Math.sin(a)*distance,target.y+distance*.045,target.z+Math.cos(a)*distance);
      s.controls.update(); s.renderer.render(s.scene,s.camera);
      const x=col*W,y=row*H;
      ctx.fillStyle='#f3dcc8';ctx.fillRect(x,y,W,H);ctx.drawImage(s.renderer.domElement,x,y);
      ctx.fillStyle='#302035';ctx.font='bold 20px system-ui';ctx.fillText(`${c.name} · ${shots[col]}`,x+12,y+28);
    }
    status.textContent=`Capturado ${c.name}`;
    await new Promise(r=>setTimeout(r,0));
  }
  await s.save(`${root}/02_comparacoes/${phase}.png`,out.toDataURL(),true);
  await s.save(`${root}/01_diagnostico/ancoras_${phase}.json`,JSON.stringify(s.v2.map(c=>({id:c.id,H:c.def.height,face:c.faceFit,measured:c.measured})),null,2));
  status.textContent=`Folha ${phase} salva`;
  report.textContent=`${root}/02_comparacoes/${phase}.png`;
}
document.querySelector('#capture').onclick=async()=>{try{await capture(await studio());}catch(e){status.textContent=e.stack;}};
document.querySelector('#visuals').onclick=async()=>{try{
  const s=await studio();s.setVersion('v2');
  for(const c of s.v2){
    status.textContent=`Animações e vistas de ${c.name}…`;
    const times=Object.fromEntries(Object.entries(c.actions).map(([n,a])=>[n,a.getClip().duration*.23]));times.sit=1;
    await s.sheet(c.id,`${c.id}_18_animacoes_revisadas`,times,25);
    await s.turnaround(c.id);
    await s.faceSheet(c.id);
  }
  await s.rigShot();
  await s.cena('elenco_revisado','Estrada',[
    {id:'rafa',x:-1.9,clip:'wave',t:.3,rotY:12,eyes:'happy',mouth:'smile'},{id:'lua',x:-.95,clip:'idle',t:1,rotY:4,eyes:'neutral',mouth:'smile'},
    {id:'beto',x:0,clip:'idle',t:1,eyes:'neutral',mouth:'frown'},{id:'cida',x:.95,clip:'idle',t:1,rotY:-4,eyes:'neutral',mouth:'smile'},
    {id:'kai',x:1.9,clip:'idle',t:1,rotY:-12,eyes:'neutral',mouth:'flat'}],{pos:[0,1.05,7.5],target:[0,.98,0],fov:30},[1920,1080]);
  await s.cena('elenco_sentado_revisado','Estrada',s.v2.map((c,i)=>({id:c.id,x:(i-2)*.95,clip:'sit',t:1,rotY:-12,eyes:'neutral',mouth:'smile'})),
    {pos:[1.6,1.05,7.5],target:[0,.8,0],fov:30},[1920,1080]);
  status.textContent='Pacote visual dos cinco personagens salvo';
}catch(e){status.textContent=e.stack;}};
document.querySelector('#export').onclick=async()=>{try{
  status.textContent='Validando 18 clipes × 5 personagens…';
  const s=await studio();
  if(!s.validateCharacters)throw new Error('Validação ainda não instalada.');
  const result=await s.validateCharacters();
  await s.save(`${root}/03_validacao/relatorio.json`,JSON.stringify(result,null,2));
  report.textContent=JSON.stringify(result,null,2);
  if(result.failures.length)throw new Error(result.failures.join('\n'));
  for(const c of s.v2){status.textContent=`Exportando ${c.name}`;await s.exportChar(c);}
  const exports=await s.validateExports();
  await s.save(`${root}/03_validacao/glbs_recarregados.json`,JSON.stringify(exports,null,2));
  report.textContent=JSON.stringify({validation:result,exports},null,2);
  if(exports.failures.length)throw new Error(exports.failures.join('\n'));
  status.textContent='Validação e cinco exportações concluídas';
}catch(e){status.textContent=e.stack;}};
