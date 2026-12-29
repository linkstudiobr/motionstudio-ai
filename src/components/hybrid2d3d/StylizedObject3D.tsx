import React from 'react';
import { StylizedObject3DProps } from './types';

export const StylizedObject3D: React.FC<StylizedObject3DProps> = ({
  type,
  x = 0,
  y = 0,
  z = 0,
  rotationX = 0,
  rotationY = 0,
  rotationZ = 0,
  scale = 1,
  celShading = true,
  outlineColor = '#1c1514',
  outlineWidth = 5,
  warmLighting = true,
  paperTexture = true,
  children,
}) => {
  const scaleX = Array.isArray(scale) ? scale[0] : scale;
  const scaleY = Array.isArray(scale) ? scale[1] : scale;

  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}px`,
        top: `${y}px`,
        transform: `translate(-50%, -50%) translateZ(${z}px) rotateX(${rotationX}deg) rotateY(${rotationY}deg) rotateZ(${rotationZ}deg) scale(${scaleX}, ${scaleY})`,
        transformStyle: 'preserve-3d',
        pointerEvents: 'none',
      }}
    >
      {type === 'desk' && (
        <svg width="860" height="420" viewBox="0 0 860 420" style={{ overflow: 'visible' }}>
          <defs>
            <linearGradient id="deskTopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8d6e63" />
              <stop offset="60%" stopColor="#6d4c41" />
              <stop offset="100%" stopColor="#4e342e" />
            </linearGradient>
            <linearGradient id="deskBevelGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5d4037" />
              <stop offset="100%" stopColor="#3e2723" />
            </linearGradient>
          </defs>

          {/* Sombra da mesa no piso */}
          <ellipse cx="430" cy="380" rx="410" ry="35" fill="rgba(0,0,0,0.3)" />

          {/* Pernas da mesa */}
          <rect x="70" y="160" width="30" height="220" rx="4" fill="#3e2723" stroke={outlineColor} strokeWidth={outlineWidth} />
          <rect x="760" y="160" width="30" height="220" rx="4" fill="#3e2723" stroke={outlineColor} strokeWidth={outlineWidth} />

          {/* Borda frontal / Espessura do tampo */}
          <polygon
            points="30,120 830,120 810,165 50,165"
            fill="url(#deskBevelGrad)"
            stroke={outlineColor}
            strokeWidth={outlineWidth}
            strokeLinejoin="round"
          />

          {/* Tampo da mesa em perspectiva 2.5D */}
          <polygon
            points="90,10 770,10 830,120 30,120"
            fill="url(#deskTopGrad)"
            stroke={outlineColor}
            strokeWidth={outlineWidth}
            strokeLinejoin="round"
          />

          {/* Veios sutis da madeira */}
          <line x1="160" y1="30" x2="720" y2="30" stroke="#a1887f" strokeWidth="2" opacity={0.35} />
          <line x1="110" y1="70" x2="750" y2="70" stroke="#a1887f" strokeWidth="2.5" opacity={0.3} />
          <line x1="70" y1="100" x2="790" y2="100" stroke="#3e2723" strokeWidth="2" opacity={0.25} />
        </svg>
      )}

      {type === 'paper' && (
        <svg width="240" height="320" viewBox="0 0 240 320" style={{ overflow: 'visible' }}>
          <defs>
            <filter id="paperShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="3" dy="8" stdDeviation="6" floodColor="rgba(0,0,0,0.25)" />
            </filter>
          </defs>

          {/* Folha do Contrato / Documento */}
          <g filter="url(#paperShadow)">
            <polygon
              points="10,10 200,5 230,300 40,305"
              fill="#fffdfa"
              stroke={outlineColor}
              strokeWidth={outlineWidth}
              strokeLinejoin="round"
            />
            {/* Linhas de texto simuladas */}
            <line x1="45" y1="45" x2="185" y2="40" stroke="#757575" strokeWidth="4" strokeLinecap="round" />
            <line x1="48" y1="75" x2="190" y2="70" stroke="#9e9e9e" strokeWidth="3" strokeLinecap="round" />
            <line x1="50" y1="105" x2="175" y2="100" stroke="#9e9e9e" strokeWidth="3" strokeLinecap="round" />
            <line x1="52" y1="135" x2="195" y2="130" stroke="#9e9e9e" strokeWidth="3" strokeLinecap="round" />
            <line x1="54" y1="165" x2="180" y2="160" stroke="#9e9e9e" strokeWidth="3" strokeLinecap="round" />
            <line x1="56" y1="195" x2="165" y2="190" stroke="#9e9e9e" strokeWidth="3" strokeLinecap="round" />

            {/* Campo de Assinatura com carimbo ou linha */}
            <line x1="60" y1="245" x2="160" y2="240" stroke={outlineColor} strokeWidth="3.5" />
            <path
              d="M 70 240 Q 95 210 110 235 Q 130 220 150 238"
              fill="none"
              stroke="#0d47a1"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>
        </svg>
      )}

      {type === 'plant' && (
        <svg width="180" height="240" viewBox="0 0 180 240" style={{ overflow: 'visible' }}>
          {/* Vaso de terracota */}
          <ellipse cx="90" cy="220" rx="40" ry="10" fill="rgba(0,0,0,0.25)" />
          <polygon
            points="55,140 125,140 115,210 65,210"
            fill="#d87a56"
            stroke={outlineColor}
            strokeWidth={outlineWidth}
            strokeLinejoin="round"
          />
          <ellipse cx="90" cy="140" rx="35" ry="10" fill="#bf6543" stroke={outlineColor} strokeWidth={outlineWidth} />

          {/* Folhas da planta suculenta estilizada */}
          <path
            d="M 90 140 C 60 100, 50 60, 75 40 C 95 65, 95 110, 90 140 Z"
            fill="#4caf50"
            stroke={outlineColor}
            strokeWidth={outlineWidth}
          />
          <path
            d="M 90 140 C 120 100, 130 60, 105 40 C 85 65, 85 110, 90 140 Z"
            fill="#388e3c"
            stroke={outlineColor}
            strokeWidth={outlineWidth}
          />
          <path
            d="M 90 140 C 90 80, 85 30, 90 15 C 95 30, 90 80, 90 140 Z"
            fill="#81c784"
            stroke={outlineColor}
            strokeWidth={outlineWidth}
          />
        </svg>
      )}

      {type === 'closet' && (
        <svg width="340" height="520" viewBox="0 0 340 520" style={{ overflow: 'visible' }}>
          {/* Armário / Closet aberto com cabides como na referência */}
          <rect x="20" y="20" width="300" height="480" rx="12" fill="#3e2723" stroke={outlineColor} strokeWidth={outlineWidth} />
          {/* Varão de cabides */}
          <line x1="40" y1="90" x2="300" y2="90" stroke="#b0bec5" strokeWidth="6" strokeLinecap="round" />
          {/* Roupas penduradas em cabides */}
          <polygon points="70,95 120,95 130,280 60,280" fill="#37474f" stroke={outlineColor} strokeWidth={outlineWidth} />
          <polygon points="135,95 185,95 195,290 125,290" fill="#d32f2f" stroke={outlineColor} strokeWidth={outlineWidth} />
          <polygon points="200,95 250,95 260,270 190,270" fill="#fbc02d" stroke={outlineColor} strokeWidth={outlineWidth} />
        </svg>
      )}

      {type === 'door' && (
        <svg width="280" height="560" viewBox="0 0 280 560" style={{ overflow: 'visible' }}>
          {/* Batente da porta */}
          <rect x="15" y="15" width="250" height="530" rx="8" fill="#4e342e" stroke={outlineColor} strokeWidth={outlineWidth} />
          {/* Folha da porta de madeira */}
          <rect x="30" y="30" width="220" height="500" rx="4" fill="#6d4c41" stroke={outlineColor} strokeWidth={outlineWidth} />
          {/* Painéis decorativos */}
          <rect x="48" y="55" width="184" height="200" rx="4" fill="#5d4037" stroke={outlineColor} strokeWidth="3" />
          <rect x="48" y="280" width="184" height="220" rx="4" fill="#5d4037" stroke={outlineColor} strokeWidth="3" />
          {/* Maçaneta dourada */}
          <circle cx="215" cy="300" r="10" fill="#ffd54f" stroke={outlineColor} strokeWidth="3" />
        </svg>
      )}

      {type === 'custom' && children}
    </div>
  );
};

