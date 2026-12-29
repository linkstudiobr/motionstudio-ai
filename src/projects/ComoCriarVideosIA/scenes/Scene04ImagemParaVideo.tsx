import React from 'react';
import { interpolate, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene04ImagemParaVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Movimento de flutuação orgânica do astronauta em gravidade zero
  const floatY = Math.sin(frame * 0.05) * 25;
  const floatRotate = Math.cos(frame * 0.03) * 6;

  // Zoom dinâmico da câmera
  const cameraZoom = interpolate(frame, [0, 390], [1, 1.25], {
    extrapolateRight: 'clamp',
  });

  // Movimento de rotação do produto 3D (segunda metade do shot)
  const productRotation = interpolate(frame, [180, 390], [0, 360], {
    extrapolateLeft: 'clamp',
  });

  // Partículas cósmicas em trânsito
  const particleOffset = (frame * 5) % 1920;

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: '#050814',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Inter', sans-serif",
        transform: `scale(${cameraZoom})`,
        transformOrigin: 'center center',
      }}
    >
      {/* Background Espacial Profundo com Nebulosa Volumétrica */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 75% 30%, rgba(127, 0, 255, 0.35) 0%, rgba(0, 242, 254, 0.15) 45%, #050814 85%)',
        }}
      />

      {/* Partículas de Poeira Cósmica em Movimento Rápido */}
      {[...Array(24)].map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: (i % 3) + 2,
            height: (i % 3) + 2,
            borderRadius: '50%',
            backgroundColor: i % 2 === 0 ? '#00F2FE' : '#A855F7',
            top: (i * 45) % 1080,
            left: (i * 90 + particleOffset) % 1920,
            boxShadow: '0 0 10px #00F2FE',
            opacity: 0.65,
          }}
        />
      ))}

      {/* Top Banner de Processo: IMAGE-TO-VIDEO SYNTHESIS */}
      <div
        style={{
          position: 'absolute',
          top: 50,
          left: 120,
          right: 120,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              padding: '6px 16px',
              borderRadius: 6,
              backgroundColor: '#38EF7D',
              color: '#050814',
              fontSize: 14,
              fontWeight: 900,
            }}
          >
            LIVE MOTION
          </div>
          <span style={{ color: '#00F2FE', fontSize: 22, fontWeight: 800, letterSpacing: '0.12em' }}>
            IMAGE-TO-VIDEO DIFFUSION ENGINE
          </span>
        </div>
        <div
          style={{
            color: '#FFFFFF',
            fontSize: 16,
            fontFamily: 'monospace',
            backgroundColor: 'rgba(15, 23, 42, 0.8)',
            padding: '8px 20px',
            borderRadius: 20,
            border: '1px solid rgba(0, 242, 254, 0.3)',
          }}
        >
          INTERPOLAÇÃO TEMPORAL: 30.00 FPS CONTÍNUO
        </div>
      </div>

      {/* Sujeito Principal 1: Astronauta Animado Flutuando em Gravidade Zero */}
      <div
        style={{
          position: 'absolute',
          top: 180 + floatY,
          left: 180,
          width: 580,
          height: 700,
          transform: `rotate(${floatRotate}deg)`,
          transformOrigin: 'center center',
          filter: 'drop-shadow(0 0 45px rgba(0, 242, 254, 0.3))',
        }}
      >
        <svg width="580" height="700" viewBox="0 0 580 700">
          <defs>
            <radialGradient id="visorGold" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="45%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </radialGradient>
            <linearGradient id="suitGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="50%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>

          {/* Mochila de Suporte de Vida (PLSS) */}
          <rect x="180" y="160" width="220" height="320" rx="28" fill="#1E293B" stroke="#00F2FE" strokeWidth="3" />
          <line x1="220" y1="200" x2="360" y2="200" stroke="#00F2FE" strokeWidth="2" strokeDasharray="6 4" />
          <line x1="220" y1="240" x2="360" y2="240" stroke="#A855F7" strokeWidth="2" strokeDasharray="6 4" />

          {/* Braço Esquerdo Flutuando */}
          <path
            d={`M 200 240 Q ${120 + Math.sin(frame * 0.08) * 20} 320 150 420`}
            stroke="url(#suitGrad)"
            strokeWidth="48"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="150" cy="420" r="26" fill="#334155" stroke="#00F2FE" strokeWidth="3" />

          {/* Braço Direito Acenando em Câmera Lenta */}
          <path
            d={`M 380 240 Q ${460 + Math.cos(frame * 0.08) * 20} 280 430 380`}
            stroke="url(#suitGrad)"
            strokeWidth="48"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="430" cy="380" r="26" fill="#334155" stroke="#00F2FE" strokeWidth="3" />

          {/* Tronco do Traje Espacial */}
          <rect x="210" y="210" width="160" height="230" rx="36" fill="url(#suitGrad)" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="245" y="260" width="90" height="70" rx="10" fill="#0F172A" stroke="#38EF7D" strokeWidth="2" />
          <circle cx="270" cy="295" r="8" fill="#38EF7D" style={{ filter: 'drop-shadow(0 0 6px #38EF7D)' }} />
          <circle cx="310" cy="295" r="8" fill="#00F2FE" style={{ filter: 'drop-shadow(0 0 6px #00F2FE)' }} />

          {/* Pernas do Astronauta com Curvatura Natural */}
          <path d="M 240 440 L 220 590" stroke="url(#suitGrad)" strokeWidth="52" strokeLinecap="round" />
          <ellipse cx="220" cy="620" rx="32" ry="20" fill="#0F172A" stroke="#00F2FE" strokeWidth="3" />
          <path d="M 340 440 L 370 580" stroke="url(#suitGrad)" strokeWidth="52" strokeLinecap="round" />
          <ellipse cx="370" cy="610" rx="32" ry="20" fill="#0F172A" stroke="#00F2FE" strokeWidth="3" />

          {/* Capacete Espacial */}
          <circle cx="290" cy="140" r="82" fill="url(#suitGrad)" stroke="#00F2FE" strokeWidth="4" />
          {/* Viseira Espelhada com Reflexo da Terra / Galáxia */}
          <ellipse cx="290" cy="140" rx="64" ry="48" fill="url(#visorGold)" stroke="#FEF08A" strokeWidth="2.5" />
          <path d="M 255 125 Q 290 110 325 125" stroke="#FFFFFF" strokeWidth="4" fill="none" opacity="0.8" />
        </svg>

        <div
          style={{
            position: 'absolute',
            bottom: 20,
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'rgba(5, 8, 20, 0.85)',
            padding: '6px 18px',
            borderRadius: 20,
            border: '1px solid #00F2FE',
            color: '#00F2FE',
            fontSize: 15,
            fontWeight: 800,
            whiteSpace: 'nowrap',
          }}
        >
          MOVIMENTO FÍSICO EM ZERO-G
        </div>
      </div>

      {/* Sujeito 2 (Lado Direito): Produto 3D em Órbita Iluminado */}
      <div
        style={{
          position: 'absolute',
          top: 180,
          right: 120,
          width: 820,
          height: 700,
          backgroundColor: 'rgba(11, 17, 36, 0.75)',
          borderRadius: 24,
          border: '1px solid rgba(168, 85, 247, 0.4)',
          boxShadow: '0 0 50px rgba(127, 0, 255, 0.2)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 30,
        }}
      >
        <div style={{ color: '#A855F7', fontSize: 16, fontWeight: 800, letterSpacing: '0.15em', marginBottom: 20 }}>
          CINEMATIC PRODUCT ORBITAL REVOLUTION
        </div>

        {/* Modelo Holográfico Giratório */}
        <div
          style={{
            width: 320,
            height: 460,
            borderRadius: 40,
            background: 'linear-gradient(145deg, #1E293B, #0F172A)',
            border: '3px solid #00F2FE',
            boxShadow: '0 0 50px rgba(0, 242, 254, 0.4)',
            transform: `rotateY(${productRotation}deg)`,
            transformStyle: 'preserve-3d',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 24,
            position: 'relative',
          }}
        >
          {/* Câmera do Smartphone / Dispositivo */}
          <div
            style={{
              width: 110,
              height: 30,
              borderRadius: 15,
              backgroundColor: '#02040A',
              border: '1px solid #38EF7D',
            }}
          />

          {/* Tela Holográfica Central */}
          <div
            style={{
              width: '100%',
              flex: 1,
              margin: '20px 0',
              borderRadius: 24,
              background: 'radial-gradient(circle, #7F00FF 0%, #050814 85%)',
              border: '1px solid rgba(0, 242, 254, 0.5)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ fontSize: 36, color: '#00F2FE' }}>⚡</div>
            <div style={{ fontSize: 18, fontWeight: 900, color: '#FFFFFF', marginTop: 8 }}>
              AI RENDER 4K
            </div>
          </div>

          <div style={{ color: '#94A3B8', fontSize: 14, fontFamily: 'monospace' }}>
            ROTAÇÃO CINEMATOGRÁFICA
          </div>
        </div>

        <div style={{ color: '#FFFFFF', fontSize: 20, fontWeight: 700, marginTop: 24 }}>
          Câmeras e luzes 3D transformam qualquer objeto em comercial premium
        </div>
      </div>
    </div>
  );
};

