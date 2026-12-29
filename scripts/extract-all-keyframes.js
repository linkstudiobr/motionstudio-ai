const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const outDir = path.resolve(__dirname, '../public/images/propaganda/keyframes');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// Extrai frames em pontos chave:
// 0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76, 80, 84, 88, 92, 96, 100, 104, 108, 112, 116, 120
for (let sec = 0; sec <= 124; sec += 4) {
  const f = path.join(outDir, `sec_${sec.toString().padStart(3, '0')}.jpg`);
  execSync(`ffmpeg -y -ss ${sec} -i "public/video/propaganda_original.mp4" -frames:v 1 -update 1 "${f}"`, { stdio: 'ignore' });
}
console.log('All keyframes extracted successfully.');

