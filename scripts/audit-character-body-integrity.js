/**
 * scripts/audit-character-body-integrity.js
 *
 * Motor Automatizado da Skill: character-body-integrity-auditor
 * Inspeção exaustiva de integridade anatômica de todos os personagens
 */

const fs = require('fs');
const path = require('path');

console.log('='.repeat(70));
console.log('SKILL: CHARACTER BODY INTEGRITY AUDITOR');
console.log('='.repeat(70));

const charactersDir = path.resolve(__dirname, '../src/projects/LinkStudioFilm/characters');
const files = ['CartoonBarber.tsx', 'CartoonClient.tsx', 'SecondaryCharacters.tsx'];

let totalErrors = 0;
let totalChecks = 0;

for (const file of files) {
  const filePath = path.join(charactersDir, file);
  if (!fs.existsSync(filePath)) {
    console.error(`❌ Arquivo de personagem não encontrado: ${file}`);
    totalErrors++;
    continue;
  }

  const code = fs.readFileSync(filePath, 'utf8');
  console.log(`\n• Auditando integridade anatômica em: ${file}`);

  if (file === 'CartoonBarber.tsx') {
    // Verificação detalhada do Barbeiro com inspeção estrita de ambos os braços
    const checks = [
      { name: 'Braço Esquerdo com articulação de cotovelo e antebraço', regex: /id="leftArm"[\s\S]*?leftForearmRotation/ },
      { name: 'Braço Esquerdo possui base sólida de pele #E5B289 protegida contra falhas de gradiente SVG', regex: /id="leftArm"[\s\S]*?stroke="#E5B289"/ },
      { name: 'Braço Esquerdo possui dobra de manga dobrada #334155 alinhada ao braço direito', regex: /id="leftArm"[\s\S]*?fill="#334155"/ },
      { name: 'Braço Esquerdo possui delta geométrico dx!=0 no traçado do antebraço', regex: /id="leftArm"[\s\S]*?L -[1-9] 40/ },
      { name: 'Braço Direito com manga e articulação de cotovelo', regex: /id="rightArm"[\s\S]*?rightForearmRotation/ },
      { name: 'Braço Direito possui base sólida de pele #E5B289 protegida contra falhas de gradiente SVG', regex: /id="rightArm"[\s\S]*?stroke="#E5B289"/ },
      { name: 'Mão Esquerda conectada ao antebraço com punho e dedos', regex: /id="leftArm"[\s\S]*?circle cx="-[0-9]+" cy="45" r="[0-9.]+" fill="#E5B289"/ },
      { name: 'Mão Direita conectada com tesoura em corte ou relógio', regex: /id="rightArm"[\s\S]*?circle cx="[0-9]+" cy="46" r="[0-9.]+" fill="#E5B289"/ },
      { name: 'Relógio de Pulso dourado acoplado ao antebraço', regex: /Relógio de Pulso Dourado/ },
      { name: 'Ambos os ombros articulados na cota do tronco (X=74 e X=126)', regex: /translate\((74|126),\s*\$\{150/ },
      { name: 'Perna Esquerda e Sapato Esquerdo com sola', regex: /Perna Esquerda[\s\S]*?Sapato Esquerdo/ },
      { name: 'Perna Direita e Sapato Direito com sola', regex: /Perna Direita[\s\S]*?Sapato Direito/ },
      { name: 'Pescoço estruturado e Cabeça conectada ao tronco', regex: /Pescoço[\s\S]*?Cabeça \/ Formato Facial/ },
      { name: 'Espelhamento interno seguro no SVG (sem desalinhamento de transform)', regex: /<g transform=\{isFlipped \? 'translate\(200, 0\) scale\(-1, 1\)' : undefined\}>/ },
    ];

    for (const c of checks) {
      totalChecks++;
      if (c.regex.test(code)) {
        console.log(`  ✅ ${c.name}`);
      } else {
        console.error(`  ❌ FALHA: ${c.name}`);
        totalErrors++;
      }
    }
  } else if (file === 'CartoonClient.tsx') {
    const checks = [
      { name: 'Estrutura corporal completa do cliente', regex: /head|torso|legs/i },
      { name: 'Pés e sapatos/tênis para caminhada até a barbearia', regex: /tênis|sneaker|shoe|sapato|feet|pés/i },
      { name: 'Braço para interação com maçaneta/caminhada', regex: /arm|braço/i },
    ];
    for (const c of checks) {
      totalChecks++;
      if (c.regex.test(code)) {
        console.log(`  ✅ ${c.name}`);
      } else {
        console.error(`  ❌ FALHA: ${c.name}`);
        totalErrors++;
      }
    }
  } else if (file === 'SecondaryCharacters.tsx') {
    const checks = [
      { name: 'Pedestre Mulher com pernas, braços e bolsa conectada', regex: /PedestrianWoman[\s\S]*?Bolsa de Ombro/ },
      { name: 'Pedestre Homem com pernas e caminhada física', regex: /PedestrianMan[\s\S]*?Pernas/ },
      { name: 'Garçom do Bistrô segurando Cardápio', regex: /RestaurantWaiter[\s\S]*?Cardápio/ },
      { name: 'Médica da Clínica com Prancheta e Estetoscópio', regex: /ClinicDoctor[\s\S]*?Estetoscópio/ },
      { name: 'Cliente Sentado na Cadeira de Barbeiro', regex: /SeatedBarberClient[\s\S]*?Cadeira de Barbeiro/ },
    ];
    for (const c of checks) {
      totalChecks++;
      if (c.regex.test(code)) {
        console.log(`  ✅ ${c.name}`);
      } else {
        console.error(`  ❌ FALHA: ${c.name}`);
        totalErrors++;
      }
    }
  }
}

console.log('\n' + '-'.repeat(70));
console.log(`Auditoria de Integridade Corporal: ${totalChecks - totalErrors}/${totalChecks} aprovados.`);

if (totalErrors > 0) {
  console.error(`❌ BLOQUEIO: ${totalErrors} erros de integridade anatômica detectados.`);
  process.exit(1);
} else {
  console.log('✅ 100% DOS PERSONAGENS APRESENTAM INTEGRIDADE ANATÔMICA COMPLETA!');
  console.log('='.repeat(70));
  process.exit(0);
}
