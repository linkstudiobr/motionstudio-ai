/**
 * CartoonCharacters.tsx — Personagens Animados em Estilo Cartoon 2D/3D
 * MotionStudio AI — Módulo de Animação de Personagens Cartoon
 *
 * Inclui:
 * 1. CartoonUser: Usuário expressivo com olhos grandes, animação de piscar,
 *    movimento de digitação nos teclados, reações faciais (focado, surpreso/em pânico, confiante, sorridente).
 * 2. CartoonHacker: Hacker estilizado com capuz cyber, óculos neon com reflexos animados,
 *    mãos enluvadas, digitação frenética (efeito cômico multi-braços), celebração e frustração cômica.
 */

import React from 'react';
import { interpolate, spring } from 'remotion';

// =========================================================================
// PERSONAGEM USUÁRIO CARTOON
// =========================================================================
export type UserMood = 'typing_calm' | 'shocked' | 'confident_typing' | 'happy' | 'waving';

interface CartoonUserProps {
  frame: number;
  fps?: number;
  mood?: UserMood;
  isTyping?: boolean;
  scale?: number;
  style?: React.CSSProperties;
}

export const CartoonUser: React.FC<CartoonUserProps> = ({
  frame,
  fps = 60,
  mood = 'typing_calm',
  isTyping = false,
  scale = 1,
  style,
}) => {
  // 1. Ciclo de respiração e bounce suave
  const breathCycle = Math.sin((frame * Math.PI * 2) / 75); // ~1.25s por ciclo
  const bodyY = breathCycle * 4;

  // 2. Animação de piscar (pisca a cada 140 frames por 6 frames)
  const blinkCycle = frame % 140;
  const isBlinking = blinkCycle > 134;

  // 3. Digitação cartoon das mãos
  const typingLeftOffset = isTyping ? Math.sin(frame * 0.9) * 8 : 0;
  const typingRightOffset = isTyping ? Math.cos(frame * 0.85) * 8 : 0;

  // 4. Expressões e deformação elástica (squash & stretch)
  let headTilt = breathCycle * 2;
  let pupilOffsetX = 0;
  let pupilOffsetY = 3; // Olhando para a tela
  let mouthShape = 'smile';
  let sweatDropOpacity = 0;
  let eyebrowOffset = 0;

  if (mood === 'shocked') {
    headTilt = Math.sin(frame * 0.8) * 4; // Tremedeira de susto
    eyebrowOffset = -14;
    mouthShape = 'shocked_o';
    pupilOffsetY = -2;
    sweatDropOpacity = Math.min(1, Math.max(0, Math.sin(frame * 0.2) + 0.5));
  } else if (mood === 'confident_typing') {
    headTilt = Math.sin(frame * 0.15) * 3;
    mouthShape = 'determined_smile';
    pupilOffsetY = 2;
  } else if (mood === 'happy') {
    headTilt = 4;
    mouthShape = 'big_smile';
    pupilOffsetX = 3;
    pupilOffsetY = -1;
  }

  return (
    <div
      style={{
        position: 'relative',
        width: 320 * scale,
        height: 380 * scale,
        transformOrigin: 'bottom center',
        ...style,
      }}
    >
      <svg
        viewBox="0 0 320 380"
        width="100%"
        height="100%"
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* Gradientes estilizados para volume cartoon */}
          <linearGradient id="userSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE0B2" />
            <stop offset="100%" stopColor="#F5B971" />
          </linearGradient>

          <linearGradient id="userHair" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4A2810" />
            <stop offset="100%" stopColor="#2D1505" />
          </linearGradient>

          <linearGradient id="userHoodie" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          <filter id="cartoonDropShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#050B1A" floodOpacity="0.35" />
          </filter>
        </defs>

        {/* ========================================================================= */}
        {/* CORPO / MOLETOM CARTOON */}
        {/* ========================================================================= */}
        <g transform={`translate(0, ${bodyY})`} filter="url(#cartoonDropShadow)">
          {/* Ombro e Tronco */}
          <path
            d="M 90 280 Q 80 230 110 210 Q 160 195 210 210 Q 240 230 230 280 L 250 380 L 70 380 Z"
            fill="url(#userHoodie)"
            stroke="#1E3A8A"
            strokeWidth="5"
            strokeLinejoin="round"
          />

          {/* Gola estilizada */}
          <path
            d="M 125 210 Q 160 235 195 210 Q 185 245 160 250 Q 135 245 125 210 Z"
            fill="#60A5FA"
            stroke="#1D4ED8"
            strokeWidth="4"
          />

          {/* Cordões do moletom */}
          <path d="M 145 240 Q 142 270 148 290" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="148" cy="292" r="4" fill="#F87171" />
          <path d="M 175 240 Q 178 270 172 290" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="172" cy="292" r="4" fill="#F87171" />

          {/* Braço Esquerdo (digitando) */}
          <g transform={`translate(0, ${typingLeftOffset})`}>
            <path
              d="M 100 230 Q 75 270 95 320 Q 115 330 135 325"
              fill="none"
              stroke="url(#userHoodie)"
              strokeWidth="28"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Mão Esquerda */}
            <circle cx="138" cy="325" r="14" fill="url(#userSkin)" stroke="#D97706" strokeWidth="3" />
          </g>

          {/* Braço Direito (digitando) */}
          <g transform={`translate(0, ${typingRightOffset})`}>
            <path
              d="M 220 230 Q 245 270 225 320 Q 205 330 185 325"
              fill="none"
              stroke="url(#userHoodie)"
              strokeWidth="28"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Mão Direita */}
            <circle cx="182" cy="325" r="14" fill="url(#userSkin)" stroke="#D97706" strokeWidth="3" />
          </g>
        </g>

        {/* ========================================================================= */}
        {/* CABEÇA E ROSTO CARTOON */}
        {/* ========================================================================= */}
        <g transform={`translate(160, 140) rotate(${headTilt}) translate(-160, -140)`}>
          {/* Pescoço */}
          <rect x="145" y="170" width="30" height="40" fill="url(#userSkin)" stroke="#D97706" strokeWidth="3" rx="8" />

          {/* Orelhas */}
          <circle cx="92" cy="140" r="15" fill="url(#userSkin)" stroke="#D97706" strokeWidth="3" />
          <path d="M 90 135 Q 96 140 90 145" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />

          <circle cx="228" cy="140" r="15" fill="url(#userSkin)" stroke="#D97706" strokeWidth="3" />
          <path d="M 230 135 Q 224 140 230 145" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />

          {/* Formato da Cabeça */}
          <ellipse
            cx="160"
            cy="135"
            rx="68"
            ry="72"
            fill="url(#userSkin)"
            stroke="#B45309"
            strokeWidth="4.5"
            filter="url(#cartoonDropShadow)"
          />

          {/* Cabelo Cartoon */}
          <path
            d="M 94 130 C 90 70, 130 50, 160 52 C 190 50, 230 70, 226 130 C 232 110, 235 85, 215 70 C 195 55, 175 62, 160 62 C 145 62, 125 55, 105 70 C 85 85, 88 110, 94 130 Z"
            fill="url(#userHair)"
            stroke="#1F1206"
            strokeWidth="4"
          />
          {/* Mecha frontal estilizada */}
          <path
            d="M 120 75 Q 150 90 180 75 Q 165 105 130 92 Z"
            fill="url(#userHair)"
          />

          {/* Sobrancelhas */}
          <g transform={`translate(0, ${eyebrowOffset})`}>
            {/* Esquerda */}
            <path
              d={mood === 'shocked' ? "M 118 102 Q 132 88 146 100" : "M 118 98 Q 132 94 146 98"}
              fill="none"
              stroke="#2D1505"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Direita */}
            <path
              d={mood === 'shocked' ? "M 174 100 Q 188 88 202 102" : "M 174 98 Q 188 94 202 98"}
              fill="none"
              stroke="#2D1505"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>

          {/* Olhos Cartoon Grandes */}
          {isBlinking ? (
            // Linha fechada de piscar
            <g stroke="#2D1505" strokeWidth="4.5" strokeLinecap="round">
              <path d="M 120 125 Q 134 132 148 125" fill="none" />
              <path d="M 172 125 Q 186 132 200 125" fill="none" />
            </g>
          ) : (
            // Olhos abertos com pupilas grandes e reflexo branco
            <g>
              {/* Esclerótica (Branco dos olhos) */}
              <ellipse cx="134" cy="122" rx="17" ry={mood === 'shocked' ? 22 : 18} fill="#FFFFFF" stroke="#2D1505" strokeWidth="3.5" />
              <ellipse cx="186" cy="122" rx="17" ry={mood === 'shocked' ? 22 : 18} fill="#FFFFFF" stroke="#2D1505" strokeWidth="3.5" />

              {/* Íris e Pupilas */}
              <g transform={`translate(${pupilOffsetX}, ${pupilOffsetY})`}>
                <circle cx="134" cy="122" r={mood === 'shocked' ? 7 : 11} fill="#1E3A8A" />
                <circle cx="134" cy="122" r={mood === 'shocked' ? 5 : 7} fill="#0F172A" />
                <circle cx="131" cy="119" r="3.5" fill="#FFFFFF" />

                <circle cx="186" cy="122" r={mood === 'shocked' ? 7 : 11} fill="#1E3A8A" />
                <circle cx="186" cy="122" r={mood === 'shocked' ? 5 : 7} fill="#0F172A" />
                <circle cx="183" cy="119" r="3.5" fill="#FFFFFF" />
              </g>
            </g>
          )}

          {/* Nariz cartoon fofo */}
          <path d="M 158 132 Q 164 140 156 144" fill="none" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />

          {/* Boca Cartoon */}
          {mouthShape === 'shocked_o' ? (
            <ellipse cx="160" cy="162" rx="12" ry="16" fill="#450A0A" stroke="#2D1505" strokeWidth="3.5">
              <animate attributeName="ry" values="16;18;16" dur="0.3s" repeatCount="indefinite" />
            </ellipse>
          ) : mouthShape === 'big_smile' ? (
            <path
              d="M 138 152 Q 160 180 182 152 Q 160 158 138 152 Z"
              fill="#991B1B"
              stroke="#2D1505"
              strokeWidth="3.5"
            />
          ) : mouthShape === 'determined_smile' ? (
            <path d="M 142 156 Q 160 166 178 154" fill="none" stroke="#2D1505" strokeWidth="4" strokeLinecap="round" />
          ) : (
            <path d="M 144 154 Q 160 165 176 154" fill="none" stroke="#2D1505" strokeWidth="3.5" strokeLinecap="round" />
          )}

          {/* Bochechas coradas (Blush) */}
          <ellipse cx="116" cy="142" rx="8" ry="5" fill="#F87171" opacity="0.45" />
          <ellipse cx="204" cy="142" rx="8" ry="5" fill="#F87171" opacity="0.45" />

          {/* Gota de Suor Comica (para susto) */}
          {sweatDropOpacity > 0 && (
            <path
              d="M 215 105 C 215 100, 222 95, 222 90 C 222 95, 229 100, 229 105 C 229 109, 226 112, 222 112 C 218 112, 215 109, 215 105 Z"
              fill="#38BDF8"
              stroke="#0284C7"
              strokeWidth="2"
              opacity={sweatDropOpacity}
            />
          )}
        </g>
      </svg>
    </div>
  );
};

// =========================================================================
// PERSONAGEM HACKER CARTOON
// =========================================================================
export type HackerMood = 'blitz_typing' | 'victorious' | 'confused_stalled' | 'frustrated';

interface CartoonHackerProps {
  frame: number;
  fps?: number;
  mood?: HackerMood;
  scale?: number;
  style?: React.CSSProperties;
}

export const CartoonHacker: React.FC<CartoonHackerProps> = ({
  frame,
  fps = 60,
  mood = 'blitz_typing',
  scale = 1,
  style,
}) => {
  // 1. Oscilação rápida e maliciosa do hacker
  const hackShake = mood === 'blitz_typing' ? Math.sin(frame * 1.2) * 5 : 0;
  const franticTypingLeft = Math.sin(frame * 1.8) * 14;
  const franticTypingRight = Math.cos(frame * 1.7) * 14;

  // 2. Reflexos nos óculos neon cibernéticos
  const visorScanY = ((frame * 3) % 40) - 20;

  // 3. Fumaça saindo das orelhas se frustrado
  const isFrustrated = mood === 'frustrated';
  const isConfused = mood === 'confused_stalled';

  return (
    <div
      style={{
        position: 'relative',
        width: 340 * scale,
        height: 400 * scale,
        transformOrigin: 'bottom center',
        ...style,
      }}
    >
      <svg
        viewBox="0 0 340 400"
        width="100%"
        height="100%"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="hackerHoodie" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          <linearGradient id="hackerNeonGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="50%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>

          <linearGradient id="hackerVisor" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#064E3B" />
          </linearGradient>

          <filter id="neonFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Fumaça cômica de raiva */}
        {isFrustrated && (
          <g opacity="0.85">
            <circle cx="80" cy={110 - ((frame * 2) % 30)} r="12" fill="#E2E8F0" opacity="0.6" />
            <circle cx="65" cy={90 - ((frame * 2.5) % 40)} r="16" fill="#CBD5E1" opacity="0.5" />
            <circle cx="260" cy={110 - ((frame * 2) % 30)} r="12" fill="#E2E8F0" opacity="0.6" />
            <circle cx="275" cy={90 - ((frame * 2.5) % 40)} r="16" fill="#CBD5E1" opacity="0.5" />
          </g>
        )}

        {/* Pontos de interrogação se confuso */}
        {isConfused && (
          <g transform={`translate(${Math.sin(frame * 0.2) * 5}, 0)`}>
            <text x="75" y="80" fill="#FACC15" fontSize="42" fontWeight="bold" fontFamily="sans-serif">?</text>
            <text x="245" y="70" fill="#38BDF8" fontSize="48" fontWeight="bold" fontFamily="sans-serif">?</text>
          </g>
        )}

        {/* ========================================================================= */}
        {/* CORPO DO HACKER CARTOON */}
        {/* ========================================================================= */}
        <g transform={`translate(${hackShake}, 0)`}>
          {/* Tronco largo e curvado sobre o teclado */}
          <path
            d="M 90 290 Q 70 230 110 200 Q 170 180 230 200 Q 270 230 250 290 L 280 400 L 60 400 Z"
            fill="url(#hackerHoodie)"
            stroke="#020617"
            strokeWidth="5"
          />

          {/* Listras de costura Neon Cyber */}
          <path
            d="M 115 205 Q 170 190 225 205"
            fill="none"
            stroke="#10B981"
            strokeWidth="4"
            filter="url(#neonFilter)"
          />
          <path
            d="M 170 210 L 170 380"
            fill="none"
            stroke="#06B6D4"
            strokeWidth="3.5"
            strokeDasharray="6 4"
          />

          {/* Braços com Multi-Arm Blur se em digitação frenética */}
          {mood === 'blitz_typing' && (
            <g opacity="0.35" stroke="#A855F7" strokeWidth="22" strokeLinecap="round">
              <path d="M 110 230 Q 70 280 120 310" />
              <path d="M 230 230 Q 270 280 220 310" />
              <circle cx="120" cy="310" r="14" fill="#3B0764" />
              <circle cx="220" cy="310" r="14" fill="#3B0764" />
            </g>
          )}

          {/* Braço Esquerdo Principal */}
          <g transform={`translate(0, ${franticTypingLeft})`}>
            <path
              d="M 105 225 Q 70 270 100 330 Q 120 340 145 330"
              fill="none"
              stroke="url(#hackerHoodie)"
              strokeWidth="28"
              strokeLinecap="round"
            />
            {/* Luva cibernética preta sem dedos */}
            <circle cx="145" cy="330" r="16" fill="#020617" stroke="#10B981" strokeWidth="3" />
            <circle cx="154" cy="334" r="5" fill="#FFE0B2" />
            <circle cx="146" cy="338" r="5" fill="#FFE0B2" />
          </g>

          {/* Braço Direito Principal */}
          <g transform={`translate(0, ${franticTypingRight})`}>
            <path
              d={mood === 'victorious'
                ? "M 235 225 Q 280 170 260 120" // Braço erguido em vitória
                : "M 235 225 Q 270 270 240 330 Q 220 340 195 330"
              }
              fill="none"
              stroke="url(#hackerHoodie)"
              strokeWidth="28"
              strokeLinecap="round"
            />
            {/* Luva cibernética direita */}
            <circle
              cx={mood === 'victorious' ? 260 : 195}
              cy={mood === 'victorious' ? 115 : 330}
              r="16"
              fill="#020617"
              stroke="#06B6D4"
              strokeWidth="3"
            />
          </g>
        </g>

        {/* ========================================================================= */}
        {/* CABEÇA COM CAPUZ E ÓCULOS NEON CYBER */}
        {/* ========================================================================= */}
        <g transform="translate(0, 0)">
          {/* Capuz Escuro Gigante */}
          <path
            d="M 90 170 C 80 80, 120 40, 170 40 C 220 40, 260 80, 250 170 C 240 210, 200 230, 170 230 C 140 230, 100 210, 90 170 Z"
            fill="url(#hackerHoodie)"
            stroke="#020617"
            strokeWidth="5"
          />

          {/* Abertura do Capuz com sombra interna profunda */}
          <ellipse cx="170" cy="140" rx="55" ry="60" fill="#090D16" />

          {/* Óculos / Visor Neon Cibernético */}
          <g filter="url(#neonFilter)">
            {/* Armação do Visor */}
            <path
              d="M 125 115 L 215 115 Q 225 115 220 145 L 210 152 Q 170 158 130 152 L 120 145 Q 115 115 125 115 Z"
              fill="url(#hackerVisor)"
              stroke="#4ADE80"
              strokeWidth="4"
            />

            {/* Linhas de scan line e código refletido no visor */}
            <line x1="130" y1={130 + visorScanY} x2="210" y2={130 + visorScanY} stroke="#FFFFFF" strokeWidth="2.5" opacity="0.8" />
            <text x="135" y="142" fill="#DCFCE7" fontSize="12" fontFamily="monospace" fontWeight="bold">0101 1010</text>
          </g>

          {/* Sorriso Malicioso / Frustrado */}
          {mood === 'blitz_typing' || mood === 'victorious' ? (
            // Sorriso confiante cartoon com dente estilizado
            <g>
              <path
                d="M 145 180 Q 170 205 195 180 Q 170 190 145 180 Z"
                fill="#FFFFFF"
                stroke="#020617"
                strokeWidth="3"
              />
              <line x1="170" y1="183" x2="170" y2="192" stroke="#CBD5E1" strokeWidth="2" />
            </g>
          ) : isFrustrated ? (
            // Boca curvada de raiva com dentes cerrados
            <path
              d="M 148 190 Q 170 178 192 190"
              fill="none"
              stroke="#EF4444"
              strokeWidth="4"
              strokeLinecap="round"
            />
          ) : (
            // Boca ondulada de dúvida
            <path
              d="M 150 185 Q 160 180 170 188 Q 180 192 190 185"
              fill="none"
              stroke="#FACC15"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          )}
        </g>
      </svg>
    </div>
  );
};

