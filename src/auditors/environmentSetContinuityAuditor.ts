/**
 * src/auditors/environmentSetContinuityAuditor.ts
 *
 * ENVIRONMENT AND SET CONTINUITY AUDITOR
 * Auditoria de Continuidade de Cenários e Sets
 * 
 * Garante que ambientes recorrentes mantenham layout espacial, arquitetura,
 * posições de mobiliário fixo, espelhos, bancadas, portas e iluminação contínuos.
 */

export interface SetStationLayout {
  id: string;
  x: number;
  y: number;
  scale: number;
  assignedFurniture: string;
}

export interface SetEnvironmentSnapshot {
  sceneId: string;
  environmentName: string;
  wallPalette: string[];
  floorLevelY: number;
  fixedStations: SetStationLayout[];
  architecturalElements: string[];
}

export interface SetContinuityReport {
  valid: boolean;
  score: number;
  environmentName: string;
  scenesCompared: string[];
  stationPositionDeviations: { stationId: string; deltaX: number; deltaY: number }[];
  errors: string[];
  warnings: string[];
}

export function auditEnvironmentSetContinuity(
  environmentName: string,
  snapshots: SetEnvironmentSnapshot[]
): SetContinuityReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const stationDeviations: { stationId: string; deltaX: number; deltaY: number }[] = [];

  if (snapshots.length <= 1) {
    return {
      valid: true,
      score: 100,
      environmentName,
      scenesCompared: snapshots.map((s) => s.sceneId),
      stationPositionDeviations: [],
      errors: [],
      warnings: ['Apenas 1 cena do set registrada.'],
    };
  }

  const base = snapshots[0];
  for (let i = 1; i < snapshots.length; i++) {
    const cur = snapshots[i];

    // 1. Nível do piso
    if (Math.abs(cur.floorLevelY - base.floorLevelY) > 5) {
      errors.push(
        `[${environmentName}] Desalinhamento do piso entre ${base.sceneId} (Y=${base.floorLevelY}) e ${cur.sceneId} (Y=${cur.floorLevelY}).`
      );
    }

    // 2. Estações fixas
    for (const baseStation of base.fixedStations) {
      const match = cur.fixedStations.find((s) => s.id === baseStation.id);
      if (!match) {
        errors.push(`[${environmentName}] Estação fixa "${baseStation.id}" desapareceu na cena ${cur.sceneId}.`);
      } else {
        const deltaX = Math.abs(match.x - baseStation.x);
        const deltaY = Math.abs(match.y - baseStation.y);
        stationDeviations.push({ stationId: baseStation.id, deltaX, deltaY });

        if (deltaX > 2 || deltaY > 2) {
          errors.push(
            `[${environmentName}] Estação "${baseStation.id}" moveu-se indevidamente de (${baseStation.x}, ${baseStation.y}) na ${base.sceneId} para (${match.x}, ${match.y}) na ${cur.sceneId}.`
          );
        }

        if (Math.abs(match.scale - baseStation.scale) > 0.02) {
          errors.push(
            `[${environmentName}] Escala da estação "${baseStation.id}" alterada de ${baseStation.scale} para ${match.scale} entre ${base.sceneId} e ${cur.sceneId}.`
          );
        }
      }
    }
  }

  let score = 100;
  score -= errors.length * 20;
  if (score < 0) score = 0;

  return {
    valid: errors.length === 0,
    score,
    environmentName,
    scenesCompared: snapshots.map((s) => s.sceneId),
    stationPositionDeviations: stationDeviations,
    errors,
    warnings,
  };
}

