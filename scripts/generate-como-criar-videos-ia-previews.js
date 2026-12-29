const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const outDir = path.resolve(__dirname, '../renders/ComoCriarVideosIA/approval_previews');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

console.log('='.repeat(75));
console.log('GERADOR DE PRANCHAS DE REFERÊNCIA — COMO CRIAR VÍDEOS COM IA (GATE C)');
console.log('='.repeat(75));

const scenes = [
  { id: 'cena_01_imaginacao', name: 'Cena 01 — A Imaginação Não Tem Limites', frame: 150, time: '00:05' },
  { id: 'cena_02_ideia_prompt', name: 'Cena 02 — Tudo Começa Com Uma Ideia', frame: 450, time: '00:15' },
  { id: 'cena_03_criando_imagens', name: 'Cena 03 — Criando Imagens Impressionantes', frame: 780, time: '00:26' },
  { id: 'cena_04_transformando_em_videos', name: 'Cena 04 — Transformando Imagens em Vídeos', frame: 1140, time: '00:38' },
  { id: 'cena_05_motion_design_vfx', name: 'Cena 05 — Criando Motion Design e Efeitos Visuais', frame: 1530, time: '00:51' },
  { id: 'cena_06_voz_musica_sonorizacao', name: 'Cena 06 — Voz, Música e Sonorização', frame: 1890, time: '01:03' },
  { id: 'cena_07_timeline_final', name: 'Cena 07 — Da Ideia ao Vídeo Final', frame: 2250, time: '01:15' },
  { id: 'cena_08_futuro_criador', name: 'Cena 08 — O Futuro É de Quem Cria', frame: 2550, time: '01:25' }
];

for (const sc of scenes) {
  const destPath = path.join(outDir, `${sc.id}.png`);
  console.log(`Renderizando still da ${sc.name} (Frame: ${sc.frame} | ${sc.time})...`);
  const cmd = `npx remotion still src/index.ts ComoCriarVideosIA "${destPath}" --frame=${sc.frame} --gl=angle`;
  execSync(cmd, { stdio: 'inherit' });
  console.log(`  ✅ Gravado: ${destPath}\n`);
}

console.log('='.repeat(75));
console.log('✅ TODAS AS 8 CENAS FORAM RENDERIZADAS EM ALTA RESOLUÇÃO 1920x1080 (GATE C)!');
console.log('='.repeat(75));

