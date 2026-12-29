import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { DynamicGrid } from '../../components/backgrounds/DynamicGrid';
import { ParticleField2D } from '../../components/backgrounds/ParticleField2D';
import { MotionShapes } from '../../components/shapes/MotionShapes';
import { KineticText } from '../../components/typography/KineticText';
import { AnimatedCounter } from '../../components/typography/AnimatedCounter';

export const SchoolScene4Outro: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeOut = interpolate(frame, [85, 105], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ctaProgress = interpolate(frame, [25, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070913',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 60px',
        gap: '40px',
      }}
    >
      <DynamicGrid color="rgba(0, 242, 254, 0.2)" horizonColor="#00f2fe" speed={2} />
      <ParticleField2D count={60} color="#00f2fe" seed={704} />
      <MotionShapes accentColor="#00f2fe" color="rgba(0, 242, 254, 0.25)" />

      {/* Ícone 3D / Cyber de Escudo & Graduação */}
      <div
        style={{
          width: '140px',
          height: '140px',
          position: 'relative',
          filter: 'drop-shadow(0 0 35px rgba(0, 242, 254, 0.6))',
        }}
      >
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <defs>
            <linearGradient id="shieldOutroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f2fe" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>
          {/* Escudo exterior */}
          <path
            d="M 50 10 Q 80 18 80 48 Q 80 80 50 95 Q 20 80 20 48 Q 20 18 50 10 Z"
            fill="none"
            stroke="url(#shieldOutroGrad)"
            strokeWidth="4"
          />
          {/* Capelo / Chapéu de Formatura Estilizado no centro do escudo */}
          <polygon points="50,30 75,42 50,54 25,42" fill="url(#shieldOutroGrad)" />
          <path d="M 33 46 L 33 60 Q 50 68 67 60 L 67 46" fill="none" stroke="#ffffff" strokeWidth="2.5" />
          <line x1="75" y1="42" x2="75" y2="62" stroke="#ffffff" strokeWidth="2" />
        </svg>
      </div>

      {/* Título Principal de Fechamento */}
      <div style={{ maxWidth: '960px', width: '100%', textAlign: 'center' }}>
        <KineticText
          text="EDUCAÇÃO SEGURA É PRIORIDADE"
          startFrame={5}
          durationInFrames={25}
          fontSize="4.6rem"
          fontWeight={900}
          mode="elastic-punch"
          color="#ffffff"
          accentColor="#00f2fe"
          gradient="linear-gradient(135deg, #ffffff 20%, #00f2fe 100%)"
          glow
          glowColor="rgba(0, 242, 254, 0.6)"
        />
      </div>

      {/* Subtítulo */}
      <p
        style={{
          margin: 0,
          fontSize: '1.4rem',
          fontWeight: 700,
          color: '#cbd5e1',
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          textAlign: 'center',
          maxWidth: '850px',
        }}
      >
        PROTEJA SEUS ALUNOS, PROFESSORES E DADOS INSTITUCIONAIS
      </p>

      {/* Chamada para Ação (CTA) em destaque para Reels */}
      <div
        style={{
          opacity: ctaProgress,
          transform: `scale(${interpolate(ctaProgress, [0, 1], [0.85, 1])})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          marginTop: '10px',
        }}
      >
        <div
          style={{
            padding: '16px 40px',
            borderRadius: '40px',
            border: '2px solid #00f2fe',
            backgroundColor: 'rgba(0, 242, 254, 0.15)',
            color: '#00f2fe',
            fontSize: '1.6rem',
            fontWeight: 900,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            backdropFilter: 'blur(15px)',
            boxShadow: '0 0 40px rgba(0, 242, 254, 0.45)',
          }}
        >
          BLINDE A REDE DA SUA ESCOLA
        </div>

        <span
          style={{
            fontSize: '1.2rem',
            fontWeight: 800,
            color: '#94a3b8',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
          }}
        >
          // CONSULTE UM ESPECIALISTA EM CIBERSEGURANÇA
        </span>
      </div>

      {/* Fade out final para preto */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#000000',
          opacity: fadeOut,
          pointerEvents: 'none',
          zIndex: 100,
        }}
      />
    </AbsoluteFill>
  );
};

