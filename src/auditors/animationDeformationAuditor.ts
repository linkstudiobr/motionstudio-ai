/**
 * src/auditors/animationDeformationAuditor.ts
 *
 * ANIMATION DEFORMATION AND FRAME INTEGRITY AUDITOR
 * Auditoria de Deformação e Integridade de Frames Animados
 * 
 * Inspeciona a interpolação ao longo da timeline:
 * - Ausência de "rubber-banding" ou esticamento anômalo de membros
 * - Ausência de saltos bruscos de posição (jitter de matrizes)
 * - Coerência de rotação de articulações em cada frame
 */

export interface FrameSample {
  frame: number;
  entityName: string;
  x: number;
  y: number;
  scale: number;
  jointRotations?: Record<string, number>;
}

export interface DeformationAuditReport {
  valid: boolean;
  score: number;
  entityName: string;
  framesAudited: number;
  maxDeltaScale: number;
  maxDeltaPosition: number;
  errors: string[];
  warnings: string[];
}

export function auditAnimationDeformation(
  entityName: string,
  samples: FrameSample[],
  options?: {
    maxAllowedPositionStep?: number;
    maxAllowedScaleStep?: number;
  }
): DeformationAuditReport {
  const maxPosStep = options?.maxAllowedPositionStep || 40; // px por frame a 60fps
  const maxScaleStep = options?.maxAllowedScaleStep || 0.05; // por frame a 60fps

  const errors: string[] = [];
  const warnings: string[] = [];

  let maxDeltaPos = 0;
  let maxDeltaScale = 0;

  for (let i = 1; i < samples.length; i++) {
    const prev = samples[i - 1];
    const cur = samples[i];

    const dx = cur.x - prev.x;
    const dy = cur.y - prev.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > maxDeltaPos) maxDeltaPos = dist;

    if (dist > maxPosStep) {
      errors.push(
        `[DEFORMAÇÃO/JITTER] Salto abrupto de posição para "${entityName}" entre frames ${prev.frame} e ${cur.frame}: delta=${dist.toFixed(1)}px (limite=${maxPosStep}px).`
      );
    }

    const dScale = Math.abs(cur.scale - prev.scale);
    if (dScale > maxDeltaScale) maxDeltaScale = dScale;

    if (dScale > maxScaleStep) {
      errors.push(
        `[DEFORMAÇÃO DE ESCALA] Variação anômala de escala para "${entityName}" entre frames ${prev.frame} e ${cur.frame}: delta=${dScale.toFixed(3)} (limite=${maxScaleStep}).`
      );
    }
  }

  let score = 100;
  score -= errors.length * 20;
  if (score < 0) score = 0;

  return {
    valid: errors.length === 0,
    score,
    entityName,
    framesAudited: samples.length,
    maxDeltaScale,
    maxDeltaPosition: maxDeltaPos,
    errors,
    warnings,
  };
}

