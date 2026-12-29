/**
 * walkCycleKinematics.ts — Motor Biomecânico de Locomoção e Prevenção de Deslizamento
 * MotionStudio AI — Módulo de Física e Locomoção Realista
 *
 * Elimina matematicamente o problema de "moonwalking" (pés deslizando no chão)
 * e personagens caminhando no mesmo lugar através do acoplamento determinístico
 * entre o deslocamento global X no mundo e a fase angular do ciclo de passada.
 */

import { solveTwoBoneIK, calculateFootTrajectory, Vector2D } from './characterIK';

export interface WalkCycleConfig {
  strideLength?: number; // Distância horizontal percorrida por ciclo completo (2 passos)
  stepHeight?: number; // Altura máxima que o pé levanta do solo no balanço
  groundY?: number; // Posição Y do plano do chão no espaço local do rig
  thighLength?: number;
  calfLength?: number;
  upperArmLength?: number;
  forearmLength?: number;
  torsoLength?: number;
}

export interface GaitFrameState {
  // Posição corporal calculada
  characterWorldX: number;
  characterWorldY: number;
  isMoving: boolean;
  velocity: number; // Pixels por frame
  walkPhase: number; // 0 a 1

  // Posições dos membros inferiores (espaço local)
  leftFoot: { x: number; y: number; isPlanted: boolean; angleDeg: number };
  rightFoot: { x: number; y: number; isPlanted: boolean; angleDeg: number };
  leftKnee: Vector2D;
  rightKnee: Vector2D;
  leftHip: Vector2D;
  rightHip: Vector2D;

  // Posições e oscilações do tronco e cabeça
  pelvisY: number;
  pelvisTiltDeg: number;
  torsoLeanDeg: number;
  headY: number;
  headTiltDeg: number;

  // Braços em contra-fase
  leftHand: Vector2D;
  rightHand: Vector2D;
  leftElbow: Vector2D;
  rightElbow: Vector2D;
}

const DEFAULT_CONFIG: Required<WalkCycleConfig> = {
  strideLength: 52, // Passada anatômica calibrada (evita espacate e agachamento)
  stepHeight: 7, // Elevação sutil do pé de balanço
  groundY: 90, // Linha de solo no espaço local
  thighLength: 42, // Coxa longa e ereta
  calfLength: 42, // Canela longa (alcance total de perna: 84px)
  upperArmLength: 30,
  forearmLength: 28,
  torsoLength: 52,
};

/**
 * Calcula o estado completo de locomoção de um personagem em determinado frame,
 * garantindo contato firme no solo e coordenação motora natural.
 *
 * @param currentX Posição horizontal atual no mundo
 * @param previousX Posição horizontal no frame anterior (para deduzir velocidade instantânea)
 * @param baseY Posição vertical base do personagem (nível da calçada)
 * @param facing Direção do movimento ('left' ou 'right')
 * @param customConfig Configurações dimensionais do esqueleto
 */
export function computeGaitState(
  currentX: number,
  previousX: number,
  baseY: number = 0,
  facing: 'left' | 'right' = 'right',
  customConfig?: WalkCycleConfig
): GaitFrameState {
  const cfg = { ...DEFAULT_CONFIG, ...customConfig };
  const dirMultiplier = facing === 'right' ? 1 : -1;

  // Velocidade instantânea em pixels/frame
  const velocity = (currentX - previousX) * dirMultiplier;
  const isMoving = Math.abs(velocity) > 0.05;

  // FASE DETERMINÍSTICA DO CICLO:
  // Acoplada à direção do movimento: avança sempre para frente tanto para direita quanto esquerda
  const stepDirection = facing === 'right' ? currentX : -currentX;
  const walkPhase = isMoving ? (((stepDirection / cfg.strideLength) % 1) + 1) % 1 : 0;

  // 1. Oscilação Vertical da Pelve (Bounce sutil, postura ereta)
  // Amortecimento calibrado em 1.8px para manter o personagem ereto sem agachar
  const pelvicBounce = isMoving ? Math.sin(walkPhase * Math.PI * 2 * 2 - Math.PI / 2) * 1.8 : 0;
  const rootY = baseY - pelvicBounce;

  // 2. Inclinação do Tronco (Postura reta e ereta, máximo 3.5 graus)
  const torsoLeanDeg = isMoving ? Math.min(3.5, Math.abs(velocity) * 0.7) : 0;

  // Inclinação lateral da pelve no eixo Z (roll pélvico sutil)
  const pelvisTiltDeg = isMoving ? Math.sin(walkPhase * Math.PI * 2) * 2.5 : 0;

  // Raiz do esqueleto
  const hipOrigin: Vector2D = { x: 0, y: rootY };
  const leftHip: Vector2D = { x: -6, y: hipOrigin.y };
  const rightHip: Vector2D = { x: 6, y: hipOrigin.y };

  // 3. Trajetória dos Pés (Apoio firme vs Balanço elíptico)
  // Perna direita está defasada em 0.5 (180 graus) da perna esquerda
  const leftPhase = walkPhase;
  const rightPhase = (walkPhase + 0.5) % 1;

  const leftFootTraj = isMoving
    ? calculateFootTrajectory(leftPhase, cfg.strideLength, cfg.stepHeight, cfg.groundY)
    : { localX: -8, localY: cfg.groundY, isPlanted: true, toeAngleDeg: 0 };

  const rightFootTraj = isMoving
    ? calculateFootTrajectory(rightPhase, cfg.strideLength, cfg.stepHeight, cfg.groundY)
    : { localX: 8, localY: cfg.groundY, isPlanted: true, toeAngleDeg: 0 };

  // 4. Resolução de Cinemática Inversa (IK) para as Pernas
  // Joelhos flexionam SEMPRE PARA FRENTE (+X no espaço local)
  // com bendPositive = false para garantir projeção positiva no sistema de coordenadas SVG
  const leftIK = solveTwoBoneIK(
    leftHip,
    { x: leftFootTraj.localX, y: leftFootTraj.localY },
    cfg.thighLength,
    cfg.calfLength,
    false // Joelho sempre para frente
  );

  const rightIK = solveTwoBoneIK(
    rightHip,
    { x: rightFootTraj.localX, y: rightFootTraj.localY },
    cfg.thighLength,
    cfg.calfLength,
    false // Joelho sempre para frente
  );

  // 5. Tronco, Pescoço e Cabeça
  const neckOrigin: Vector2D = {
    x: Math.sin((torsoLeanDeg * Math.PI) / 180) * cfg.torsoLength,
    y: hipOrigin.y - Math.cos((torsoLeanDeg * Math.PI) / 180) * cfg.torsoLength,
  };
  const headY = neckOrigin.y - 18;
  // Bobbing sutil da cabeça amortecido em relação à pelve
  const headTiltDeg = isMoving ? Math.sin(walkPhase * Math.PI * 2) * -2 : 0;

  // 6. Braços em Contra-fase (Braço direito avança com perna esquerda)
  const leftShoulder: Vector2D = { x: neckOrigin.x - 10, y: neckOrigin.y + 4 };
  const rightShoulder: Vector2D = { x: neckOrigin.x + 10, y: neckOrigin.y + 4 };

  // Balanço pendular natural dos braços com amplitude proporcional à velocidade
  const armSwingAmp = isMoving ? 28 : 2;
  const leftArmAngle = Math.sin(walkPhase * Math.PI * 2 + Math.PI) * armSwingAmp; // Contra-fase
  const rightArmAngle = Math.sin(walkPhase * Math.PI * 2) * armSwingAmp;

  // Target das mãos
  const armReachY = 48;
  const leftHandTarget: Vector2D = {
    x: leftShoulder.x + Math.sin((leftArmAngle * Math.PI) / 180) * 35,
    y: leftShoulder.y + armReachY + Math.cos((leftArmAngle * Math.PI) / 180) * 8,
  };
  const rightHandTarget: Vector2D = {
    x: rightShoulder.x + Math.sin((rightArmAngle * Math.PI) / 180) * 35,
    y: rightShoulder.y + armReachY + Math.cos((rightArmAngle * Math.PI) / 180) * 8,
  };

  const leftArmIK = solveTwoBoneIK(leftShoulder, leftHandTarget, cfg.upperArmLength, cfg.forearmLength, false);
  const rightArmIK = solveTwoBoneIK(rightShoulder, rightHandTarget, cfg.upperArmLength, cfg.forearmLength, false);

  return {
    characterWorldX: currentX,
    characterWorldY: baseY,
    isMoving,
    velocity,
    walkPhase,

    leftFoot: {
      x: leftIK.effector.x,
      y: leftIK.effector.y,
      isPlanted: leftFootTraj.isPlanted,
      angleDeg: leftFootTraj.toeAngleDeg,
    },
    rightFoot: {
      x: rightIK.effector.x,
      y: rightIK.effector.y,
      isPlanted: rightFootTraj.isPlanted,
      angleDeg: rightFootTraj.toeAngleDeg,
    },
    leftKnee: leftIK.joint,
    rightKnee: rightIK.joint,
    leftHip,
    rightHip,

    pelvisY: hipOrigin.y,
    pelvisTiltDeg,
    torsoLeanDeg,
    headY,
    headTiltDeg,

    leftHand: leftArmIK.effector,
    rightHand: rightArmIK.effector,
    leftElbow: leftArmIK.joint,
    rightElbow: rightArmIK.joint,
  };
}
