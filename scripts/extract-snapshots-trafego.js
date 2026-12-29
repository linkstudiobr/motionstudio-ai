const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const previewDir = path.resolve(__dirname, '../renders/TrafegoPagoReel/previews');
if (!fs.existsSync(previewDir)) fs.mkdirSync(previewDir, { recursive: true });

const snaps = [
  { t: '00:00:05', name: '01_cena1_loja_vazia_problema.jpg' },
  { t: '00:00:15', name: '02_cena2_pesquisa_celulares.jpg' },
  { t: '00:00:25', name: '03_cena3_estrategia_trafego_mapa.jpg' },
  { t: '00:00:36', name: '04_cena4_porta_3d_entrada.jpg' },
  { t: '00:00:47', name: '05_cena5_multiplos_segmentos.jpg' },
  { t: '00:00:56', name: '06_cena6_climax_logo_cta.jpg' },
];

const videoPath = path.resolve(__dirname, '../renders/TrafegoPagoReel/trafego_pago_linkstudio_60fps.mp4');

snaps.forEach(s => {
  const outPath = path.join(previewDir, s.name);
  if (fs.existsSync(outPath)) fs.unlinkSync(outPath); // Garante que apaga antes
  const cmd = `ffmpeg -y -ss ${s.t} -i "${videoPath}" -frames:v 1 -update 1 "${outPath}"`;
  execSync(cmd, { stdio: 'inherit' });
  console.log(`Snapshot gerado com sucesso: ${s.name}`);
});

console.log('\nTodos os 6 snapshots foram gerados e atualizados com sucesso!');
