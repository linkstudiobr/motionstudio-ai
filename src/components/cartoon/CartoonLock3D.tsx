/**
 * CartoonLock3D.tsx — Cadeado Cartoon com Abertura e Fechamento com Física de Mola
 * MotionStudio AI — Módulo de Elementos de Proteção Cartoon
 *
 * Suporta estado aberto (com mola solta em ângulo cômico) e fechado (com impacto squash & stretch).
 */

import React from 'react';
import { spring } from 'remotion';

interface CartoonLock3DProps {
  frame: number;
  fps?: number;
  isOpen?: boolean;
  scale?: number;
  color?: 'gold' | 'emerald' | 'danger';
  style?: React.CSSProperties;
}

export const CartoonLock3D: React.FC<CartoonLock3DProps> = ({
  frame,
  fps = 60,
  isOpen = false,
  scale = 1,
  color = 'gold',
  style,
}) => {
  // 1. Mola de abertura ou fechamento da haste
  const lockSpring = spring({
    frame,
    fps,
    config: { damping: 9, mass: 0.7, stiffness: 140 },
  });

  // Haste sobe e gira se aberto
  const shackleY = isOpen ? -28 : 0;
  const shackleRotate = isOpen ? -24 : 0;

  // 2. Squash and stretch no impacto de fechar
  const squashX = isOpen ? 1 : 1 + Math.sin(frame * 0.4) * 0.05 * Math.exp(-frame * 0.04);
  const squashY = isOpen ? 1 : 1 - Math.sin(frame * 0.4) * 0.05 * Math.exp(-frame * 0.04);

  // Paleta de cores
  const primaryBg = color === 'gold' ? '#F59E0B' : color === 'emerald' ? '#10B981' : '#EF4444';
  const rimColor = color === 'gold' ? '#FDE68A' : color === 'emerald' ? '#A7F3D0' : '#FECACA';
  const darkStroke = color === 'gold' ? '#78350F' : color === 'emerald' ? '#064E3B' : '#7F1D1D';

  return (
    <div
      style={{
        position: 'relative',
        width: 260 * scale,
        height: 320 * scale,
        transform: `scale(${scale * lockSpring}) scale(${squashX}, ${squashY})`,
        transformOrigin: 'bottom center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      <svg
        viewBox="0 0 260 320"
        width="100%"
        height="100%"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <linearGradient id={`shackleGrad_${color}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="35%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          <linearGradient id={`lockBodyGrad_${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={rimColor} />
            <stop offset="30%" stopColor={primaryBg} />
            <stop offset="100%" stopColor={darkStroke} />
          </linearGradient>

          <filter id={`lockShadow_${color}`} x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor={darkStroke} floodOpacity="0.4" />
          </filter>
        </defs>

        {/* ========================================================================= */}
        {/* HASTE METÁLICA CARTOON (SHACKLE) */}
        {/* ========================================================================= */}
        <g
          transform={`translate(65, 120) translate(0, ${shackleY}) rotate(${shackleRotate}) translate(-65, -120)`}
          filter={`url(#lockShadow_${color})`}
        >
          {/* Haste grossa curvada em U invertido */}
          <path
            d="M 75 130 L 75 80 C 75 35, 185 35, 185 80 L 185 130"
            fill="none"
            stroke={`url(#shackleGrad_${color})`}
            strokeWidth="30"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Contorno cartoon preto */}
          <path
            d="M 60 130 L 60 80 C 60 20, 200 20, 200 80 L 200 130"
            fill="none"
            stroke="#1E293B"
            strokeWidth="4"
          />
          {/* Entalhe da trava se aberto */}
          {isOpen && (
            <rect x="172" y="105" width="22" height="10" rx="3" fill="#334155" />
          )}
        </g>

        {/* ========================================================================= */}
        {/* CORPO DO CADEADO CARTOON */}
        {/* ========================================================================= */}
        <g filter={`url(#lockShadow_${color})`}>
          {/* Caixa arredondada do cadeado */}
          <rect
            x="35"
            y="115"
            width="190"
            height="170"
            rx="36"
            fill={`url(#lockBodyGrad_${color})`}
            stroke={darkStroke}
            strokeWidth="8"
          />

          {/* Chanfro / Brilho Especular interno */}
          <path
            d="M 50 135 Q 130 120 210 135"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.65"
          />

          {/* Orifício da Fechadura (Keyhole) estilizado */}
          <circle cx="130" cy="180" r="18" fill="#1E1B4B" stroke="#0F172A" strokeWidth="4" />
          <polygon points="120,180 140,180 137,225 123,225" fill="#1E1B4B" stroke="#0F172A" strokeWidth="4" />
          <circle cx="130" cy="180" r="7" fill={rimColor} opacity="0.4" />
        </g>

        {/* Estrelinhas de Sucesso ao redor (quando fechado) */}
        {!isOpen && (
          <g fill="#FDE047" stroke="#B45309" strokeWidth="1.5">
            <polygon
              points="20,120 25,105 30,120 45,125 30,130 25,145 20,130 5,125"
              transform={`scale(${0.9 + Math.sin(frame * 0.15) * 0.15})`}
            />
            <polygon
              points="235,90 240,75 245,90 260,95 245,100 240,115 235,100 220,95"
              transform={`scale(${0.9 + Math.cos(frame * 0.15) * 0.15})`}
            />
          </g>
        )}
      </svg>
    </div>
  );
};

