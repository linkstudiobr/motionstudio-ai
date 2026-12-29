/**
 * src/auditors/crossSceneScaleConsistencyAuditor.ts
 *
 * CROSS SCENE SCALE CONSISTENCY AUDITOR
 * Auditoria de Consistência de Escala Entre Cenas
 * 
 * Impede que personagens, mobílias, produtos e cenários variem de tamanho
 * entre cenas consecutivas ou recorrentes sem justificativa óptica de câmera.
 */

import { MASTER_REFERENCE_REGISTRY } from './masterReferenceRegistry';

export interface EntitySceneInstance {
  sceneId: string;
  entityName: string;
  measuredScale: number;
  cameraFraming: 'close_up' | 'medium_shot' | 'wide_shot' | 'standard';
  perspectiveCompensation?: number;
}

export interface ScaleConsistencyReport {
  valid: boolean;
  score: number;
  entityName: string;
  instances: EntitySceneInstance[];
  maxScaleDeltaPercent: number;
  errors: string[];
  warnings: string[];
}

export function auditCrossSceneScaleConsistency(
  entityName: string,
  instances: EntitySceneInstance[],
  maxAllowedDeltaPercent: number = 5.0
): ScaleConsistencyReport {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (instances.length <= 1) {
    return {
      valid: true,
      score: 100,
      entityName,
      instances,
      maxScaleDeltaPercent: 0,
      errors: [],
      warnings: ['Apenas 1 instância encontrada. Comparação entre cenas não aplicável.'],
    };
  }

  // Normalizar escalas considerando o tipo de plano de câmera
  const normalizedScales = instances.map((inst) => {
    let factor = 1.0;
    if (inst.cameraFraming === 'close_up') factor = 0.5; // Compensa enquadramento aproximado
    if (inst.cameraFraming === 'wide_shot') factor = 1.5;
    return {
      sceneId: inst.sceneId,
      scale: inst.measuredScale * factor,
      rawScale: inst.measuredScale,
    };
  });

  const baseScale = normalizedScales[0].scale;
  let maxDeltaPercent = 0;

  for (let i = 1; i < normalizedScales.length; i++) {
    const cur = normalizedScales[i];
    const delta = Math.abs(cur.scale - baseScale);
    const deltaPercent = (delta / baseScale) * 100;
    if (deltaPercent > maxDeltaPercent) {
      maxDeltaPercent = deltaPercent;
    }

    if (deltaPercent > maxAllowedDeltaPercent) {
      errors.push(
        `[${entityName}] Variação de escala de ${deltaPercent.toFixed(1)}% entre ${normalizedScales[0].sceneId} (escala ${normalizedScales[0].rawScale}) e ${cur.sceneId} (escala ${cur.rawScale}). Limite permitido: ${maxAllowedDeltaPercent}%.`
      );
    }
  }

  let score = 100;
  score -= errors.length * 25;
  if (score < 0) score = 0;

  return {
    valid: errors.length === 0,
    score,
    entityName,
    instances,
    maxScaleDeltaPercent: maxDeltaPercent,
    errors,
    warnings,
  };
}

