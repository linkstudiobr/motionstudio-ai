const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const previewDir = path.resolve(__dirname, '../renders/PoderCriarIA/previews');
if (!fs.existsSync(previewDir)) fs.mkdirSync(previewDir, { recursive: true });

const snaps = [
  { t: '00:00:04.5', name: '01_cena1_impacto_ideias.jpg' },
  { t: '00:00:12.0', name: '02_cena2_paradigma_ai_core.jpg' },
  { t: '00:00:23.0', name: '03_cena3_ideia_em_codigo_ide.jpg' },
  { t: '00:00:36.0', name: '04_cena4_site_desktop_mobile.jpg' },
  { t: '00:00:48.0', name: '05_cena5_sistema_saas_dashboard.jpg' },
  { t: '00:00:59.0', name: '06_cena6_motion_3d_criatividade.jpg' },
  { t: '00:01:11.0', name: '07_cena7_revelacao_criado_com_ia.jpg' },
  { t: '00:01:21.0', name: '08_cena8_diferencial_humano.jpg' },
  { t: '00:01:28.0', name: '09_cena9_encerramento_cta.jpg' },
];

const videoPath = path.resolve(__dirname, '../renders/PoderCriarIA/poder_criar_ia.mp4');

if (!fs.existsSync(videoPath)) {
  console.error(`Vídeo não encontrado: ${videoPath}`);
  process.exit(1);
}

snaps.forEach(s => {
  const outPath = path.join(previewDir, s.name);
  if (fs.existsSync(outPath)) fs.unlinkSync(outPath);
  const cmd = `ffmpeg -y -ss ${s.t} -i "${videoPath}" -frames:v 1 -update 1 "${outPath}"`;
  execSync(cmd, { stdio: 'inherit' });
  console.log(`[SNAPSHOT GERADO] ${s.name}`);
});

console.log('\n✓ Todos os 9 snapshots da superprodução foram gerados com sucesso!');

