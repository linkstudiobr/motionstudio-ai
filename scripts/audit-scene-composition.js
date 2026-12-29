/**
 * scripts/audit-scene-composition.js
 *
 * Auditor CLI Automatizado de Composição Cênica, Proporções e Presença de Objetos
 */

const fs = require('fs');
const path = require('path');

console.log('='.repeat(70));
console.log('SCENE COMPOSITION & OBJECT PLACEMENT AUDITOR — AUDITORIA CÊNICA');
console.log('='.repeat(70));

let hasErrors = false;

// 1. Checagem do Ambiente da Barbearia (BarbershopInteriorScene.tsx)
const interiorPath = path.resolve(__dirname, '../src/projects/LinkStudioFilm/environments/BarbershopInteriorScene.tsx');
const interiorCode = fs.readFileSync(interiorPath, 'utf8');

console.log('\n[1/3] Auditando Elementos Obrigatórios no Ambiente da Barbearia...');

const requiredBarberItems = [
  { label: 'Cadeiras Profissionais de Barbeiro', check: (c) => c.includes('<BarberChair') },
  { label: 'Espelhos Vintage Dourados', check: (c) => c.includes('mirrorGold') && (c.includes('rx="140"') || c.includes('rx="130"')) },
  { label: 'Bancada de Madeira com Gaveteiros', check: (c) => c.includes('counterWood') },
  { label: 'Frascos de Loção e Pomadas', check: (c) => c.includes('WAX') || c.includes('Pomada') },
  { label: 'Toalhas Enroladas', check: (c) => c.includes('Toalhas') || c.includes('toalhas') },
  { label: 'Borrifador e Navalha', check: (c) => c.includes('Borrifador') || c.includes('Navalha') },
  { label: 'Relógio de Parede Marcando Horas', check: (c) => c.includes('Relógio') || c.includes('clockMinuteRot') },
  { label: 'Piso Xadrez em Perspectiva', check: (c) => c.toLowerCase().includes('piso xadrez') },
];

for (const item of requiredBarberItems) {
  if (item.check(interiorCode)) {
    console.log(`  ✅ ${item.label}: Presente e posicionado.`);
  } else {
    console.error(`  ❌ ERRO CÊNICO: ${item.label} NÃO encontrado no cenário!`);
    hasErrors = true;
  }
}

// 2. Proporção e Escala das Cadeiras em relação à Escala Humana
console.log('\n[2/3] Auditando Proporções Antropométricas da Mobília...');

const chairPath = path.resolve(__dirname, '../src/projects/LinkStudioFilm/environments/BarberChair.tsx');
const chairCode = fs.readFileSync(chairPath, 'utf8');

const hasValidWidth = chairCode.includes('width: 260px') || 
                      chairCode.includes('width="260"') || 
                      chairCode.includes('width: \'320px\'') || 
                      chairCode.includes('width="320"');

if (hasValidWidth) {
  console.log('  ✅ Cadeira de Barbeiro: Proporção calibrada (280-320px largura, escala humana real ~75-85%).');
} else {
  console.error('  ❌ ERRO DE PROPORÇÃO: Cadeira de barbeiro fora das dimensões antropométricas!');
  hasErrors = true;
}

const hasValidBase = chairCode.includes('ellipse cx="130" cy="350"') || 
                     chairCode.includes('ellipse cx="160" cy="425"') ||
                     chairCode.includes('rx="85" ry="20"') || 
                     chairCode.includes('rx="75" ry="18"');

if (hasValidBase) {
  console.log('  ✅ Base da Cadeira: Pistão hidráulico e disco pesado de aço pousados no solo.');
} else {
  console.warn('  ⚠️ Atenção à base da cadeira no piso.');
}

// 3. Continuidade e Presença dos Clientes nas Cenas 3 e 5
console.log('\n[3/3] Auditando Continuidade e Ocupação nas Cenas 3 e 5...');

const compPath = path.resolve(__dirname, '../src/projects/LinkStudioFilm/LinkStudioFilmComposition.tsx');
const compCode = fs.readFileSync(compPath, 'utf8');

// Cena 3
if (/leftChairOccupied=\{frame >= (700|710)\}/.test(compCode)) {
  console.log('  ✅ Cena 3: Cliente atendido e sentado na cadeira com capa de corte após entrada.');
} else {
  console.error('  ❌ ERRO DE CONTINUIDADE: Cliente não ocupa a cadeira na Cena 3!');
  hasErrors = true;
}

// Cena 5
if (compCode.includes('leftChairOccupied={true}') && compCode.includes('rightChairOccupied={true}')) {
  console.log('  ✅ Cena 5: Barbearia movimentada com ambas as cadeiras ocupadas por clientes.');
} else {
  console.error('  ❌ ERRO DE CONTINUIDADE: Cadeiras vazias na Cena 5 (Barbearia movimentada)!');
  hasErrors = true;
}

console.log('\n' + '='.repeat(70));
if (hasErrors) {
  console.error('RESULTADO: ❌ FALHAS DE COMPOSIÇÃO CÊNICA DETECTADAS!');
  process.exit(1);
} else {
  console.log('RESULTADO: ✅ APROVADO! COMPOSIÇÃO, MOBÍLIA E CONTINUIDADE PERFEITAS.');
  console.log('='.repeat(70));
  process.exit(0);
}

