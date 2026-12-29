/**
 * CartoonShield3D.tsx — Escudo Tridimensional Estilizado Cartoon
 * MotionStudio AI — Módulo de Elementos de Proteção
 *
 * Escudo cartoon com profundidade, camadas de gradiente esmeralda e ciano,
 * brilho especular, emblema central de segurança e efeito de deflexão contra ataques.
 */

import React from 'react';
import { interpolate, spring } from 'remotion';

interface CartoonShield3DProps {
  frame: number;
  fps?: number;
  scale?: number;
  isDeflecting?: boolean;
  glowColor?: string;
  style?: React.CSSProperties;
}

export const CartoonShield3D: React.FC<CartoonShield3DProps> = ({
  frame,
  fps = 60,
  scale = 1,
  isDeflecting = false,
  glowColor = '#10B981',
  style,
}) => {
  // 1. Entrada elástica (Squash and stretch na entrada)
  const entrySpring = spring({
    frame,
    fps,
    config: { damping: 10, mass: 0.8, stiffness: 100 },
  });

  // 2. Pulsação suave (breathing idle)
  const pulse = Math.sin((frame * Math.PI * 2) / 90) * 0.03;
  const currentScale = scale * entrySpring * (1 + pulse);

  // 3. Efeito de deflexão com choque elástico e anéis de energia
  const deflectPhase = isDeflecting ? Math.sin(frame * 0.8) * 8 : 0;
  const shockwaveScale = isDeflecting ? ((frame * 3) % 40) / 20 + 1 : 0;
  const shockwaveOpacity = isDeflecting ? Math.max(0, 1 - ((frame * 3) % 40) / 40) : 0;

  return (
    <div
      style={{
        position: 'relative',
        width: 380,
        height: 440,
        transform: `scale(${currentScale}) translate(${deflectPhase}px, 0)`,
        transformOrigin: 'center center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      <svg
        viewBox="0 0 380 440"
        width="100%"
        height="100%"
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* Gradiente do Escudo */}
          <linearGradient id="shieldBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="50%" stopColor="#059669" />
            <stop offset="100%" stopColor="#064E3B" />
          </linearGradient>

          {/* Gradiente da Borda Chanfrada 3D */}
          <linearGradient id="shieldRim" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A7F3D0" />
            <stop offset="40%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>

          {/* Brilho Especular Superior */}
          <linearGradient id="shieldGloss" x1="0%" y1="0%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.75" />
            <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.0" />
          </linearGradient>

          {/* Brilho de Néon Externo */}
          <filter id="shieldGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="14" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Onda de choque de deflexão */}
        {isDeflecting && shockwaveScale > 1 && (
          <path
            d="M 190 20 Q 340 30 330 180 C 320 290, 240 370, 190 410 C 140 370, 60 290, 50 180 Q 40 30 190 20 Z"
            fill="none"
            stroke="#6EE7B7"
            strokeWidth="8"
            opacity={shockwaveOpacity}
            transform={`scale(${shockwaveScale}) translate(${190 * (1 - shockwaveScale)}, ${215 * (1 - shockwaveScale)})`}
          />
        )}

        {/* Aura de Neon */}
        <path
          d="M 190 30 Q 330 40 320 180 C 310 280, 230 360, 190 400 C 150 360, 70 280, 60 180 Q 50 40 190 30 Z"
          fill={glowColor}
          opacity="0.35"
          filter="url(#shieldGlow)"
        />

        {/* Corpo Principal do Escudo 3D */}
        <g filter="url(#shieldGlow)">
          {/* Borda Exterior Sólida com chanfro */}
          <path
            d="M 190 25 Q 340 35 330 185 C 320 295, 235 375, 190 415 C 145 375, 60 295, 50 185 Q 40 35 190 25 Z"
            fill="url(#shieldRim)"
            stroke="#064E3B"
            strokeWidth="6"
          />

          {/* Face Interna do Escudo */}
          <path
            d="M 190 45 Q 315 55 305 180 C 295 270, 225 345, 190 385 C 155 345, 85 270, 75 180 Q 65 55 190 45 Z"
            fill="url(#shieldBg)"
            stroke="#047857"
            strokeWidth="3"
          />

          {/* Brilho Especular Curvo (Gloss Cartoon) */}
          <path
            d="M 190 55 Q 295 65 285 160 C 240 110, 170 80, 105 110 Q 95 65 190 55 Z"
            fill="url(#shieldGloss)"
          />

          {/* Detalhe de linhas cibernéticas digitais */}
          <path
            d="M 190 70 L 190 360 M 110 170 L 270 170"
            stroke="#A7F3D0"
            strokeWidth="3.5"
            strokeDasharray="10 8"
            opacity="0.6"
          />

          {/* Emblema Central: Cadeado & Checkmark Cartoon */}
          <g transform="translate(190, 205)">
            {/* Base circular do brasão */}
            <circle cx="0" cy="0" r="54" fill="#064E3B" stroke="#A7F3D0" strokeWidth="4.5" />
            <circle cx="0" cy="0" r="44" fill="#059669" />

            {/* Ícone de Cadeado Fechado com Checkmark */}
            {/* Haste do cadeado */}
            <path
              d="M -16 -10 L -16 -24 C -16 -34, 16 -34, 16 -24 L 16 -10"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Corpo do cadeado */}
            <rect x="-24" y="-10" width="48" height="38" rx="8" fill="#FACC15" stroke="#78350F" strokeWidth="3.5" />
            {/* Fechadura */}
            <circle cx="0" cy="5" r="5" fill="#78350F" />
            <polygon points="-3,5 3,5 2,16 -2,16" fill="#78350F" />
          </g>

          {/* Estrelinhas / Partículas Cartoon ao redor */}
          <g fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5">
            <path
              d="M 45 70 Q 55 70 55 60 Q 55 70 65 70 Q 55 70 55 80 Q 55 70 45 70 Z"
              transform={`scale(${0.8 + Math.sin(frame * 0.1) * 0.2}) translate(${Math.sin(frame * 0.1) * 5}, 0)`}
            />
            <path
              d="M 315 120 Q 325 120 325 110 Q 325 120 335 120 Q 325 120 325 130 Q 325 120 315 120 Z"
              transform={`scale(${0.8 + Math.cos(frame * 0.1) * 0.2}) translate(0, ${Math.cos(frame * 0.1) * 5})`}
            />
          </g>
        </g>
      </svg>
    </div>
  );
};

