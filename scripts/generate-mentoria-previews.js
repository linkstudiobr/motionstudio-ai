const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const frames = [
  { name: 'part01_scene.png', frame: 500 },
  { name: 'part02_scene.png', frame: 4500 },
  { name: 'part03_scene.png', frame: 8500 },
  { name: 'part04_scene.png', frame: 13000 },
  { name: 'part05_scene.png', frame: 16000 },
  { name: 'part06_scene.png', frame: 20000 },
  { name: 'part07_scene.png', frame: 24000 },
  { name: 'part08_scene.png', frame: 27500 },
  { name: 'part09_scene.png', frame: 31000 },
  { name: 'part10_scene.png', frame: 35000 },
  { name: 'part10_outro.png', frame: 37100 },
];

const outDir = path.resolve(__dirname, '../renders/MentorIA/previews');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

console.log('Gerando amostras visuais de validação das 10 partes...');
for (const item of frames) {
  const dest = path.join(outDir, item.name);
  console.log(`Renderizando frame ${item.frame} -> ${item.name}`);
  const cmd = `npx remotion still src/index.ts MentorIA "${dest}" --frame=${item.frame} --log=warn`;
  execSync(cmd, { stdio: 'inherit' });
}
console.log('Todas as amostras visuais foram geradas com sucesso!');

