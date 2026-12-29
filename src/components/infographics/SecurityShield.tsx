import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { AnimatedCounter } from '../typography/AnimatedCounter';
import { Globe, Lock, Zap, ShieldCheck } from 'lucide-react';

interface SecurityShieldProps {
  accentColor?: string;
  shieldColor?: string;
}

export const SecurityShield: React.FC<SecurityShieldProps> = ({
  accentColor = '#00f2fe',
  shieldColor = '#10b981',
}) => {
  const frame = useCurrentFrame();

  // Rotação sutil do anel cibernético
  const rotation = (frame * 0.6) % 360;
  // Laser scanner subindo e descendo
  const scanY = interpolate(Math.sin(frame * 0.12), [-1, 1], [40, 240]);
  // Pulso do escudo
  const shieldPulse = interpolate(Math.sin(frame * 0.15), [-1, 1], [0.96, 1.04]);

  const securityPillars = [
    { title: 'FILTRO WEB CIPA / LGPD', detail: 'Bloqueio estrito de conteúdo nocivo e sites maliciosos', Icon: Globe, color: '#10b981' },
    { title: 'SEGMENTAÇÃO VLAN ZERO-TRUST', detail: 'Rede dos alunos 100% isolada dos dados administrativos', Icon: Lock, color: '#00f2fe' },
    { title: 'FIREWALL NEXT-GEN & IPS', detail: 'Defesa ativa contra ransomwares e ataques em tempo real', Icon: Zap, color: '#ff007f' },
  ];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '36px',
        width: '100%',
        maxWidth: '860px',
      }}
    >
      {/* Escudo Holográfico 3D/Vetorial com Scanner */}
      <div
        style={{
          position: 'relative',
          width: '320px',
          height: '320px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${shieldPulse})`,
        }}
      >
        <svg viewBox="0 0 280 280" width="100%" height="100%">
          <defs>
            <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#00f2fe" />
            </linearGradient>
            <filter id="shieldGlow">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Anel Externo Giratório de Defesa */}
          <g transform={`rotate(${rotation} 140 140)`}>
            <circle
              cx="140"
              cy="140"
              r="125"
              fill="none"
              stroke="#00f2fe"
              strokeWidth="2.5"
              strokeDasharray="20,15,40,10"
              opacity="0.6"
            />
          </g>

          {/* Anel Interno em Contra-Rotação */}
          <g transform={`rotate(${-rotation * 1.5} 140 140)`}>
            <circle
              cx="140"
              cy="140"
              r="105"
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeDasharray="10,20,30,15"
              opacity="0.5"
            />
          </g>

          {/* Forma do Escudo Cibernético */}
          <path
            d="M 140 30 Q 210 50 210 120 Q 210 200 140 240 Q 70 200 70 120 Q 70 50 140 30 Z"
            fill="rgba(16, 185, 129, 0.12)"
            stroke="url(#shieldGrad)"
            strokeWidth="4.5"
            filter="url(#shieldGlow)"
          />

          {/* Linha do Laser de Varredura Antivírus */}
          <line
            x1="80"
            y1={scanY}
            x2="200"
            y2={scanY}
            stroke="#00f2fe"
            strokeWidth="3"
            filter="url(#shieldGlow)"
            opacity="0.85"
          />

          {/* Checkmark de Segurança Central */}
          <path
            d="M 115 135 L 132 155 L 170 110"
            fill="none"
            stroke="#ffffff"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#shieldGlow)"
          />
        </svg>
      </div>

      {/* Cartões de Métricas e Contadores Animados */}
      <div
        style={{
          display: 'flex',
          gap: '24px',
          width: '100%',
        }}
      >
        <div
          style={{
            flex: 1,
            padding: '20px 24px',
            borderRadius: '18px',
            backgroundColor: 'rgba(16, 185, 129, 0.12)',
            border: '2px solid rgba(16, 185, 129, 0.45)',
            textAlign: 'center',
            boxShadow: '0 12px 35px rgba(0, 0, 0, 0.6), 0 0 25px rgba(16, 185, 129, 0.25)',
          }}
        >
          <AnimatedCounter from={0} to={100} suffix="%" color="#10b981" fontSize="4.6rem" />
          <div
            style={{
              fontSize: '1.25rem',
              fontWeight: 900,
              color: '#f0fdf4',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginTop: '6px',
            }}
          >
            TRÁFEGO BLINDADO
          </div>
        </div>

        <div
          style={{
            flex: 1,
            padding: '20px 24px',
            borderRadius: '18px',
            backgroundColor: 'rgba(0, 242, 254, 0.12)',
            border: '2px solid rgba(0, 242, 254, 0.45)',
            textAlign: 'center',
            boxShadow: '0 12px 35px rgba(0, 0, 0, 0.6), 0 0 25px rgba(0, 242, 254, 0.25)',
          }}
        >
          <AnimatedCounter from={0} to={24} suffix="/7" color="#00f2fe" fontSize="4.6rem" />
          <div
            style={{
              fontSize: '1.25rem',
              fontWeight: 900,
              color: '#f0fdf4',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginTop: '6px',
            }}
          >
            MONITORAMENTO ATIVO
          </div>
        </div>
      </div>

      {/* Lista dos Pilares da Proteção com Lucide Icons */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          width: '100%',
        }}
      >
        {securityPillars.map((pillar, idx) => {
          const PillarIcon = pillar.Icon;
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                padding: '18px 26px',
                borderRadius: '16px',
                backgroundColor: 'rgba(15, 23, 42, 0.92)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderLeft: `5px solid ${pillar.color}`,
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.5)',
              }}
            >
              <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '12px',
                  backgroundColor: `${pillar.color}1a`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: `1px solid ${pillar.color}44`,
                  flexShrink: 0,
                }}
              >
                <PillarIcon size={28} color={pillar.color} strokeWidth={2.4} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                <span
                  style={{
                    fontSize: '1.45rem',
                    fontWeight: 900,
                    color: '#ffffff',
                    letterSpacing: '0.04em',
                  }}
                >
                  {pillar.title}
                </span>
                <span
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 500,
                    color: '#94a3b8',
                    lineHeight: 1.3,
                  }}
                >
                  {pillar.detail}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
