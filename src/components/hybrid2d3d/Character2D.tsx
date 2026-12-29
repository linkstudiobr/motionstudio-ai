import React from 'react';
import { Character2DProps } from './types';
import { CharacterPart } from './CharacterPart';
import { CharacterExpression } from './CharacterExpression';

export const Character2D: React.FC<Character2DProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  rotation = 0,
  opacity = 1,
  headTurn = 0,
  expression = { eyes: 'normal', mouth: 'neutral' },
  bodyType = 'sitting',
  clothesColor = '#3f5647', // Verde escuro elegante do vídeo de referência
  hairColor = '#2b1d16',    // Castanho escuro
  skinColor = '#fcd7b6',    // Tom de pele pêssego quente
  outlineWidth = 5,
  outlineColor = '#1c1514',
  accessories = {},
  children,
}) => {
  // Deslocamento de virada da cabeça (-1 a 1)
  const headOffsetX = headTurn * 8;

  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}px`,
        top: `${y}px`,
        transform: `translate(-50%, -50%) scale(${scale}) rotate(${rotation}deg)`,
        transformOrigin: '50% 80%',
        opacity,
        pointerEvents: 'none',
      }}
    >
      <svg
        width="440"
        height="640"
        viewBox="0 0 440 640"
        style={{
          overflow: 'visible',
        }}
      >
        <defs>
          {/* Sombreamento cel-shading para pele e roupa */}
          <linearGradient id="skinShade" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="60%" stopColor={skinColor} />
            <stop offset="100%" stopColor="#e5a982" />
          </linearGradient>

          <linearGradient id="clothesShade" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={clothesColor} />
            <stop offset="100%" stopColor="#283a30" />
          </linearGradient>

          <filter id="charDropShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="rgba(0,0,0,0.35)" />
          </filter>
        </defs>

        {/* ========================================================= */}
        {/* ENCOSTO DA CADEIRA (Se estiver sentado)                    */}
        {/* ========================================================= */}
        {bodyType === 'sitting' && (
          <g id="chair-backrest" filter="url(#charDropShadow)">
            <rect
              x="130"
              y="220"
              width="180"
              height="260"
              rx="24"
              fill="#221815"
              stroke={outlineColor}
              strokeWidth={outlineWidth}
            />
            {/* Costura estilizada do estofado */}
            <line x1="160" y1="260" x2="280" y2="260" stroke="#3d2d27" strokeWidth="4" strokeDasharray="6 6" />
            <line x1="160" y1="340" x2="280" y2="340" stroke="#3d2d27" strokeWidth="4" strokeDasharray="6 6" />
            <line x1="160" y1="420" x2="280" y2="420" stroke="#3d2d27" strokeWidth="4" strokeDasharray="6 6" />
          </g>
        )}

        {/* ========================================================= */}
        {/* TRONCO E ROUPA (Torso)                                    */}
        {/* ========================================================= */}
        <g id="torso">
          {/* Corpo principal / Suéter */}
          <path
            d="M 155 240 Q 220 230 285 240 L 305 450 Q 220 460 135 450 Z"
            fill="url(#clothesShade)"
            stroke={outlineColor}
            strokeWidth={outlineWidth}
            strokeLinejoin="round"
          />

          {/* Gola do suéter */}
          <path
            d="M 185 235 Q 220 255 255 235 Q 220 220 185 235 Z"
            fill={clothesColor}
            stroke={outlineColor}
            strokeWidth={outlineWidth}
          />
          {/* Detalhe de vinco/costura */}
          <path
            d="M 220 255 L 220 310"
            fill="none"
            stroke="#283a30"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>

        {/* ========================================================= */}
        {/* PESCOÇO                                                   */}
        {/* ========================================================= */}
        <rect
          x="195"
          y="180"
          width="50"
          height="65"
          rx="10"
          fill="url(#skinShade)"
          stroke={outlineColor}
          strokeWidth={outlineWidth}
        />
        {/* Sombra suave sob o queixo */}
        <path d="M 197 195 Q 220 215 243 195 L 243 215 Q 220 225 197 215 Z" fill="#d99872" opacity={0.6} />

        {/* ========================================================= */}
        {/* CABEÇA, CABELO E ROSTO                                    */}
        {/* ========================================================= */}
        <g id="head-group" transform={`translate(${headOffsetX}, 0)`}>
          {/* Orelha Esquerda */}
          <ellipse
            cx="140"
            cy="150"
            rx="14"
            ry="18"
            fill="url(#skinShade)"
            stroke={outlineColor}
            strokeWidth={outlineWidth}
          />
          <path d="M 138 145 Q 144 150 140 155" fill="none" stroke={outlineColor} strokeWidth="3.5" />

          {/* Orelha Direita */}
          <ellipse
            cx="300"
            cy="150"
            rx="14"
            ry="18"
            fill="url(#skinShade)"
            stroke={outlineColor}
            strokeWidth={outlineWidth}
          />
          <path d="M 302 145 Q 296 150 300 155" fill="none" stroke={outlineColor} strokeWidth="3.5" />

          {/* Rosto / Formato da Cabeça */}
          <path
            d="M 150 110 C 150 50, 290 50, 290 110 C 290 170, 260 210, 220 210 C 180 210, 150 170, 150 110 Z"
            fill="url(#skinShade)"
            stroke={outlineColor}
            strokeWidth={outlineWidth}
            strokeLinejoin="round"
          />

          {/* Cabelo Estilizado (Franja e Volume com Cel Shading) */}
          <path
            d="M 140 120 C 135 45, 200 20, 260 25 C 305 30, 310 70, 305 115 C 290 100, 270 95, 245 105 C 220 95, 185 95, 160 115 C 148 105, 142 115, 140 120 Z"
            fill={hairColor}
            stroke={outlineColor}
            strokeWidth={outlineWidth}
            strokeLinejoin="round"
          />
          {/* Mecha de destaque do cabelo */}
          <path
            d="M 180 45 Q 225 35 270 50"
            fill="none"
            stroke="#4a362c"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Componente de Expressão Facial */}
          <g transform="translate(120, 35)">
            <CharacterExpression {...expression} />
          </g>
        </g>

        {/* ========================================================= */}
        {/* BRAÇO ESQUERDO — 100% COMPLETO E CONECTADO AO CORPO      */}
        {/* (Ombro -> Bíceps -> Cotovelo -> Antebraço -> Punho -> Mão) */}
        {/* ========================================================= */}
        <g id="left-arm-complete">
          {bodyType === 'holdingPhone' ? (
            // Segurando smartphone com a mão esquerda
            <>
              {/* Manga do Ombro Esquerdo */}
              <path
                d="M 160 240 Q 120 270 125 330 L 155 330 Q 165 280 185 250 Z"
                fill="url(#clothesShade)"
                stroke={outlineColor}
                strokeWidth={outlineWidth}
              />
              {/* Antebraço flexionado em direção ao celular */}
              <path
                d="M 130 330 L 180 390 L 205 375 L 150 315 Z"
                fill="url(#skinShade)"
                stroke={outlineColor}
                strokeWidth={outlineWidth}
              />
              {/* Mão e Dedos segurando o smartphone */}
              <ellipse cx="195" cy="385" rx="14" ry="12" fill="url(#skinShade)" stroke={outlineColor} strokeWidth={outlineWidth} />
              <circle cx="205" cy="378" r="6" fill="url(#skinShade)" stroke={outlineColor} strokeWidth="3" />
              <circle cx="208" cy="388" r="6" fill="url(#skinShade)" stroke={outlineColor} strokeWidth="3" />
            </>
          ) : (
            // Posição de repouso / apoio na mesa (como no vídeo de referência)
            <>
              {/* Manga do Ombro Esquerdo conectada ao tronco */}
              <path
                d="M 160 242 C 120 260, 105 320, 115 370 L 155 370 C 145 320, 160 280, 180 250 Z"
                fill="url(#clothesShade)"
                stroke={outlineColor}
                strokeWidth={outlineWidth}
                strokeLinejoin="round"
              />
              {/* Punho da camisa */}
              <rect x="112" y="365" width="45" height="14" rx="4" fill="#283a30" stroke={outlineColor} strokeWidth="3" />
              {/* Antebraço esquerdo apoiado */}
              <path
                d="M 115 380 L 115 450 L 150 450 L 155 380 Z"
                fill="url(#skinShade)"
                stroke={outlineColor}
                strokeWidth={outlineWidth}
              />
              {/* Mão Esquerda completa com dedos articulados */}
              <g id="left-hand-fingers">
                {/* Palma da mão */}
                <ellipse cx="132" cy="460" rx="20" ry="15" fill="url(#skinShade)" stroke={outlineColor} strokeWidth={outlineWidth} />
                {/* 4 dedos curvos repousando sobre a mesa */}
                <path d="M 118 465 Q 118 480 122 485" fill="none" stroke={outlineColor} strokeWidth="5" strokeLinecap="round" />
                <path d="M 128 468 Q 128 485 132 490" fill="none" stroke={outlineColor} strokeWidth="5" strokeLinecap="round" />
                <path d="M 138 468 Q 138 485 142 490" fill="none" stroke={outlineColor} strokeWidth="5" strokeLinecap="round" />
                <path d="M 148 465 Q 148 480 152 485" fill="none" stroke={outlineColor} strokeWidth="5" strokeLinecap="round" />
              </g>
            </>
          )}
        </g>

        {/* ========================================================= */}
        {/* BRAÇO DIREITO — 100% COMPLETO E CONECTADO AO CORPO       */}
        {/* (Ombro -> Bíceps -> Cotovelo -> Antebraço -> Punho -> Mão) */}
        {/* ========================================================= */}
        <g id="right-arm-complete">
          {bodyType === 'holdingPhone' || accessories.phone ? (
            // Braço direito segurando o smartphone no centro
            <>
              {/* Manga do Ombro Direito conectada ao tronco */}
              <path
                d="M 280 242 C 320 260, 335 320, 320 370 L 280 370 C 295 320, 280 280, 260 250 Z"
                fill="url(#clothesShade)"
                stroke={outlineColor}
                strokeWidth={outlineWidth}
              />
              <rect x="280" y="365" width="42" height="14" rx="4" fill="#283a30" stroke={outlineColor} strokeWidth="3" />
              {/* Antebraço direito levantando o telefone */}
              <path
                d="M 295 380 L 255 440 L 230 425 L 280 375 Z"
                fill="url(#skinShade)"
                stroke={outlineColor}
                strokeWidth={outlineWidth}
              />
              {/* Smartphone com tela brilhante */}
              <g id="smartphone-prop" transform="translate(190, 370) rotate(-10)">
                <rect x="0" y="0" width="70" height="120" rx="12" fill="#181818" stroke={outlineColor} strokeWidth={outlineWidth} />
                <rect x="5" y="10" width="60" height="100" rx="6" fill="#4fc3f7" />
                {/* Notificação bancária ou mensagem na tela */}
                <rect x="10" y="25" width="50" height="28" rx="4" fill="#ffffff" />
                <text x="35" y="42" fontSize="9" fontWeight="bold" fill="#2e7d32" textAnchor="middle">
                  R$ 10 MILHÕES
                </text>
              </g>
              {/* Dedos da mão direita envolvendo o telefone */}
              <ellipse cx="250" cy="435" rx="14" ry="12" fill="url(#skinShade)" stroke={outlineColor} strokeWidth={outlineWidth} />
              <path d="M 245 425 Q 235 435 240 445" fill="none" stroke={outlineColor} strokeWidth="4" strokeLinecap="round" />
            </>
          ) : (
            // Braço direito assinando o contrato na mesa ou descansando
            <>
              {/* Manga do Ombro Direito conectada ao tronco */}
              <path
                d="M 280 242 C 320 260, 330 320, 320 370 L 280 370 C 295 320, 280 280, 260 250 Z"
                fill="url(#clothesShade)"
                stroke={outlineColor}
                strokeWidth={outlineWidth}
                strokeLinejoin="round"
              />
              {/* Punho da camisa */}
              <rect x="282" y="365" width="40" height="14" rx="4" fill="#283a30" stroke={outlineColor} strokeWidth="3" />
              {/* Antebraço direito em direção à caneta/papel */}
              <path
                d="M 290 380 L 270 460 L 240 450 L 270 380 Z"
                fill="url(#skinShade)"
                stroke={outlineColor}
                strokeWidth={outlineWidth}
              />
              {/* Mão Direita segurando caneta esferográfica preta */}
              <g id="right-hand-with-pen">
                {/* Caneta inclinada */}
                <path
                  d="M 230 430 L 260 480"
                  stroke="#111111"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <polygon points="260,480 264,488 257,485" fill="#f57c00" />

                {/* Palma e polegar fechando na caneta */}
                <ellipse cx="250" cy="460" rx="16" ry="13" fill="url(#skinShade)" stroke={outlineColor} strokeWidth={outlineWidth} />
                <path d="M 242 452 Q 252 458 248 468" fill="none" stroke={outlineColor} strokeWidth="4" strokeLinecap="round" />
                <circle cx="260" cy="465" r="5" fill="url(#skinShade)" stroke={outlineColor} strokeWidth="3" />
              </g>
            </>
          )}
        </g>
      </svg>
      {children}
    </div>
  );
};

