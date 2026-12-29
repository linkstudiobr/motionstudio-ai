import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import * as THREE from 'three';
import {LIBRARY,IMPORTED,NEW,makeAsset} from '../assets/cenarios/catalogo.js';
const root=process.cwd(),proc='processo_de_criacao/Cartoon_e_Cenarios';
const hash=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const frozen='versoes/v3_pixal_original/index.html';
let html=fs.readFileSync(frozen,'utf8');html=html.replaceAll('./node_modules/','../../node_modules/').replace('<title>Estúdio V3 · Pixal</title>','<title>V3 Pixal · original aprovado</title>');fs.writeFileSync(frozen,html);
const originalProject='C:/Users/WillianIA/Documents/video estilo 3d simples de explicacao';
const sources=[];for(const file of fs.readdirSync('assets/cenarios/importados/scenery')){
 if(!file.endsWith('.js'))continue;const copied='assets/cenarios/importados/scenery/'+file,original=path.join(originalProject,'assets/scenery',file);sources.push({original,copied,sha256:hash(original),copiedSHA256:hash(copied)});
}
sources.push({original:originalProject+'/assets/characters/helpers.js',copied:'assets/cenarios/importados/characters/helpers.js',sha256:hash(originalProject+'/assets/characters/helpers.js'),copiedSHA256:hash('assets/cenarios/importados/characters/helpers.js')});
const assets=LIBRARY.map(def=>{const g=makeAsset(def.id),box=new THREE.Box3().setFromObject(g),size=box.getSize(new THREE.Vector3());let triangles=0,meshes=0;g.traverse(o=>{if(o.isMesh){meshes++;triangles+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3;}});return {...def,dimensions:size.toArray().map(x=>+x.toFixed(4)),bounds:[box.min.toArray(),box.max.toArray()],meshes,triangles};});
fs.writeFileSync('assets/cenarios/catalogo.json',JSON.stringify({unit:'m',adultReference:1.85,tallestCharacter:1.98,imported:IMPORTED.length,new:NEW.length,assets},null,2));
const inputs={};for(const name of ['Rafa','Lua','Beto','Cida','Kai']){const f=`assets/Modelos refeitos no Pixal/${name}.glb`;inputs[f]=hash(f);}
const preservation={inputs,sources,selection:{included:IMPORTED,new:NEW,excluded:'Construções em etapas, formas técnicas, máquinas de processamento e veículos especializados em obra. Os módulos compartilhados permanecem copiados como dependências; só os IDs incluídos são expostos no catálogo.'},frozenStudio:{path:frozen,sourceCode:'versoes/v3_pixal_original/src/',note:'Cópia do estúdio aprovado, com caminhos do importmap ajustados para sua nova pasta.'}};
// A referência inicial de integridade é imutável; novas execuções só atualizam o catálogo.
if(!fs.existsSync(`${proc}/01_inventario/fontes_e_selecao.json`))fs.writeFileSync(`${proc}/01_inventario/fontes_e_selecao.json`,JSON.stringify(preservation,null,2));
console.log(JSON.stringify({imported:IMPORTED.length,new:NEW.length,total:assets.length,invalid:assets.filter(a=>a.dimensions.some(x=>!Number.isFinite(x)||x<=0)).map(a=>a.id),sourceCopiesIdentical:sources.every(s=>s.sha256===s.copiedSHA256)}));
