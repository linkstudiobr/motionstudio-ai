/**
 * src/utilities/opusMathPhysics.ts
 *
 * Módulo de física matemática e simulação caótica inspirada no Claude Opus 5.5.
 * Cálculos determinísticos a 60 FPS (RK4 para atratores e campos vetoriais).
 */

export interface AttractorPoint {
  x: number;
  y: number;
  z: number;
}

/**
 * Passo determinístico do Atrator de Aizawa usando integração Runge-Kutta 4
 */
export function computeAizawaTrajectory(steps: number, dt = 0.015, initialSeed = 0.1): AttractorPoint[] {
  let x = 0.1 + initialSeed * 0.05;
  let y = 0.0;
  let z = 0.0;

  const a = 0.95;
  const b = 0.7;
  const c = 0.6;
  const d = 3.5;
  const e = 0.25;
  const f = 0.1;

  const points: AttractorPoint[] = [];

  const derivatives = (px: number, py: number, pz: number) => {
    const dx = (pz - b) * px - d * py;
    const dy = d * px + (pz - b) * py;
    const dz = c + a * pz - (pz * pz * pz) / 3 - (px * px + py * py) * (1 + e * pz) + f * pz * (px * px * px);
    return { dx, dy, dz };
  };

  for (let i = 0; i < steps; i++) {
    const k1 = derivatives(x, y, z);

    const k2x = x + 0.5 * dt * k1.dx;
    const k2y = y + 0.5 * dt * k1.dy;
    const k2z = z + 0.5 * dt * k1.dz;
    const k2 = derivatives(k2x, k2y, k2z);

    const k3x = x + 0.5 * dt * k2.dx;
    const k3y = y + 0.5 * dt * k2.dy;
    const k3z = z + 0.5 * dt * k2.dz;
    const k3 = derivatives(k3x, k3y, k3z);

    const k4x = x + dt * k3.dx;
    const k4y = y + dt * k3.dy;
    const k4z = z + dt * k3.dz;
    const k4 = derivatives(k4x, k4y, k4z);

    x += (dt / 6) * (k1.dx + 2 * k2.dx + 2 * k3.dx + k4.dx);
    y += (dt / 6) * (k1.dy + 2 * k2.dy + 2 * k3.dy + k4.dy);
    z += (dt / 6) * (k1.dz + 2 * k2.dz + 2 * k3.dz + k4.dz);

    points.push({ x, y, z });
  }

  return points;
}

/**
 * Traço orgânico com tremor analógico hand-drawn (crayon / lápis de cor)
 */
export function getWobblyPoints(
  basePoints: { x: number; y: number }[],
  frame: number,
  wobbleIntensity = 2.0
): { x: number; y: number }[] {
  const seedFrame = Math.floor(frame / 3);
  return basePoints.map((pt, i) => {
    const angle = i * 2.39996 + seedFrame * 0.7;
    const dist = Math.sin(angle) * wobbleIntensity;
    return {
      x: pt.x + Math.cos(angle) * dist,
      y: pt.y + Math.sin(angle) * dist,
    };
  });
}

