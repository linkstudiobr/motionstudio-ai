const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const composition = process.argv[2] || 'DemoShowcase';
const outputName = process.argv[3] || `${composition.toLowerCase()}.mp4`;

// Cada projeto possui sua própria pasta dedicada em renders/
const projectDir = path.resolve(__dirname, `../renders/${composition}`);
const outputPath = path.join(projectDir, outputName);

if (!fs.existsSync(projectDir)) {
  fs.mkdirSync(projectDir, { recursive: true });
}

console.log('='.repeat(60));
console.log(`MOTIONSTUDIO AI — RENDERIZADOR REMOTION`);
console.log('='.repeat(60));
console.log(`Composição: ${composition}`);
console.log(`Destino:    ${outputPath}`);

// Portão Obrigatório Pré-Render: Verificador de Layout, Física, Grounding e Mobília
try {
  const verifyScript = path.resolve(__dirname, 'verify-scene-layout-physics.js');
  if (fs.existsSync(verifyScript)) {
    console.log('[PORTÃO PRÉ-RENDER] Executando verificação de grounding, mobília e áudio...');
    execSync(`node "${verifyScript}"`, { stdio: 'inherit' });
  }
} catch (vErr) {
  console.error('\n[BLOQUEIO PRÉ-RENDER] O vídeo não pode ser renderizado devido a anomalias de layout/física.');
  process.exit(1);
}

console.log(`\nIniciando renderização determinística...\n`);

const startTime = Date.now();

try {
  // Executa remotion render
  const renderCmd = `npx remotion render src/index.ts ${composition} "${outputPath}" --gl=angle`;
  execSync(renderCmd, { stdio: 'inherit' });

  const durationSec = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log(`\n[SUCESSO] Renderização finalizada em ${durationSec}s!`);

  // Executa validação automática
  const validateScript = path.resolve(__dirname, 'validate-video.js');
  execSync(`node "${validateScript}" "${outputPath}"`, { stdio: 'inherit' });
} catch (err) {
  console.error(`\n[ERRO CRÍTICO] Falha na renderização de ${composition}:`, err.message);
  process.exit(1);
}

