/**
 * src/auditors/visualVisibilityAuditor.ts
 *
 * Módulo de Auditoria de Visibilidade, Enquadramento e Safe Area 9:16
 * Garante que ações principais e elementos vitais não sofram cortes de borda ou oclusão indevida.
 */

export interface BoundingBox {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex?: number;
  priority: 1 | 2 | 3; // 1 = Ação Principal, 2 = Contexto Imediato, 3 = Secundário
}

export interface FrameSafetyConfig {
  frameWidth: number; // ex: 1080
  frameHeight: number; // ex: 1920
  safeTop: number; // ex: 140
  safeBottom: number; // ex: 240
  safeLeft: number; // ex: 60
  safeRight: number; // ex: 60
}

export interface VisibilityAuditReport {
  valid: boolean;
  sceneName: string;
  cutOffElements: string[];
  occlusionConflicts: string[];
  warnings: string[];
}

export function auditVisualVisibility(
  sceneName: string,
  elements: BoundingBox[],
  config: FrameSafetyConfig = {
    frameWidth: 1080,
    frameHeight: 1920,
    safeTop: 140,
    safeBottom: 240,
    safeLeft: 60,
    safeRight: 60,
  }
): VisibilityAuditReport {
  const cutOffElements: string[] = [];
  const occlusionConflicts: string[] = [];
  const warnings: string[] = [];

  for (const el of elements) {
    // 1. Checa cortes nas bordas da tela
    if (el.priority === 1) {
      if (el.y < config.safeTop) {
        cutOffElements.push(`${el.label} está invadindo a margem superior de segurança (Y=${el.y} < ${config.safeTop}px). Risco de corte de cabeça/rosto.`);
      }
      if (el.y + el.height > config.frameHeight - config.safeBottom) {
        cutOffElements.push(`${el.label} está invadindo a margem inferior de segurança (Y2=${el.y + el.height} > ${config.frameHeight - config.safeBottom}px). Risco de corte de pés/base.`);
      }
      if (el.x < config.safeLeft) {
        cutOffElements.push(`${el.label} ultrapassa a borda esquerda (X=${el.x} < ${config.safeLeft}px).`);
      }
      if (el.x + el.width > config.frameWidth - config.safeRight) {
        cutOffElements.push(`${el.label} ultrapassa a borda direita (X2=${el.x + el.width} > ${config.frameWidth - config.safeRight}px).`);
      }
    }
  }

  // 2. Checa oclusões acidentais onde elemento de menor prioridade cobre elemento de Prioridade 1
  for (let i = 0; i < elements.length; i++) {
    for (let j = i + 1; j < elements.length; j++) {
      const a = elements[i];
      const b = elements[j];

      // Checa sobreposição geométrica 2D
      const overlapX = Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x));
      const overlapY = Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y));
      const overlapArea = overlapX * overlapY;

      if (overlapArea > 0) {
        // Se um elemento secundário (prioridade 3) estiver na frente (zIndex maior) de um prioritário (prioridade 1)
        if (a.priority === 1 && b.priority === 3 && (b.zIndex ?? 0) >= (a.zIndex ?? 0)) {
          occlusionConflicts.push(`Conflito de oclusão: Elemento secundário '${b.label}' está cobrindo a ação principal '${a.label}'.`);
        } else if (b.priority === 1 && a.priority === 3 && (a.zIndex ?? 0) >= (b.zIndex ?? 0)) {
          occlusionConflicts.push(`Conflito de oclusão: Elemento secundário '${a.label}' está cobrindo a ação principal '${b.label}'.`);
        }
      }
    }
  }

  return {
    valid: cutOffElements.length === 0 && occlusionConflicts.length === 0,
    sceneName,
    cutOffElements,
    occlusionConflicts,
    warnings,
  };
}

