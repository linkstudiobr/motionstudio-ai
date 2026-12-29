const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const video = path.resolve(__dirname, '../renders/PlaquinhaGoogleLinkStudio/plaquinha_google_linkstudio_60fps.mp4');
const outDir = path.resolve(__dirname, '../renders/PlaquinhaGoogleLinkStudio/snapshots');
const brainDir = 'C:/Users/kevin_loka7ve/.gemini/antigravity/brain/d2e71b70-d9a8-494e-ae3c-bd87d73c0ef6/snapshots/plaquinha';

fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(brainDir, { recursive: true });

// Timestamps calibrados com o corte dinâmico enérgico de 50.25s:
const times = [
  { t: '00:00:03', file: '01_abertura_3d.jpg' },
  { t: '00:00:07', file: '02_apresentacao_modelos_fase1.jpg' },
  { t: '00:00:10', file: '02_apresentacao_modelos_orbita.jpg' },
  { t: '00:00:12.5', file: '02_apresentacao_modelos_fase2.jpg' },
  { t: '00:00:17', file: '03_demonstracao_nfc.jpg' },
  { t: '00:00:25', file: '04_demonstracao_qrcode.jpg' },
  { t: '00:00:32', file: '05_google_avaliacoes.jpg' },
  { t: '00:00:39', file: '06_beneficios_comercios.jpg' },
  { t: '00:00:44', file: '07_modelos_encerramento.jpg' },
  { t: '00:00:48', file: '08_encerramento_linkstudio.jpg' }
];

console.log('Extraindo snapshots do vídeo recém-renderizado (50.25s @ 60fps)...');
for (const item of times) {
  const dest = path.join(outDir, item.file);
  const brainDest = path.join(brainDir, item.file);
  const cmd = `ffmpeg -y -ss ${item.t} -i "${video}" -vframes 1 -q:v 2 "${dest}"`;
  execSync(cmd, { stdio: 'inherit' });
  fs.copyFileSync(dest, brainDest);
  const sz = fs.statSync(dest).size;
  console.log(`✅ ${item.file} extraído com sucesso (${(sz / 1024).toFixed(1)} KB)`);
}
console.log('Todos os snapshots foram atualizados em renders/ e no brain do estúdio!');
