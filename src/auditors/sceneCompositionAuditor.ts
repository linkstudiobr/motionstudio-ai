/**
 * src/auditors/sceneCompositionAuditor.ts
 *
 * Módulo de Auditoria de Composição Cênica e Posicionamento de Objetos
 * Valida presença de elementos obrigatórios do roteiro, proporções antropométricas e continuidade.
 */

export interface SceneRequiredElement {
  id: string;
  name: string;
  category: 'character' | 'furniture' | 'tool' | 'environment' | 'branding';
  expectedCount?: number;
  critical: boolean;
}

export interface SceneCompositionSpec {
  sceneId: string;
  sceneName: string;
  requiredElements: SceneRequiredElement[];
  detectedElements: { id: string; count: number; scale?: number; isGrounded?: boolean }[];
  furnitureProportions?: {
    propName: string;
    propHeight: number;
    propWidth: number;
    referenceHumanHeight: number;
    minExpectedRatio: number; // ex: 0.55
    maxExpectedRatio: number; // ex: 0.95
  }[];
}

export interface SceneCompositionAuditReport {
  valid: boolean;
  sceneId: string;
  sceneName: string;
  missingElements: string[];
  disproportionateProps: string[];
  warnings: string[];
}

export function auditSceneComposition(spec: SceneCompositionSpec): SceneCompositionAuditReport {
  const missingElements: string[] = [];
  const disproportionateProps: string[] = [];
  const warnings: string[] = [];

  // 1. Checa presença dos elementos obrigatórios
  for (const req of spec.requiredElements) {
    const found = spec.detectedElements.find((e) => e.id === req.id);
    const expected = req.expectedCount ?? 1;

    if (!found || found.count < expected) {
      const msg = `Elemento obrigatório ausente ou insuficiente: ${req.name} (esperado: ${expected}, encontrado: ${found ? found.count : 0})`;
      if (req.critical) {
        missingElements.push(msg);
      } else {
        warnings.push(msg);
      }
    }
  }

  // 2. Checa proporções da mobília em relação à escala humana
  if (spec.furnitureProportions) {
    for (const prop of spec.furnitureProportions) {
      const ratio = prop.propHeight / prop.referenceHumanHeight;
      if (ratio < prop.minExpectedRatio) {
        disproportionateProps.push(
          `${prop.propName} está muito pequeno (${prop.propHeight}px, ratio=${(ratio * 100).toFixed(1)}%). Mínimo esperado: ${(prop.minExpectedRatio * 100).toFixed(0)}% da escala humana.`
        );
      } else if (ratio > prop.maxExpectedRatio) {
        disproportionateProps.push(
          `${prop.propName} está desproporcionalmente grande (${prop.propHeight}px, ratio=${(ratio * 100).toFixed(1)}%). Máximo esperado: ${(prop.maxExpectedRatio * 100).toFixed(0)}% da escala humana.`
        );
      }
    }
  }

  return {
    valid: missingElements.length === 0 && disproportionateProps.length === 0,
    sceneId: spec.sceneId,
    sceneName: spec.sceneName,
    missingElements,
    disproportionateProps,
    warnings,
  };
}

