/**
 * ProStickFigureRig.tsx — Rig Articulado Profissional 2D para Personagens de Palito
 * MotionStudio AI — Módulo de Renderização de Personagens
 *
 * Utiliza o motor analítico de Cinemática Inversa (IK) e biomecânica de passada
 * para garantir movimentos orgânicos, transferência de peso e zero deslizamento de pés.
 */

import React from 'react';
import { computeGaitState, GaitFrameState } from '../../utilities/walkCycleKinematics';
import { solveTwoBoneIK, Vector2D } from '../../utilities/characterIK';

export type RigMood = 'neutral' | 'happy' | 'surprised' | 'curious' | 'sad' | 'focused';
export type RigPoseMode = 'procedural_walk' | 'using_phone' | 'reaching_target' | 'idle' | 'carrying_bags' | 'waving';

export interface ProStickFigureRigProps {
  // Posição no mundo
  x?: number;
  y?: number;
  previousX?: number; // Para cálculo de velocidade e acoplamento de passos
  scale?: number;
  facing?: 'left' | 'right';

  // Modo de pose e expressão
  poseMode?: RigPoseMode;
  mood?: RigMood;
  lookAtTarget?: Vector2D; // Ponto no espaço para onde a cabeça e olhos olham
  reachTarget?: Vector2D; // Ponto no espaço para onde a mão estende (ex: maçaneta da porta)

  // Customização visual
  strokeColor?: string;
  clothingColor?: string;
  hasPhone?: boolean;
  hasBags?: boolean;
  hasApron?: boolean;

  style?: React.CSSProperties;
}

export const ProStickFigureRig: React.FC<ProStickFigureRigProps> = ({
  x = 0,
  y = 0,
  previousX = x,
  scale = 1,
  facing = 'right',
  poseMode = 'idle',
  mood = 'neutral',
  lookAtTarget,
  reachTarget,
  strokeColor = '#FFFFFF',
  clothingColor = '#F3C766',
  hasPhone = false,
  hasBags = false,
  hasApron = false,
  style,
}) => {
  const isFlipped = facing === 'left';

  // 1. Calcula a locomoção biomecânica com pernas longas e postura ereta
  const gait: GaitFrameState = computeGaitState(x, previousX, 10, facing);

  // 2. Ajustes de pose específicos
  let finalLeftHand = gait.leftHand;
  let finalRightHand = gait.rightHand;
  let finalLeftElbow = gait.leftElbow;
  let finalRightElbow = gait.rightElbow;

  // Ombros posicionados logo abaixo do pescoço
  const shoulderOrigin: Vector2D = { x: 0, y: gait.pelvisY - 48 };
  const leftShoulder: Vector2D = { x: shoulderOrigin.x - 11, y: shoulderOrigin.y };
  const rightShoulder: Vector2D = { x: shoulderOrigin.x + 11, y: shoulderOrigin.y };

  if (poseMode === 'using_phone' || hasPhone) {
    // Mão direita segurando o celular perto do peito/olhos
    const phoneTarget: Vector2D = { x: 14, y: shoulderOrigin.y + 16 };
    const phoneArmIK = solveTwoBoneIK(rightShoulder, phoneTarget, 28, 26, true);
    finalRightHand = phoneArmIK.effector;
    finalRightElbow = phoneArmIK.joint;
  } else if (poseMode === 'waving') {
    // Mão direita acenando no alto
    const waveTarget: Vector2D = { x: 20, y: shoulderOrigin.y - 32 };
    const waveIK = solveTwoBoneIK(rightShoulder, waveTarget, 28, 26, false);
    finalRightHand = waveIK.effector;
    finalRightElbow = waveIK.joint;
  } else if (reachTarget) {
    // Mão direita alcança o alvo desejado (ex: maçaneta)
    const localTarget: Vector2D = {
      x: isFlipped ? -reachTarget.x : reachTarget.x,
      y: reachTarget.y,
    };
    const reachIK = solveTwoBoneIK(rightShoulder, localTarget, 32, 30, false);
    finalRightHand = reachIK.effector;
    finalRightElbow = reachIK.joint;
  }

  // 3. Olhar e Expressão Facial
  let pupilOffsetX = 0;
  let pupilOffsetY = 0;
  if (lookAtTarget) {
    const dx = lookAtTarget.x - x;
    const dy = lookAtTarget.y - y;
    const dist = Math.hypot(dx, dy) || 1;
    pupilOffsetX = Math.max(-4, Math.min(4, (dx / dist) * 4));
    pupilOffsetY = Math.max(-3, Math.min(3, (dy / dist) * 3));
  } else if (hasPhone || poseMode === 'using_phone') {
    // Olhando para baixo para a tela do celular
    pupilOffsetX = 3;
    pupilOffsetY = 3;
  }

  // Coordenadas da cabeça
  const headCenter: Vector2D = {
    x: gait.headTiltDeg * 0.5,
    y: gait.headY,
  };

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -100%) scale(${scale}) ${isFlipped ? 'scaleX(-1)' : ''}`,
        transformOrigin: 'bottom center',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <svg
        width="160"
        height="190"
        viewBox="-80 -85 160 190"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <filter id="boneGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="rgba(0,0,0,0.6)" />
          </filter>
        </defs>

        {/* ================================================================= */}
        {/* MEMBRO INFERIOR ESQUERDO (Perna de Trás)                          */}
        {/* ================================================================= */}
        <g opacity={0.85}>
          {/* Coxa Esquerda */}
          <line
            x1={gait.leftHip.x}
            y1={gait.leftHip.y}
            x2={gait.leftKnee.x}
            y2={gait.leftKnee.y}
            stroke={strokeColor}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* Joelho Esquerdo */}
          <circle cx={gait.leftKnee.x} cy={gait.leftKnee.y} r="3.5" fill={strokeColor} />
          {/* Canela Esquerda */}
          <line
            x1={gait.leftKnee.x}
            y1={gait.leftKnee.y}
            x2={gait.leftFoot.x}
            y2={gait.leftFoot.y}
            stroke={strokeColor}
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Pé Esquerdo com roll angular */}
          <line
            x1={gait.leftFoot.x - 3}
            y1={gait.leftFoot.y}
            x2={gait.leftFoot.x + 12}
            y2={gait.leftFoot.y}
            stroke={strokeColor}
            strokeWidth="6"
            strokeLinecap="round"
            transform={`rotate(${gait.leftFoot.angleDeg}, ${gait.leftFoot.x}, ${gait.leftFoot.y})`}
          />
        </g>

        {/* ================================================================= */}
        {/* MEMBRO SUPERIOR ESQUERDO (Braço de Trás)                          */}
        {/* ================================================================= */}
        <g opacity={0.75}>
          <line
            x1={leftShoulder.x}
            y1={leftShoulder.y}
            x2={finalLeftElbow.x}
            y2={finalLeftElbow.y}
            stroke={strokeColor}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <line
            x1={finalLeftElbow.x}
            y1={finalLeftElbow.y}
            x2={finalLeftHand.x}
            y2={finalLeftHand.y}
            stroke={strokeColor}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx={finalLeftHand.x} cy={finalLeftHand.y} r="3.5" fill={strokeColor} />
        </g>

        {/* ================================================================= */}
        {/* TRONCO ARTICULADO & COLUNA (Palito Central Contínuo)               */}
        {/* ================================================================= */}
        {/* Coluna Central conectando a Pelve diretamente à base da Cabeça */}
        <line
          x1={0}
          y1={gait.pelvisY}
          x2={headCenter.x}
          y2={headCenter.y + 16}
          stroke={strokeColor}
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Clavícula / Ombro a Ombro (Linha Horizontal que sustenta os braços) */}
        <line
          x1={leftShoulder.x}
          y1={leftShoulder.y}
          x2={rightShoulder.x}
          y2={rightShoulder.y}
          stroke={strokeColor}
          strokeWidth="5.5"
          strokeLinecap="round"
        />

        {/* Pelve / Bacia (Linha Horizontal que sustenta as pernas) */}
        <line
          x1={gait.leftHip.x}
          y1={gait.leftHip.y}
          x2={gait.rightHip.x}
          y2={gait.rightHip.y}
          stroke={strokeColor}
          strokeWidth="6.5"
          strokeLinecap="round"
        />

        {/* Avental de Lojista (se ativo) */}
        {hasApron && (
          <path
            d={`M -12 ${shoulderOrigin.y + 12} L 12 ${shoulderOrigin.y + 12} L 16 ${gait.pelvisY + 18} L -16 ${gait.pelvisY + 18} Z`}
            fill={clothingColor}
            opacity={0.9}
            stroke="#000000"
            strokeWidth="2"
          />
        )}

        {/* ================================================================= */}
        {/* MEMBRO INFERIOR DIREITO (Perna da Frente)                         */}
        {/* ================================================================= */}
        <g>
          {/* Coxa Direita */}
          <line
            x1={gait.rightHip.x}
            y1={gait.rightHip.y}
            x2={gait.rightKnee.x}
            y2={gait.rightKnee.y}
            stroke={strokeColor}
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Joelho Direito */}
          <circle cx={gait.rightKnee.x} cy={gait.rightKnee.y} r="4" fill={strokeColor} />
          {/* Canela Direita */}
          <line
            x1={gait.rightKnee.x}
            y1={gait.rightKnee.y}
            x2={gait.rightFoot.x}
            y2={gait.rightFoot.y}
            stroke={strokeColor}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* Pé Direito com rotação do tornozelo */}
          <line
            x1={gait.rightFoot.x - 3}
            y1={gait.rightFoot.y}
            x2={gait.rightFoot.x + 14}
            y2={gait.rightFoot.y}
            stroke={strokeColor}
            strokeWidth="6.5"
            strokeLinecap="round"
            transform={`rotate(${gait.rightFoot.angleDeg}, ${gait.rightFoot.x}, ${gait.rightFoot.y})`}
          />
        </g>

        {/* ================================================================= */}
        {/* MEMBRO SUPERIOR DIREITO (Braço da Frente)                         */}
        {/* ================================================================= */}
        <g>
          <line
            x1={rightShoulder.x}
            y1={rightShoulder.y}
            x2={finalRightElbow.x}
            y2={finalRightElbow.y}
            stroke={strokeColor}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx={finalRightElbow.x} cy={finalRightElbow.y} r="3.5" fill={strokeColor} />
          <line
            x1={finalRightElbow.x}
            y1={finalRightElbow.y}
            x2={finalRightHand.x}
            y2={finalRightHand.y}
            stroke={strokeColor}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* Mão Direita */}
          <circle cx={finalRightHand.x} cy={finalRightHand.y} r="4" fill={strokeColor} />

          {/* Smartphone ilustrado brilhando na mão */}
          {(hasPhone || poseMode === 'using_phone') && (
            <g transform={`translate(${finalRightHand.x + 2}, ${finalRightHand.y - 8}) rotate(15)`}>
              <rect
                x="0"
                y="0"
                width="10"
                height="18"
                rx="2"
                fill="#0F172A"
                stroke="#38BDF8"
                strokeWidth="1.5"
              />
              <rect x="2" y="3" width="6" height="12" rx="1" fill="#38BDF8" opacity={0.85} />
            </g>
          )}

          {/* Sacolas de compras com oscilação física */}
          {hasBags && (
            <g transform={`translate(${finalRightHand.x}, ${finalRightHand.y + 4})`}>
              <path
                d="M -3 0 C -3 -6, 3 -6, 3 0"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <rect
                x="-8"
                y="0"
                width="16"
                height="22"
                rx="3"
                fill="#10B981"
                stroke="#047857"
                strokeWidth="1.5"
              />
            </g>
          )}
        </g>

        {/* ================================================================= */}
        {/* CABEÇA & EXPRESSÃO FACIAL                                         */}
        {/* ================================================================= */}
        <g transform={`translate(${headCenter.x}, ${headCenter.y}) rotate(${gait.headTiltDeg})`}>
          {/* Crânio com contorno limpo */}
          <circle
            cx="0"
            cy="0"
            r="17"
            fill="#090D15"
            stroke={strokeColor}
            strokeWidth="4.5"
          />

          {/* Olhos e Pupilas com tracking dinâmico */}
          <g transform={`translate(${pupilOffsetX}, ${pupilOffsetY})`}>
            {/* Olho Esquerdo */}
            <circle cx="-5" cy="-2" r="3" fill="#FFFFFF" />
            <circle cx="-4.5" cy="-2" r="1.5" fill="#000000" />
            {/* Olho Direito */}
            <circle cx="5" cy="-2" r="3" fill="#FFFFFF" />
            <circle cx="5.5" cy="-2" r="1.5" fill="#000000" />
          </g>

          {/* Sobrancelhas por humor */}
          {mood === 'surprised' && (
            <g stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round">
              <line x1="-8" y1="-8" x2="-2" y2="-8" />
              <line x1="2" y1="-8" x2="8" y2="-8" />
            </g>
          )}
          {mood === 'happy' && (
            <g stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round">
              <path d="M -8 -6 Q -5 -9 -2 -6" fill="none" />
              <path d="M 2 -6 Q 5 -9 8 -6" fill="none" />
            </g>
          )}

          {/* Boca por humor */}
          {mood === 'happy' && (
            <path d="M -6 5 Q 0 11 6 5" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          )}
          {mood === 'surprised' && (
            <ellipse cx="0" cy="6" rx="3.5" ry="5" fill="#FFFFFF" />
          )}
          {mood === 'sad' && (
            <path d="M -5 8 Q 0 4 5 8" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          )}
          {(mood === 'neutral' || mood === 'focused' || mood === 'curious') && (
            <line x1="-4" y1="6" x2="4" y2="6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          )}
        </g>
      </svg>
    </div>
  );
};
