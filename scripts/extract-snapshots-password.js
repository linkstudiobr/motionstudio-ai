const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const previewDir = path.resolve(__dirname, '../renders/SecurePasswordCartoonReel/previews');
if (!fs.existsSync(previewDir)) fs.mkdirSync(previewDir, { recursive: true });

const snaps = [
  { t: '00:00:05', name: '01_cena1_computador_senha_fraca.jpg' },
  { t: '00:00:13', name: '02_cena2_hacker_senha_descoberta.jpg' },
  { t: '00:00:20', name: '03_cena3_criando_senha_forte_escudo.jpg' },
  { t: '00:00:27', name: '04_cena4_hacker_bloqueado_relogio.jpg' },
  { t: '00:00:34', name: '05_cena5_cinco_dicas_seguranca.jpg' },
  { t: '00:00:41', name: '06_cena6_cadeado_master_conclusao.jpg' },
];

const videoPath = path.resolve(__dirname, '../renders/SecurePasswordCartoonReel/secure_password_cartoon.mp4');

snaps.forEach(s => {
  const outPath = path.join(previewDir, s.name);
  if (fs.existsSync(outPath)) fs.unlinkSync(outPath);
  const cmd = `ffmpeg -y -ss ${s.t} -i "${videoPath}" -frames:v 1 -update 1 "${outPath}"`;
  execSync(cmd, { stdio: 'inherit' });
  console.log(`[SNAPSHOT GERADO] ${s.name}`);
});

console.log('\n✓ Todos os 6 snapshots da animação cartoon foram gerados com sucesso!');

