/**
 * colab-import.js — Importa resultados do Google Drive / pasta local para o projeto sem sobrescrever aprovados
 * Uso: node scripts/colab-import.js jobs/colab/8b-elena-consistency <pasta_origem_drive>
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function importColabResults(jobDirRel, sourceDir) {
  const manifestPath = path.join(root, jobDirRel, 'job-manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const targetDir = path.join(root, 'renders/entregas/colab', manifest.jobId);
  fs.mkdirSync(targetDir, { recursive: true });

  let imported = 0;
  let skipped = 0;
  for (const sc of manifest.scenes) {
    const src = path.join(sourceDir, `${sc.id}.png`);
    const dst = path.join(targetDir, `${sc.id}.png`);
    if (fs.existsSync(dst)) {
      skipped++;
      continue;
    }
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, dst);
      imported++;
    }
  }
  console.log(`[COLAB IMPORT] ${manifest.jobId}: ${imported} importado(s), ${skipped} já existente(s) preservado(s).`);
  return { imported, skipped };
}

if (require.main === module) {
  const jobDir = process.argv[2] || 'jobs/colab/8b-elena-consistency';
  const srcDir = process.argv[3];
  if (!srcDir) {
    console.error('Informe a pasta de origem sincronizada do Drive.');
    process.exit(1);
  }
  importColabResults(jobDir, srcDir);
}

module.exports = { importColabResults };

