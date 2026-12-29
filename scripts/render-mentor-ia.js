const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const composition = 'MentorIA';
const outputName = 'Mentor_IA_Educacao_Personalizada.mp4';
const projectDir = path.resolve(__dirname, '../renders/MentorIA');
const outputPath = path.join(projectDir, outputName);

if (!fs.existsSync(projectDir)) {
  fs.mkdirSync(projectDir, { recursive: true });
}

console.log('='.repeat(70));
console.log('MOTIONSTUDIO AI — RENDERIZAÇÃO DO MASTER ACADÊMICO (10 MINUTOS)');
console.log('='.repeat(70));
console.log(`Projeto:     Mentor IA — Educação personalizada, inclusiva e responsável`);
console.log(`Composição:  ${composition} (1920x1080 Full HD, 60.00 FPS)`);
console.log(`Duração:     37.145 frames (~10m19s)`);
console.log(`Destino:     ${outputPath}`);
console.log('='.repeat(70));

const startTime = Date.now();

try {
  console.log('\n[1/2] Iniciando renderização determinística a 60 FPS com aceleração de GPU...');
  const renderCmd = `npx remotion render src/index.ts ${composition} "${outputPath}" --gl=angle --concurrency=12`;
  execSync(renderCmd, { stdio: 'inherit' });

  const durationSec = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(`\n[SUCESSO] Renderização finalizada com êxito em ${durationSec}s!`);

  console.log('\n[2/2] Executando validação técnica automatizada via ffprobe...');
  const validateScript = path.resolve(__dirname, 'validate-video.js');
  execSync(`node "${validateScript}" "${outputPath}"`, { stdio: 'inherit' });
} catch (err) {
  console.error('\n[ERRO CRÍTICO] Falha no processo de renderização:', err.message);
  process.exit(1);
}

