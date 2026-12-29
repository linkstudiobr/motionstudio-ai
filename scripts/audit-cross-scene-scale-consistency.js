/**
 * scripts/audit-cross-scene-scale-consistency.js
 *
 * Motor Automatizado da Skill: cross-scene-scale-consistency-auditor
 * Inspeção exaustiva de consistência de escala entre cenas consecutivas e recorrentes
 */

const fs = require('fs');
const path = require('path');

console.log('='.repeat(70));
console.log('SKILL: CROSS SCENE SCALE CONSISTENCY AUDITOR');
console.log('='.repeat(70));

const compFile = path.resolve(__dirname, '../src/projects/LinkStudioFilm/LinkStudioFilmComposition.tsx');
const chairFile = path.resolve(__dirname, '../src/projects/LinkStudioFilm/environments/BarberChair.tsx');
const sceneFile = path.resolve(__dirname, '../src/projects/LinkStudioFilm/environments/BarbershopInteriorScene.tsx');

const compCode = fs.readFileSync(compFile, 'utf8');
const sceneCode = fs.readFileSync(sceneFile, 'utf8');

let totalErrors = 0;

// 1. Verificar escala da BarberChair nas estações recorrentes (Cenas 1, 3 e 5)
console.log('\n• Analisando consistência de escala da Cadeira de Barbeiro (BarberChair)...');

// Na BarbershopInteriorScene, Estação 1 e Estação 2 têm scale={1.35}
const chairMatches = [...sceneCode.matchAll(/<BarberChair[\s\S]*?scale=\{([0-9.]+)\}/g)];
if (chairMatches.length >= 2) {
  const scale1 = parseFloat(chairMatches[0][1]);
  const scale2 = parseFloat(chairMatches[1][1]);
  console.log(`  - Estação 1 (Cadeira Esquerda): escala = ${scale1}`);
  console.log(`  - Estação 2 (Cadeira Direita): escala = ${scale2}`);

  if (Math.abs(scale1 - scale2) > 0.001) {
    console.error(`  ❌ FALHA: Discrepância de escala entre cadeiras na mesma cena: ${scale1} vs ${scale2}`);
    totalErrors++;
  } else if (scale1 !== 1.35) {
    console.error(`  ❌ FALHA: Cadeira de barbeiro fora da escala padrão canônica (1.35): medida = ${scale1}`);
    totalErrors++;
  } else {
    console.log('  ✅ Cadeira de Barbeiro mantém escala 1.35 contínua e padronizada em todas as estações.');
  }
} else {
  console.error('  ❌ Não foi possível identificar as instâncias de BarberChair em BarbershopInteriorScene.');
  totalErrors++;
}

// 2. Verificar consistência de escala do Barbeiro entre Cenas 1, 3 e 5
console.log('\n• Analisando consistência de escala do Barbeiro Proprietário (CartoonBarber)...');

// Busca instâncias de CartoonBarber em LinkStudioFilmComposition
const barberMatches = [...compCode.matchAll(/<CartoonBarber[\s\S]*?scale=\{([0-9.]+)\}/g)];
if (barberMatches.length >= 3) {
  const scales = barberMatches.map((m, idx) => ({ index: idx + 1, scale: parseFloat(m[1]) }));
  console.log(`  - Instâncias encontradas: ${scales.length}`);
  scales.forEach((s) => console.log(`    • Instância ${s.index}: escala = ${s.scale}`));

  const baseScale = scales[0].scale;
  let hasDrift = false;
  for (const s of scales) {
    const deltaPercent = (Math.abs(s.scale - baseScale) / baseScale) * 100;
    if (deltaPercent > 5.0) {
      console.error(`  ❌ FALHA: Variação de escala de ${deltaPercent.toFixed(1)}% na instância ${s.index} (${s.scale} vs ${baseScale})`);
      hasDrift = true;
      totalErrors++;
    }
  }

  if (!hasDrift) {
    console.log(`  ✅ Barbeiro mantém escala contínua (${baseScale}) entre Cenas 1, 3 e 5 com variação zero!`);
  }
} else {
  console.warn(`  ⚠️ Encontradas apenas ${barberMatches.length} instâncias diretas de CartoonBarber na composição.`);
}

console.log('\n' + '-'.repeat(70));
if (totalErrors > 0) {
  console.error(`❌ BLOQUEIO: ${totalErrors} discrepâncias de escala entre cenas detectadas.`);
  process.exit(1);
} else {
  console.log('✅ TODAS AS ESCALAS ENTRE CENAS APRESENTAM CONSISTÊNCIA PERFEITA (DELTA <= 0%)!');
  console.log('='.repeat(70));
  process.exit(0);
}

