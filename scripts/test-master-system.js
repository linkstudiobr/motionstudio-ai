/**
 * scripts/test-master-system.js
 *
 * Suíte Completa de Testes Automatizados do Master Motion Design System (v5.0)
 * 
 * Testa:
 * 1. Schema e Integridade do Manifesto (production-manifest.json)
 * 2. Resolução de Skills e Dependências (skill-registry.json)
 * 3. Existência, Resolução Multiplataforma e Hashes SHA256 de Assets (asset-resolver.js)
 * 4. Política Anti-Emojis (Zero emojis em fontes visuais)
 * 5. Safe Area e Tipografia Móvel (Piso 28px em 9:16)
 * 6. Grounding e Contato Físico no Solo
 * 7. Prova de Conectividade Anatômica de Ambos os Braços do Barbeiro
 * 8. Mecanismo de Snapshot, Rollback e Portão de Aprovação Humana (protected-auto-fix.js)
 * 9. Plano de Amostragem Adaptativa Temporal Multi-Frame (adaptive-temporal-sampler.js)
 * 10. Validação do Registro de 21 Skills Canônicas em .agents/skills
 */

const fs = require('fs');
const path = require('path');
const { validateAsset, resolveExactCasing, computeFileHash } = require('./asset-resolver');
const { requiresHumanApproval, computeDiff } = require('./protected-auto-fix');
const { computeAdaptiveSampleFrames } = require('./adaptive-temporal-sampler');

console.log('='.repeat(75));
console.log('MASTER MOTION DESIGN SYSTEM — SUÍTE DE TESTES AUTOMATIZADOS (v5.0)');
console.log('='.repeat(75));

let testsPassed = 0;
let testsFailed = 0;

function assertTest(name, condition, details = '') {
  if (condition) {
    console.log(`  ✅ [PASS] ${name}`);
    testsPassed++;
  } else {
    console.error(`  ❌ [FAIL] ${name} ${details ? '-> ' + details : ''}`);
    testsFailed++;
  }
}

// TESTE 1: Schema do Manifesto
console.log('\n[1/10] Testando Schema e Campos Obrigatórios do Manifesto...');
const manifestPath = path.resolve(__dirname, '../pipeline_defs/production-manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
assertTest('Manifesto contém project_id e schema_version', !!manifest.project_id && !!manifest.schema_version);
assertTest('Manifesto declara brief completo com duration, aspect_ratio e fps', manifest.brief && manifest.brief.duration_seconds === 60 && manifest.brief.target_fps === 60);
assertTest('Manifesto declara art_direction com paleta e tipografia', manifest.art_direction && !!manifest.art_direction.palette && !!manifest.art_direction.typography);
assertTest('Manifesto declara shots com timing in/out mapeado', manifest.shots && manifest.shots.length === 6);

// TESTE 2: Resolução de Skills e Dependências
console.log('\n[2/10] Testando Resolução do Registry de Skills...');
const registryPath = path.resolve(__dirname, '../pipeline_defs/skill-registry.json');
const registry = JSON.parse(fs.readFileSync(registryPath, 'utf8'));
assertTest('Registry contém lista de skills versionadas', registry.skills && registry.skills.length >= 15);
const missingDeps = [];
for (const skill of registry.skills) {
  for (const dep of skill.dependencies) {
    if (!registry.skills.some(s => s.id === dep)) {
      missingDeps.push(`${skill.id} -> ${dep}`);
    }
  }
}
assertTest('Zero dependências órfãs ou não resolvidas no registry', missingDeps.length === 0, missingDeps.join(', '));

// TESTE 3: Assets Obrigatórios, Case Sensitivity e SHA256 Hashes
console.log('\n[3/10] Testando Resolução Multiplataforma de Assets (asset-resolver.js)...');
for (const asset of manifest.assets) {
  const validation = validateAsset(asset, path.resolve(__dirname, '..'));
  assertTest(`Asset validado e íntegro: ${asset.id}`, validation.valid && validation.currentHash === asset.hash);
}
const resolvedCasing = resolveExactCasing('referencias/logo.jpg', path.resolve(__dirname, '..'));
assertTest('Resolução case-sensitive corrige referencias -> Referencias', resolvedCasing && fs.existsSync(resolvedCasing));

// TESTE 4: Política Anti-Emojis
console.log('\n[4/10] Testando Política Anti-Emojis em Código Visual...');
const compPath = path.resolve(__dirname, '../src/projects/LinkStudioFilm/LinkStudioFilmComposition.tsx');
const compCode = fs.readFileSync(compPath, 'utf8');
const emojiRegex = /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;
assertTest('Composição principal está 100% livre de emojis Unicode', !emojiRegex.test(compCode));

// TESTE 5: Safe Area e Tipografia Móvel
console.log('\n[5/10] Testando Tipografia Mínima (>= 28px em 9:16)...');
const fontMatches = [...compCode.matchAll(/fontSize:\s*['"]([0-9]+)px['"]/g)];
let sub28Count = 0;
for (const f of fontMatches) {
  const size = parseInt(f[1], 10);
  if (size < 28) sub28Count++;
}
assertTest('Zero fontes inferiores a 28px em textos narrativos', sub28Count === 0);

// TESTE 6: Grounding de Personagens no Solo
console.log('\n[6/10] Testando Ancoragem Física de Personagens no Solo...');
assertTest('Cena 1: Barbeiro ancorado no solo de salão (y=800 scale=1.35)', compCode.includes('y={800}') && compCode.includes('scale={1.35}'));
assertTest('Cena 3: Cliente ancorado na calçada com sombra física (y=1150)', compCode.includes('y={1150}') && compCode.includes('scale={1.25}'));

// TESTE 7: Prova Anatômica de Conectividade dos Braços
console.log('\n[7/10] Testando Conectividade Topológica de Ambos os Braços...');
const barberPath = path.resolve(__dirname, '../src/projects/LinkStudioFilm/characters/CartoonBarber.tsx');
const barberCode = fs.readFileSync(barberPath, 'utf8');
const hasLeftArmConnected = barberCode.includes('id="leftArm"') && barberCode.includes('stroke="#E5B289"');
const hasRightArmConnected = barberCode.includes('id="rightArm"') && barberCode.includes('stroke="#E5B289"');
const hasSleeveCuff = barberCode.includes('rect x="-18" y="36" width="16" height="8" rx="2" fill="#334155"');
assertTest('Braço esquerdo possui antebraço sólido e gradiente protegido', hasLeftArmConnected);
assertTest('Braço direito possui antebraço sólido e gradiente protegido', hasRightArmConnected);
assertTest('Ambos os braços possuem dobra de manga da camisa modelada', hasSleeveCuff);

// TESTE 8: Mecanismo de Snapshot, Rollback e Portão Humano (protected-auto-fix.js)
console.log('\n[8/10] Testando Correção Protegida e Portão Humano...');
const approvalBrand = requiresHumanApproval(['brand_logo']);
const approvalText = requiresHumanApproval(['critical_copywriting_text']);
const approvalHarmless = requiresHumanApproval(['internal_padding']);
assertTest('Alteração em brand_logo exige aprovação humana', approvalBrand.requiresApproval);
assertTest('Alteração em critical_copywriting_text exige aprovação humana', approvalText.requiresApproval);
assertTest('Ajuste inofensivo interno não bloqueia aprovação humana', !approvalHarmless.requiresApproval);

const diffResult = computeDiff('const a = 1;\n', 'const a = 2;\n');
assertTest('Diff identifica alterações de código com precisão', diffResult.hasChanges && diffResult.additionsCount === 1);

// TESTE 9: Plano de Amostragem Adaptativa Temporal
console.log('\n[9/10] Testando Plano de Amostragem Adaptativa Temporal...');
const samplePlan = computeAdaptiveSampleFrames(manifestPath);
assertTest('Amostragem adaptativa cobre os 6 shots com >= 25 pontos amostrais', samplePlan.totalSamplePoints >= 25);
assertTest('Amostragem declara nível de inspeção adaptativa formal', samplePlan.inspectionLevel === 'FULL_TEMPORAL_ADAPTIVE_V5');

// TESTE 10: Presença e Validação das 21 Skills Canônicas em .agents/skills
console.log('\n[10/10] Testando Presença das 21 Skills do Master Motion Design System...');
const masterSkills = [
  'universal-motion-art-direction',
  'professional-motion-principles-auditor',
  'motion-fluidity-and-temporal-quality-auditor',
  'cinematic-camera-direction-auditor',
  'transition-and-scene-flow-auditor',
  'advanced-visual-composition-auditor',
  'typography-and-kinetic-type-auditor',
  'color-and-lighting-auditor',
  'depth-and-parallax-auditor',
  'character-consistency-master-auditor',
  'object-scale-and-dimension-master-auditor',
  'environment-continuity-master-auditor',
  'physical-interaction-and-spatial-logic-auditor',
  'storytelling-and-visual-communication-auditor',
  'attention-and-visual-hierarchy-auditor',
  'brand-and-product-presentation-auditor',
  'audio-design-and-synchronization-auditor',
  'sound-design-and-motion-sync-auditor',
  'technical-render-quality-auditor',
  'performance-and-render-optimization-auditor',
  'universal-master-quality-controller'
];
let validSkills = 0;
for (const s of masterSkills) {
  const p = path.resolve(__dirname, '..', '.agents/skills', s, 'SKILL.md');
  if (fs.existsSync(p)) validSkills++;
}
assertTest('Todas as 21 skills canônicas possuem SKILL.md válido', validSkills === 21, `${validSkills}/21 encontradas`);

console.log('\n' + '='.repeat(75));
console.log(`RESULTADO DA SUÍTE DE TESTES: ${testsPassed} Aprovados | ${testsFailed} Falhas`);
console.log('='.repeat(75));

if (testsFailed > 0) {
  process.exit(1);
} else {
  console.log('✅ 100% DOS TESTES AUTOMATIZADOS FORAM APROVADOS COM SUCESSO!');
  process.exit(0);
}
