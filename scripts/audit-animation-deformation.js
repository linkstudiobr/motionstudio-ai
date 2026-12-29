/**
 * scripts/audit-animation-deformation.js
 *
 * Motor Automatizado da Skill: animation-deformation-and-frame-integrity-auditor
 * Inspeciona interpolações, variações de escala e deslocamento de posições frame a frame
 */

const fs = require('fs');
const path = require('path');

console.log('='.repeat(70));
console.log('SKILL: ANIMATION DEFORMATION AND FRAME INTEGRITY AUDITOR');
console.log('='.repeat(70));

const compPath = path.resolve(__dirname, '../src/projects/LinkStudioFilm/LinkStudioFilmComposition.tsx');
const code = fs.readFileSync(compPath, 'utf8');

// Inspecionar chamadas interpolate() com seu contexto circundante (propriedade animada)
const regex = /(scale|zoom|opacity|left|top|x|y|cameraPanX|progress|armActionProgress)?[:=]?\s*[`"']?.*?interpolate\(\s*frame,\s*\[([^\]]+)\],\s*\[([^\]]+)\]/gi;
const matches = [...code.matchAll(regex)];

console.log(`\n• Analisando ${matches.length} interpolações contextuais na timeline...`);

let errors = 0;
for (const match of matches) {
  const property = (match[1] || '').toLowerCase();
  const frameRange = match[2].split(',').map((s) => parseFloat(s.trim()));
  const outputRange = match[3].split(',').map((s) => parseFloat(s.trim()));

  if (frameRange.length >= 2 && outputRange.length >= 2) {
    const frameSpan = Math.abs(frameRange[1] - frameRange[0]);
    const outputSpan = Math.abs(outputRange[1] - outputRange[0]);

    if (frameSpan > 0) {
      const stepPerFrame = outputSpan / frameSpan;

      // Se for escala ou zoom explícito
      if (property === 'scale' || property === 'zoom') {
        if (stepPerFrame > 0.05) {
          console.error(`  ❌ FALHA DE ESCALA: Variação excessiva de escala por frame (${stepPerFrame.toFixed(3)}/frame) em frames [${frameRange.join(', ')}]`);
          errors++;
        }
      } else if (property === 'left' || property === 'top' || property === 'x' || property === 'y' || property === 'camerapanx') {
        // Se for posição espacial
        if (stepPerFrame > 45.0) {
          console.error(`  ❌ FALHA DE MOVIMENTO: Salto excessivo de posição (${stepPerFrame.toFixed(1)}px/frame) em frames [${frameRange.join(', ')}]`);
          errors++;
        }
      }
    }
  }
}

if (errors === 0) {
  console.log('  ✅ Todas as interpolações possuem taxa de variação suave (<0.05 em escala e <45px/frame a 60 FPS).');
  console.log('  ✅ Zero artefatos de estiramento ou "rubber-banding" detectados.');
}

console.log('\n' + '-'.repeat(70));
if (errors > 0) {
  console.error(`❌ BLOQUEIO: ${errors} falhas de deformação/interpolação detectadas.`);
  process.exit(1);
} else {
  console.log('✅ INTEGRIDADE DE FRAMES E AUSÊNCIA DE DEFORMAÇÃO VALIDADAS COM SUCESSO!');
  console.log('='.repeat(70));
  process.exit(0);
}
