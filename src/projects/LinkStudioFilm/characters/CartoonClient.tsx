/**
 * src/projects/LinkStudioFilm/characters/CartoonClient.tsx
 *
 * Personagem Cartoon Completo — O Cliente / Pedestre
 * Anatomia completa e estilizada:
 * - Cabeça, olhos com íris azul, cabelos castanhos claros texturizados
 * - Jaqueta casual mostarda/âmbar com zíper e gola alta
 * - Smartphone nas mãos articuladas (Cena 2 e 3)
 * - Braço estendido segurando e abrindo a maçaneta (Cena 3)
 * - Calça chino azul marinho e tênis esportivo urbano
 * - Walk cycle biomecânico com movimentação completa de pernas e braços
 */

import React from 'react';

export type ClientAction = 'walking_phone' | 'stopping_searching' | 'tapping_screen' | 'walking_to_door' | 'opening_door' | 'sitting_haircut';

export interface CartoonClientProps {
  frame: number;
  action?: ClientAction;
  scale?: number;
  x?: number;
  y?: number;
  facing?: 'left' | 'right';
  style?: React.CSSProperties;
}

export const CartoonClient: React.FC<CartoonClientProps> = ({
  frame,
  action = 'walking_phone',
  scale = 1,
  x = 0,
  y = 0,
  facing = 'right',
  style,
}) => {
  const isFlipped = facing === 'left';

  // 1. Walk cycle calculando oscilação de pernas e braços
  const isWalking = action === 'walking_phone' || action === 'walking_to_door';
  const walkSpeed = 0.18;
  const walkPhase = isWalking ? frame * walkSpeed : 0;

  // Ângulos das pernas
  const leg1Angle = isWalking ? Math.sin(walkPhase) * 28 : 0;
  const leg2Angle = isWalking ? Math.sin(walkPhase + Math.PI) * 28 : 0;
  const knee1Angle = isWalking ? Math.max(0, Math.sin(walkPhase - 0.4)) * 35 : 0;
  const knee2Angle = isWalking ? Math.max(0, Math.sin(walkPhase + Math.PI - 0.4)) * 35 : 0;

  // Bounce do corpo ao caminhar
  const bodyBounce = isWalking ? Math.abs(Math.sin(walkPhase * 2)) * 6 : Math.sin(frame * 0.08) * 2;
  const blink = (frame % 140 > 135) ? 0.1 : 1.0;

  // 2. Movimento dos braços e celular
  let rightArmRot = -25;
  let rightForearmRot = -75;
  let leftArmRot = 20;
  let leftForearmRot = -40;
  let headTilt = 12; // Olhando para baixo para o celular por padrão

  if (action === 'walking_phone' || action === 'stopping_searching') {
    // Segura o celular na altura do peito com as duas mãos
    headTilt = 14;
    rightArmRot = -30;
    rightForearmRot = -85;
    leftArmRot = -20;
    leftForearmRot = -90;
  } else if (action === 'tapping_screen') {
    // Dedo indicador direito toca na tela
    headTilt = 10;
    rightArmRot = -35 + Math.sin(frame * 0.3) * 6;
    rightForearmRot = -80;
  } else if (action === 'walking_to_door') {
    // Levanta a cabeça olhando para a barbearia
    headTilt = -4;
    rightArmRot = Math.sin(walkPhase + Math.PI) * 20;
    rightForearmRot = 15;
    leftArmRot = Math.sin(walkPhase) * 20;
    leftForearmRot = 15;
  } else if (action === 'opening_door') {
    // Braço direito estendido segurando a maçaneta
    headTilt = 0;
    rightArmRot = -60;
    rightForearmRot = -20;
    leftArmRot = 10;
    leftForearmRot = 10;
  }

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        transform: `translate(${x}px, ${y}px) scale(${scale}) ${isFlipped ? 'scaleX(-1)' : ''}`,
        transformOrigin: 'top left',
        width: '180px',
        height: '400px',
        pointerEvents: 'none',
        zIndex: 20,
        ...style,
      }}
    >
      <svg width="180" height="400" viewBox="0 0 180 400" style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="clientSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCD5B5" />
            <stop offset="100%" stopColor="#E6B894" />
          </linearGradient>
          <linearGradient id="clientHair" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5D4037" />
            <stop offset="100%" stopColor="#3E2723" />
          </linearGradient>
          <linearGradient id="jacketYellow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="70%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
          <linearGradient id="clientPants" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="sneakerWhite" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
        </defs>

        {/* ================= PERNAS E TÊNIS ================= */}
        {/* Perna Esquerda (Fundo) */}
        <g transform={`translate(80, 240) rotate(${leg2Angle})`}>
          <path d="M 0 0 L -2 55" fill="none" stroke="url(#clientPants)" strokeWidth="22" strokeLinecap="round" />
          <g transform={`translate(-2, 55) rotate(${knee2Angle})`}>
            <path d="M 0 0 L 0 60" fill="none" stroke="url(#clientPants)" strokeWidth="18" strokeLinecap="round" />
            {/* Tênis Esquerdo */}
            <g transform="translate(0, 60)">
              <path d="M -10 0 C -10 0 -6 18 16 18 C 26 18 24 0 10 0 Z" fill="url(#sneakerWhite)" stroke="#94A3B8" strokeWidth="1.5" />
              <rect x="-8" y="14" width="30" height="4" rx="2" fill="#3B82F6" />
            </g>
          </g>
        </g>

        {/* Perna Direita (Frente) */}
        <g transform={`translate(100, 240) rotate(${leg1Angle})`}>
          <path d="M 0 0 L 2 55" fill="none" stroke="url(#clientPants)" strokeWidth="22" strokeLinecap="round" />
          <g transform={`translate(2, 55) rotate(${knee1Angle})`}>
            <path d="M 0 0 L 0 60" fill="none" stroke="url(#clientPants)" strokeWidth="18" strokeLinecap="round" />
            {/* Tênis Direito */}
            <g transform="translate(0, 60)">
              <path d="M -10 0 C -10 0 -6 18 16 18 C 26 18 24 0 10 0 Z" fill="url(#sneakerWhite)" stroke="#94A3B8" strokeWidth="1.5" />
              <rect x="-8" y="14" width="30" height="4" rx="2" fill="#3B82F6" />
            </g>
          </g>
        </g>

        {/* ================= TRONCO E JAQUETA ================= */}
        <g id="clientTorso" transform={`translate(0, ${-bodyBounce})`}>
          {/* Tronco com Jaqueta Amarela/Âmbar */}
          <path
            d="M 68 140 C 68 132 112 132 112 140 L 118 245 C 118 250 62 250 62 245 Z"
            fill="url(#jacketYellow)"
            stroke="#92400E"
            strokeWidth="2"
          />

          {/* Camiseta Branca por baixo visível na gola */}
          <path d="M 82 140 L 98 140 L 90 155 Z" fill="#FFFFFF" />

          {/* Zíper e Linhas da Jaqueta */}
          <line x1="90" y1="155" x2="90" y2="245" stroke="#78350F" strokeWidth="2.5" />
          {/* Bolsos da Jaqueta */}
          <line x1="68" y1="205" x2="80" y2="215" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
          <line x1="112" y1="205" x2="100" y2="215" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />

          {/* ================= BRAÇO ESQUERDO (FUNDO) ================= */}
          <g transform={`translate(68, 145) rotate(${leftArmRot})`}>
            <path d="M 0 0 L -8 40" fill="none" stroke="#B45309" strokeWidth="16" strokeLinecap="round" />
            <path d="M 0 0 L -8 40" fill="none" stroke="url(#jacketYellow)" strokeWidth="14" strokeLinecap="round" />
            <g transform={`translate(-8, 40) rotate(${leftForearmRot})`}>
              <path d="M 0 0 L -2 35" fill="none" stroke="#D97706" strokeWidth="14" strokeLinecap="round" />
              <path d="M 0 0 L -2 35" fill="none" stroke="url(#jacketYellow)" strokeWidth="12" strokeLinecap="round" />
              <circle cx="-2" cy="40" r="7.5" fill="#E6B894" />
              <circle cx="-2" cy="40" r="7" fill="url(#clientSkin)" />
            </g>
          </g>

          {/* ================= BRAÇO DIREITO (FRENTE) COM CELULAR ================= */}
          <g transform={`translate(112, 145) rotate(${rightArmRot})`}>
            <path d="M 0 0 L 8 40" fill="none" stroke="#B45309" strokeWidth="16" strokeLinecap="round" />
            <path d="M 0 0 L 8 40" fill="none" stroke="url(#jacketYellow)" strokeWidth="14" strokeLinecap="round" />
            <g transform={`translate(8, 40) rotate(${rightForearmRot})`}>
              <path d="M 0 0 L 2 35" fill="none" stroke="#D97706" strokeWidth="14" strokeLinecap="round" />
              <path d="M 0 0 L 2 35" fill="none" stroke="url(#jacketYellow)" strokeWidth="12" strokeLinecap="round" />
              {/* Mão Direita com Dedos Articulados */}
              <circle cx="2" cy="40" r="7.5" fill="#E6B894" />
              <circle cx="2" cy="40" r="7" fill="url(#clientSkin)" />

              {/* Smartphone Real Segurado na Mão */}
              {(action === 'walking_phone' || action === 'stopping_searching' || action === 'tapping_screen') && (
                <g transform="translate(-10, 25) rotate(-20)">
                  {/* Corpo do Celular */}
                  <rect x="0" y="0" width="22" height="40" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
                  {/* Tela Iluminada */}
                  <rect x="2" y="3" width="18" height="34" rx="2" fill="#1E293B" />
                  {/* Linhas de interface da tela */}
                  <rect x="4" y="6" width="14" height="4" rx="1" fill="#38BDF8" />
                  <rect x="4" y="13" width="10" height="3" rx="1" fill="#F59E0B" />
                  <rect x="4" y="19" width="14" height="12" rx="2" fill="rgba(56, 189, 248, 0.3)" />
                </g>
              )}
            </g>
          </g>

          {/* ================= CABEÇA E ROSTO ================= */}
          <g transform={`translate(0, 0) rotate(${headTilt}, 90, 125)`}>
            {/* Pescoço */}
            <rect x="83" y="125" width="14" height="18" rx="4" fill="url(#clientSkin)" />

            {/* Orelhas */}
            <circle cx="66" cy="98" r="7" fill="url(#clientSkin)" />
            <circle cx="114" cy="98" r="7" fill="url(#clientSkin)" />

            {/* Rosto / Queixo */}
            <path
              d="M 68 92 C 68 65 112 65 112 92 C 112 122 104 132 90 132 C 76 132 68 122 68 92 Z"
              fill="url(#clientSkin)"
              stroke="#D4A373"
              strokeWidth="1.5"
            />

            {/* Olhos Expressivos */}
            <g transform={`scale(1, ${blink})`} style={{ transformOrigin: '90px 94px' }}>
              <ellipse cx="80" cy="94" rx="4.5" ry="5.5" fill="#FFFFFF" />
              <circle cx="81" cy="94" r="2.8" fill="#1E40AF" />
              <circle cx="82" cy="92.5" r="1" fill="#FFFFFF" />

              <ellipse cx="100" cy="94" rx="4.5" ry="5.5" fill="#FFFFFF" />
              <circle cx="99" cy="94" r="2.8" fill="#1E40AF" />
              <circle cx="100" cy="92.5" r="1" fill="#FFFFFF" />
            </g>

            {/* Sobrancelhas */}
            <path d="M 75 86 Q 80 84 85 86" fill="none" stroke="url(#clientHair)" strokeWidth="3" strokeLinecap="round" />
            <path d="M 95 86 Q 100 84 105 86" fill="none" stroke="url(#clientHair)" strokeWidth="3" strokeLinecap="round" />

            {/* Nariz */}
            <path d="M 90 92 L 88 103 L 93 103" fill="none" stroke="#C68B59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

            {/* Boca */}
            <path
              d={action === 'walking_to_door' || action === 'opening_door' ? 'M 83 112 Q 90 120 97 112' : 'M 84 114 Q 90 112 96 114'}
              fill="none"
              stroke="#6B2D1E"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Cabelo Moderno com Franja */}
            <path
              d="M 66 86 C 64 60 76 45 90 45 C 106 45 116 58 114 86 C 110 74 102 65 90 65 C 78 65 70 74 66 86 Z"
              fill="url(#clientHair)"
            />
            {/* Franja estilosa jogada de lado */}
            <path
              d="M 72 70 Q 88 55 106 72 Q 92 64 78 72 Z"
              fill="#6D4C41"
            />
          </g>
        </g>
      </svg>
    </div>
  );
};

