import React from 'react';

export type CharacterPose =
  | 'idle'
  | 'walking'
  | 'waiting_counter'
  | 'using_phone'
  | 'opening_door'
  | 'surprised_happy'
  | 'waving'
  | 'holding_bags'
  | 'barber'
  | 'waiter';

export type CharacterMood = 'sad' | 'bored' | 'neutral' | 'curious' | 'surprised' | 'happy';

export interface AnimatedStickFigureProps {
  x?: number;
  y?: number;
  scale?: number;
  facing?: 'left' | 'right';
  pose?: CharacterPose;
  mood?: CharacterMood;
  walkProgress?: number; // 0 to 1 loop, or continuous frame counter
  color?: string;
  clothingColor?: string;
  accessory?: 'none' | 'apron' | 'phone' | 'shopping_bags' | 'barber_scissors' | 'waiter_tray';
  style?: React.CSSProperties;
}

export const AnimatedStickFigure: React.FC<AnimatedStickFigureProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  facing = 'right',
  pose = 'idle',
  mood = 'neutral',
  walkProgress = 0,
  color = '#FFFFFF',
  clothingColor = '#D4AF37',
  accessory = 'none',
  style,
}) => {
  // Configurações do esqueleto (proporções cartoon modernas e postura ereta)
  const headRadius = 18;
  const neckY = 38;
  const torsoLength = 52;
  const hipY = neckY + torsoLength; // 90
  const thighLength = 40;
  const calfLength = 40;
  const upperArmLength = 28;
  const forearmLength = 26;

  // Ciclo de caminhada (senoides de pernas e braços)
  const walkPhase = walkProgress * Math.PI * 2;
  const isWalking = pose === 'walking' || (pose === 'using_phone' && walkProgress > 0) || (pose === 'holding_bags' && walkProgress > 0);

  // Bobbing vertical sutil do quadril durante caminhada (evita agachamento)
  const bobbing = isWalking ? Math.abs(Math.sin(walkPhase * 2)) * 2.0 : Math.sin(walkProgress * 2) * 1.0;
  const currentHipY = hipY - bobbing;
  const currentNeckY = neckY - bobbing * 0.7;

  // Inclinação sutil do tronco (postura reta e ereta)
  const torsoLean = isWalking ? 2 : 0;

  // =========================================================================
  // CÁLCULO CINEMÁTICO DAS PERNAS (Articulações Quadril -> Joelho -> Tornozelo)
  // =========================================================================
  let leftThighAngle = 0;
  let leftKneeAngle = 5;
  let rightThighAngle = 0;
  let rightKneeAngle = 5;

  if (isWalking) {
    // Perna esquerda (passada anatômica ereta)
    leftThighAngle = Math.sin(walkPhase) * 22;
    // Joelho flexiona sempre para frente
    const leftSwing = Math.sin(walkPhase - Math.PI / 4);
    leftKneeAngle = leftSwing < 0 ? Math.abs(leftSwing) * 35 + 5 : 5;

    // Perna direita (oposta: defasagem de 180 graus / PI)
    rightThighAngle = Math.sin(walkPhase + Math.PI) * 22;
    const rightSwing = Math.sin(walkPhase + Math.PI - Math.PI / 4);
    rightKneeAngle = rightSwing < 0 ? Math.abs(rightSwing) * 35 + 5 : 5;
  } else if (pose === 'waiting_counter') {
    leftThighAngle = 4;
    rightThighAngle = -6;
    rightKneeAngle = 10;
  } else if (pose === 'surprised_happy') {
    leftThighAngle = -8;
    leftKneeAngle = 12;
    rightThighAngle = 8;
    rightKneeAngle = 12;
  }

  // Função auxiliar para calcular coordenadas de membro de 2 segmentos com joelhos para frente
  const getLegCoords = (originX: number, originY: number, thighDeg: number, kneeBendDeg: number) => {
    const tRad = (thighDeg * Math.PI) / 180;
    const kneeX = originX + Math.sin(tRad) * thighLength;
    const kneeY = originY + Math.cos(tRad) * thighLength;

    const calfRad = ((thighDeg - kneeBendDeg) * Math.PI) / 180;
    const footX = kneeX + Math.sin(calfRad) * calfLength;
    const footY = kneeY + Math.cos(calfRad) * calfLength;

    return { kneeX, kneeY, footX, footY };
  };

  const leftLeg = getLegCoords(-8, currentHipY, leftThighAngle, leftKneeAngle);
  const rightLeg = getLegCoords(8, currentHipY, rightThighAngle, rightKneeAngle);

  // =========================================================================
  // CÁLCULO CINEMÁTICO DOS BRAÇOS (Articulações Ombro -> Cotovelo -> Mão)
  // =========================================================================
  const shoulderX = 0;
  const shoulderY = currentNeckY + 8;

  let leftArmUpperDeg = 0;
  let leftArmForeDeg = 10;
  let rightArmUpperDeg = 0;
  let rightArmForeDeg = 10;

  if (pose === 'walking') {
    // Braços balançam em contra-balanço às pernas
    leftArmUpperDeg = -Math.sin(walkPhase) * 28;
    leftArmForeDeg = Math.max(-leftArmUpperDeg * 0.5, 8);
    rightArmUpperDeg = Math.sin(walkPhase) * 28;
    rightArmForeDeg = Math.max(rightArmUpperDeg * 0.5, 8);
  } else if (pose === 'using_phone') {
    // Braço direito erguido segurando celular na altura do peito/olhos
    rightArmUpperDeg = 75;
    rightArmForeDeg = 85;
    leftArmUpperDeg = -Math.sin(walkPhase) * 15;
  } else if (pose === 'waiting_counter') {
    // Apoiado no balcão: cotovelo no balcão, mão segurando o queixo
    rightArmUpperDeg = 70;
    rightArmForeDeg = 95;
    leftArmUpperDeg = -25;
    leftArmForeDeg = 30;
  } else if (pose === 'opening_door') {
    // Braço direito estendido para frente alcançando a maçaneta
    rightArmUpperDeg = 80;
    rightArmForeDeg = 20;
    leftArmUpperDeg = -20;
  } else if (pose === 'surprised_happy' || pose === 'waving') {
    // Braços erguidos em comemoração ou acenando
    rightArmUpperDeg = 135 + Math.sin(walkPhase * 3) * 20;
    rightArmForeDeg = 45;
    leftArmUpperDeg = 125;
    leftArmForeDeg = 35;
  } else if (pose === 'holding_bags') {
    // Braços levemente afastados segurando sacolas pesadas
    leftArmUpperDeg = -15;
    leftArmForeDeg = 10;
    rightArmUpperDeg = 15;
    rightArmForeDeg = 10;
  } else if (pose === 'barber') {
    // Braços em ação com tesoura e pente
    rightArmUpperDeg = 85 + Math.sin(walkPhase * 4) * 15;
    rightArmForeDeg = 60;
    leftArmUpperDeg = 65;
    leftArmForeDeg = 50;
  } else if (pose === 'waiter') {
    // Braço esquerdo segurando bandeja erguida
    leftArmUpperDeg = 90;
    leftArmForeDeg = 90;
    rightArmUpperDeg = -15;
  }

  const getArmCoords = (originX: number, originY: number, upperDeg: number, foreDeg: number) => {
    const uRad = (upperDeg * Math.PI) / 180;
    const elbowX = originX + Math.sin(uRad) * upperArmLength;
    const elbowY = originY + Math.cos(uRad) * upperArmLength;

    const fRad = ((upperDeg + foreDeg) * Math.PI) / 180;
    const handX = elbowX + Math.sin(fRad) * forearmLength;
    const handY = elbowY + Math.cos(fRad) * forearmLength;

    return { elbowX, elbowY, handX, handY };
  };

  const leftArm = getArmCoords(shoulderX - 4, shoulderY, leftArmUpperDeg, leftArmForeDeg);
  const rightArm = getArmCoords(shoulderX + 4, shoulderY, rightArmUpperDeg, rightArmForeDeg);

  // Posição da Cabeça
  const headCenterX = shoulderX + torsoLean * 0.8;
  const headCenterY = currentNeckY - headRadius - 2;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `scale(${scale}) scaleX(${facing === 'left' ? -1 : 1})`,
        transformOrigin: 'bottom center',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <svg
        width="160"
        height="220"
        viewBox="-80 -10 160 220"
        style={{ overflow: 'visible' }}
      >
        {/* Sombra sutil de contato com o solo */}
        <ellipse
          cx="0"
          cy={hipY + thighLength + calfLength + 4}
          rx={isWalking ? 22 : 26}
          ry={7}
          fill="rgba(0, 0, 0, 0.45)"
          filter="blur(3px)"
        />

        {/* 1. PERNA ESQUERDA (Fundo) */}
        <path
          d={`M -8 ${currentHipY} L ${leftLeg.kneeX} ${leftLeg.kneeY} L ${leftLeg.footX} ${leftLeg.footY}`}
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.8"
        />
        {/* Pé esquerdo */}
        <line
          x1={leftLeg.footX}
          y1={leftLeg.footY}
          x2={leftLeg.footX + 11}
          y2={leftLeg.footY}
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* 2. BRAÇO ESQUERDO (Fundo) */}
        <path
          d={`M ${shoulderX - 4} ${shoulderY} L ${leftArm.elbowX} ${leftArm.elbowY} L ${leftArm.handX} ${leftArm.handY}`}
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.75"
        />

        {/* 3. TRONCO / COLUNA (Palito Central Contínuo) */}
        <line
          x1={shoulderX}
          y1={headCenterY + headRadius}
          x2={shoulderX + torsoLean}
          y2={currentHipY}
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Clavícula / Ombro */}
        <line
          x1={shoulderX - 10}
          y1={currentNeckY}
          x2={shoulderX + 10}
          y2={currentNeckY}
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Pelve / Bacia */}
        <line
          x1={shoulderX + torsoLean - 9}
          y1={currentHipY}
          x2={shoulderX + torsoLean + 9}
          y2={currentHipY}
          stroke={color}
          strokeWidth="6.5"
          strokeLinecap="round"
        />

        {/* ACESSÓRIO: Avental de Lojista / Comerciante */}
        {(accessory === 'apron' || pose === 'waiting_counter') && (
          <path
            d={`
              M ${shoulderX - 10} ${currentNeckY + 12}
              L ${shoulderX + 10} ${currentNeckY + 12}
              L ${shoulderX + 14 + torsoLean} ${currentHipY}
              L ${shoulderX - 14 + torsoLean} ${currentHipY}
              Z
            `}
            fill={clothingColor}
            stroke="#050508"
            strokeWidth="2"
          />
        )}

        {/* 4. PERNA DIREITA (Primeiro Plano) */}
        <path
          d={`M 8 ${currentHipY} L ${rightLeg.kneeX} ${rightLeg.kneeY} L ${rightLeg.footX} ${rightLeg.footY}`}
          stroke={color}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Pé direito */}
        <line
          x1={rightLeg.footX}
          y1={rightLeg.footY}
          x2={rightLeg.footX + 12}
          y2={rightLeg.footY}
          stroke={color}
          strokeWidth="6.5"
          strokeLinecap="round"
        />

        {/* 5. CABEÇA */}
        <circle
          cx={headCenterX}
          cy={headCenterY}
          r={headRadius}
          fill="#0B0E14"
          stroke={color}
          strokeWidth="5"
        />

        {/* ROSTO & EXPRESSÕES */}
        {/* Olhos */}
        {mood === 'sad' || mood === 'bored' ? (
          <>
            <line x1={headCenterX + 3} y1={headCenterY - 4} x2={headCenterX + 9} y2={headCenterY - 2} stroke={color} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx={headCenterX + 6} cy={headCenterY - 1} r="2.2" fill={color} />
          </>
        ) : mood === 'surprised' ? (
          <>
            <circle cx={headCenterX + 5} cy={headCenterY - 4} r="3.2" fill={color} />
            <circle cx={headCenterX + 12} cy={headCenterY - 4} r="3.2" fill={color} />
          </>
        ) : (
          <>
            <circle cx={headCenterX + 5} cy={headCenterY - 3} r="2.5" fill={color} />
            <circle cx={headCenterX + 12} cy={headCenterY - 3} r="2.5" fill={color} />
          </>
        )}

        {/* Boca */}
        {mood === 'sad' || mood === 'bored' ? (
          <path d={`M ${headCenterX + 3} ${headCenterY + 8} Q ${headCenterX + 8} ${headCenterY + 4} ${headCenterX + 13} ${headCenterY + 8}`} stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        ) : mood === 'happy' ? (
          <path d={`M ${headCenterX + 3} ${headCenterY + 5} Q ${headCenterX + 8} ${headCenterY + 11} ${headCenterX + 13} ${headCenterY + 5}`} stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
        ) : mood === 'surprised' ? (
          <ellipse cx={headCenterX + 8} cy={headCenterY + 7} rx="3" ry="4" fill={color} />
        ) : (
          <line x1={headCenterX + 4} y1={headCenterY + 6} x2={headCenterX + 12} y2={headCenterY + 6} stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        )}

        {/* Balão de expressão "!" quando tem ideia */}
        {mood === 'surprised' && (
          <g transform={`translate(${headCenterX + 14}, ${headCenterY - 32})`}>
            <circle cx="10" cy="10" r="14" fill="#F3C766" />
            <text x="7" y="16" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="18" fontWeight="900" fill="#050508">!</text>
          </g>
        )}

        {/* 6. BRAÇO DIREITO (Primeiro Plano) */}
        <path
          d={`M ${shoulderX + 4} ${shoulderY} L ${rightArm.elbowX} ${rightArm.elbowY} L ${rightArm.handX} ${rightArm.handY}`}
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* ACESSÓRIO: Smartphone Luminoso na Mão */}
        {(accessory === 'phone' || pose === 'using_phone') && (
          <g transform={`translate(${rightArm.handX - 5}, ${rightArm.handY - 18}) rotate(-12)`}>
            <rect x="0" y="0" width="16" height="28" rx="4" fill="#050508" stroke="#F3C766" strokeWidth="2" />
            {/* Tela brilhando */}
            <rect x="2" y="3" width="12" height="22" rx="2" fill="#38BDF8" opacity="0.9" />
            {/* Brilho de tela emitindo luz no rosto */}
            <circle cx="8" cy="14" r="24" fill="rgba(56, 189, 248, 0.25)" filter="blur(6px)" />
          </g>
        )}

        {/* ACESSÓRIO: Sacolas de Compras */}
        {accessory === 'shopping_bags' && (
          <>
            <g transform={`translate(${rightArm.handX - 8}, ${rightArm.handY + 2})`}>
              <path d="M 4 0 C 4 -6 12 -6 12 0" stroke="#FFFFFF" strokeWidth="2" fill="none" />
              <rect x="0" y="0" width="18" height="24" rx="3" fill="#F3C766" stroke="#D4AF37" strokeWidth="1.5" />
            </g>
            <g transform={`translate(${leftArm.handX - 8}, ${leftArm.handY + 2})`}>
              <path d="M 4 0 C 4 -6 12 -6 12 0" stroke="#FFFFFF" strokeWidth="2" fill="none" />
              <rect x="0" y="0" width="18" height="24" rx="3" fill="#10B981" stroke="#059669" strokeWidth="1.5" />
            </g>
          </>
        )}

        {/* ACESSÓRIO: Tesoura do Barbeiro */}
        {accessory === 'barber_scissors' && (
          <g transform={`translate(${rightArm.handX}, ${rightArm.handY - 6})`}>
            <line x1="-8" y1="-8" x2="8" y2="8" stroke="#F3C766" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="-8" y1="8" x2="8" y2="-8" stroke="#F3C766" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}

        {/* ACESSÓRIO: Bandeja do Garçom */}
        {accessory === 'waiter_tray' && (
          <g transform={`translate(${leftArm.handX - 16}, ${leftArm.handY - 6})`}>
            <ellipse cx="16" cy="2" rx="20" ry="4" fill="#D4AF37" stroke="#FFFFFF" strokeWidth="1.5" />
            <rect x="12" y="-12" width="8" height="12" rx="2" fill="#FFFFFF" />
          </g>
        )}
      </svg>
    </div>
  );
};
