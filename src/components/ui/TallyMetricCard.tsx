import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { TrendingUp, ArrowUpRight } from 'lucide-react';
import { EASINGS } from '../../utilities/easing';

interface TallyMetricCardProps {
  amount?: string;
  trend?: string;
  title?: string;
  accentColor?: string;
}

export const TallyMetricCard: React.FC<TallyMetricCardProps> = ({
  amount = '$1,284.38',
  trend = '+24.6%',
  title = 'Your revenue today',
  accentColor = '#ff5500',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrada com spring elástico suave
  const enterSpr = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
  });

  // Flutuação contínua em 3D
  const floatY = Math.sin(frame * 0.05) * 8;
  const rotateX = Math.cos(frame * 0.04) * 3;
  const rotateY = Math.sin(frame * 0.03) * -4;

  // Animação de crescimento do gráfico
  const chartLength = 600;
  const chartOffset = interpolate(frame, [10, 60], [chartLength, 0], {
    easing: EASINGS.easeOutExpo,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Pontos da curva suave
  const points = [
    { x: 20, y: 110 },
    { x: 90, y: 95 },
    { x: 160, y: 105 },
    { x: 240, y: 70 },
    { x: 320, y: 85 },
    { x: 400, y: 40 },
    { x: 480, y: 55 },
    { x: 560, y: 15 },
  ];

  const pathD = points.reduce((acc, p, idx) => {
    return idx === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  const areaD = `${pathD} L 560 130 L 20 130 Z`;

  return (
    <div
      style={{
        position: 'relative',
        perspective: '1200px',
        width: '100%',
        maxWidth: '680px',
      }}
    >
      {/* Sombra 3D suave projetada */}
      <div
        style={{
          position: 'absolute',
          inset: '30px',
          background: 'rgba(0, 0, 0, 0.35)',
          filter: 'blur(35px)',
          transform: `translateY(${40 + floatY}px) scale(0.95)`,
          borderRadius: '32px',
          zIndex: 1,
        }}
      />

      {/* Cartão Branco Estilo Tally */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          backgroundColor: '#ffffff',
          borderRadius: '32px',
          padding: '36px 40px',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.15), 0 1px 3px rgba(0, 0, 0, 0.08)',
          transform: `scale(${enterSpr}) translateY(${floatY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          fontFamily: "'Plus Jakarta Sans', Inter, -apple-system, sans-serif",
        }}
      >
        {/* Cabeçalho do Cartão */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              color: '#64748b',
              letterSpacing: '0.04em',
            }}
          >
            {title}
          </span>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: '20px',
              backgroundColor: '#ecfdf5',
              color: '#059669',
              fontSize: '1.05rem',
              fontWeight: 800,
            }}
          >
            <TrendingUp size={18} strokeWidth={2.6} />
            <span>{trend}</span>
          </div>
        </div>

        {/* Número Monumental */}
        <div
          style={{
            fontSize: '5.2rem',
            fontWeight: 900,
            color: '#0f172a',
            letterSpacing: '-0.04em',
            lineHeight: 1,
            margin: '4px 0',
          }}
        >
          {amount}
        </div>

        {/* Gráfico de Área com Gradiente Suave */}
        <div
          style={{
            width: '100%',
            height: '130px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <svg viewBox="0 0 580 130" width="100%" height="100%">
            <defs>
              <linearGradient id="tallyGreenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Linhas guias horizontais */}
            {[35, 75, 115].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="580"
                y2={y}
                stroke="#f1f5f9"
                strokeWidth="1.5"
                strokeDasharray="4,4"
              />
            ))}

            {/* Preenchimento de Área */}
            <path d={areaD} fill="url(#tallyGreenGrad)" />

            {/* Linha Principal Suave */}
            <path
              d={pathD}
              fill="none"
              stroke="#10b981"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={chartLength}
              strokeDashoffset={chartOffset}
            />

            {/* Ponto indicador animado na extremidade */}
            <circle
              cx={points[points.length - 1].x}
              cy={points[points.length - 1].y}
              r="6.5"
              fill="#ffffff"
              stroke="#10b981"
              strokeWidth="3.5"
            />
          </svg>
        </div>

        {/* Rodapé: Três Mini-Estatísticas Rápidas */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '16px',
            borderTop: '1px solid #f1f5f9',
          }}
        >
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#94a3b8' }}>ORDERS</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e293b' }}>38 orders</div>
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#94a3b8' }}>AOV</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e293b' }}>$33.79</div>
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#94a3b8' }}>CONV. RATE</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#10b981' }}>3.4%</div>
          </div>
        </div>
      </div>
    </div>
  );
};

