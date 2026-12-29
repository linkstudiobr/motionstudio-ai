const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const outDir = path.resolve(__dirname, '../renders/LinkStudioFilm/final_video_stills');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const videoPath = path.resolve(__dirname, '../renders/LinkStudioFilm/linkstudio_comercial_60s.mp4');
const timestamps = [
  { name: 'still_01_barbearia_vazia_braco_ok.png', time: '00:00:05' },
  { name: 'still_02_smartphone_procura.png', time: '00:00:13' },
  { name: 'still_03_primeiro_atendimento.png', time: '00:00:20' },
  { name: 'still_04_outros_negocios_clinica.png', time: '00:00:28' },
  { name: 'still_05_barbearia_movimentada.png', time: '00:00:42' },
  { name: 'still_06_fechamento_logo_linkstudio.png', time: '00:00:55' }
];

for (const t of timestamps) {
  const dest = path.join(outDir, t.name);
  const cmd = `ffmpeg -y -ss ${t.time} -i "${videoPath}" -vframes 1 -q:v 2 "${dest}"`;
  execSync(cmd, { stdio: 'inherit' });
  console.log(`Extraído: ${t.name} em ${t.time}`);
}
console.log('Todos os 6 stills extraídos com sucesso!');

