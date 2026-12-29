import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

interface BlueprintGraphicProps {
  color?: string;
  accentColor?: string;
}

export const BlueprintGraphic: React.FC<BlueprintGraphicProps> = ({
  color = '#10b981',
  accentColor = '#34d399',
}) => {
  const frame = useCurrentFrame();

  const rotation = (frame * 0.5) % 360;
  const gridPulse = interpolate(Math.sin(frame * 0.08), [-1, 1], [0.3, 0.7]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '40px',
        width: '100%',
        maxWidth: '750px',
        fontFamily: 'SF Mono, Menlo, Monaco, Consolas, monospace',
      }}
    >
      {/* Construção Geométrica do Blueprint */}
      <div
        style={{
          position: 'relative',
          width: '420px',
          height: '420px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg viewBox="0 0 400 400" width="100%" height="100%">
          <defs>
            <filter id="blueprintGlow">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Eixos Ortogonais e Grade de Referência */}
          <line x1="0" y1="200" x2="400" y2="200" stroke={color} strokeWidth="1.5" strokeDasharray="6,4" opacity={gridPulse} />
          <line x1="200" y1="0" x2="200" y2="400" stroke={color} strokeWidth="1.5" strokeDasharray="6,4" opacity={gridPulse} />
          
          {/* Círculos de Construção e Tolerância */}
          <circle cx="200" cy="200" r="160" fill="none" stroke={color} strokeWidth="1" strokeDasharray="4,4" opacity="0.4" />
          <circle cx="200" cy="200" r="115" fill="none" stroke={color} strokeWidth="1" strokeDasharray="4,4" opacity="0.4" />
          
          {/* Elemento Principal em Vetor Sólido com Abertura Angular (estilo Centrato) */}
          <path
            d="M 200 85 A 115 115 0 1 0 290 265 L 200 200 Z"
            fill={accentColor}
            filter="url(#blueprintGlow)"
            opacity="0.9"
          />

          {/* Círculo Interno recortado */}
          <circle cx="200" cy="200" r="45" fill="#071911" stroke={color} strokeWidth="2" />
          <circle cx="200" cy="200" r="22" fill={accentColor} />

          {/* Linhas de Tangente e Cotas de Medição */}
          <line x1="290" y1="40" x2="290" y2="360" stroke="#ffffff" strokeWidth="2" opacity="0.85" />
          <line x1="200" y1="200" x2="330" y2="120" stroke="#ffffff" strokeWidth="1.5" opacity="0.75" />
          <line x1="200" y1="200" x2="330" y2="280" stroke="#ffffff" strokeWidth="1.5" opacity="0.75" />

          {/* Ângulo de corte estilizado */}
          <path d="M 240 180 Q 250 200 240 220" fill="none" stroke="#ffffff" strokeWidth="2" />
        </svg>

        {/* Indicadores flutuantes de cota */}
        <div
          style={{
            position: 'absolute',
            top: '35px',
            right: '20px',
            fontSize: '0.85rem',
            color: '#a7f3d0',
            fontWeight: 700,
          }}
        >
          ∠ 37,9°
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: '25px',
            left: '30px',
            fontSize: '0.85rem',
            color: '#a7f3d0',
            fontWeight: 700,
          }}
        >
          r 72
        </div>
      </div>

      {/* Tabela de Medição Geométrica ao Vivo */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          padding: '20px 28px',
          borderRadius: '16px',
          backgroundColor: 'rgba(6, 78, 59, 0.25)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
        }}
      >
        {[
          { label: '○ elipse externa', val: '303,1 × 299,2' },
          { label: '○ elipse interna', val: '140,5 × 154,1' },
          { label: '∠ corte da boca', val: '37,9°' },
          { label: '● ponto central', val: 'r 72' },
        ].map((item, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '1.15rem',
              fontWeight: 600,
            }}
          >
            <span style={{ color: '#d1fae5' }}>{item.label}</span>
            <span style={{ color: accentColor, fontWeight: 800 }}>{item.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

