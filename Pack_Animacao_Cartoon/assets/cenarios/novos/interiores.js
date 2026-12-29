// Peças novas em metros; frente = +Z. Mesma linguagem de volumes chanfrados do kit.
import * as THREE from 'three';
import {register,bx,cyl,ball,gableRoof} from '../importados/scenery/kit.js';

const C={cream:'#eee0c6',wood:'#ad7956',dark:'#5c4050',metal:'#536071',teal:'#648f91',blue:'#6d87aa',coral:'#c77767',ochre:'#d5aa57',green:'#6d8965',paper:'#faf0d8'};
function asset(id,label,category,make,params={},extra={}){register(id,{label,category,description:label+' modular, preparado para o estúdio cartoon.',params,variants:{},make,...extra});}
function legs(g,w,d,h,color=C.wood,thick=.055){for(const x of [-1,1])for(const z of [-1,1])bx(g,color,thick,h,thick,x*(w/2-.07),0,z*(d/2-.07),.012);}
function book(g,x,y,z,color,rot=0){const b=bx(g,color,.075,.28,.22,x,y,z,.008);b.rotation.z=rot;bx(g,C.paper,.006,.24,.19,x+.039,y+.02,z,.001);}
function label(g,text,w,h,x,y,z,{background=C.dark,color=C.paper,size=68}={}){
 let map=null;if(typeof document!=='undefined'){const c=document.createElement('canvas');c.width=768;c.height=256;const ctx=c.getContext('2d');ctx.fillStyle=background;ctx.fillRect(0,0,768,256);ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`bold ${size}px Segoe UI`;ctx.fillText(text,384,128,720);map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;}
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map,color:map?'#ffffff':background,roughness:1}));m.position.set(x,y,z);g.add(m);return m;
}
asset('sofa','Sofá de dois lugares','interiores',(g,p)=>{
 const color=p.cor;legs(g,2.12,.88,.17,C.dark,.07);bx(g,C.dark,2.08,.22,.85,0,.14,0,.05);
 bx(g,color,2.04,.44,.18,0,.41,-.35,.085);for(const x of [-.5,.5]){bx(g,color,.95,.17,.68,x,.34,.05,.07);bx(g,color,.96,.34,.16,x,.52,-.26,.06);}
 for(const x of [-1.04,1.04])bx(g,color,.18,.47,.88,x,.25,0,.075);
 const pillow=bx(g,C.ochre,.32,.31,.13,-.66,.51,-.12,.07);pillow.rotation.z=.16;
},{cor:[C.teal,'cor do tecido']},{variants:{azul:{cor:C.blue},terracota:{cor:C.coral}}});
asset('poltrona','Poltrona','interiores',(g,p)=>{legs(g,.88,.83,.17,C.dark);bx(g,p.cor,.80,.18,.75,0,.31,.04,.07);bx(g,p.cor,.82,.48,.18,0,.44,-.31,.07);for(const x of [-.43,.43])bx(g,p.cor,.16,.43,.85,x,.24,0,.07);},{cor:[C.coral,'cor do tecido']});
asset('mesa_centro','Mesa de centro','interiores',g=>{legs(g,1.15,.65,.39,C.dark,.045);bx(g,C.wood,1.23,.065,.73,0,.39,0,.03);bx(g,C.wood,1.0,.04,.52,0,.17,0,.02);});
asset('mesa_jantar','Mesa de jantar','interiores',g=>{legs(g,1.6,.88,.72,C.wood,.07);bx(g,C.wood,1.7,.07,.98,0,.72,0,.035);bx(g,C.dark,1.42,.08,.055,0,.62,-.34,.01);});
asset('cadeira','Cadeira de madeira','interiores',g=>{legs(g,.47,.49,.43,C.wood,.045);bx(g,C.ochre,.49,.055,.50,0,.43,0,.028);for(const x of [-.205,.205])bx(g,C.wood,.045,.53,.045,x,.41,-.21,.012);bx(g,C.ochre,.46,.25,.065,0,.66,-.21,.025);});
asset('tapete','Tapete listrado','decoracao',g=>{bx(g,'#c38c73',2.5,.018,1.65,0,0,0,.006);for(const z of [-.65,-.56,.56,.65])bx(g,C.cream,2.43,.003,.035,0,.018,z,.001);for(const x of [-1.18,1.18])bx(g,C.ochre,.035,.003,1.55,x,.018,0,.001);});
asset('estante','Estante com livros','interiores',g=>{
 for(const x of [-.63,.63])bx(g,C.wood,.07,1.95,.36,x,0,0,.018);bx(g,C.dark,1.25,1.95,.035,0,0,-.16,.005);
 for(const y of [0,.4,.8,1.2,1.6,1.91])bx(g,C.wood,1.28,.055,.37,0,y,0,.015);
 const colors=[C.coral,C.blue,C.ochre,C.teal,C.cream];for(let row=0;row<4;row++)for(let i=0;i<10-row%2;i++)book(g,-.51+i*.105,.055+row*.4,-.015,colors[(i+row)%5],i===7?.10:0);
});
asset('luminaria_piso','Luminária de piso','decoracao',g=>{cyl(g,C.dark,.20,.23,.05,0,0,0,16);cyl(g,C.ochre,.018,.018,1.36,0,.05,0,12);cyl(g,C.cream,.18,.30,.36,0,1.30,0,12);cyl(g,'#fff2c0',.15,.15,.02,0,1.31,0,12);});
asset('vaso_planta','Planta em vaso','decoracao',g=>{cyl(g,C.coral,.20,.15,.34,0,0,0,12);cyl(g,C.dark,.178,.178,.025,0,.30,0,12);for(let i=0;i<7;i++){const a=i*Math.PI*2/7;const stem=cyl(g,C.green,.015,.02,.65,Math.sin(a)*.08,.31,Math.cos(a)*.08,6);stem.rotation.z=Math.sin(a)*.3;ball(g,C.green,.19,Math.sin(a)*.22,.72+i%3*.11,Math.cos(a)*.18,[.7,1.5,.5],1);}});
asset('quadro_parede','Quadro decorativo','decoracao',g=>{bx(g,C.wood,.88,.64,.055,0,0,0,.015);bx(g,C.paper,.78,.54,.012,0,.05,.034,.003);label(g,'~  /\\  ~',.72,.40,0,.32,.043,{background:C.paper,color:C.teal,size:95});});
asset('janela','Janela com peitoril','arquitetura',g=>{bx(g,C.cream,1.40,1.28,.12,0,0,0,.018);bx(g,'#91bbd0',1.24,1.12,.035,0,.08,.075,.01);bx(g,C.cream,.06,1.15,.06,0,.065,.10,.006);bx(g,C.cream,1.28,.055,.06,0,.62,.10,.006);bx(g,C.wood,1.50,.06,.26,0,0,.06,.015);for(const x of [-.76,.76])bx(g,C.coral,.17,1.34,.08,x,-.02,.03,.018);});
asset('porta','Porta com batente','arquitetura',g=>{
 for(const x of [-.50,.50])bx(g,C.cream,.09,2.25,.15,x,0,0,.015);bx(g,C.cream,1.09,.09,.15,0,2.18,0,.015);
 const hinge=new THREE.Group();hinge.name='dobradica_porta';hinge.position.x=-.45;g.add(hinge);bx(hinge,C.wood,.90,2.13,.07,.45,.02,0,.015);
 for(const y of [.25,1.15])bx(hinge,'#bb8a62',.69,.69,.025,.45,y,.048,.018);cyl(hinge,C.ochre,.035,.035,.045,.79,.99,.075,10).rotation.x=Math.PI/2;
 g.userData.abrirPorta=angle=>hinge.rotation.y=angle;
});
asset('cama','Cama com cobertor','interiores',g=>{legs(g,1.42,1.96,.22,C.dark,.075);bx(g,C.wood,1.50,.20,2.08,0,.16,0,.045);bx(g,C.cream,1.42,.22,1.98,0,.33,0,.09);bx(g,C.blue,1.44,.09,1.30,0,.54,.31,.05);for(const x of [-.36,.36])bx(g,C.paper,.61,.11,.40,x,.55,-.66,.065);bx(g,C.wood,1.55,.95,.10,0,0,-1.05,.03);for(const x of [-.6,-.3,0,.3,.6])bx(g,'#c89a72',.04,.50,.012,x,.33,-.988,.004);});
asset('criado_mudo','Criado-mudo','interiores',g=>{legs(g,.49,.44,.10,C.dark);bx(g,C.wood,.53,.43,.49,0,.10,0,.03);for(const y of [.14,.32]){bx(g,C.cream,.46,.16,.025,0,y,.254,.01);bx(g,C.ochre,.09,.025,.025,0,y+.075,.28,.005);}});
asset('armario','Armário de duas portas','interiores',g=>{bx(g,C.wood,1.45,2.10,.60,0,0,0,.035);for(const x of [-.35,.35]){bx(g,C.cream,.68,1.96,.04,x,.07,.32,.02);bx(g,C.ochre,.025,.18,.035,x+(x<0?.24:-.24),.98,.36,.008);}bx(g,C.dark,1.48,.05,.63,0,.03,0,.01);});
asset('escrivaninha','Escrivaninha','interiores',g=>{bx(g,C.wood,1.45,.07,.66,0,.74,0,.025);for(const x of [-.65,.65])bx(g,C.dark,.06,.74,.06,x,0,-.23,.012);bx(g,C.cream,.40,.65,.57,.45,.05,0,.018);for(const y of [.12,.32,.52]){bx(g,C.wood,.35,.16,.025,.45,y,.30,.006);bx(g,C.ochre,.07,.02,.025,.45,y+.07,.33,.004);}});
asset('carteira_escolar','Carteira escolar','escola',g=>{legs(g,.70,.47,.71,C.metal,.034);bx(g,C.ochre,.80,.06,.56,0,.71,0,.022);bx(g,C.metal,.62,.035,.38,0,.50,0,.01);for(const x of [-.30,.30])bx(g,C.metal,.035,.04,.41,x,.06,0,.006);});
asset('cadeira_escolar','Cadeira escolar','escola',g=>{legs(g,.46,.46,.43,C.metal,.03);bx(g,C.blue,.47,.055,.46,0,.43,0,.018);for(const x of [-.19,.19])bx(g,C.metal,.03,.45,.03,x,.43,-.20,.006);bx(g,C.blue,.46,.24,.05,0,.64,-.21,.018);});
asset('quadro_escolar','Quadro escolar','escola',g=>{bx(g,C.wood,2.65,1.35,.08,0,0,0,.02);bx(g,'#355e59',2.48,1.18,.025,0,.085,.055,.005);label(g,'A B C    2 + 2 = 4',2.25,.45,0,.85,.073,{background:'#355e59',color:C.paper,size:61});label(g,'Conhecer  •  imaginar  •  criar',2.25,.30,0,.42,.074,{background:'#355e59',color:'#cfdbc1',size:43});bx(g,C.wood,2.73,.045,.20,0,-.01,.06,.012);bx(g,C.paper,.18,.018,.025,.77,.038,.13,.003);});
asset('relogio','Relógio de parede','decoracao',g=>{const rim=cyl(g,C.dark,.19,.19,.055,0,.20,0,24);rim.rotation.x=Math.PI/2;rim.position.y=.20;const face=cyl(g,C.paper,.17,.17,.012,0,.20,.035,24);face.rotation.x=Math.PI/2;face.position.y=.20;for(let i=0;i<12;i++){const a=i*Math.PI/6;const t=bx(g,C.dark,.012,.028,.008,Math.sin(a)*.142,.20+Math.cos(a)*.142-.014,.047,.001);t.rotation.z=-a;}bx(g,C.dark,.015,.105,.012,0,.20,.055,.002);const h=bx(g,C.dark,.012,.075,.012,-.03,.17,.056,.002);h.rotation.z=.9;});
asset('livros','Pilha de livros','decoracao',g=>{for(let i=0;i<3;i++){bx(g,[C.blue,C.coral,C.ochre][i],.30,.055,.23,i%2*.025,i*.062,0,.008);bx(g,C.paper,.27,.035,.234,i%2*.025,i*.062+.01,0,.002);}});
asset('mochila','Mochila escolar','escola',g=>{bx(g,C.coral,.30,.42,.19,0,0,0,.07);bx(g,C.ochre,.23,.17,.06,0,.035,.115,.04);for(const x of [-.105,.105])bx(g,C.dark,.035,.33,.025,x,.05,-.105,.012);const handle=new THREE.Mesh(new THREE.TorusGeometry(.055,.014,6,12,Math.PI),new THREE.MeshStandardMaterial({color:C.dark,roughness:1}));handle.position.set(0,.43,0);g.add(handle);});
asset('tv_console','Rack com televisão','interiores',g=>{legs(g,1.35,.40,.12,C.dark);bx(g,C.wood,1.45,.35,.46,0,.12,0,.025);for(const x of [-.35,.35])bx(g,C.cream,.65,.25,.025,x,.17,.25,.008);bx(g,C.dark,1.30,.76,.06,0,.68,0,.025);bx(g,'#728b9c',1.19,.65,.015,0,.735,.04,.015);for(const x of [-.30,.30])bx(g,C.dark,.055,.24,.08,x,.46,0,.01);label(g,'◦  ◦  ◦',.90,.30,0,1.05,.051,{background:'#728b9c',color:'#c4d6d6',size:85});});
asset('cerca_escola','Grade escolar','arquitetura',g=>{for(const x of [-1.5,1.5])bx(g,C.cream,.16,1.5,.16,x,0,0,.02);for(let i=0;i<13;i++)bx(g,C.teal,.035,1.25,.04,-1.38+i*.23,.12,0,.006);for(const y of [.22,1.20])bx(g,C.teal,2.9,.045,.045,0,y,0,.008);});
asset('ponto_onibus','Abrigo de ônibus','cidade',g=>{
 for(const x of [-1.38,1.38])for(const z of [-.54,.54])bx(g,C.teal,.07,2.28,.07,x,0,z,.012);
 bx(g,C.cream,3.05,.12,1.43,0,2.27,0,.035);bx(g,C.wood,2.30,.07,.46,0,.45,-.30,.022);for(const x of [-.9,.9])bx(g,C.dark,.07,.45,.35,x,0,-.30,.01);bx(g,C.teal,2.75,.04,.06,0,1.15,-.56,.01);
 label(g,'ÔNIBUS',1.25,.25,0,2.34,.73,{background:C.teal,color:C.paper,size:72});
});
asset('escola','Escola de bairro','arquitetura',g=>{
 bx(g,C.cream,9.2,3.4,4.8,0,0,0,.06);bx(g,C.teal,9.3,.34,4.9,0,.20,0,.02);gableRoof(g,{roof:'#aa6855',wall:C.cream,l:9.2,s:4.8,h:1.25,y:3.4});
 for(const x of [-3.25,-1.95,1.95,3.25]){bx(g,C.teal,1.08,1.28,.10,x,1.24,2.46,.02);bx(g,'#9bbfcb',.93,1.12,.025,x,1.32,2.53,.005);bx(g,C.cream,.035,1.15,.025,x,1.30,2.55,.004);bx(g,C.wood,1.14,.06,.20,x,1.22,2.47,.01);}
 for(const x of [-.51,.51]){bx(g,C.teal,.97,2.22,.11,x,.12,2.46,.02);bx(g,'#a9c8d2',.73,1.15,.025,x,.96,2.53,.006);bx(g,C.ochre,.025,.21,.045,x+(x<0?.37:-.37),.95,2.56,.006);}
 bx(g,C.wood,2.6,.47,.12,0,2.65,2.48,.02);label(g,'ESCOLA',2.20,.33,0,2.89,2.55,{background:C.wood,color:C.paper,size:78});bx(g,'#b8b6aa',2.8,.12,1.2,0,0,2.75,.018);
});
asset('modulo_sala','Ambiente aberto modular','arquitetura',(g,p)=>{
 const w=p.largura,d=p.profundidade;bx(g,'#bb9273',w,.12,d,0,-.12,0,.015);
 for(let i=0;i<Math.ceil(d/.42);i++)bx(g,'#a67d62',w-.12,.004,.012,0,.001,-d/2+.2+i*.42,.001);
 bx(g,C.cream,w,2.85,.12,0,0,-d/2,.015);bx(g,'#dbd6c2',.12,2.85,d,-w/2,0,0,.015);
 bx(g,C.teal,w,.16,.055,0,0,-d/2+.08,.008);bx(g,C.teal,.055,.16,d,-w/2+.08,0,0,.008);
},{largura:[8,'largura do cômodo'],profundidade:[6,'profundidade do cômodo']},{surfaceOrigin:true});
export {C};
