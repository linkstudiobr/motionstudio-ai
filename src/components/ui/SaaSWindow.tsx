import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { AnimatedCounter } from '../typography/AnimatedCounter';
import { EASINGS } from '../../utilities/easing';

export interface SaaSStat {
  label: string;
  value: number;
}

interface SaaSWindowProps {
  title?: string;
  subtitle?: string;
  accentColor?: string;
  stats?: SaaSStat[];
  chartProgress?: number;
}

export const SaaSWindow: React.FC<SaaSWindowProps> = ({
  title = 'painel.centrato.ai',
  subtitle = 'visão geral · 30 dias',
  accentColor = '#10b981',
  stats = [
    { label: 'visitas', value: 12480 },
    { label: 'cliques', value: 3214 },
    { label: 'pedidos', value: 187 },
  ],
  chartProgress = 0.72,
}) => {
  const frame = useCurrentFrame();

  const windowScale = interpolate(frame, [0, 25], [0.85, 1], {
    easing: EASINGS.easeOutExpo,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const windowOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Animação da linha do gráfico
  const lineDraw = interpolate(frame, [15, 60], [1000, 0], {
    easing: EASINGS.easeInOutCubic,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Trajetória SVG do gráfico de área
  const points = [
    { x: 30, y: 140 },
    { x: 80, y: 110 },
    { x: 130, y: 130 },
    { x: 190, y: 80 },
    { x: 260, y: 100 },
    { x: 330, y: 50 },
    { x: 410, y: 75 },
    { x: 490, y: 35 },
    { x: 570, y: 60 },
    { x: 650, y: 20 },
  ];

  const pathD = points.reduce((acc, p, idx) => {
    return idx === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  const areaD = `${pathD} L 650 180 L 30 180 Z`;

  // Ponto da cabeça brilhante
  const headPoint = points[points.length - 1];

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '740px',
        borderRadius: '24px',
        backgroundColor: '#0a130f',
        border: '1.5px solid rgba(16, 185, 129, 0.35)',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.75), 0 0 35px rgba(16, 185, 129, 0.25)',
        overflow: 'hidden',
        transform: `scale(${windowScale})`,
        opacity: windowOpacity,
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Barra de Janela Estilo macOS */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 24px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          backgroundColor: '#060d0a',
        }}
      >
        <div style={{ display: 'flex', gap: '8px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff5f56' }} />
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#27c93f' }} />
        </div>

        {/* Pílula de URL */}
        <div
          style={{
            padding: '5px 20px',
            borderRadius: '20px',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            fontSize: '0.95rem',
            color: '#a7f3d0',
            fontFamily: 'monospace',
            letterSpacing: '0.05em',
          }}
        >
          {title}
        </div>

        <div style={{ width: '52px' }} />
      </div>

      {/* Conteúdo do Dashboard */}
      <div style={{ padding: '24px 28px' }}>
        <div
          style={{
            fontSize: '1.1rem',
            fontWeight: 700,
            color: '#6ee7b7',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: '18px',
          }}
        >
          {subtitle}
        </div>

        {/* 3 Cartões de Métricas */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
          {stats.map((s, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'rgba(16, 185, 129, 0.06)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                borderRadius: '16px',
                padding: '16px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontSize: '0.95rem',
                  color: '#94a3b8',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  marginBottom: '4px',
                }}
              >
                {s.label}
              </div>
              <AnimatedCounter from={0} to={s.value} fontSize="2.8rem" color="#ffffff" />
            </div>
          ))}
        </div>

        {/* Gráfico de Linha Vetorial com Gradiente */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '180px',
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            overflow: 'hidden',
          }}
        >
          <svg viewBox="0 0 680 180" width="100%" height="100%">
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Linhas de Grade de Fundo */}
            {[45, 90, 135].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="680"
                y2={y}
                stroke="rgba(255, 255, 255, 0.06)"
                strokeDasharray="4,4"
              />
            ))}

            {/* Preenchimento de Área */}
            <path d={areaD} fill="url(#chartGrad)" />

            {/* Linha Contínua */}
            <path
              d={pathD}
              fill="none"
              stroke="#10b981"
              strokeWidth="4"
              strokeDasharray="1000"
              strokeDashoffset={lineDraw}
            />

            {/* Cabeça Brilhante da Linha */}
            <circle
              cx={headPoint.x}
              cy={headPoint.y}
              r="7"
              fill="#ffffff"
              filter="drop-shadow(0 0 8px #10b981)"
            />
          </svg>
        </div>

        {/* Barra Inferior com Indicador de Meta */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '20px',
            paddingTop: '16px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <span style={{ fontSize: '1.05rem', color: '#94a3b8', fontWeight: 600 }}>
            Progresso de conversão:
          </span>
          <span style={{ fontSize: '1.25rem', color: '#34d399', fontWeight: 900 }}>
            {Math.round(chartProgress * 100)}% da meta
          </span>
        </div>
      </div>
    </div>
  );
};

