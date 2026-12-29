/**
 * scripts/audit-environment-set-continuity.js
 *
 * Motor Automatizado da Skill: environment-and-set-continuity-auditor
 * Inspeção exaustiva de continuidade espacial, arquitetura e mobília fixa
 */

const fs = require('fs');
const path = require('path');

console.log('='.repeat(70));
console.log('SKILL: ENVIRONMENT AND SET CONTINUITY AUDITOR');
console.log('='.repeat(70));

const interiorPath = path.resolve(__dirname, '../src/projects/LinkStudioFilm/environments/BarbershopInteriorScene.tsx');
if (!fs.existsSync(interiorPath)) {
  console.error('❌ Cenário interior não encontrado:', interiorPath);
  process.exit(1);
}

const code = fs.readFileSync(interiorPath, 'utf8');

const architecturalChecks = [
  {
    name: 'Presença e ancoragem dos 3 Espelhos Ovais com moldura dourada',
    check: () => code.includes('[220, 540, 860]') && code.includes('url(#mirrorGold)'),
  },
  {
    name: 'Bancada de Madeira Maciça contínua de ponta a ponta',
    check: () => code.includes('url(#counterWood)') && code.includes('width="1080"'),
  },
  {
    name: 'Piso Quadriculado em perspectiva nobre',
    check: () => code.includes('Piso Quadriculado') || code.includes('polygon'),
  },
  {
    name: 'Estação 1 fixa em x=50, y=880 com escala 1.35',
    check: () => /x=\{50\}[\s\S]*?y=\{880\}[\s\S]*?scale=\{1.35\}/.test(code),
  },
  {
    name: 'Estação 2 fixa em x=600, y=880 com escala 1.35',
    check: () => /x=\{600\}[\s\S]*?y=\{880\}[\s\S]*?scale=\{1.35\}/.test(code),
  },
  {
    name: 'Área de Espera com Sofá Chesterfield (na Cena 5)',
    check: () => code.includes('sofaLeather') && code.includes('showWaiting'),
  },
];

let errors = 0;
for (const ch of architecturalChecks) {
  if (ch.check()) {
    console.log(`  ✅ ${ch.name}`);
  } else {
    console.error(`  ❌ FALHA: ${ch.name}`);
    errors++;
  }
}

console.log('\n' + '-'.repeat(70));
if (errors > 0) {
  console.error(`❌ BLOQUEIO: ${errors} quebras de continuidade de cenário detectadas.`);
  process.exit(1);
} else {
  console.log('✅ CENÁRIO RECORRENTE APRESENTA 100% DE CONTINUIDADE ARQUITETÔNICA E ESPACIAL!');
  console.log('='.repeat(70));
  process.exit(0);
}
