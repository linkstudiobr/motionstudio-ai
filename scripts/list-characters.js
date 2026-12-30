/**
 * list-characters.js — Lista todos os personagens cadastrados em characters/*.json
 */
const fs = require('fs');
const path = require('path');

const charsDir = path.resolve(__dirname, '../characters');
if (!fs.existsSync(charsDir)) {
  console.error('Diretório characters/ não encontrado.');
  process.exit(1);
}

const files = fs
  .readdirSync(charsDir)
  .filter((f) => f.endsWith('.json') && !f.endsWith('.schema.json'))
  .sort();

console.log('\n================================================================================');
console.log('MOTIONSTUDIO AI — ELENCO CANÔNICO DE PERSONAGENS (characters/)');
console.log('================================================================================');
console.log(
  'ID'.padEnd(10) +
    'Nome'.padEnd(10) +
    'Altura'.padEnd(9) +
    'Rig23'.padEnd(7) +
    'Voz (VoiceStudio)'.padEnd(20) +
    'Modelo 3D'
);
console.log('-'.repeat(80));

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(charsDir, file), 'utf8'));
  const rig23 = data.modelo?.rig_23_ossos ? 'Sim' : 'Não';
  const voz = `${data.voz_vinculada?.perfil || '-'} (${data.voz_vinculada?.idioma || '-'})`;
  const glb = data.modelo?.glb_3d || '(sem 3D)';
  console.log(
    String(data.id).padEnd(10) +
      String(data.nome).padEnd(10) +
      `${data.altura_m}m`.padEnd(9) +
      rig23.padEnd(7) +
      voz.padEnd(20) +
      glb
  );
}
console.log('-'.repeat(80));
console.log(`Total de personagens: ${files.length}\n`);

