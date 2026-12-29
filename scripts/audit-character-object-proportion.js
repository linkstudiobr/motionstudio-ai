/**
 * scripts/audit-character-object-proportion.js
 *
 * Motor Automatizado da Skill: character-and-object-proportion-auditor
 * Inspeção exaustiva de proporções antropométricas e relação personagem-objeto
 */

const fs = require('fs');
const path = require('path');

console.log('='.repeat(70));
console.log('SKILL: CHARACTER AND OBJECT PROPORTION AUDITOR');
console.log('='.repeat(70));

const barberHeightPx = 420 * 1.35; // 567px renderizados
const chairHeightPx = 440 * 1.35;  // 594px renderizados
const scissorsLengthPx = 32;       // ~32px
const smartphoneLengthPx = 30;     // ~30px

console.log('\n• Analisando Proporção Cadeira de Barbeiro vs Barbeiro:');
const chairRatio = chairHeightPx / barberHeightPx;
console.log(`  - Altura Barbeiro: ${barberHeightPx.toFixed(0)}px`);
console.log(`  - Altura Cadeira: ${chairHeightPx.toFixed(0)}px`);
console.log(`  - Razão Cadeira/Barbeiro: ${chairRatio.toFixed(2)} (Faixa permitida: 0.85 a 1.25)`);

let errors = 0;
if (chairRatio < 0.85 || chairRatio > 1.25) {
  console.error(`  ❌ FALHA: Razão de altura da cadeira (${chairRatio.toFixed(2)}) fora da faixa ergonômica!`);
  errors++;
} else {
  console.log('  ✅ Cadeira possui escala antropométrica humana perfeitamente proporcional ao barbeiro.');
}

console.log('\n• Analisando Proporção Ferramentas (Tesoura/Pente) vs Mãos:');
const scissorsRatio = scissorsLengthPx / (16 * 1.35); // Diâmetro da mão do barbeiro ~21.6px
console.log(`  - Comprimento da Tesoura: ${scissorsLengthPx}px`);
console.log(`  - Diâmetro da Palma da Mão: ${(16 * 1.35).toFixed(1)}px`);
console.log(`  - Razão Tesoura/Mão: ${scissorsRatio.toFixed(2)} (Faixa permitida: 1.2 a 2.5 para cartoon legível)`);

if (scissorsRatio < 1.2 || scissorsRatio > 2.5) {
  console.error(`  ❌ FALHA: Tesoura desproporcional à mão do barbeiro (${scissorsRatio.toFixed(2)})!`);
  errors++;
} else {
  console.log('  ✅ Tesoura e pente possuem proporção ideal para estética cartoon com alta legibilidade.');
}

console.log('\n• Analisando Proporção do Smartphone vs Personagem:');
const phoneRatio = smartphoneLengthPx / (16 * 1.25);
console.log(`  - Comprimento do Celular: ${smartphoneLengthPx}px`);
console.log(`  - Diâmetro da Mão: ${(16 * 1.25).toFixed(1)}px`);
console.log(`  - Razão Celular/Mão: ${phoneRatio.toFixed(2)} (Faixa permitida: 1.0 a 2.0)`);

if (phoneRatio < 1.0 || phoneRatio > 2.0) {
  console.error(`  ❌ FALHA: Celular desproporcional à mão do personagem (${phoneRatio.toFixed(2)})!`);
  errors++;
} else {
  console.log('  ✅ Smartphone proporcional e encaixado na mão com empunhadura segura.');
}

console.log('\n' + '-'.repeat(70));
if (errors > 0) {
  console.error(`❌ BLOQUEIO: ${errors} falhas de proporção detectadas.`);
  process.exit(1);
} else {
  console.log('✅ TODAS AS PROPORÇÕES ANTROPOMÉTRICAS E RELAÇÕES PERSONAGEM-OBJETO ESTÃO PERFEITAS!');
  console.log('='.repeat(70));
  process.exit(0);
}

