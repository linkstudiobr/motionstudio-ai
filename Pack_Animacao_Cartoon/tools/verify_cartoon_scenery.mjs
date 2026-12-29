import fs from 'node:fs';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
const dir='processo_de_criacao/Cartoon_e_Cenarios';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const inventory=read(`${dir}/01_inventario/fontes_e_selecao.json`);
const inputs=Object.entries(inventory.inputs).map(([path,sha])=>({path,pass:hash(path)===sha}));
const copied=inventory.sources.map(s=>({path:s.copied,originalUnchanged:hash(s.original)===s.sha256,copyUnchanged:hash(s.copied)===s.copiedSHA256}));
const runtime=['src/v3/pixal.js','src/core/rig.js','src/core/character.js','src/core/face.js','src/anim/clips.js'].map(path=>({path,equalsApprovedSnapshot:hash(path)===hash('versoes/v3_pixal_original/'+path)}));
const report={date:new Date().toISOString(),inputs,copied,runtime,pass:inputs.every(x=>x.pass)&&copied.every(x=>x.originalUnchanged&&x.copyUnchanged)&&runtime.every(x=>x.equalsApprovedSnapshot)};
fs.writeFileSync(`${dir}/04_validacao/preservacao.json`,JSON.stringify(report,null,2));
const syntax=['src/style/cartoon.js','src/style/validateCartoon.js','src/v3/studio.js','src/v3/export.js','src/v3/validate.js','src/scenery/studio.js','src/scenery/export.js','src/scenery/validate.js','assets/cenarios/catalogo.js','assets/cenarios/novos/interiores.js','assets/cenarios/cenas/presets.js'];for(const file of syntax)execFileSync(process.execPath,['--check',file],{stdio:'pipe'});
const missing=[];for(const a of read('assets/cenarios/catalogo.json').assets)for(const file of [`assets/cenarios/miniaturas/${a.id}.png`,`assets/cenarios/export/pecas/${a.id}.glb`,`assets/cenarios/export/pecas/${a.id}.style.json`])if(!fs.existsSync(file))missing.push(file);
for(const id of ['sala','quarto','aula','escola','bairro','praca'])for(const file of [`assets/cenarios/cenas/${id}.json`,`assets/cenarios/export/cenas/${id}.glb`,`${dir}/05_capturas/${id}.png`])if(!fs.existsSync(file))missing.push(file);
for(const name of ['dia','tarde','nublado'])if(!fs.existsSync(`assets/cenarios/fundos/ceu_${name}.png`))missing.push(name);
const http=[];for(const route of ['/v3.html','/cenarios.html','/versoes/v3_pixal_original/','/index.html','/versoes/v2_trellis_original/index.html','/versoes/v1_procedural/index.html']){const r=await fetch('http://localhost:5178'+route);http.push({route,status:r.status});await r.arrayBuffer();}
const scenery=read(`${dir}/04_validacao/cenarios.json`),cartoon=read(`${dir}/04_validacao/cartoon_v3.json`),summary={date:new Date().toISOString(),preservation:report.pass,syntaxFiles:syntax.length,missing,http,scenery:scenery.summary,cartoon:cartoon.summary};summary.pass=report.pass&&!missing.length&&http.every(x=>x.status===200)&&scenery.summary.pass&&cartoon.summary.pass;fs.writeFileSync(`${dir}/04_validacao/resumo_final.json`,JSON.stringify(summary,null,2));console.log(JSON.stringify(summary,null,2));if(!summary.pass)process.exitCode=1;
