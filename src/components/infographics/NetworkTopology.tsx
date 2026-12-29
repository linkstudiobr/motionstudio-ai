import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { Wifi, Laptop, Database, Cctv, ShieldCheck } from 'lucide-react';

interface NetworkTopologyProps {
  color?: string;
  accentColor?: string;
  alertColor?: string;
}

export const NetworkTopology: React.FC<NetworkTopologyProps> = ({
  color = '#38bdf8',
  accentColor = '#00f2fe',
  alertColor = '#ff007f',
}) => {
  const frame = useCurrentFrame();

  // Pulso determinístico de tráfego de dados ao longo dos cabos de fibra ótica
  const pulseA = (frame * 0.05) % 1;
  const pulseB = ((frame * 0.05) + 0.5) % 1;

  // Leds do rack piscando com base no frame
  const led1 = Math.sin(frame * 0.4) > 0;
  const led2 = Math.cos(frame * 0.5) > 0;
  const led3 = Math.sin(frame * 0.3 + 1) > 0;

  const nodes = [
    { id: 'classes', name: 'SALAS DE AULA', desc: 'WI-FI 6 • TABLETS', x: 140, y: 150, Icon: Wifi },
    { id: 'lab', name: 'LAB DE INFORMÁTICA', desc: '40 ESTAÇÕES PC', x: 740, y: 150, Icon: Laptop },
    { id: 'admin', name: 'ADMIN & FINANCEIRO', desc: 'DADOS CRÍTICOS', x: 140, y: 650, Icon: Database },
    { id: 'iot', name: 'CFTV & IOT CAMPUS', desc: 'SENSORES & CÂMERAS', x: 740, y: 650, Icon: Cctv },
  ];

  const centerX = 440;
  const centerY = 400;

  return (
    <div
      style={{
        position: 'relative',
        width: '880px',
        height: '800px',
        margin: '0 auto',
      }}
    >
      <svg viewBox="0 0 880 800" width="100%" height="100%">
        <defs>
          <linearGradient id="fiberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accentColor} />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>

          <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* CABOS DE FIBRA ÓTICA E LINHAS DE TRANSMISSÃO */}
        {nodes.map((node, i) => {
          return (
            <g key={i}>
              {/* Linha de fundo / Bainha do cabo */}
              <line
                x1={centerX}
                y1={centerY}
                x2={node.x}
                y2={node.y}
                stroke="rgba(15, 23, 42, 0.8)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              {/* Núcleo de fibra ótica iluminado */}
              <line
                x1={centerX}
                y1={centerY}
                x2={node.x}
                y2={node.y}
                stroke={color}
                strokeWidth="2.5"
                strokeDasharray="8,6"
                opacity="0.6"
              />

              {/* Pacote de dados 1 fluindo para fora */}
              <circle
                cx={interpolate(pulseA, [0, 1], [centerX, node.x])}
                cy={interpolate(pulseA, [0, 1], [centerY, node.y])}
                r="6"
                fill={accentColor}
                filter="url(#neonGlow)"
              />
              {/* Pacote de dados 2 fluindo de volta */}
              <circle
                cx={interpolate(pulseB, [0, 1], [node.x, centerX])}
                cy={interpolate(pulseB, [0, 1], [node.y, centerY])}
                r="5"
                fill="#ffffff"
                filter="url(#neonGlow)"
              />
            </g>
          );
        })}

        {/* NÓ CENTRAL: RACK SERVIDOR / SWITCH CORE / FIREWALL */}
        <g transform={`translate(${centerX - 95}, ${centerY - 105})`}>
          {/* Halo de proteção central */}
          <circle
            cx="95"
            cy="105"
            r="120"
            fill="none"
            stroke={accentColor}
            strokeWidth="2"
            strokeDasharray="8,5"
            opacity="0.45"
          />
          {/* Gabinete Rack Metálico */}
          <rect
            x="10"
            y="20"
            width="170"
            height="170"
            rx="14"
            fill="#090d16"
            stroke={accentColor}
            strokeWidth="3.5"
            filter="url(#neonGlow)"
          />
          {/* Unidades de Servidores 1U/2U */}
          {[0, 1, 2, 3].map((slot) => (
            <g key={slot} transform={`translate(22, ${36 + slot * 32})`}>
              <rect x="0" y="0" width="146" height="24" rx="4" fill="#0f172a" stroke="#1e293b" />
              {/* Slots de portas de rede Ethernet */}
              <rect x="8" y="7" width="44" height="10" rx="2" fill="#020617" />
              {/* LEDs de atividade em tempo real */}
              <circle cx="70" cy="12" r="3.5" fill={led1 ? '#10b981' : '#064e3b'} />
              <circle cx="84" cy="12" r="3.5" fill={led2 ? '#00f2fe' : '#0369a1'} />
              <circle cx="98" cy="12" r="3.5" fill={led3 ? '#38bdf8' : '#0284c7'} />
              <circle cx="112" cy="12" r="3.5" fill={slot === 0 ? alertColor : '#10b981'} />
              <line x1="124" y1="12" x2="140" y2="12" stroke="#334155" strokeWidth="2" />
            </g>
          ))}
          {/* Etiqueta Central */}
          <rect x="35" y="162" width="120" height="24" rx="4" fill="#00f2fe" opacity="0.95" />
          <text
            x="95"
            y="178"
            fill="#000000"
            fontSize="11"
            fontWeight="900"
            textAnchor="middle"
            fontFamily="monospace"
          >
            CORE SWITCH // FW
          </text>
        </g>
      </svg>

      {/* Cartões HTML dos Nós Periféricos com Lucide Icons e Tipografia Escalada */}
      {nodes.map((node, i) => {
        const NodeIcon = node.Icon;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${(node.x / 880) * 100}%`,
              top: `${(node.y / 800) * 100}%`,
              transform: 'translate(-50%, -50%)',
              width: '320px',
              padding: '18px 24px',
              borderRadius: '18px',
              backgroundColor: 'rgba(11, 19, 36, 0.92)',
              border: `2px solid ${accentColor}aa`,
              backdropFilter: 'blur(16px)',
              boxShadow: `0 12px 35px rgba(0, 0, 0, 0.7), 0 0 25px ${accentColor}44`,
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
              zIndex: 20,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(0, 242, 254, 0.12)',
                width: '64px',
                height: '64px',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: `1.5px solid ${accentColor}66`,
                flexShrink: 0,
              }}
            >
              <NodeIcon size={32} color={accentColor} strokeWidth={2.2} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <span
                style={{
                  fontSize: '1.45rem',
                  fontWeight: 900,
                  color: '#ffffff',
                  letterSpacing: '0.04em',
                  lineHeight: 1.1,
                }}
              >
                {node.name}
              </span>
              <span
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 800,
                  color: accentColor,
                  letterSpacing: '0.08em',
                }}
              >
                {node.desc}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
