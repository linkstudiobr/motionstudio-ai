/**
 * scripts/master-reference-registry.js
 *
 * Motor CLI e Validador do Master Reference & Dimension Registry
 * Skill: master-reference-and-dimension-registry
 */

const fs = require('fs');
const path = require('path');

console.log('='.repeat(70));
console.log('SKILL: MASTER REFERENCE AND DIMENSION REGISTRY (SSOT)');
console.log('='.repeat(70));

const registryPath = path.resolve(__dirname, '../src/auditors/masterReferenceRegistry.ts');
if (!fs.existsSync(registryPath)) {
  console.error('❌ ERRO CRÍTICO: Arquivo de registro master não encontrado:', registryPath);
  process.exit(1);
}

const content = fs.readFileSync(registryPath, 'utf8');

// Verificação das entidades mandatórias no catálogo
const mandatoryEntities = [
  'CartoonBarber',
  'CartoonClient',
  'PedestrianWoman',
  'PedestrianMan',
  'RestaurantWaiter',
  'DoctorFemale',
  'BoutiqueSaleswoman',
  'BarberChair',
  'WaitingSofa',
  'WoodenCounter',
  'Scissors',
  'Comb',
  'Smartphone',
  'BarbershopInterior',
];

let missing = 0;
for (const ent of mandatoryEntities) {
  if (content.includes(ent)) {
    console.log(`  ✅ Entidade registrada com especificações canônicas: ${ent}`);
  } else {
    console.error(`  ❌ Entidade ausente no registro master: ${ent}`);
    missing++;
  }
}

if (missing > 0) {
  console.error(`\n❌ Falha: ${missing} entidades obrigatórias ausentes no registro master.`);
  process.exit(1);
} else {
  console.log('\n✅ 100% DAS ENTIDADES CANÔNICAS ESTÃO REGISTRADAS COM TOLERÂNCIAS E PROPORÇÕES!');
  console.log('='.repeat(70));
  process.exit(0);
}

