import React from 'react';
import { interpolate, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene01Imaginacao: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Partícula inicial e expansão da rede neural (0 a 120 frames)
  const particleScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80, mass: 0.8 },
  });

  const networkOpacity = interpolate(frame, [30, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cameraZoom = interpolate(frame, [0, 300], [1, 1.45], {
    extrapolateRight: 'clamp',
  });

  // 2. Revelação da cidade futurista / nebulosa (100 a 300 frames)
  const cityOpacity = interpolate(frame, [90, 160], [0, 0.85], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3. Tipografia Cinética: "IMAGINE. CRIE. TRANSFORME." (140 a 300 frames)
  const textReveal1 = spring({ frame: frame - 130, fps, config: { damping: 14 } });
  const textReveal2 = spring({ frame: frame - 160, fps, config: { damping: 14 } });
  const textReveal3 = spring({ frame: frame - 190, fps, config: { damping: 14 } });

  // Posição de nós da rede neural
  const nodes = [
    { x: 960, y: 540, r: 12, color: '#00F2FE' },
    { x: 760, y: 380, r: 8, color: '#A855F7' },
    { x: 1160, y: 380, r: 8, color: '#38EF7D' },
    { x: 680, y: 640, r: 7, color: '#00F2FE' },
    { x: 1240, y: 640, r: 7, color: '#A855F7' },
    { x: 860, y: 720, r: 9, color: '#38EF7D' },
    { x: 1060, y: 720, r: 9, color: '#00F2FE' },
    { x: 540, y: 460, r: 6, color: '#A855F7' },
    { x: 1380, y: 460, r: 6, color: '#00F2FE' },
  ];

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: '#050814',
        position: 'relative',
        overflow: 'hidden',
        transform: `scale(${cameraZoom})`,
        transformOrigin: 'center center',
      }}
    >
      {/* Camada 1: Fundo com Gradiente Radial Profundo e Poeira Estelar */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 50%, #0F172A 0%, #050814 75%, #02040A 100%)',
        }}
      />

      {/* Camada 2: Cidade Futurista Silhuetada em Wireframe & Neon */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 580,
          opacity: cityOpacity,
          pointerEvents: 'none',
        }}
      >
        <svg width="1920" height="580" viewBox="0 0 1920 580" fill="none">
          <defs>
            <linearGradient id="cityGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00F2FE" stopOpacity="0.4" />
              <stop offset="60%" stopColor="#7F00FF" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#050814" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="beamGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00F2FE" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#00F2FE" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Feixes de Luz Volumétrica Vertical */}
          <polygon points="400,0 480,580 320,580" fill="url(#beamGrad)" opacity="0.3" />
          <polygon points="1450,0 1560,580 1340,580" fill="url(#beamGrad)" opacity="0.25" />
          <polygon points="960,50 1020,580 900,580" fill="url(#beamGrad)" opacity="0.4" />

          {/* Arranha-céus Futuristas em Camadas */}
          <rect x="220" y="240" width="140" height="340" fill="#0B132B" stroke="#00F2FE" strokeWidth="1.5" opacity="0.6" />
          <rect x="420" y="160" width="180" height="420" fill="#0E1A38" stroke="#7F00FF" strokeWidth="1.5" opacity="0.7" />
          <rect x="650" y="290" width="120" height="290" fill="#0B132B" stroke="#00F2FE" strokeWidth="1.5" opacity="0.5" />
          <rect x="850" y="120" width="220" height="460" fill="#112248" stroke="#00F2FE" strokeWidth="2" opacity="0.8" />
          <rect x="1150" y="220" width="160" height="360" fill="#0E1A38" stroke="#7F00FF" strokeWidth="1.5" opacity="0.7" />
          <rect x="1380" y="180" width="190" height="400" fill="#112248" stroke="#38EF7D" strokeWidth="1.5" opacity="0.6" />
          <rect x="1620" y="260" width="150" height="320" fill="#0B132B" stroke="#00F2FE" strokeWidth="1.5" opacity="0.5" />

          {/* Linhas de Tráfego / Dados Voadores */}
          <path d="M 0 460 Q 480 430 960 480 T 1920 440" stroke="#00F2FE" strokeWidth="2" strokeDasharray="12 18" opacity="0.6" />
          <path d="M 0 510 Q 560 480 1120 520 T 1920 490" stroke="#A855F7" strokeWidth="2" strokeDasharray="16 22" opacity="0.5" />
        </svg>
      </div>

      {/* Camada 3: Rede Neural de Conexões Digitais 3D */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: networkOpacity,
          pointerEvents: 'none',
        }}
      >
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          {/* Linhas de Sinapse entre Nós */}
          <line x1="960" y1="540" x2="760" y2="380" stroke="#00F2FE" strokeWidth="2" opacity="0.7" />
          <line x1="960" y1="540" x2="1160" y2="380" stroke="#38EF7D" strokeWidth="2" opacity="0.7" />
          <line x1="960" y1="540" x2="680" y2="640" stroke="#A855F7" strokeWidth="2" opacity="0.6" />
          <line x1="960" y1="540" x2="1240" y2="640" stroke="#00F2FE" strokeWidth="2" opacity="0.6" />
          <line x1="960" y1="540" x2="860" y2="720" stroke="#38EF7D" strokeWidth="2" opacity="0.6" />
          <line x1="960" y1="540" x2="1060" y2="720" stroke="#A855F7" strokeWidth="2" opacity="0.6" />
          <line x1="760" y1="380" x2="540" y2="460" stroke="#A855F7" strokeWidth="1.5" opacity="0.5" />
          <line x1="1160" y1="380" x2="1380" y2="460" stroke="#00F2FE" strokeWidth="1.5" opacity="0.5" />

          {/* Anéis de Pulso Quântico em Torno do Núcleo Central */}
          <circle
            cx="960"
            cy="540"
            r={30 + Math.sin(frame * 0.1) * 15}
            stroke="#00F2FE"
            strokeWidth="1.5"
            fill="none"
            opacity="0.4"
          />
          <circle
            cx="960"
            cy="540"
            r={65 + Math.cos(frame * 0.08) * 20}
            stroke="#7F00FF"
            strokeWidth="1.5"
            fill="none"
            opacity="0.3"
          />

          {/* Nós da Rede com Glow */}
          {nodes.map((node, i) => (
            <g key={i}>
              <circle
                cx={node.x}
                cy={node.y}
                r={node.r * Math.max(0.1, particleScale)}
                fill={node.color}
                style={{ filter: `drop-shadow(0 0 16px ${node.color})` }}
              />
              <circle
                cx={node.x}
                cy={node.y}
                r={node.r * 1.8 * Math.max(0.1, particleScale)}
                stroke={node.color}
                strokeWidth="1"
                fill="none"
                opacity="0.5"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Camada 4: Tipografia Cinética Sci-Fi "IMAGINE. CRIE. TRANSFORME." */}
      <div
        style={{
          position: 'absolute',
          top: 130,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 36,
          zIndex: 10,
        }}
      >
        <div
          style={{
            fontSize: 54,
            fontWeight: 900,
            letterSpacing: '0.15em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
            opacity: textReveal1,
            transform: `translateY(${(1 - textReveal1) * 30}px)`,
            textShadow: '0 0 35px rgba(0, 242, 254, 0.8), 0 0 12px rgba(255,255,255,0.9)',
          }}
        >
          IMAGINE.
        </div>
        <div
          style={{
            fontSize: 54,
            fontWeight: 900,
            letterSpacing: '0.15em',
            color: '#00F2FE',
            textTransform: 'uppercase',
            opacity: textReveal2,
            transform: `translateY(${(1 - textReveal2) * 30}px)`,
            textShadow: '0 0 35px rgba(0, 242, 254, 0.9), 0 0 15px rgba(56, 239, 125, 0.6)',
          }}
        >
          CRIE.
        </div>
        <div
          style={{
            fontSize: 54,
            fontWeight: 900,
            letterSpacing: '0.15em',
            color: '#A855F7',
            textTransform: 'uppercase',
            opacity: textReveal3,
            transform: `translateY(${(1 - textReveal3) * 30}px)`,
            textShadow: '0 0 35px rgba(168, 85, 247, 0.9), 0 0 15px rgba(127, 0, 255, 0.6)',
          }}
        >
          TRANSFORME.
        </div>
      </div>

      {/* Badge Superior Tecnológico */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '8px 24px',
          borderRadius: 30,
          backgroundColor: 'rgba(15, 23, 42, 0.75)',
          border: '1px solid rgba(0, 242, 254, 0.4)',
          color: '#00F2FE',
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          boxShadow: '0 0 20px rgba(0, 242, 254, 0.25)',
          opacity: interpolate(frame, [15, 45], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        PRODUÇÃO AUDIOVISUAL COM IA
      </div>
    </div>
  );
};

