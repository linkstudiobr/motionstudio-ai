const { execSync } = require('child_process');
const fs = require('fs');

const file = process.argv[2];
if (!file) {
  console.log('Uso: node scripts/inspect-media.js <caminho-do-arquivo>');
  process.exit(0);
}

if (!fs.existsSync(file)) {
  console.error(`Arquivo não encontrado: ${file}`);
  process.exit(1);
}

try {
  const output = execSync(`ffprobe -v error -show_format -show_streams -print_format json "${file}"`, {
    encoding: 'utf-8',
  });
  console.log(output);
} catch (e) {
  console.error('Erro ao inspecionar mídia:', e.message);
}

