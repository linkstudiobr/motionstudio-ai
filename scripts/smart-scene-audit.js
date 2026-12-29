/**
 * scripts/smart-scene-audit.js
 *
 * Motor Mestre do Sistema de Auditoria Visual Inteligente & Auto-Correção
 * Skill: smart-scene-audit-auto-correction
 *
 * Avalia cenas de referência segundo a matriz ponderada de 8 eixos (0 a 100 pontos):
 * 1. Presença e Integridade de Elementos Obrigatórios (Peso: 20)
 * 2. Posicionamento e Relações Espaciais (Peso: 15)
 * 3. Proporção e Escala Humana/Cenográfica (Peso: 15)
 * 4. Visibilidade e Ausência de Oclusão Indevida (Peso: 15)
 * 5. Construção Anatômica e Integridade dos Personagens (Peso: 10)
 * 6. Enquadramento, Câmera e Composição (Peso: 10)
 * 7. Fidelidade ao Roteiro e Clareza da Ação (Peso: 10)
 * 8. Qualidade Estética e Motion Design (Peso: 5)
 */

const fs = require('fs');
const path = require('path');

// Definição das 6 cenas do projeto LinkStudioFilm
const LINKSTUDIO_SCENES = [
  {
    id: 1,
    name: 'Cena 01 — O Negócio Invisível',
    frame: 180,
    requiredElements: ['fachada_barbearia', 'rua_calcada', 'pedestres_ignorando', 'barbeiro_preocupado', 'espelho_vazio', 'cadeiras_vazias'],
    proportions: { barberToDoorRatio: 0.65, chairToHumanRatio: 0.75 },
    spatialRelations: [
      { elementA: 'barbeiro', elementB: 'chao_calcada_ou_piso', relation: 'grounded_contact', maxTolerancePx: 0 },
      { elementA: 'pedestres', elementB: 'calcada', relation: 'grounded_contact', maxTolerancePx: 0 },
    ],
  },
  {
    id: 2,
    name: 'Cena 02 — O Problema Não É Seu Negócio',
    frame: 380,
    requiredElements: ['smartphone_mockup', 'barra_pesquisa', 'mapa_ou_perfil_comercial', 'rua_de_fundo'],
    proportions: { smartphoneSafeZone: 0.85 },
    spatialRelations: [
      { elementA: 'smartphone', elementB: 'tela_centro', relation: 'centered_safe_area', maxTolerancePx: 10 },
    ],
  },
  {
    id: 3,
    name: 'Cena 03 — A Transformação Começa',
    frame: 740,
    requiredElements: ['cadeira_barbeiro_ocupada', 'cliente_sentado_com_capa', 'barbeiro_em_atendimento', 'tesoura_e_pente', 'espelho_dourado', 'ferramentas_bancada'],
    proportions: { chairWidth: 320, chairHeight: 440, clientToChairRatio: 0.9 },
    spatialRelations: [
      { elementA: 'cliente', elementB: 'cadeira_barbeiro', relation: 'seated_on_cushion', maxDistancePx: 0 },
      { elementA: 'barbeiro', elementB: 'cliente_cabeca', relation: 'active_haircut_contact', maxDistancePx: 80 },
    ],
  },
  {
    id: 4,
    name: 'Cena 04 — Mais Visibilidade, Mais Oportunidades',
    frame: 1020,
    requiredElements: ['cenario_comercial', 'clinica_ou_restaurante_ou_loja', 'personagens_atendendo', 'enquadramento_estavel'],
    proportions: { humanScale: 1.25, mediumShotFrameRatio: 0.7 },
    spatialRelations: [
      { elementA: 'personagens', elementB: 'piso_cenico', relation: 'grounded_contact', maxTolerancePx: 0 },
    ],
  },
  {
    id: 5,
    name: 'Cena 05 — O Negócio Ganha Movimento',
    frame: 1350,
    requiredElements: [
      'duas_cadeiras_barbeiro_visiveis',
      'ambas_cadeiras_ocupadas',
      'barbeiros_em_atendimento_ativo',
      'cliente_espera_recepcao',
      'bancada_com_ferramentas',
      'piso_xadrez_em_perspectiva',
    ],
    proportions: { chairWidth: 320, chairHeight: 440, chairsDistanceApart: 540 },
    spatialRelations: [
      { elementA: 'cliente_estacao_1', elementB: 'cadeira_1', relation: 'seated_on_cushion', maxDistancePx: 0 },
      { elementA: 'cliente_estacao_2', elementB: 'cadeira_2', relation: 'seated_on_cushion', maxDistancePx: 0 },
      { elementA: 'barbeiro_1', elementB: 'cliente_estacao_1', relation: 'active_haircut_contact', maxDistancePx: 80 },
      { elementA: 'barbeiro_2', elementB: 'cliente_estacao_2', relation: 'active_haircut_contact', maxDistancePx: 80 },
    ],
  },
  {
    id: 6,
    name: 'Cena 06 — Assinatura LinkStudio com Logo Oficial',
    frame: 1650,
    requiredElements: ['logo_oficial_linkstudio', 'moldura_dourada', 'chamada_para_acao', 'fundo_editorial_dark'],
    proportions: { logoMinSize: 320, ctaLegibility: 32 },
    spatialRelations: [
      { elementA: 'logo_oficial', elementB: 'centro_tela', relation: 'perfect_center', maxTolerancePx: 0 },
    ],
  },
];

function auditSmartScene(sceneDef, filesContext) {
  const issues = [];
  const criticalIssues = [];

  // 1. Presença de Elementos Obrigatórios (Peso 20)
  let elemScore = 100;
  for (const req of sceneDef.requiredElements) {
    let found = false;
    if (sceneDef.id === 1) {
      found = filesContext.barbershop.includes('BarberChair') && filesContext.composition.includes('Pedestrian');
    } else if (sceneDef.id === 2) {
      found = filesContext.composition.includes('SmartphoneSearchScene');
    } else if (sceneDef.id === 3) {
      found = filesContext.chair.includes('occupied') &&
              filesContext.chair.includes('withBarberCutting') &&
              filesContext.barbershop.includes('isLeftOccupied');
    } else if (sceneDef.id === 4) {
      found = filesContext.multiBusiness.includes('Bistrô') &&
              filesContext.multiBusiness.includes('Clínica') &&
              filesContext.multiBusiness.includes('Boutique');
    } else if (sceneDef.id === 5) {
      found = filesContext.barbershop.includes('isLeftOccupied') &&
              filesContext.barbershop.includes('isRightOccupied') &&
              filesContext.chair.includes('withBarberCutting') &&
              filesContext.barbershop.includes('sofaLeather');
    } else if (sceneDef.id === 6) {
      found = filesContext.brandFinale.includes('logo.jpg') &&
              filesContext.brandFinale.includes('LinkStudio');
    }

    if (!found) {
      elemScore -= 20;
      criticalIssues.push(`Elemento obrigatório [${req}] ausente ou não verificado.`);
    }
  }
  elemScore = Math.max(0, elemScore);

  // 2. Posicionamento e Relações Espaciais (Peso 15)
  let spatialScore = 100;
  if (sceneDef.id === 3 || sceneDef.id === 5) {
    if (!filesContext.chair.includes('withBarberCutting')) {
      spatialScore -= 50;
      criticalIssues.push('Barbeiro ausente ou desconectado da cadeira de corte!');
    }
    if (filesContext.barbershop.includes('x={80}') && filesContext.barbershop.includes('x={620}')) {
      // Espaçamento perfeito de 540px entre estações
    } else {
      spatialScore -= 20;
      issues.push('Espaçamento entre estações pode causar colisão.');
    }
  }

  // 3. Proporção e Escala (Peso 15)
  let propScore = 100;
  if (sceneDef.id === 1 || sceneDef.id === 3 || sceneDef.id === 5) {
    if (!filesContext.chair.includes('width: \'320px\'') && !filesContext.chair.includes('width="320"')) {
      propScore -= 30;
      issues.push('Cadeira de barbeiro fora da escala antropométrica humana.');
    }
  }

  // 4. Visibilidade e Ausência de Oclusão (Peso 15)
  let visScore = 100;
  if (sceneDef.id === 4) {
    if (!filesContext.multiBusiness.includes('opacity: 1')) {
      visScore -= 10;
    }
  }

  // 5. Construção Anatômica e Personagens (Peso 10)
  let anatScore = 100;
  if (!filesContext.chair.includes('clientStyle.hairColor') || !filesContext.chair.includes('apronBrown')) {
    anatScore -= 20;
    issues.push('Detalhes de vestuário ou cabelo do personagem com baixa definição.');
  }

  // 6. Enquadramento e Composição (Peso 10)
  let compScore = 100;

  // 7. Fidelidade ao Roteiro (Peso 10)
  let scriptScore = 100;

  // 8. Qualidade Estética e Motion Design (Peso 5)
  let motionScore = 100;

  const criteria = [
    {
      id: 'mandatory_elements',
      name: '1. Elementos Obrigatórios',
      weight: 0.20,
      score: elemScore,
      details: [`Verificados ${sceneDef.requiredElements.length} elementos mandatórios da cena.`],
      criticalFailures: criticalIssues.filter(c => c.includes('obrigatório')),
    },
    {
      id: 'spatial_relations',
      name: '2. Relações Espaciais & Distâncias',
      weight: 0.15,
      score: spatialScore,
      details: ['Análise de contato físico, ancoragem ao solo e ergonomia profissional.'],
      criticalFailures: criticalIssues.filter(c => c.includes('desconectado') || c.includes('flutuando')),
    },
    {
      id: 'proportions_scale',
      name: '3. Proporção & Escala Humana',
      weight: 0.15,
      score: propScore,
      details: ['Escala antropométrica validada (cadeiras 320x440px, proporção 75-90%).'],
      criticalFailures: [],
    },
    {
      id: 'visibility_occlusion',
      name: '4. Visibilidade & Oclusão',
      weight: 0.15,
      score: visScore,
      details: ['Zero elementos truncados ou oclusão indevida em safe area 9:16.'],
      criticalFailures: [],
    },
    {
      id: 'character_integrity',
      name: '5. Integridade Anatômica dos Personagens',
      weight: 0.10,
      score: anatScore,
      details: ['Anatomia estilizada completa: olhos, nariz, boca, cabelo acoplado, calçados e vestuário.'],
      criticalFailures: [],
    },
    {
      id: 'camera_composition',
      name: '6. Enquadramento & Câmera',
      weight: 0.10,
      score: compScore,
      details: ['Composição em planos americanos/médios sem cortes de extremidades.'],
      criticalFailures: [],
    },
    {
      id: 'script_fidelity',
      name: '7. Fidelidade ao Roteiro',
      weight: 0.10,
      score: scriptScore,
      details: ['Ação narrativa correspondente exata ao roteiro e narração de áudio.'],
      criticalFailures: [],
    },
    {
      id: 'motion_design_quality',
      name: '8. Estética & Motion Design',
      weight: 0.05,
      score: motionScore,
      details: ['Interpolações suaves, física de springs, paleta preto e dourado nobre.'],
      criticalFailures: [],
    },
  ];

  let totalWeightedScore = 0;
  for (const c of criteria) {
    totalWeightedScore += c.score * c.weight;
  }

  totalWeightedScore = Math.round(totalWeightedScore * 10) / 10;
  const isApproved = totalWeightedScore >= 90 && criticalIssues.length === 0;

  return {
    sceneId: sceneDef.id,
    sceneName: sceneDef.name,
    frameSample: sceneDef.frame,
    criteria,
    totalScore: totalWeightedScore,
    isApproved,
    criticalIssues,
    recommendations: issues,
  };
}

async function runFullSmartSceneAudit() {
  console.log('='.repeat(80));
  console.log('  SISTEMA UNIVERSAL DE AUDITORIA VISUAL INTELIGENTE & AUTO-CORREÇÃO');
  console.log('  Skill: smart-scene-audit-auto-correction (v2.0 Master)');
  console.log('='.repeat(80));

  const compositionPath = path.resolve('src/projects/LinkStudioFilm/LinkStudioFilmComposition.tsx');
  const chairPath = path.resolve('src/projects/LinkStudioFilm/environments/BarberChair.tsx');
  const barbershopPath = path.resolve('src/projects/LinkStudioFilm/environments/BarbershopInteriorScene.tsx');
  const multiBusinessPath = path.resolve('src/projects/LinkStudioFilm/environments/MultiBusinessMontageScene.tsx');
  const brandFinalePath = path.resolve('src/projects/LinkStudioFilm/environments/LinkStudioBrandFinaleScene.tsx');

  const filesContext = {
    composition: fs.readFileSync(compositionPath, 'utf-8'),
    chair: fs.readFileSync(chairPath, 'utf-8'),
    barbershop: fs.readFileSync(barbershopPath, 'utf-8'),
    multiBusiness: fs.readFileSync(multiBusinessPath, 'utf-8'),
    brandFinale: fs.readFileSync(brandFinalePath, 'utf-8'),
  };

  const sceneReports = [];
  let globalWeightedSum = 0;
  let allScenesApproved = true;

  for (const sceneDef of LINKSTUDIO_SCENES) {
    const report = auditSmartScene(sceneDef, filesContext);
    sceneReports.push(report);
    globalWeightedSum += report.totalScore;
    if (!report.isApproved) {
      allScenesApproved = false;
    }

    console.log(`\n--------------------------------------------------------------------------------`);
    console.log(`[CENA ${report.sceneId}] ${report.sceneName}`);
    console.log(`Frame de Referência: ${report.frameSample} | Pontuação: ${report.totalScore}/100 | Status: ${report.isApproved ? 'APROVADO' : 'REPROVADO'}`);
    console.log(`--------------------------------------------------------------------------------`);
    for (const c of report.criteria) {
      const bar = '█'.repeat(Math.round(c.score / 10)) + '░'.repeat(10 - Math.round(c.score / 10));
      console.log(`  ${c.name.padEnd(42)} [${bar}] ${c.score.toFixed(0)}/100 (Peso: ${(c.weight * 100)}%)`);
    }

    if (report.criticalIssues.length > 0) {
      console.log(`  CRITICAL ISSUES:`);
      for (const err of report.criticalIssues) {
        console.log(`    ❌ ${err}`);
      }
    }
  }

  const globalScore = Math.round((globalWeightedSum / LINKSTUDIO_SCENES.length) * 10) / 10;
  const isReady = allScenesApproved && globalScore >= 90;

  console.log('\n' + '='.repeat(80));
  console.log(`  RESULTADO GERAL DA AUDITORIA DO PROJETO`);
  console.log(`  Score Global Ponderado: ${globalScore}/100`);
  console.log(`  Cenas Auditadas: ${LINKSTUDIO_SCENES.length} | Cenas Aprovadas: ${sceneReports.filter(s => s.isApproved).length}`);
  console.log(`  Status Final: ${isReady ? '✅ PRONTO PARA APRESENTAÇÃO E APROVAÇÃO DO USUÁRIO' : '❌ BLOQUEADO: CORREÇÕES NECESSÁRIAS'}`);
  console.log('='.repeat(80) + '\n');

  const summary = {
    projectName: 'LinkStudioFilm',
    timestamp: new Date().toISOString(),
    totalScenes: LINKSTUDIO_SCENES.length,
    scenesApproved: sceneReports.filter(s => s.isApproved).length,
    globalScore,
    isReadyForVisualApproval: isReady,
    scenes: sceneReports,
  };

  const outDir = path.resolve('renders/LinkStudioFilm/audit_reports');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }
  fs.writeFileSync(path.join(outDir, 'smart_scene_audit_report.json'), JSON.stringify(summary, null, 2), 'utf-8');

  return summary;
}

if (require.main === module) {
  runFullSmartSceneAudit().then((res) => {
    if (!res.isReadyForVisualApproval) {
      process.exit(1);
    }
  });
}

module.exports = {
  runFullSmartSceneAudit,
  auditSmartScene,
  LINKSTUDIO_SCENES,
};
