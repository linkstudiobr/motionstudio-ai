import React from 'react';
import { interpolate, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene05MotionDesign3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Rotações rápidas e mecânicas com inércia
  const rotation3D = frame * 2.2;
  const pulseScale = 1 + Math.sin(frame * 0.12) * 0.08;

  // Entrada em camadas dos HUDs e elementos
  const hudSpring = spring({ frame, fps, config: { damping: 12, stiffness: 100 } });
  const textSlide = spring({ frame: frame - 15, fps, config: { damping: 14 } });

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: '#050814',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Background Dinâmico com Grid e Gradientes em Camadas */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 50%, rgba(127, 0, 255, 0.25) 0%, rgba(0, 242, 254, 0.1) 50%, #050814 90%)',
        }}
      />

      {/* Grid de Linhas de Perspectiva Tecnológica */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(0, 242, 254, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.08) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          transform: 'perspective(600px) rotateX(25deg)',
          transformOrigin: 'center bottom',
          opacity: 0.7,
        }}
      />

      {/* Elemento 1: HUD Holográfico Circular com Rotações Opostas */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${hudSpring * pulseScale})`,
          width: 720,
          height: 720,
          pointerEvents: 'none',
        }}
      >
        <svg width="720" height="720" viewBox="0 0 720 720">
          <defs>
            <linearGradient id="neonCyan" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00F2FE" />
              <stop offset="100%" stopColor="#38EF7D" />
            </linearGradient>
            <linearGradient id="neonPurple" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7F00FF" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>

          {/* Anel Externo Giratório Sentido Horário */}
          <g transform={`rotate(${rotation3D}, 360, 360)`}>
            <circle cx="360" cy="360" r="320" stroke="url(#neonCyan)" strokeWidth="2" strokeDasharray="40 25 15 25" fill="none" opacity="0.6" />
            <circle cx="360" cy="360" r="300" stroke="#00F2FE" strokeWidth="1" strokeDasharray="6 8" fill="none" opacity="0.4" />
          </g>

          {/* Anel Intermediário Giratório Sentido Anti-Horário */}
          <g transform={`rotate(${-rotation3D * 1.5}, 360, 360)`}>
            <circle cx="360" cy="360" r="240" stroke="url(#neonPurple)" strokeWidth="3" strokeDasharray="80 50 20 50" fill="none" opacity="0.8" />
            <line x1="360" y1="100" x2="360" y2="130" stroke="#38EF7D" strokeWidth="4" />
            <line x1="360" y1="590" x2="360" y2="620" stroke="#38EF7D" strokeWidth="4" />
            <line x1="100" y1="360" x2="130" y2="360" stroke="#38EF7D" strokeWidth="4" />
            <line x1="590" y1="360" x2="620" y2="360" stroke="#38EF7D" strokeWidth="4" />
          </g>

          {/* Cubo Tridimensional Wireframe Projetado no Centro */}
          <g transform={`rotate(${rotation3D * 0.8}, 360, 360)`}>
            {/* Vértices e Arestas do Cubo */}
            <polygon points="300,300 420,300 420,420 300,420" stroke="#00F2FE" strokeWidth="2.5" fill="rgba(0,242,254,0.06)" />
            <polygon points="340,260 460,260 460,380 340,380" stroke="#A855F7" strokeWidth="2" fill="rgba(168,85,247,0.06)" />
            <line x1="300" y1="300" x2="340" y2="260" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="420" y1="300" x2="460" y2="260" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="420" y1="420" x2="460" y2="380" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="300" y1="420" x2="340" y2="380" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="360" cy="360" r="16" fill="#38EF7D" style={{ filter: 'drop-shadow(0 0 16px #38EF7D)' }} />
          </g>
        </svg>
      </div>

      {/* Tipografia Cinética em Alta Velocidade no Topo */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 120,
          right: 120,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: '0.25em',
            color: '#38EF7D',
            textTransform: 'uppercase',
            marginBottom: 10,
          }}
        >
          COMPOSIÇÃO EM CAMADAS // THREE.JS // MOTION DESIGN
        </div>
        <div
          style={{
            fontSize: 60,
            fontWeight: 900,
            letterSpacing: '0.08em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
            opacity: textSlide,
            transform: `translateY(${(1 - textSlide) * 40}px)`,
            textShadow: '0 0 35px rgba(0, 242, 254, 0.8), 0 0 10px rgba(255,255,255,0.9)',
          }}
        >
          ANIMAÇÃO 3D & EFEITOS VISUAIS
        </div>
      </div>

      {/* Cards de Métricas e Camadas em Parallax (Inferior Esquerdo e Direito) */}
      <div
        style={{
          position: 'absolute',
          bottom: 70,
          left: 120,
          width: 420,
          backgroundColor: 'rgba(11, 17, 36, 0.85)',
          borderRadius: 16,
          border: '1px solid #00F2FE',
          padding: '20px 24px',
          boxShadow: '0 0 30px rgba(0, 242, 254, 0.2)',
        }}
      >
        <div style={{ color: '#00F2FE', fontSize: 16, fontWeight: 800, marginBottom: 8 }}>
          CAMADAS DE MOTION RENDERIZADAS:
        </div>
        <div style={{ color: '#E2E8F0', fontSize: 15, lineHeight: 1.6, fontFamily: 'monospace' }}>
          • CAMADA 01: Geometrias 3D Wireframe<br />
          • CAMADA 02: Tipografia Cinética GSAP<br />
          • CAMADA 03: Iluminação Volumétrica Neon
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 70,
          right: 120,
          width: 420,
          backgroundColor: 'rgba(11, 17, 36, 0.85)',
          borderRadius: 16,
          border: '1px solid #A855F7',
          padding: '20px 24px',
          boxShadow: '0 0 30px rgba(127, 0, 255, 0.2)',
        }}
      >
        <div style={{ color: '#A855F7', fontSize: 16, fontWeight: 800, marginBottom: 8 }}>
          PIPELINE DE PERFORMANCE:
        </div>
        <div style={{ color: '#E2E8F0', fontSize: 15, lineHeight: 1.6, fontFamily: 'monospace' }}>
          • Frame Rate: 30.00 FPS Determinístico<br />
          • Shaders GLSL: Raymarching & Glow<br />
          • Z-Depth: 3 Planos Reais de Parallax
        </div>
      </div>
    </div>
  );
};

