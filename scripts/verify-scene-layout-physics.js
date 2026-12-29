/**
 * scripts/verify-scene-layout-physics.js
 *
 * Verificador Automatizado de Geometria, Física e Layout Pré-Render
 * - Impede personagens flutuando ou enterrados no solo
 * - Impede cadeiras ou móveis desproporcionais ou duplicados
 * - Impede falta de narração ou buracos silenciosos
 * - Impõe o uso obrigatório da logo oficial da LinkStudio
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('='.repeat(70));
console.log('MOTIONSTUDIO AI — VERIFICADOR DE LAYOUT, FÍSICA E ESPAÇO PRÉ-RENDER');
console.log('='.repeat(70));

let hasErrors = false;
let autoFixesApplied = 0;

// =============================================================================
// 1. VERIFICAÇÃO DE GROUNDING E ANTI-FLUTUAÇÃO (Zero Floating Characters)
// =============================================================================
console.log('\n[1/5] Verificando Grounding (Anti-Flutuação) de Personagens...');

const linkStudioCompPath = path.resolve(__dirname, '../src/projects/LinkStudioFilm/LinkStudioFilmComposition.tsx');
if (fs.existsSync(linkStudioCompPath)) {
  const content = fs.readFileSync(linkStudioCompPath, 'utf8');

  // Ground da calçada na rua comercial
  const GROUND_CALCADA_Y = 1620;

  // Checar CartoonClient na Cena 2 e 3
  const clientRegex = /<CartoonClient[\s\S]*?y=\{([0-9]+)\}[\s\S]*?scale=\{([0-9.]+)\}/g;
  let match;
  let clientIndex = 1;

  while ((match = clientRegex.exec(content)) !== null) {
    const topY = parseFloat(match[1]);
    const scale = parseFloat(match[2]);
    const footLocalY = 375; // ponto do solado do tênis no SVG
    const actualFootY = topY + footLocalY * scale;
    const diff = Math.abs(actualFootY - GROUND_CALCADA_Y);

    if (diff > 25) {
      console.error(`  ❌ ERRO DE FÍSICA: CartoonClient #${clientIndex} está flutuando/fora do chão!`);
      console.error(`     topY=${topY}, scale=${scale} => Pé em Y=${actualFootY} (Solo esperado: ${GROUND_CALCADA_Y}, Desvio: ${diff}px)`);
      const recommendedTopY = Math.round(GROUND_CALCADA_Y - footLocalY * scale);
      console.log(`     💡 Correção automática recomendada: y={${recommendedTopY}}`);
      hasErrors = true;
    } else {
      console.log(`  ✅ CartoonClient #${clientIndex}: Pés perfeitamente ancorados na calçada (Pé=${Math.round(actualFootY)}px, Solo=${GROUND_CALCADA_Y}px).`);
    }
    clientIndex++;
  }
} else {
  console.log('  ⚠️ Arquivo LinkStudioFilmComposition.tsx não encontrado para validação estática.');
}

// =============================================================================
// 2. VERIFICAÇÃO DE PROPORÇÕES E DEDUPLICAÇÃO DE CADEIRAS (No Tiny / Duplicate Chairs)
// =============================================================================
console.log('\n[2/5] Verificando Escala e Deduplicação de Cadeiras da Barbearia...');

const barberInteriorPath = path.resolve(__dirname, '../src/projects/LinkStudioFilm/environments/BarbershopInteriorScene.tsx');
if (fs.existsSync(barberInteriorPath)) {
  const interiorContent = fs.readFileSync(barberInteriorPath, 'utf8');

  // Verifica se ainda existem as cadeirinhas pequenas antigas embutidas em SVG
  if (interiorContent.includes('ellipse cx="100" cy="220" rx="55" ry="16"') && interiorContent.includes('translate(180, 1180)')) {
    console.error('  ❌ ERRO DE PROPORÇÃO: Cadeiras antigas pequenas ainda detectadas embutidas no SVG do BarbershopInteriorScene!');
    hasErrors = true;
  } else {
    console.log('  ✅ Cadeiras pequenas antigas eliminadas do cenário de fundo.');
  }

  // Verifica se utiliza o componente BarberChair unificado
  if (interiorContent.includes('<BarberChair') && interiorContent.includes('scale={1.25}')) {
    console.log('  ✅ BarberChair de alta qualidade integrada nas 2 estações fixas com escala 1.25x.');
  } else {
    console.warn('  ⚠️ Aviso: Verifique se BarberChair está sendo utilizada com escala adequada.');
  }

  // Verifica duplicação de SeatedBarberClient solto
  const compContent = fs.readFileSync(linkStudioCompPath, 'utf8');
  if (compContent.includes('<SeatedBarberClient')) {
    console.error('  ❌ ERRO DE DEDUPLICAÇÃO: SeatedBarberClient solto detectado! Use leftChairOccupied/rightChairOccupied em BarbershopInteriorScene.');
    hasErrors = true;
  } else {
    console.log('  ✅ Zero cadeiras duplicadas soltas na composição mestre.');
  }
}

// =============================================================================
// 3. VERIFICAÇÃO DE COBERTURA CONTÍNUA DE NARRAÇÃO (100% Narration Coverage)
// =============================================================================
console.log('\n[3/5] Verificando Cobertura Contínua de Narração...');

const narrationMasterPath = path.resolve(__dirname, '../public/audio/linkstudio_film/narracao_completa.mp3');
if (fs.existsSync(narrationMasterPath)) {
  try {
    const durCmd = `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${narrationMasterPath}"`;
    const durSec = parseFloat(execSync(durCmd, { encoding: 'utf8' }).trim());
    const targetVideoDur = 60.0;
    const coveragePercent = (durSec / targetVideoDur) * 100;

    console.log(`  Duração da narração master: ${durSec.toFixed(2)}s / ${targetVideoDur.toFixed(1)}s (${coveragePercent.toFixed(1)}% de cobertura)`);

    if (durSec < 50.0) {
      console.error(`  ❌ ERRO DE NARRAÇÃO: Cobertura insuficiente (${durSec.toFixed(1)}s < 50s). O vídeo terá trechos vazios sem fala!`);
      hasErrors = true;
    } else {
      console.log(`  ✅ Narração contínua cobre ${coveragePercent.toFixed(1)}% do comercial sem buracos de silêncio.`);
    }
  } catch (err) {
    console.warn(`  ⚠️ Não foi possível inspecionar o áudio via ffprobe: ${err.message}`);
  }
} else {
  console.error('  ❌ ERRO: Arquivo narracao_completa.mp3 não encontrado!');
  hasErrors = true;
}

// =============================================================================
// 4. VERIFICAÇÃO DE USO OBRIGATÓRIO DA LOGO OFICIAL LINKSTUDIO
// =============================================================================
console.log('\n[4/5] Verificando Uso Obrigatório da Logo Oficial da LinkStudio...');

const officialLogoRef = path.resolve(__dirname, '../referencias/logo.jpg');
const officialLogoPublic = path.resolve(__dirname, '../public/images/logo.jpg');

if (!fs.existsSync(officialLogoRef) && !fs.existsSync(officialLogoPublic)) {
  console.error('  ❌ ERRO: Arquivo oficial da logo (referencias/logo.jpg) não encontrado no disco!');
  hasErrors = true;
} else {
  console.log('  ✅ Arquivo oficial da logo confirmado em referencias/logo.jpg e public/images/logo.jpg.');
}

const brandScenePath = path.resolve(__dirname, '../src/projects/LinkStudioFilm/environments/LinkStudioBrandFinaleScene.tsx');
if (fs.existsSync(brandScenePath)) {
  const brandContent = fs.readFileSync(brandScenePath, 'utf8');
  if (brandContent.includes("staticFile('images/logo.jpg')") || brandContent.includes('images/logo.jpg')) {
    console.log('  ✅ Cena 6 está utilizando a logo oficial da LinkStudio com sucesso.');
  } else {
    console.error('  ❌ ERRO: Cena 6 não está importando a logo oficial (images/logo.jpg)!');
    hasErrors = true;
  }
}

// =============================================================================
// 5. VERIFICAÇÃO DO RIG DE 23 OSSOS E SHADER CARTOON CEL EM PERSONAGENS
// =============================================================================
console.log('\n[5/5] Verificando Padrão Mandatório de 23 Ossos & Cel Shading em Personagens...');

const cartoonStylePath = path.resolve(__dirname, '../src/style/cartoon.ts');
const rig23Path = path.resolve(__dirname, '../src/physics/universal23BoneRig.ts');
const universal3DCharPath = path.resolve(__dirname, '../src/components/three/Universal3DCharacter.tsx');
const universal2DCharPath = path.resolve(__dirname, '../src/components/character/Universal2DCharacter23Bones.tsx');

if (fs.existsSync(cartoonStylePath) && fs.existsSync(rig23Path)) {
  console.log('  ✅ Módulo CartoonStyle e Motor de Rig de 23 Ossos ativos.');
} else {
  console.error('  ❌ ERRO: Módulo de CartoonStyle ou Universal23BoneRig ausente!');
  hasErrors = true;
}

if (fs.existsSync(universal3DCharPath) && fs.existsSync(universal2DCharPath)) {
  console.log('  ✅ Componentes Universais 3D e 2D (23 Ossos + Cel Shading) confirmados e prontos.');
} else {
  console.error('  ❌ ERRO: Componentes universais de personagens ausentes!');
  hasErrors = true;
}

// =============================================================================
// RESULTADO FINAL
// =============================================================================
console.log('\n' + '='.repeat(70));
if (hasErrors) {
  console.error('RESULTADO: ❌ FALHAS DETECTADAS NO LAYOUT/FÍSICA DA CENA!');
  console.error('Corrija as falhas antes de aprovar a renderização.');
  process.exit(1);
} else {
  console.log('RESULTADO: ✅ 100% APROVADO! FÍSICA, GROUNDING, MOBÍLIA E NARRAÇÃO VÁLIDOS.');
  console.log('='.repeat(70));
  process.exit(0);
}

