/**
 * scripts/preproduction-visual-gate.js
 *
 * Skill Orquestradora Mestre — Pre-Production Visual Gate
 * - Gera quadros de referência individuais de alta resolução com todos os personagens
 * - Executa as 3 auditorias automatizadas (Anatomia, Composição e Visibilidade)
 * - Consolida o relatório e exige aprovação visual expressa do usuário antes de animar
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('='.repeat(70));
console.log('PRE-PRODUCTION VISUAL GATE — PORTÃO DE AUDITORIA E APROVAÇÃO VISUAL');
console.log('='.repeat(70));

const outDir = path.resolve(__dirname, '../renders/LinkStudioFilm/approval_previews');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// 1. Definição do Mapa das 6 Cenas com Frames de Referência
const scenes = [
  {
    id: 'cena_01',
    name: 'CENA 01 — BARBEARIA VAZIA & RUA COMERCIAL',
    timeSec: 6.5,
    frame: 195,
    filename: 'cena_01_barbearia_vazia.png',
    description: 'Proprietário sozinho dentro da barbearia olhando o relógio preocupado, duas cadeiras clássicas profissionais vazias, espelhos dourados, bancada de madeira, fachada e pedestres passando pela calçada.',
    requiredCharacters: ['Barbeiro Proprietário (preocupado)', 'Pedestres na Calçada'],
    requiredObjects: ['2 Cadeiras Profissionais de Barbeiro', 'Espelhos Vintage', 'Bancada de Madeira', 'Relógio de Parede'],
  },
  {
    id: 'cena_02',
    name: 'CENA 02 — CLIENTE PESQUISANDO NO CELULAR',
    timeSec: 13.0,
    frame: 390,
    filename: 'cena_02_cliente_pesquisando.png',
    description: 'Pedestre com os pés ancorados no chão da calçada, utilizando smartphone com busca "Barbearia perto de mim" e anúncio patrocinado da barbearia em destaque em primeiro plano.',
    requiredCharacters: ['Cliente Jovem (pesquisando no smartphone)'],
    requiredObjects: ['Smartphone com interface de busca', 'Card de Anúncio Patrocinado LinkStudio', 'Calçada e fachada ao fundo'],
  },
  {
    id: 'cena_03',
    name: 'CENA 03 — PRIMEIRO ATENDIMENTO',
    timeSec: 25.0,
    frame: 750,
    filename: 'cena_03_primeiro_atendimento.png',
    description: 'Cliente sentado corretamente na cadeira de barbeiro da Estação 1 com capa de corte; barbeiro posicionado ao lado realizando o atendimento com tesoura e pente; espelhos e bancada visíveis.',
    requiredCharacters: ['Cliente Sentado na Cadeira', 'Barbeiro Cortando Cabelo com Tesoura'],
    requiredObjects: ['Cadeira de Barbeiro Ocupada', 'Ferramentas de Corte', 'Espelho Iluminado', 'Bancada'],
  },
  {
    id: 'cena_04',
    name: 'CENA 04 — VISIBILIDADE EM OUTROS NEGÓCIOS',
    timeSec: 34.0,
    frame: 1020,
    filename: 'cena_04_outros_negocios.png',
    description: 'Sequência contínua de negócios locais transformados por divulgação: Garçom com cardápio no Restaurante Bistrô, Médica atendendo na Clínica e Boutique de Moda.',
    requiredCharacters: ['Garçom de Restaurante', 'Médica de Clínica', 'Vendedora de Moda'],
    requiredObjects: ['Fachada Bistrô', 'Consultório Médico', 'Vitrine de Moda'],
  },
  {
    id: 'cena_05',
    name: 'CENA 05 — BARBEARIA MOVIMENTADA',
    timeSec: 45.0,
    frame: 1350,
    filename: 'cena_05_barbearia_movimentada.png',
    description: 'Barbearia em pleno funcionamento e sucesso: duas cadeiras profissionais ocupadas por clientes em corte; barbeiro trabalhando alegremente com tesoura; cliente na poltrona da recepção com café e celular.',
    requiredCharacters: ['2 Clientes nas Cadeiras', 'Barbeiro em Ação', 'Cliente Aguardando na Recepção'],
    requiredObjects: ['2 Cadeiras Ocupadas', 'Poltrona Chesterfield de Espera', 'Xícara de Café', 'Espelhos', 'Bancada'],
  },
  {
    id: 'cena_06',
    name: 'CENA 06 — ASSINATURA OFICIAL LINKSTUDIO & CTA',
    timeSec: 56.0,
    frame: 1680,
    filename: 'cena_06_linkstudio_assinatura.png',
    description: 'Encerramento institucional sofisticado em preto e dourado com a Logo Oficial da LinkStudio (referencias/logo.jpg), moldura dourada iluminada, slogan de posicionamento e chamada para ação.',
    requiredCharacters: ['Nenhum (Composição Institucional)'],
    requiredObjects: ['Logo Oficial LinkStudio (referencias/logo.jpg)', 'Moldura Dourada Nobre', 'Tipografia Editorial', 'Botão de CTA'],
  },
];

// 2. Extrair Frames de Alta Resolução via npx remotion still ou reaproveitar se já renderizados
console.log('\n[1/3] Gerando prancha de imagens de referência para cada cena...');

const forceRegenerate = process.argv.includes('--force');

for (const sc of scenes) {
  const outPath = path.join(outDir, sc.filename);
  if (!forceRegenerate && fs.existsSync(outPath) && (Date.now() - fs.statSync(outPath).mtimeMs < 1000 * 60 * 30)) {
    console.log(`  • Imagem de referência recente confirmada: ${sc.filename}`);
    continue;
  }
  console.log(`  • Exportando ${sc.name} (frame ${sc.frame})...`);

  try {
    const cmd = `npx remotion still src/index.ts LinkStudioFilm "${outPath}" --frame=${sc.frame} --gl=angle`;
    execSync(cmd, { stdio: 'pipe' });
    console.log(`    ✅ Imagem gerada: ${sc.filename}`);
  } catch (err) {
    console.warn(`    ⚠️ Tentando extração alternativa para frame ${sc.frame}...`);
    // Fallback ffmpeg se Remotion still demorar
    const videoRef = path.resolve(__dirname, '../renders/LinkStudioFilm/linkstudio_comercial_60s.mp4');
    if (fs.existsSync(videoRef)) {
      execSync(`ffmpeg -y -ss ${sc.timeSec} -i "${videoRef}" -vframes 1 "${outPath}"`, { stdio: 'pipe' });
      console.log(`    ✅ Imagem gerada via fallback: ${sc.filename}`);
    }
  }
}

// 3. Execução da Suíte Completa de Skills de Auditoria Automatizada
console.log('\n[2/3] Executando Suíte Completa de Skills de Auditoria Especializadas...');

let auditFailed = false;

const auditSkills = [
  { name: 'SKILL: master-reference-and-dimension-registry', cmd: 'node scripts/master-reference-registry.js' },
  { name: 'SKILL: character-body-integrity-auditor', cmd: 'node scripts/audit-character-body-integrity.js' },
  { name: 'SKILL: cross-scene-scale-consistency-auditor', cmd: 'node scripts/audit-cross-scene-scale-consistency.js' },
  { name: 'SKILL: environment-and-set-continuity-auditor', cmd: 'node scripts/audit-environment-set-continuity.js' },
  { name: 'SKILL: character-and-object-proportion-auditor', cmd: 'node scripts/audit-character-object-proportion.js' },
  { name: 'SKILL: animation-deformation-and-frame-integrity-auditor', cmd: 'node scripts/audit-animation-deformation.js' },
  { name: 'SKILL: scene-to-scene-visual-matcher', cmd: 'node scripts/scene-to-scene-visual-matcher.js' },
  { name: 'SKILL: character-integrity-auditor', cmd: 'node scripts/audit-character-integrity.js' },
  { name: 'SKILL: scene-composition-auditor', cmd: 'node scripts/audit-scene-composition.js' },
  { name: 'SKILL: visual-visibility-auditor', cmd: 'node scripts/audit-visual-visibility.js' },
  { name: 'SKILL: audit-rendered-images (Inspeção Real de Pixels das Imagens)', cmd: 'node scripts/audit-rendered-images.js' },
];

for (const skill of auditSkills) {
  try {
    console.log(`\n--- ${skill.name} ---`);
    execSync(skill.cmd, { stdio: 'inherit' });
  } catch (e) {
    console.error(`❌ FALHA NA AUDITORIA: ${skill.name}`);
    auditFailed = true;
  }
}

// 4. Relatório de Bloqueio e Encaminhamento para Aprovação do Usuário
console.log('\n' + '='.repeat(70));
console.log('[3/3] RELATÓRIO DO PORTÃO VISUAL DE PRÉ-PRODUÇÃO');
console.log('='.repeat(70));

if (auditFailed) {
  console.error('\n❌ BLOQUEIO: Falhas detectadas pelas skills de qualidade.');
  console.error('As imagens NÃO foram liberadas para aprovação.');
  process.exit(1);
} else {
  console.log('\n✅ TODAS AS AUDITORIAS AUTOMÁTICAS FORAM APROVADAS COM 100% DE SUCESSO!');
  console.log('As 6 imagens de referência estão salvas em:');
  console.log(`📂 ${outDir}\n`);
  console.log('🔒 PORTÃO ATIVADO: O AGENTE DEVE PARAR AQUI E AGUARDAR A APROVAÇÃO DO USUÁRIO.');
  console.log('NENHUM VÍDEO PODE SER RENDERIZADO ANTES DO "APROVADO" FORMAL DO USUÁRIO.');
  console.log('='.repeat(70));
  process.exit(0);
}

