// Registro de autoria local; não é necessário para quem baixar o pack.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const roots=[{id:'pack_3d_explicativo',root:'C:/Users/WillianIA/Documents/video estilo 3d simples de explicacao',files:['AGENTE.md','docs/storyboard.md','docs/processos.md']},{id:'motion_studio_2d',root:'C:/Users/WillianIA/Videos/Videos-para-postagem/animacao svg com claude/motion-studio-pack',files:['AGENTS.md','README.md','docs/01-workflow.md','docs/02-movimento.md','docs/05-critica.md','docs/06-formatos.md','docs/07-pegadinhas.md','presets/halftone-mascot.md','engine/runtime/motion.js']}];
const sources=roots.flatMap(s=>s.files.map(file=>({source:s.id,file,sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(s.root,file))).digest('hex')})));
fs.mkdirSync('processo_de_criacao/Guia_de_Animacao_e_Distribuicao',{recursive:true});
fs.writeFileSync('instrucoes_de_animacao/fontes.json',JSON.stringify({date:new Date().toISOString(),method:'Síntese seletiva, sem importar motores ou regras operacionais dos projetos de origem',sources},null,2));
fs.writeFileSync('processo_de_criacao/Guia_de_Animacao_e_Distribuicao/fontes_locais.json',JSON.stringify({roots,sources},null,2));console.log(JSON.stringify({sources:sources.length,originalsModified:false}));
