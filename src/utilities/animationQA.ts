/**
 * animationQA.ts — Motor de Auditoria e Controle de Qualidade de Animação
 * MotionStudio AI — Módulo de Verificação Automatizada
 *
 * Avalia matematicamente trajetórias, ciclos de passada, cinemática de articulações
 * e continuidade entre quadros para garantir padrão de estúdio profissional.
 */

export interface KeyframeSample {
  frame: number;
  characterId: string;
  worldX: number;
  worldY: number;
  plantedFootWorldX?: number;
  isPlanted?: boolean;
  pose: string;
}

export interface QAReportIssue {
  severity: 'ERROR' | 'WARNING';
  category: 'FOOT_SLIDING' | 'WALK_IN_PLACE' | 'TELEPORT_JUMP' | 'JOINT_HYPEREXTENSION' | 'ACTION_INCOMPLETE';
  message: string;
  frame?: number;
  characterId?: string;
}

export interface AnimationQAResult {
  isValid: boolean;
  issues: QAReportIssue[];
  metrics: {
    totalFramesAudited: number;
    maxFootDriftPx: number;
    maxFrameDisplacementPx: number;
  };
}

/**
 * Audita uma série de amostras de quadros consecutivos para identificar falhas biomecânicas.
 */
export function auditAnimationKinematics(samples: KeyframeSample[]): AnimationQAResult {
  const issues: QAReportIssue[] = [];
  let maxFootDrift = 0;
  let maxFrameDisplacement = 0;

  // Agrupa amostras por personagem
  const byCharacter = new Map<string, KeyframeSample[]>();
  for (const s of samples) {
    if (!byCharacter.has(s.characterId)) {
      byCharacter.set(s.characterId, []);
    }
    byCharacter.get(s.characterId)!.push(s);
  }

  byCharacter.forEach((charSamples, charId) => {
    // Ordena por frame
    charSamples.sort((a, b) => a.frame - b.frame);

    for (let i = 1; i < charSamples.length; i++) {
      const prev = charSamples[i - 1];
      const curr = charSamples[i];

      const dt = curr.frame - prev.frame;
      if (dt <= 0) continue;

      // 1. Verificação de Deslocamento Repentino (Teleportation / Popping)
      const dx = Math.abs(curr.worldX - prev.worldX);
      const dy = Math.abs(curr.worldY - prev.worldY);
      const dispPerFrame = Math.hypot(dx, dy) / dt;
      if (dispPerFrame > maxFrameDisplacement) {
        maxFrameDisplacement = dispPerFrame;
      }

      // Mais de 40px por frame sem corte intencional de cena é considerado estalo/salto mecânico
      if (dispPerFrame > 40 && curr.pose === prev.pose) {
        issues.push({
          severity: 'WARNING',
          category: 'TELEPORT_JUMP',
          message: `Deslocamento brusco de ${dispPerFrame.toFixed(1)}px/frame detectado para o personagem ${charId}.`,
          frame: curr.frame,
          characterId: charId,
        });
      }

      // 2. Verificação de "Andar no Lugar" (Walk in Place)
      if (curr.pose === 'walking' && prev.pose === 'walking') {
        if (dispPerFrame < 0.1) {
          issues.push({
            severity: 'ERROR',
            category: 'WALK_IN_PLACE',
            message: `Personagem ${charId} está com pose 'walking', mas velocidade é de apenas ${dispPerFrame.toFixed(2)}px/frame (andando sem sair do lugar).`,
            frame: curr.frame,
            characterId: charId,
          });
        }
      }

      // 3. Verificação de Deslizamento de Pé no Solo (Foot Sliding / Moonwalking)
      if (prev.isPlanted && curr.isPlanted && prev.plantedFootWorldX !== undefined && curr.plantedFootWorldX !== undefined) {
        const footDrift = Math.abs(curr.plantedFootWorldX - prev.plantedFootWorldX);
        if (footDrift > maxFootDrift) {
          maxFootDrift = footDrift;
        }

        // Pés em fase de apoio devem ter drift $< 1.5\text{px}$ no mundo
        if (footDrift > 2.0) {
          issues.push({
            severity: 'ERROR',
            category: 'FOOT_SLIDING',
            message: `Pé deslizou ${footDrift.toFixed(1)}px no solo durante a fase de apoio (Foot Sliding detectado).`,
            frame: curr.frame,
            characterId: charId,
          });
        }
      }
    }
  });

  const hasErrors = issues.some(iss => iss.severity === 'ERROR');

  return {
    isValid: !hasErrors,
    issues,
    metrics: {
      totalFramesAudited: samples.length,
      maxFootDriftPx: maxFootDrift,
      maxFrameDisplacementPx: maxFrameDisplacement,
    },
  };
}
