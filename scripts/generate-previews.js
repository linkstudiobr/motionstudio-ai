const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const prevDir = path.resolve(__dirname, '../renders/LinkStudioPromoReel/previews');
if (!fs.existsSync(prevDir)) fs.mkdirSync(prevDir, { recursive: true });

const snaps = [
  { t: '00:00:10', name: '01_whatsapp_desobstruido.jpg' },
  { t: '00:00:25', name: '02_vitrine_parada_limpa.jpg' },
  { t: '00:00:44', name: '03_agendamento_3cliques.jpg' },
  { t: '00:00:55', name: '04_confirmacao_wpp.jpg' },
  { t: '00:01:17', name: '05_financeiro_sem_obstrucao.jpg' },
  { t: '00:01:35', name: '06_marketing_aniversario.jpg' },
  { t: '00:01:55', name: '07_climax_cta.jpg' }
];

snaps.forEach(s => {
  const p = path.join(prevDir, s.name);
  execSync(`ffmpeg -y -ss ${s.t} -i "renders/LinkStudioPromoReel/linkstudio_promo_60fps.mp4" -frames:v 1 -update 1 "${p}"`, { stdio: 'ignore' });
  console.log(`Snapshot ${s.name} generated.`);
});
console.log('All dedicated snapshots created successfully.');

