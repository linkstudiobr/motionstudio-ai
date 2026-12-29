const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const outDir = path.resolve(__dirname, '../public/images/propaganda/audit');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// Vamos analisar os segundos de 36 a 114
const checkSecs = [
  36, 37, 38, 39, 40,
  47, 48, 49, 50, 51, 52,
  62, 63, 64, 65, 66, 67, 68,
  74, 75, 76, 77, 78,
  86, 87, 88, 89, 90, 91, 92,
  100, 105, 110, 112, 114
];

checkSecs.forEach((sec) => {
  const f = path.join(outDir, `audit_${sec.toString().padStart(3, '0')}s.jpg`);
  execSync(`ffmpeg -y -ss ${sec} -i "public/video/propaganda_original.mp4" -frames:v 1 -update 1 "${f}"`, { stdio: 'ignore' });
});

console.log('Audited frames generated.');

