/**
 * RafaCartoonCharacter.tsx — Componente 2.5D Canônico do Personagem Rafa
 * MotionStudio AI — Integrado com Pack_Animacao_Cartoon (Pixal V3)
 *
 * Características Canônicas do Rafa:
 * - Altura: 1,85 m (escala canônica)
 * - Cabelo: Cacheado volumoso castanho escuro (#2b1b1a)
 * - Bigode: Marcante e estiloso de viajante (#2b1b1a)
 * - Vestimenta: Jaqueta de camurça marrom/caramelo (#9e4c2b), camiseta clara (#f0e4c8),
 *   calça verde-oliva (#636e38) e botas de couro (#4b2a1f).
 * - Ações: wave, talk, point, think, shocked, confident, idle.
 * - Renderização: Estilo 2.5D imersivo com sombra projetada no solo, contorno de tinta e luz de borda.
 */

import React from 'react';
import { interpolate, spring } from 'remotion';

export type RafaPose = 'idle' | 'wave' | 'talk' | 'point' | 'think' | 'shocked' | 'confident';
export type RafaMood = 'neutral' | 'happy' | 'worried' | 'shocked' | 'confident' | 'smile';

interface RafaCartoonCharacterProps {
  frame: number;
  fps?: number;
  pose?: RafaPose;
  mood?: RafaMood;
  isTalking?: boolean;
  scale?: number;
  flipX?: boolean;
  style?: React.CSSProperties;
}

export const RafaCartoonCharacter: React.FC<RafaCartoonCharacterProps> = ({
  frame,
  fps = 60,
  pose = 'talk',
  mood = 'happy',
  isTalking = true,
  scale = 1.0,
  flipX = false,
  style,
}) => {
  // 1. Ciclo de respiração suave e determinístico (1.4s por ciclo = 84 frames a 60fps)
  const breath = Math.sin((frame * Math.PI * 2) / 84);
  const breathY = breath * 3.5;
  const chestExpansion = 1 + breath * 0.015;

  // 2. Piscar de olhos procedural (pisca a cada 110 frames por 6 frames)
  const blinkCycle = frame % 110;
  const isBlinking = blinkCycle >= 104;

  // 3. Sincronia labial e fonemas (visemes) durante a fala
  const talkCycle = frame % 16;
  const mouthOpen = isTalking ? Math.abs(Math.sin((frame * Math.PI) / 8)) : 0;

  // 4. Parâmetros de cada Pose
  let headTilt = breath * 1.5;
  let leftArmRot = -10;
  let rightArmRot = 12;
  let leftHandY = 0;
  let rightHandY = 0;
  let bodyLean = 0;

  if (pose === 'wave') {
    const waveCycle = Math.sin(frame * 0.18) * 16;
    rightArmRot = -125 + waveCycle;
    leftArmRot = 8;
    headTilt = 4 + breath;
  } else if (pose === 'talk') {
    const talkGestL = Math.sin(frame * 0.12) * 8;
    const talkGestR = Math.cos(frame * 0.14) * 10;
    leftArmRot = -35 + talkGestL;
    rightArmRot = -30 + talkGestR;
    headTilt = Math.sin(frame * 0.08) * 3;
    bodyLean = Math.sin(frame * 0.06) * 1.5;
  } else if (pose === 'point') {
    rightArmRot = -82; // Apontando firmemente
    leftArmRot = 14;
    headTilt = -3;
    bodyLean = 3;
  } else if (pose === 'think') {
    rightArmRot = -110; // Mão no queixo
    leftArmRot = -20;
    headTilt = 7;
    bodyLean = -2;
  } else if (pose === 'shocked') {
    const jitter = Math.sin(frame * 0.8) * 2;
    leftArmRot = -65 + jitter;
    rightArmRot = -70 - jitter;
    headTilt = jitter * 1.5;
    bodyLean = -3;
  } else if (pose === 'confident') {
    rightArmRot = -85; // Polegar pra cima
    leftArmRot = -25;
    headTilt = -3 + breath;
    bodyLean = 1.5;
  }

  // 5. Formas do Olho de acordo com o Mood
  const eyeScaleY = isBlinking ? 0.08 : mood === 'shocked' ? 1.25 : 1.0;
  const eyebrowY = mood === 'shocked' ? -12 : mood === 'worried' ? -6 : mood === 'confident' ? -3 : 0;
  const sweatDropOpacity = mood === 'shocked' ? Math.min(1, Math.max(0, Math.sin(frame * 0.25) * 0.8 + 0.4)) : 0;

  return (
    <div
      style={{
        position: 'relative',
        width: 420 * scale,
        height: 720 * scale,
        transformOrigin: 'bottom center',
        transform: `${flipX ? 'scaleX(-1)' : 'none'}`,
        ...style,
      }}
    >
      {/* Sombra de Contato com o Solo (Zero Floating Rule) */}
      <svg
        style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 320 * scale,
          height: 50 * scale,
          overflow: 'visible',
          pointerEvents: 'none',
        }}
        viewBox="0 0 320 50"
      >
        <defs>
          <radialGradient id="rafaGroundShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0a0505" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#0a0505" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0a0505" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="160" cy="25" rx={130 + breath * 3} ry={18 + breath} fill="url(#rafaGroundShadow)" />
      </svg>

      {/* SVG Principal do Rafa 2.5D */}
      <svg
        viewBox="0 0 420 720"
        width="100%"
        height="100%"
        style={{
          overflow: 'visible',
          filter: 'drop-shadow(0 14px 28px rgba(0,0,0,0.35))',
        }}
      >
        <defs>
          {/* Paleta Oficial do Rafa (Pack_Animacao_Cartoon) */}
          <linearGradient id="rafaSkin" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f3b895" />
            <stop offset="70%" stopColor="#e2a17c" />
            <stop offset="100%" stopColor="#c57c55" />
          </linearGradient>

          <linearGradient id="rafaJacket" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b3623c" />
            <stop offset="50%" stopColor="#9e4c2b" />
            <stop offset="100%" stopColor="#75351c" />
          </linearGradient>

          <linearGradient id="rafaJacketSleeve" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a85632" />
            <stop offset="100%" stopColor="#7c3720" />
          </linearGradient>

          <linearGradient id="rafaTee" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#faf2e3" />
            <stop offset="100%" stopColor="#ded1b8" />
          </linearGradient>

          <linearGradient id="rafaPants" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#748242" />
            <stop offset="60%" stopColor="#636e38" />
            <stop offset="100%" stopColor="#485226" />
          </linearGradient>

          <linearGradient id="rafaBoots" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5c3527" />
            <stop offset="100%" stopColor="#351a12" />
          </linearGradient>

          <linearGradient id="rafaHair" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3d2625" />
            <stop offset="100%" stopColor="#1e1110" />
          </linearGradient>
        </defs>

        {/* GRUPO PRINCIPAL DO CORPO */}
        <g
          transform={`translate(${210 + bodyLean}, ${660 - breathY}) scale(1) translate(-210, -660)`}
        >
          {/* ============================================================== */}
          {/* 1. PERNAS E BOTAS (Camada Z inferior)                         */}
          {/* ============================================================== */}
          {/* Perna Esquerda */}
          <path
            d="M 175 430 L 165 590 L 195 590 L 205 430 Z"
            fill="url(#rafaPants)"
            stroke="#2b1a1c"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Bota Esquerda */}
          <path
            d="M 160 585 L 155 635 C 155 645, 165 650, 185 650 L 205 650 C 215 650, 215 642, 210 635 L 200 585 Z"
            fill="url(#rafaBoots)"
            stroke="#2b1a1c"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Sola de couro */}
          <path d="M 152 645 L 210 645" stroke="#1c0f0a" strokeWidth="6" strokeLinecap="round" />

          {/* Perna Direita */}
          <path
            d="M 215 430 L 225 590 L 255 590 L 245 430 Z"
            fill="url(#rafaPants)"
            stroke="#2b1a1c"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Bota Direita */}
          <path
            d="M 220 585 L 215 635 C 215 645, 225 650, 245 650 L 265 650 C 275 650, 275 642, 270 635 L 260 585 Z"
            fill="url(#rafaBoots)"
            stroke="#2b1a1c"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Sola de couro */}
          <path d="M 212 645 L 270 645" stroke="#1c0f0a" strokeWidth="6" strokeLinecap="round" />

          {/* ============================================================== */}
          {/* 2. TRONCO E JAQUETA DE CAMURÇA                                 */}
          {/* ============================================================== */}
          <g transform={`scale(${chestExpansion}, 1) translate(${(1 - chestExpansion) * 210}, 0)`}>
            {/* Camiseta base clara por baixo */}
            <path
              d="M 180 230 Q 210 245 240 230 L 245 440 L 175 440 Z"
              fill="url(#rafaTee)"
              stroke="#2b1a1c"
              strokeWidth="4"
            />

            {/* Jaqueta de Camurça Marrom Caramelo */}
            {/* Costas / Laterais */}
            <path
              d="M 160 220 C 150 290, 150 370, 160 445 L 260 445 C 270 370, 270 290, 260 220 C 240 215, 180 215, 160 220 Z"
              fill="url(#rafaJacket)"
              stroke="#2b1a1c"
              strokeWidth="5"
              strokeLinejoin="round"
            />

            {/* Abertura Central da Jaqueta com Lapelas */}
            <path
              d="M 175 220 L 190 350 L 180 445"
              fill="none"
              stroke="#2b1a1c"
              strokeWidth="4"
            />
            <path
              d="M 245 220 L 230 350 L 240 445"
              fill="none"
              stroke="#2b1a1c"
              strokeWidth="4"
            />
            {/* Bolso estilizado no peito */}
            <path d="M 172 290 L 195 290" stroke="#75351c" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M 225 290 L 248 290" stroke="#75351c" strokeWidth="3.5" strokeLinecap="round" />
          </g>

          {/* ============================================================== */}
          {/* 3. BRAÇO ESQUERDO COM MANGA DA JAQUETA                         */}
          {/* ============================================================== */}
          <g transform={`translate(160, 235) rotate(${leftArmRot}) translate(-160, -235)`}>
            {/* Manga da Jaqueta */}
            <path
              d="M 160 225 C 145 270, 140 320, 142 360 L 172 360 C 172 320, 175 270, 185 225 Z"
              fill="url(#rafaJacketSleeve)"
              stroke="#2b1a1c"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Punho de tecido */}
            <rect x="141" y="355" width="32" height="12" rx="4" fill="#75351c" stroke="#2b1a1c" strokeWidth="3" />
            {/* Mão Esquerda */}
            <circle cx="157" cy="380" r="14" fill="url(#rafaSkin)" stroke="#2b1a1c" strokeWidth="3.5" />
            {/* Dedos estilizados */}
            <path d="M 152 388 C 157 394, 162 394, 167 388" fill="none" stroke="#2b1a1c" strokeWidth="2.5" />
          </g>

          {/* ============================================================== */}
          {/* 4. BRAÇO DIREITO COM MANGA DA JAQUETA                          */}
          {/* ============================================================== */}
          <g transform={`translate(260, 235) rotate(${rightArmRot}) translate(-260, -235)`}>
            {/* Manga da Jaqueta */}
            <path
              d="M 260 225 C 275 270, 280 320, 278 360 L 248 360 C 248 320, 245 270, 235 225 Z"
              fill="url(#rafaJacketSleeve)"
              stroke="#2b1a1c"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Punho */}
            <rect x="247" y="355" width="32" height="12" rx="4" fill="#75351c" stroke="#2b1a1c" strokeWidth="3" />
            {/* Mão Direita */}
            <g transform="translate(263, 380)">
              {pose === 'point' ? (
                // Dedo apontando
                <g>
                  <circle cx="0" cy="0" r="13" fill="url(#rafaSkin)" stroke="#2b1a1c" strokeWidth="3.5" />
                  <path d="M 4 -4 L 28 -8 C 32 -9, 32 -3, 27 -2 L 4 2 Z" fill="url(#rafaSkin)" stroke="#2b1a1c" strokeWidth="3" />
                </g>
              ) : pose === 'confident' ? (
                // Polegar pra cima
                <g>
                  <circle cx="0" cy="0" r="13" fill="url(#rafaSkin)" stroke="#2b1a1c" strokeWidth="3.5" />
                  <path d="M -3 -8 L -3 -26 C -3 -30, 5 -30, 5 -26 L 5 -8 Z" fill="url(#rafaSkin)" stroke="#2b1a1c" strokeWidth="3" />
                </g>
              ) : (
                // Mão relaxada / gesticulando
                <g>
                  <circle cx="0" cy="0" r="14" fill="url(#rafaSkin)" stroke="#2b1a1c" strokeWidth="3.5" />
                  <path d="M -5 6 C 0 12, 6 12, 10 6" fill="none" stroke="#2b1a1c" strokeWidth="2.5" />
                </g>
              )}
            </g>
          </g>

          {/* ============================================================== */}
          {/* 5. PESCOÇO E CABEÇA DO RAFA                                    */}
          {/* ============================================================== */}
          <g transform={`translate(210, 210) rotate(${headTilt}) translate(-210, -210)`}>
            {/* Pescoço */}
            <rect x="196" y="175" width="28" height="42" rx="6" fill="url(#rafaSkin)" stroke="#2b1a1c" strokeWidth="4" />

            {/* Cabeça / Formato de Rosto Pixal */}
            <path
              d="M 170 125 C 160 170, 170 195, 210 198 C 250 195, 260 170, 250 125 C 248 85, 172 85, 170 125 Z"
              fill="url(#rafaSkin)"
              stroke="#2b1a1c"
              strokeWidth="4.5"
            />

            {/* Orelhas */}
            <ellipse cx="166" cy="142" rx="7" ry="11" fill="url(#rafaSkin)" stroke="#2b1a1c" strokeWidth="3.5" />
            <ellipse cx="254" cy="142" rx="7" ry="11" fill="url(#rafaSkin)" stroke="#2b1a1c" strokeWidth="3.5" />

            {/* Nariz expressivo de viajante */}
            <path
              d="M 207 132 C 206 148, 203 154, 213 154"
              fill="none"
              stroke="#2b1a1c"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* ============================================================ */}
            {/* BIGODE CARACTERÍSTICO DO RAFA (Elemento Visual Assinatura)    */}
            {/* ============================================================ */}
            <path
              d="M 188 165 C 195 158, 205 160, 210 163 C 215 160, 225 158, 232 165 C 235 171, 222 173, 210 167 C 198 173, 185 171, 188 165 Z"
              fill="url(#rafaHair)"
              stroke="#1a0c0b"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />

            {/* BOCA E EXPRESSÕES FACIAIS DINÂMICAS */}
            <g transform="translate(210, 174)">
              {mood === 'shocked' ? (
                // Boca em 'O' de espanto
                <ellipse cx="0" cy="4" rx="7" ry="9" fill="#521d1d" stroke="#2b1a1c" strokeWidth="3" />
              ) : isTalking ? (
                // Boca sincronizada com fala
                <path
                  d={`M -9 0 Q 0 ${6 + mouthOpen * 8} 9 0 Q 0 ${mouthOpen * 4} -9 0 Z`}
                  fill="#782323"
                  stroke="#2b1a1c"
                  strokeWidth="3"
                />
              ) : (
                // Sorriso amigável de repouso
                <path d="M -8 1 Q 0 6 8 1" fill="none" stroke="#2b1a1c" strokeWidth="3.5" strokeLinecap="round" />
              )}
            </g>

            {/* ============================================================ */}
            {/* OLHOS EXPRESSIVOS E PISCAR                                   */}
            {/* ============================================================ */}
            <g transform="translate(0, 0)">
              {/* Olho Esquerdo */}
              <g transform={`translate(192, 133) scale(1, ${eyeScaleY})`}>
                <ellipse cx="0" cy="0" rx="6.5" ry="9.5" fill="#ffffff" stroke="#2b1a1c" strokeWidth="3" />
                <circle cx={mood === 'shocked' ? 0 : 1} cy={0} r="4.2" fill="#2b1a1c" />
                <circle cx={mood === 'shocked' ? -1 : 0} cy="-2.5" r="1.8" fill="#ffffff" />
              </g>

              {/* Olho Direito */}
              <g transform={`translate(228, 133) scale(1, ${eyeScaleY})`}>
                <ellipse cx="0" cy="0" rx="6.5" ry="9.5" fill="#ffffff" stroke="#2b1a1c" strokeWidth="3" />
                <circle cx={mood === 'shocked' ? 0 : 1} cy={0} r="4.2" fill="#2b1a1c" />
                <circle cx={mood === 'shocked' ? -1 : 0} cy="-2.5" r="1.8" fill="#ffffff" />
              </g>

              {/* Sobrancelhas Arqueadas */}
              <path
                d="M 183 120 Q 192 114 200 119"
                fill="none"
                stroke="#2b1a1c"
                strokeWidth="4"
                strokeLinecap="round"
                transform={`translate(0, ${eyebrowY})`}
              />
              <path
                d="M 220 119 Q 228 114 237 120"
                fill="none"
                stroke="#2b1a1c"
                strokeWidth="4"
                strokeLinecap="round"
                transform={`translate(0, ${eyebrowY})`}
              />
            </g>

            {/* Gota de Suor Cômica (quando chocado com o phishing) */}
            {sweatDropOpacity > 0 && (
              <path
                d="M 248 115 C 248 110, 256 102, 256 102 C 256 102, 264 110, 264 115 C 264 120, 257 124, 256 124 C 255 124, 248 120, 248 115 Z"
                fill="#60a5fa"
                stroke="#1e3a8a"
                strokeWidth="2.5"
                opacity={sweatDropOpacity}
              />
            )}

            {/* ============================================================ */}
            {/* CABELO CACHEADO VOLUMOSO DO RAFA (Curvas Orgânicas Pixal)    */}
            {/* ============================================================ */}
            {/* Base e Cachos Superiores */}
            <path
              d="M 166 120 
                 C 152 110, 150 90, 162 76
                 C 160 60, 180 50, 194 54
                 C 200 42, 220 40, 230 48
                 C 244 42, 260 52, 258 70
                 C 270 82, 268 105, 254 120
                 C 250 102, 240 92, 225 94
                 C 215 90, 195 90, 185 96
                 C 175 94, 168 105, 166 120 Z"
              fill="url(#rafaHair)"
              stroke="#1a0c0b"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Detalhes de cachos internos */}
            <path d="M 180 65 Q 192 78 184 88" fill="none" stroke="#4a302e" strokeWidth="3" strokeLinecap="round" />
            <path d="M 210 56 Q 222 68 214 78" fill="none" stroke="#4a302e" strokeWidth="3" strokeLinecap="round" />
            <path d="M 235 68 Q 248 80 240 90" fill="none" stroke="#4a302e" strokeWidth="3" strokeLinecap="round" />
            {/* Costeleta estilizada */}
            <path d="M 168 130 L 168 145" stroke="#1a0c0b" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 252 130 L 252 145" stroke="#1a0c0b" strokeWidth="4.5" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </div>
  );
};

