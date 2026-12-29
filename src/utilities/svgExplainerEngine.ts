/**
 * SVG Explainer Engine: Chemical Pathways, Orbital Mechanics, & Timeline Speedruns
 * Inspirado pelo acervo de explainers em SVG e Canvas do repositório Fable 5.5
 */

export interface ChemicalAtom {
  id: string;
  element: 'C' | 'H' | 'O' | 'N' | 'P';
  x: number;
  y: number;
  charge?: number;
}

export interface ChemicalBond {
  fromId: string;
  toId: string;
  order: 1 | 2 | 3;
  breakingProgress?: number; // 0 = firme, 1 = rompida
}

export interface MolecularSystemState {
  atoms: ChemicalAtom[];
  bonds: ChemicalBond[];
}

export const ELEMENT_COLORS: Record<ChemicalAtom['element'], { fill: string; stroke: string; radius: number }> = {
  C: { fill: '#1E293B', stroke: '#64748B', radius: 18 },
  H: { fill: '#F8FAFC', stroke: '#94A3B8', radius: 12 },
  O: { fill: '#EF4444', stroke: '#B91C1C', radius: 16 },
  N: { fill: '#3B82F6', stroke: '#1D4ED8', radius: 16 },
  P: { fill: '#F59E0B', stroke: '#B45309', radius: 20 },
};

/**
 * Interpolação suave de coordenadas moleculares (quebra/formação de anéis)
 */
export function interpolateMoleculePositions(
  initial: MolecularSystemState,
  target: MolecularSystemState,
  progress: number // 0 a 1
): MolecularSystemState {
  const t = Math.max(0, Math.min(1, progress));
  // Curva de transição sigmoide suave
  const ease = t * t * (3 - 2 * t);

  const targetMap = new Map(target.atoms.map(a => [a.id, a]));

  const interpolatedAtoms = initial.atoms.map(atom => {
    const tgt = targetMap.get(atom.id);
    if (!tgt) return atom;
    return {
      ...atom,
      x: atom.x + (tgt.x - atom.x) * ease,
      y: atom.y + (tgt.y - atom.y) * ease
    };
  });

  return {
    atoms: interpolatedAtoms,
    bonds: target.bonds
  };
}

/**
 * Calculador de Trajetória Aeroespacial em Fases (Estilo 16 Starships Launching)
 */
export interface RocketFlightState {
  altitudeKm: number;
  velocityKmH: number;
  pitchAngleDeg: number;
  thrustFlameScale: number;
  stageSeparationDistance: number;
  vaporConeOpacity: number;
}

export function computeRocketFlightTelemetry(
  frame: number,
  fps: number = 60
): RocketFlightState {
  const seconds = frame / fps;

  // Fase 1: Ignição e Subida Vertical (0 a 4s)
  if (seconds < 4) {
    const p = seconds / 4;
    return {
      altitudeKm: p * p * 12,
      velocityKmH: p * 1800,
      pitchAngleDeg: 90 - p * 8,
      thrustFlameScale: 0.8 + Math.sin(frame * 0.4) * 0.15,
      stageSeparationDistance: 0,
      vaporConeOpacity: 0
    };
  }

  // Fase 2: Transônica e Max-Q (4 a 8s)
  if (seconds < 8) {
    const p = (seconds - 4) / 4;
    const maxQPeak = Math.sin(p * Math.PI);
    return {
      altitudeKm: 12 + p * 45,
      velocityKmH: 1800 + p * 3400,
      pitchAngleDeg: 82 - p * 22,
      thrustFlameScale: 1.0 + Math.sin(frame * 0.5) * 0.2,
      stageSeparationDistance: 0,
      vaporConeOpacity: Math.min(1.0, maxQPeak * 1.4)
    };
  }

  // Fase 3: Hot-Staging / Separação de Estágios (8 a 12s)
  if (seconds < 12) {
    const p = (seconds - 8) / 4;
    return {
      altitudeKm: 57 + p * 38,
      velocityKmH: 5200 + p * 2800,
      pitchAngleDeg: 60 - p * 18,
      thrustFlameScale: 1.1,
      stageSeparationDistance: p * p * 120, // Super Heavy se afasta
      vaporConeOpacity: 0
    };
  }

  // Fase 4: Inserção Orbital (12s+)
  const p = Math.min(1, (seconds - 12) / 8);
  return {
    altitudeKm: 95 + p * 75,
    velocityKmH: 8000 + p * 19500, // ~27.500 km/h velocidade orbital
    pitchAngleDeg: 42 - p * 38, // nivelamento paralelo à Terra
    thrustFlameScale: 0.9 + Math.sin(frame * 0.3) * 0.1,
    stageSeparationDistance: 120 + p * 300,
    vaporConeOpacity: 0
  };
}

