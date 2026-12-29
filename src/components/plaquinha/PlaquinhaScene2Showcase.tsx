import React from 'react';
import {
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  Audio,
  staticFile,
} from 'remotion';
import { PlaquinhaShowcaseHero3D } from '../three/PlaquinhaShowcaseHero3D';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export const PlaquinhaScene2Showcase: React.FC = () => {
  const rawFrame = useCurrentFrame();
  const speed = 660 / 485; // Voz enérgica ZYCQDYoXnl78dNdU6JeG (pausa ~1.23s)
  const frame = Math.round(rawFrame * speed);
  const { fps } = useVideoConfig();

  // Animação do Título com Entrada Fluida e Impactante
  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 80 },
  });
  const titleOpacity = interpolate(titleSpring, [0, 1], [0, 1]);
  const titleY = interpolate(titleSpring, [0, 1], [35, 0]);

  // Entrada suave das badges inferiores
  const badgeSpring = spring({
    frame: frame - 20,
    fps,
    config: { damping: 18, stiffness: 80 },
  });
  const badgeOpacity = interpolate(badgeSpring, [0, 1], [0, 1]);
  const badgeY = interpolate(badgeSpring, [0, 1], [25, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 50% 48%, #ffffff 0%, #eff6ff 25%, #dbeafe 45%, #93c5fd 75%, #3b82f6 100%)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '90px 40px 60px 40px',
        boxSizing: 'border-box',
      }}
    >
      <Audio
        src={staticFile('audio/plaquinha_google/cena2.mp3')}
        startFrom={0}
        volume={1.0}
      />

      {/* Curva Luminosa Suave no Canto Superior Esquerdo (Inspirada na Referência Oficial) */}
      <div
        style={{
          position: 'absolute',
          top: -120,
          left: -120,
          width: 580,
          height: 580,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.45) 0%, rgba(59, 130, 246, 0.25) 45%, transparent 75%)',
          filter: 'blur(35px)',
          pointerEvents: 'none',
        }}
      />

      {/* Curva Luminosa Suave no Canto Superior Direito (Inspirada na Referência Oficial) */}
      <div
        style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 540,
          height: 540,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.40) 0%, rgba(96, 165, 250, 0.22) 45%, transparent 75%)',
          filter: 'blur(35px)',
          pointerEvents: 'none',
        }}
      />

      {/* Gradiente Azul no Piso Inferior para Máximo Destaque do Acrílico Branco das Plaquinhas */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '46%',
          background: 'linear-gradient(180deg, transparent 0%, rgba(147, 197, 253, 0.35) 25%, rgba(59, 130, 246, 0.65) 75%, rgba(37, 99, 235, 0.85) 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Faixas Curvas Dinâmicas Azuis no Canto Inferior Direito (Inspirada 1:1 na Referência Oficial) */}
      <svg
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: 520,
          height: 380,
          pointerEvents: 'none',
          zIndex: 1,
        }}
        viewBox="0 0 520 380"
        fill="none"
      >
        <path
          d="M0,380 C180,340 380,240 520,80 L520,380 Z"
          fill="url(#blueWaveGrad1)"
          opacity={0.75}
        />
        <path
          d="M120,380 C260,350 420,280 520,180 L520,380 Z"
          fill="url(#blueWaveGrad2)"
          opacity={0.85}
        />
        <defs>
          <linearGradient id="blueWaveGrad1" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="blueWaveGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.95" />
          </linearGradient>
        </defs>
      </svg>

      {/* Faixa Curva Dinâmica no Canto Inferior Esquerdo */}
      <svg
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: 440,
          height: 300,
          pointerEvents: 'none',
          zIndex: 1,
        }}
        viewBox="0 0 440 300"
        fill="none"
      >
        <path
          d="M0,80 C120,200 280,280 440,300 L0,300 Z"
          fill="url(#blueWaveLeft)"
          opacity={0.65}
        />
        <defs>
          <linearGradient id="blueWaveLeft" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.75" />
          </linearGradient>
        </defs>
      </svg>

      {/* Título Oficial Integrado com o Topo (Tipografia de Alto Impacto em 4 Linhas Compactas) */}
      <div
        style={{
          zIndex: 10,
          textAlign: 'center',
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          maxWidth: 980,
          marginTop: 10,
        }}
      >
        <h1
          style={{
            fontSize: '5.4rem',
            lineHeight: 1.05,
            fontWeight: 900,
            margin: 0,
            letterSpacing: '-0.035em',
            textAlign: 'center',
            textTransform: 'uppercase',
          }}
        >
          <span style={{ color: '#0b192c', display: 'block' }}>
            UMA SOLUÇÃO
          </span>
          <span style={{ color: '#0b192c', display: 'block' }}>
            SIMPLES.
          </span>
          <span
            style={{
              background: 'linear-gradient(135deg, #1d61f2 0%, #0052cc 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'block',
            }}
          >
            UMA EXPERIÊNCIA
          </span>
          <span
            style={{
              background: 'linear-gradient(135deg, #1d61f2 0%, #0052cc 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'block',
            }}
          >
            INTELIGENTE.
          </span>
        </h1>
      </div>

      {/* Sombra de Contato de Estúdio com Efeito Realista de Flutuação no Solo */}
      <div
        style={{
          position: 'absolute',
          bottom: '18%',
          left: '50%',
          width: 960,
          height: 100,
          transform: 'translateX(-50%)',
          background: 'radial-gradient(ellipse at center, rgba(15, 23, 42, 0.42) 0%, rgba(30, 58, 138, 0.22) 45%, transparent 72%)',
          filter: 'blur(22px)',
          pointerEvents: 'none',
          zIndex: 3,
        }}
      />

      {/* Apresentação 3D Heroica com Troca Circular/Orbital no Meio da Cena (Scale Canônico Idêntico) */}
      <div
        style={{
          position: 'absolute',
          top: '7%',
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 5,
        }}
      >
        <PlaquinhaShowcaseHero3D cameraZ={11.8} lightIntensity={1.45} frame={frame} />
      </div>

      {/* Elementos Informativos Inferiores Alinhados Lado a Lado (Inspirados na Imagem de Referência Oficial) */}
      <div
        style={{
          position: 'absolute',
          bottom: 110,
          left: 0,
          width: '100%',
          zIndex: 20,
          display: 'flex',
          gap: 20,
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 40px',
          boxSizing: 'border-box',
          opacity: badgeOpacity,
          transform: `translateY(${badgeY}px)`,
        }}
      >
        {/* Badge 1: Impressão UV Premium */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '14px 28px',
            borderRadius: 9999,
            background: '#ffffff',
            boxShadow: '0 10px 28px rgba(15, 23, 42, 0.16)',
            border: '1.5px solid rgba(255, 255, 255, 0.8)',
          }}
        >
          <ShieldCheck size={26} color="#2563eb" strokeWidth={2.2} />
          <span
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: '#1e293b',
              letterSpacing: '-0.01em',
              whiteSpace: 'nowrap',
            }}
          >
            Impressão UV Premium
          </span>
        </div>

        {/* Badge 2: NFC + QR Code Integrados */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '14px 26px',
            borderRadius: 9999,
            background: '#ffffff',
            boxShadow: '0 10px 28px rgba(15, 23, 42, 0.16)',
            border: '1.5px solid rgba(255, 255, 255, 0.8)',
          }}
        >
          <CheckCircle2 size={26} color="#10b981" strokeWidth={2.2} />
          <span
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: '#1e293b',
              letterSpacing: '-0.01em',
              whiteSpace: 'nowrap',
            }}
          >
            NFC + QR Code Integrados
          </span>
        </div>
      </div>
    </div>
  );
};
