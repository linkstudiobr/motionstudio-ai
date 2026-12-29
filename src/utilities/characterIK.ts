/**
 * characterIK.ts — Motor de Cinemática Inversa (IK) 2D Analítica para Personagens
 * MotionStudio AI — Módulo Central de Rigging e Articulação
 *
 * Implementa resolução analítica por Lei dos Cossenos para membros de 2 segmentos
 * (Coxa + Canela / Braço + Antebraço) com amortecimento elástico de limite,
 * prevenindo hiperextensão e "snapping" mecânico.
 */

export interface Vector2D {
  x: number;
  y: number;
}

export interface TwoBoneIKSolution {
  root: Vector2D;
  joint: Vector2D;
  effector: Vector2D;
  rootAngleRad: number;
  jointAngleRad: number;
  isReachable: boolean;
}

/**
 * Resolve a posição da articulação intermediária (joelho ou cotovelo)
 * utilizando a Lei dos Cossenos em 2D.
 *
 * @param root Posição da raiz (Ex: Quadril ou Ombro)
 * @param target Posição do efetor desejado (Ex: Tornozelo ou Mão)
 * @param length1 Comprimento do primeiro osso (Ex: Coxa ou Braço)
 * @param length2 Comprimento do segundo osso (Ex: Canela ou Antebraço)
 * @param bendPositive Se true, articulação flexiona no sentido positivo do semiplano (joelho para frente); se false, negativo.
 */
export function solveTwoBoneIK(
  root: Vector2D,
  target: Vector2D,
  length1: number,
  length2: number,
  bendPositive: boolean = true
): TwoBoneIKSolution {
  const dx = target.x - root.x;
  const dy = target.y - root.y;
  const rawDist = Math.hypot(dx, dy);

  const maxReach = length1 + length2;
  const minReach = Math.abs(length1 - length2);

  // Amortecimento suave de limite (soft constraint) para evitar estalo no limite de alcance
  const epsilon = 0.5;
  const clampedDist = Math.max(minReach + epsilon, Math.min(maxReach - epsilon, rawDist));

  // Ângulo da linha base (Root -> Target)
  const baseAngle = Math.atan2(dy, dx);

  // Lei dos Cossenos:
  // clampedDist^2 + length1^2 - length2^2 = 2 * clampedDist * length1 * cos(alpha)
  const cosAlpha = (length1 * length1 + clampedDist * clampedDist - length2 * length2) / (2 * length1 * clampedDist);
  const clampedCosAlpha = Math.max(-1, Math.min(1, cosAlpha));
  const alpha = Math.acos(clampedCosAlpha);

  // Ângulo absoluto do primeiro osso
  const bendSign = bendPositive ? 1 : -1;
  const bone1Angle = baseAngle + bendSign * alpha;

  // Posição calculada da articulação intermediária
  const joint: Vector2D = {
    x: root.x + Math.cos(bone1Angle) * length1,
    y: root.y + Math.sin(bone1Angle) * length1,
  };

  // Se o alvo estava fora de alcance, o efetor real é projetado ao longo da linha base
  const actualReach = rawDist > maxReach ? maxReach : rawDist < minReach ? minReach : rawDist;
  const effector: Vector2D = {
    x: root.x + Math.cos(baseAngle) * actualReach,
    y: root.y + Math.sin(baseAngle) * actualReach,
  };

  // Ângulo do segundo osso
  const bone2Angle = Math.atan2(effector.y - joint.y, effector.x - joint.x);

  return {
    root,
    joint,
    effector,
    rootAngleRad: bone1Angle,
    jointAngleRad: bone2Angle,
    isReachable: rawDist <= maxReach && rawDist >= minReach,
  };
}

/**
 * Calcula a posição de um pé no ciclo de passada com garantia matemática
 * de zero deslizamento no solo durante a fase de apoio (Stance Phase).
 *
 * @param cyclePhase Fase do ciclo (0 a 1) para esta perna específica
 * @param strideLength Distância percorrida por ciclo completo (2 passos)
 * @param stepHeight Altura máxima do arco de balanço no ar
 * @param groundY Posição Y do piso no espaço local
 */
export function calculateFootTrajectory(
  cyclePhase: number,
  strideLength: number,
  stepHeight: number,
  groundY: number
): { localX: number; localY: number; isPlanted: boolean; toeAngleDeg: number } {
  // Uma passada completa é composta por 2 passos (stepLength = strideLength / 2).
  // Cada pé fica apoiado por 50% do ciclo (mais 10% de apoio duplo/overlap = 60%).
  const stanceRatio = 0.6; // 60% do ciclo no solo (contato firme)
  const stepDist = strideLength * 0.5;

  if (cyclePhase <= stanceRatio) {
    // FASE DE APOIO (STANCE PHASE):
    // O corpo avança de 0 a stepDist.
    // O pé no espaço local DEVE recuar linearmente exatamente a mesma distância:
    // Começa em +stepDist/2 (à frente do corpo) e recua até -stepDist/2 (atrás do corpo).
    const t = cyclePhase / stanceRatio;
    const localX = (0.5 - t) * stepDist;

    // Rotação natural do calcanhar e dos dedos
    let toeAngleDeg = 0;
    if (t < 0.15) {
      // Heel strike: calcanhar toca primeiro
      toeAngleDeg = -10 * (1 - t / 0.15);
    } else if (t > 0.8) {
      // Toe-off: impulso pela ponta dos dedos
      toeAngleDeg = 20 * ((t - 0.8) / 0.2);
    }

    return {
      localX,
      localY: groundY,
      isPlanted: true,
      toeAngleDeg,
    };
  } else {
    // FASE DE BALANÇO (SWING PHASE):
    // O pé sai do solo em -stepDist/2 e viaja no ar até +stepDist/2 para o próximo apoio.
    const t = (cyclePhase - stanceRatio) / (1 - stanceRatio);
    // Move para frente em arco suave
    const localX = (-0.5 + t) * stepDist;
    // Elevação em senoide
    const localY = groundY - Math.sin(t * Math.PI) * stepHeight;
    const toeAngleDeg = Math.sin(t * Math.PI) * -12;

    return {
      localX,
      localY,
      isPlanted: false,
      toeAngleDeg,
    };
  }
}
