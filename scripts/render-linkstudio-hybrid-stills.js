const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const outDir = path.resolve(__dirname, '../renders/LinkStudioFilm_Hybrid2D3D');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const frames = [
  { frame: 60, name: 'scene1_rua_hybrid.png' },
  { frame: 180, name: 'scene1_barbeiro_vazio_hybrid.png' },
  { frame: 380, name: 'scene2_smartphone_hybrid.png' },
  { frame: 720, name: 'scene3_atendimento_corte_hybrid.png' },
  { frame: 1300, name: 'scene5_barbearia_movimentada_hybrid.png' },
  { frame: 1650, name: 'scene6_logo_finale_hybrid.png' },
];

console.log('Gerando amostras visuais de comprovação com hybrid-2d3d...');
for (const item of frames) {
  const target = path.join(outDir, item.name);
  console.log(`Renderizando frame ${item.frame} -> ${item.name}`);
  execSync(`npx remotion still LinkStudioFilm "${target}" --frame=${item.frame}`, {
    stdio: 'inherit',
    env: process.env,
  });
}
console.log('✅ Todas as amostras visuais foram renderizadas com sucesso!');

