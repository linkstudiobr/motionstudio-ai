/**
 * Procedural 3D World & Orbit Mechanics
 * Inspirado pelos vídeos 3D do acervo Fable 5.5 (Spacecraft Earth Orbit, Black Hole Raymarching, Colosseum Instancing)
 */

export interface OrbitCameraTransform {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

/**
 * Trajetória de Câmera Orbital Contínua e Suave (Sem Solavancos)
 */
export function computeCinematicOrbitPath(
  frame: number,
  totalFrames: number,
  baseRadius: number = 8.0,
  inclinationRad: number = 0.35,
  orbitSpeed: number = 0.008
): OrbitCameraTransform {
  const t = frame / totalFrames; // 0 a 1
  const angle = frame * orbitSpeed;

  // Zoom cinemático gradual com respiração senoidal
  const dynamicRadius = baseRadius * (1.0 - 0.25 * Math.sin(t * Math.PI));
  const height = dynamicRadius * Math.sin(inclinationRad) + Math.cos(t * Math.PI * 2) * 0.8;

  const posX = dynamicRadius * Math.cos(angle);
  const posZ = dynamicRadius * Math.sin(angle);
  const posY = height;

  return {
    position: [posX, posY, posZ],
    target: [0, 0, 0],
    fov: 45 - 5 * Math.sin(t * Math.PI)
  };
}

/**
 * Gerador de Matriz Paramétrica para Edifícios em Instâncias (Estilo Coliseu Romano 44k partes)
 */
export interface InstancedBlock {
  x: number;
  y: number;
  z: number;
  rotY: number;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  tier: number;
}

export function generateColosseumArchGrid(
  tiers: number = 3,
  archesPerTier: number = 48,
  baseRadiusA: number = 6.0,
  baseRadiusB: number = 4.8,
  tierHeight: number = 1.4
): InstancedBlock[] {
  const blocks: InstancedBlock[] = [];

  for (let tier = 0; tier < tiers; tier++) {
    const y = tier * tierHeight;
    const radiusA = baseRadiusA * (1 - tier * 0.04);
    const radiusB = baseRadiusB * (1 - tier * 0.04);

    for (let i = 0; i < archesPerTier; i++) {
      const theta = (i / archesPerTier) * Math.PI * 2;
      const x = radiusA * Math.cos(theta);
      const z = radiusB * Math.sin(theta);
      const rotY = -theta + Math.PI / 2;

      // Pilar Esquerdo
      blocks.push({
        x: x - 0.15 * Math.sin(theta),
        y: y + tierHeight * 0.5,
        z: z + 0.15 * Math.cos(theta),
        rotY,
        scaleX: 0.2,
        scaleY: tierHeight,
        scaleZ: 0.4,
        tier
      });

      // Arco Superior
      blocks.push({
        x,
        y: y + tierHeight * 0.95,
        z,
        rotY,
        scaleX: 0.55,
        scaleY: 0.2,
        scaleZ: 0.42,
        tier
      });
    }
  }

  return blocks;
}

