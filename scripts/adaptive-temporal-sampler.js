/**
 * MotionStudio AI — Adaptive Temporal Sampler
 * Motor de amostragem adaptativa temporal multi-frame por cena:
 * Inspeciona entrada, meio, saída, transições, contatos físicos e revelações textuais.
 */

const fs = require('fs');
const path = require('path');

function computeAdaptiveSampleFrames(manifestPath) {
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Manifesto não encontrado: ${manifestPath}`);
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const fps = manifest.brief?.target_fps || 60;
  const shots = manifest.shots || [];

  const samplePoints = [];

  for (let i = 0; i < shots.length; i++) {
    const shot = shots[i];
    const shotId = shot.shot_id || shot.id || `shot_${i + 1}`;
    const inFrame = shot.in_frame ?? shot.timing?.in_frame ?? Math.round((shot.in_seconds ?? shot.timing?.in_seconds ?? 0) * fps);
    const outFrame = shot.out_frame ?? shot.timing?.out_frame ?? Math.round((shot.out_seconds ?? shot.timing?.out_seconds ?? 0) * fps);
    const duration = Math.max(1, outFrame - inFrame);
    const midFrame = inFrame + Math.round(duration / 2);

    // 1. Frame de Entrada (Hold / Estabelecimento)
    samplePoints.push({
      shotId: shotId,
      shotIndex: i + 1,
      type: 'entrance',
      frame: inFrame + 5,
      timestamp: ((inFrame + 5) / fps).toFixed(2),
      purpose: 'Verificação de entrada e layout inicial da cena'
    });

    // 2. Frame de Ação Crítica / Contato Físico / Meio
    samplePoints.push({
      shotId: shotId,
      shotIndex: i + 1,
      type: 'action_mid',
      frame: midFrame,
      timestamp: (midFrame / fps).toFixed(2),
      purpose: 'Verificação de contato físico, biomecânica e ergonomia'
    });

    // 3. Frame de Revelação de Texto Cinético (70% do shot)
    const textRevealFrame = inFrame + Math.round(duration * 0.7);
    samplePoints.push({
      shotId: shotId,
      shotIndex: i + 1,
      type: 'text_reveal',
      frame: textRevealFrame,
      timestamp: (textRevealFrame / fps).toFixed(2),
      purpose: 'Verificação de safe area, legibilidade tipográfica e anti-colisão'
    });

    // 4. Frame de Saída / Pré-Transição
    samplePoints.push({
      shotId: shotId,
      shotIndex: i + 1,
      type: 'exit_pre_transition',
      frame: Math.max(inFrame, outFrame - 5),
      timestamp: (Math.max(inFrame, outFrame - 5) / fps).toFixed(2),
      purpose: 'Verificação de estabilidade antes do corte/transição'
    });

    // 5. Comparação de Continuidade Inter-Cenas (se houver próximo shot)
    if (i < shots.length - 1) {
      const nextShot = shots[i + 1];
      const nextShotId = nextShot.shot_id || nextShot.id || `shot_${i + 2}`;
      const nextInFrame = nextShot.in_frame ?? nextShot.timing?.in_frame ?? Math.round((nextShot.in_seconds ?? nextShot.timing?.in_seconds ?? 0) * fps);
      samplePoints.push({
        shotId: `${shotId}_to_${nextShotId}`,
        shotIndex: i + 1,
        type: 'inter_scene_transition',
        frame: nextInFrame,
        timestamp: (nextInFrame / fps).toFixed(2),
        purpose: 'Auditoria de continuidade e escala entre planos consecutivos'
      });
    }
  }

  return {
    inspectionLevel: 'FULL_TEMPORAL_ADAPTIVE_V5',
    totalShots: shots.length,
    totalSamplePoints: samplePoints.length,
    fps,
    samplePoints
  };
}

module.exports = {
  computeAdaptiveSampleFrames
};

if (require.main === module) {
  const manifestFile = process.argv[2] || path.join(process.cwd(), 'pipeline_defs', 'production-manifest.json');
  const plan = computeAdaptiveSampleFrames(manifestFile);
  console.log('===========================================================================');
  console.log('PLANO DE AMOSTRAGEM ADAPTATIVA TEMPORAL (FASE 7)');
  console.log('===========================================================================');
  console.log(`Nível de Inspeção: ${plan.inspectionLevel}`);
  console.log(`Total de Shots: ${plan.totalShots} | Pontos Amostrais Gerados: ${plan.totalSamplePoints} (FPS: ${plan.fps})`);
  console.log('---------------------------------------------------------------------------');
  plan.samplePoints.forEach((pt, idx) => {
    console.log(`[${String(idx + 1).padStart(2, '0')}] Shot: ${pt.shotId.padEnd(28)} | Frame: ${String(pt.frame).padStart(5)} (${pt.timestamp}s) | Tipo: ${pt.type.padEnd(22)} | ${pt.purpose}`);
  });
  console.log('===========================================================================');
}
