const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const outDir = path.resolve(__dirname, '../renders/LinkStudioPromoReel/snapshots');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const video = path.resolve(__dirname, '../renders/LinkStudioPromoReel/linkstudiopromoreel.mp4');
const points = [
  { name: 'act1_caos_whatsapp.jpg', time: '00:00:07' },
  { name: 'act2_vitrine_linkstudio.jpg', time: '00:00:25' },
  { name: 'act3_agendamento_3cliques.jpg', time: '00:00:42' },
  { name: 'act4_lembrete_antifaltas.jpg', time: '00:00:55' },
  { name: 'act5_faturamento_isometrico.jpg', time: '00:01:15' },
  { name: 'act6_fidelizacao_aniversario.jpg', time: '00:01:35' },
  { name: 'act7_climax_cta_anel_dourado.jpg', time: '00:01:55' }
];

for (const p of points) {
  const dest = path.join(outDir, p.name);
  console.log(`Extracting ${p.name} at ${p.time}...`);
  execSync(`ffmpeg -y -ss ${p.time} -i "${video}" -vframes 1 -update 1 -q:v 2 "${dest}"`);
}

console.log('Todos os snapshots foram extraídos com sucesso!');

