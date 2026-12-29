/**
 * RafaRoomScenery.tsx — Cenário 2.5D Baseado nos Assets do Pack_Animacao_Cartoon
 * MotionStudio AI — Integração de Cenários Modulares
 *
 * Inclui referências das peças do catálogo:
 * - escrivaninha (mesa de trabalho em madeira nobre)
 * - luminaria_piso (iluminação de piso acolhedora)
 * - estante (estante modular com livros)
 * - vaso_planta (planta decorativa em vaso)
 * - janela (janela com iluminação diurna exterior)
 * - quadro_parede (quadro tecnológico)
 * - tapete (tapete geométrico no solo)
 */

import React from 'react';
import { interpolate } from 'remotion';

interface RafaRoomSceneryProps {
  frame: number;
  cameraPanX?: number;
  cameraPanY?: number;
  cameraZoom?: number;
  lightIntensity?: number;
}

export const RafaRoomScenery: React.FC<RafaRoomSceneryProps> = ({
  frame,
  cameraPanX = 0,
  cameraPanY = 0,
  cameraZoom = 1.0,
  lightIntensity = 1.0,
}) => {
  // Parallax sutil das camadas Z
  const bgShiftX = cameraPanX * 0.2;
  const bgShiftY = cameraPanY * 0.2;

  // Brilho suave da lâmpada de piso
  const lampGlow = 0.8 + Math.sin(frame * 0.05) * 0.08;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        backgroundColor: '#14121a',
        transform: `scale(${cameraZoom}) translate(${cameraPanX}px, ${cameraPanY}px)`,
        transformOrigin: 'center center',
      }}
    >
      {/* 1. CAMADA DE FUNDO: PAREDE COM TEXTURA E JANELA */}
      <svg
        style={{
          position: 'absolute',
          top: bgShiftY,
          left: bgShiftX,
          width: '100%',
          height: '100%',
        }}
        viewBox="0 0 1080 1920"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="roomWall" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e1a29" />
            <stop offset="50%" stopColor="#181422" />
            <stop offset="100%" stopColor="#120f1a" />
          </linearGradient>

          <linearGradient id="windowDaylight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="floorParquet" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2b1f1d" />
            <stop offset="100%" stopColor="#181110" />
          </linearGradient>

          <radialGradient id="lampLightCone" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity={0.25 * lightIntensity * lampGlow} />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity={0.1 * lightIntensity} />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Parede de Fundo */}
        <rect x="0" y="0" width="1080" height="1380" fill="url(#roomWall)" />

        {/* Linhas sutis arquitetônicas de papel de parede */}
        {Array.from({ length: 18 }).map((_, i) => (
          <line
            key={`grid-${i}`}
            x1={i * 65}
            y1="0"
            x2={i * 65}
            y2="1380"
            stroke="#262035"
            strokeWidth="1.5"
            strokeDasharray="6 8"
            opacity="0.35"
          />
        ))}

        {/* Janela com Peitoril e Luz Diurna (Peça do Catálogo: janela) */}
        <g transform="translate(740, 220)">
          {/* Luz que entra pela janela */}
          <polygon points="0,0 240,0 360,950 0,950" fill="url(#windowDaylight)" opacity="0.3" />
          {/* Batente e vidros */}
          <rect x="0" y="0" width="240" height="380" rx="8" fill="#13101c" stroke="#3b324f" strokeWidth="8" />
          <line x1="120" y1="0" x2="120" y2="380" stroke="#3b324f" strokeWidth="6" />
          <line x1="0" y1="190" x2="240" y2="190" stroke="#3b324f" strokeWidth="6" />
          {/* Peitoril */}
          <rect x="-15" y="375" width="270" height="16" rx="4" fill="#4a3e63" stroke="#251f33" strokeWidth="3" />
        </g>

        {/* Estante de Livros Modular (Peça: estante + livros) */}
        <g transform="translate(80, 280)">
          {/* Estrutura de madeira */}
          <rect x="0" y="0" width="220" height="420" rx="6" fill="#2d1e1c" stroke="#4a322f" strokeWidth="6" />
          {/* Prateleiras */}
          <line x1="0" y1="140" x2="220" y2="140" stroke="#4a322f" strokeWidth="6" />
          <line x1="0" y1="280" x2="220" y2="280" stroke="#4a322f" strokeWidth="6" />
          {/* Livros coloridos alinhados */}
          <rect x="20" y="60" width="18" height="80" rx="2" fill="#3b82f6" />
          <rect x="42" y="50" width="22" height="90" rx="2" fill="#ef4444" />
          <rect x="68" y="70" width="16" height="70" rx="2" fill="#10b981" />
          <rect x="88" y="55" width="24" height="85" rx="2" fill="#f59e0b" />
          <rect x="130" y="65" width="20" height="75" rx="2" fill="#8b5cf6" />
          {/* Prateleira do meio */}
          <rect x="25" y="210" width="22" height="70" rx="2" fill="#ec4899" />
          <rect x="52" y="200" width="20" height="80" rx="2" fill="#06b6d4" />
          <rect x="76" y="220" width="26" height="60" rx="2" fill="#84cc16" />
          {/* Troféu / Gadget na estante */}
          <circle cx="160" cy="245" r="16" fill="#fbbf24" stroke="#d97706" strokeWidth="3" />
        </g>

        {/* Quadro Decorativo Tecnológico na Parede (Peça: quadro_parede) */}
        <g transform="translate(380, 180)">
          <rect x="0" y="0" width="280" height="180" rx="6" fill="#1b1726" stroke="#4a3e63" strokeWidth="6" />
          {/* Arte geométrica abstrata */}
          <polygon points="40,140 140,40 240,140" fill="#31264a" />
          <circle cx="140" cy="80" r="28" fill="#f59e0b" opacity="0.8" />
          <polyline points="50,140 110,90 170,120 230,60" fill="none" stroke="#38bdf8" strokeWidth="4" />
        </g>

        {/* Rodapé e Piso Parquet de Madeira (Peça: chao) */}
        <rect x="0" y="1360" width="1080" height="30" fill="#3d2c2a" stroke="#1f1615" strokeWidth="4" />
        <rect x="0" y="1390" width="1080" height="530" fill="url(#floorParquet)" />

        {/* Tábuas de Parquet em Perspectiva */}
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={`floor-${i}`}
            x1={i * 100}
            y1="1390"
            x2={i * 140 - 200}
            y2="1920"
            stroke="#1c1312"
            strokeWidth="3.5"
            opacity="0.6"
          />
        ))}

        {/* Tapete Geométrico Estilizado (Peça: tapete) */}
        <g transform="translate(200, 1420)">
          <ellipse cx="340" cy="180" rx="420" ry="120" fill="#241e30" stroke="#433659" strokeWidth="5" />
          <ellipse cx="340" cy="180" rx="360" ry="95" fill="none" stroke="#635282" strokeWidth="3" strokeDasharray="12 8" />
        </g>

        {/* Luminária de Piso Alta (Peça: luminaria_piso) */}
        <g transform="translate(140, 780)">
          {/* Haste de metal */}
          <line x1="50" y1="620" x2="50" y2="80" stroke="#4a3e63" strokeWidth="7" strokeLinecap="round" />
          {/* Base redonda */}
          <ellipse cx="50" cy="620" rx="35" ry="10" fill="#2b233a" stroke="#4a3e63" strokeWidth="4" />
          {/* Cúpula estilizada */}
          <polygon points="20,80 80,80 95,140 5,140" fill="#fef08a" stroke="#d97706" strokeWidth="4" />
          {/* Cone de luz volumétrica */}
          <circle cx="50" cy="130" r="260" fill="url(#lampLightCone)" />
        </g>

        {/* Planta em Vaso (Peça: vaso_planta) */}
        <g transform="translate(860, 1140)">
          {/* Vaso de cerâmica */}
          <polygon points="20,180 80,180 95,90 5,90" fill="#b45309" stroke="#78350f" strokeWidth="4" />
          {/* Folhagens verdes tropicais */}
          <path d="M 50 90 Q 20 20 -20 40 Q 30 70 50 90" fill="#15803d" stroke="#14532d" strokeWidth="3" />
          <path d="M 50 90 Q 50 -10 70 10 Q 60 60 50 90" fill="#22c55e" stroke="#14532d" strokeWidth="3" />
          <path d="M 50 90 Q 90 20 130 50 Q 80 80 50 90" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
};

