import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

interface SchoolBuildingProps {
  color?: string;
  accentColor?: string;
  secondaryColor?: string;
}

export const SchoolBuilding: React.FC<SchoolBuildingProps> = ({
  color = '#38bdf8',
  accentColor = '#00f2fe',
  secondaryColor = '#ff007f',
}) => {
  const frame = useCurrentFrame();

  // Pulso da antena Wi-Fi no topo
  const wave1 = (frame * 0.08) % 1;
  const wave2 = ((frame * 0.08) + 0.33) % 1;
  const wave3 = ((frame * 0.08) + 0.66) % 1;

  // Brilho pulsante das janelas tech
  const windowGlow = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.4, 0.9]);

  return (
    <div
      style={{
        position: 'relative',
        width: '560px',
        height: '420px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        filter: `drop-shadow(0 0 35px ${accentColor}44)`,
      }}
    >
      <svg viewBox="0 0 500 400" width="100%" height="100%">
        <defs>
          <linearGradient id="buildingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#070913" />
          </linearGradient>
          <linearGradient id="neonCyan" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00f2fe" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id="doorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00f2fe" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#070913" />
          </linearGradient>
          <filter id="glowFilter">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ondas de Sinal Wi-Fi / Conectividade no topo da escola */}
        <circle
          cx="250"
          cy="45"
          r={20 + wave1 * 60}
          fill="none"
          stroke={accentColor}
          strokeWidth="2.5"
          opacity={1 - wave1}
        />
        <circle
          cx="250"
          cy="45"
          r={20 + wave2 * 60}
          fill="none"
          stroke={accentColor}
          strokeWidth="2"
          opacity={1 - wave2}
        />
        <circle
          cx="250"
          cy="45"
          r={20 + wave3 * 60}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          opacity={1 - wave3}
        />

        {/* Antena central de transmissão */}
        <line x1="250" y1="45" x2="250" y2="90" stroke={accentColor} strokeWidth="4" />
        <circle cx="250" cy="45" r="5" fill="#ffffff" filter="url(#glowFilter)" />

        {/* Telhado Frontão Triangular Estilizado */}
        <polygon
          points="250,90 130,170 370,170"
          fill="url(#buildingGrad)"
          stroke={accentColor}
          strokeWidth="3"
        />

        {/* Emblema Tecnológico / Livro & Escudo no frontão */}
        <polygon
          points="250,115 270,135 250,155 230,135"
          fill="none"
          stroke={accentColor}
          strokeWidth="2"
        />
        <circle cx="250" cy="135" r="3" fill="#ffffff" />

        {/* Corpo Principal da Escola */}
        <rect
          x="140"
          y="170"
          width="220"
          height="190"
          fill="url(#buildingGrad)"
          stroke={color}
          strokeWidth="3"
        />

        {/* Ala Esquerda (Salas de Aula 1) */}
        <rect
          x="40"
          y="200"
          width="100"
          height="160"
          fill="url(#buildingGrad)"
          stroke={color}
          strokeWidth="2.5"
        />
        {/* Ala Direita (Laboratório de TI) */}
        <rect
          x="360"
          y="200"
          width="100"
          height="160"
          fill="url(#buildingGrad)"
          stroke={color}
          strokeWidth="2.5"
        />

        {/* Colunas Arquitetônicas / Pilares de Rede */}
        <line x1="180" y1="170" x2="180" y2="360" stroke={color} strokeWidth="3" strokeDasharray="6,4" />
        <line x1="220" y1="170" x2="220" y2="360" stroke={color} strokeWidth="3" strokeDasharray="6,4" />
        <line x1="280" y1="170" x2="280" y2="360" stroke={color} strokeWidth="3" strokeDasharray="6,4" />
        <line x1="320" y1="170" x2="320" y2="360" stroke={color} strokeWidth="3" strokeDasharray="6,4" />

        {/* Janelas Iluminadas com Dados (Ala Esquerda) */}
        <g opacity={windowGlow}>
          <rect x="60" y="220" width="25" height="35" rx="3" fill={accentColor} opacity="0.8" />
          <rect x="95" y="220" width="25" height="35" rx="3" fill={accentColor} opacity="0.8" />
          <rect x="60" y="280" width="25" height="35" rx="3" fill={accentColor} opacity="0.8" />
          <rect x="95" y="280" width="25" height="35" rx="3" fill={accentColor} opacity="0.8" />
        </g>

        {/* Janelas Iluminadas com Dados (Ala Direita) */}
        <g opacity={windowGlow}>
          <rect x="380" y="220" width="25" height="35" rx="3" fill={accentColor} opacity="0.8" />
          <rect x="415" y="220" width="25" height="35" rx="3" fill={accentColor} opacity="0.8" />
          <rect x="380" y="280" width="25" height="35" rx="3" fill={accentColor} opacity="0.8" />
          <rect x="415" y="280" width="25" height="35" rx="3" fill={accentColor} opacity="0.8" />
        </g>

        {/* Entrada Principal / Portal de Acesso Digital (Onde a câmera vai dar zoom!) */}
        <path
          d="M 225 360 L 225 275 Q 250 255 275 275 L 275 360 Z"
          fill="url(#doorGrad)"
          stroke={accentColor}
          strokeWidth="3"
          filter="url(#glowFilter)"
        />

        {/* Grade de Dados no Portal de Entrada */}
        <line x1="250" y1="260" x2="250" y2="360" stroke="#ffffff" strokeWidth="2" opacity="0.8" />
        <line x1="225" y1="300" x2="275" y2="300" stroke="#ffffff" strokeWidth="1.5" opacity="0.6" />
        <line x1="225" y1="330" x2="275" y2="330" stroke="#ffffff" strokeWidth="1.5" opacity="0.6" />

        {/* Linha de Solo / Base Cibernética */}
        <line x1="20" y1="360" x2="480" y2="360" stroke={color} strokeWidth="3" />
        <line x1="0" y1="375" x2="500" y2="375" stroke={accentColor} strokeWidth="1.5" strokeDasharray="10,8" opacity="0.6" />
      </svg>
    </div>
  );
};

