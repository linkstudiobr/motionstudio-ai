import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { LogoReveal } from '../components/logos/LogoReveal';
import { ParticleField2D } from '../components/backgrounds/ParticleField2D';
import { MotionShapes } from '../components/shapes/MotionShapes';

export const SceneOutro: React.FC = () => {
  const frame = useCurrentFrame();

  // Fade out suave para preto nos últimos 20 frames (frames 85 a 105)
  const fadeOut = interpolate(frame, [85, 105], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ctaOpacity = interpolate(frame, [45, 65], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070913',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <ParticleField2D count={60} color="#00f2fe" seed={404} />
      <MotionShapes color="rgba(0, 242, 254, 0.2)" accentColor="#00f2fe" />

      {/* Luz ambiente central */}
      <div
        style={{
          position: 'absolute',
          width: '800px',
          height: '600px',
          background: 'radial-gradient(ellipse at center, rgba(0, 242, 254, 0.2) 0%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      <LogoReveal
        brandName="MOTIONSTUDIO AI"
        tagline="ESTÚDIO DE MOTION GRAPHICS POR CÓDIGO"
        accentColor="#00f2fe"
        secondaryColor="#ff007f"
      />

      {/* Chamada para ação final (CTA) */}
      <div
        style={{
          marginTop: '35px',
          opacity: ctaOpacity,
          transform: `translateY(${interpolate(ctaOpacity, [0, 1], [15, 0])}px)`,
          zIndex: 25,
        }}
      >
        <div
          style={{
            padding: '10px 28px',
            borderRadius: '30px',
            border: '1px solid rgba(0, 242, 254, 0.4)',
            backgroundColor: 'rgba(0, 242, 254, 0.1)',
            color: '#00f2fe',
            fontSize: '1.1rem',
            fontWeight: 800,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 0 25px rgba(0, 242, 254, 0.3)',
          }}
        >
          // PRONTO PARA CRIAR SEU PRÓXIMO VÍDEO
        </div>
      </div>

      {/* Camada de fade out para preto final */}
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

