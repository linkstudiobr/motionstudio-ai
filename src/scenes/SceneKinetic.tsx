import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { ParticleField2D } from '../components/backgrounds/ParticleField2D';
import { AnimatedCounter } from '../components/typography/AnimatedCounter';
import { GlitchText } from '../components/typography/GlitchText';
import { KineticText } from '../components/typography/KineticText';
import { GeometricWipe } from '../components/transitions/GeometricWipe';
import { CinematicFlash } from '../components/transitions/CinematicFlash';
import { useGsapTimeline } from '../animations/gsap/useGsapTimeline';

export const SceneKinetic: React.FC = () => {
  const frame = useCurrentFrame();

  // Integração determinística com GSAP
  const { scopeRef } = useGsapTimeline((tl, scope) => {
    if (!scope.current) return;
    const cards = scope.current.querySelectorAll('.feature-badge');
    tl.fromTo(
      cards,
      { y: 40, opacity: 0, scale: 0.8 },
      { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out' },
      0.8 // inicia aos 0.8s da cena
    );
  }, []);

  const exitProgress = interpolate(frame, [105, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const flashProgress = interpolate(frame, [103, 115], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Alternância de conteúdo entre primeira e segunda metade da cena
  const isSecondPart = frame >= 55;

  return (
    <AbsoluteFill
      ref={scopeRef}
      style={{
        backgroundColor: '#0a0518',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <ParticleField2D count={70} color="#ff007f" seed={202} />

      {/* Luz volumétrica de fundo */}
      <div
        style={{
          position: 'absolute',
          width: '700px',
          height: '700px',
          background: 'radial-gradient(circle, rgba(255, 0, 127, 0.25) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Conteúdo Parte 1: 100% CÓDIGO */}
      {!isSecondPart && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '24px',
            zIndex: 10,
          }}
        >
          <div
            style={{
              padding: '6px 18px',
              borderRadius: '20px',
              border: '1px solid #ff007f',
              backgroundColor: 'rgba(255, 0, 127, 0.15)',
              color: '#ff007f',
              fontSize: '1rem',
              fontWeight: 800,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
            }}
          >
            PRECISÃO MATEMÁTICA
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
            <AnimatedCounter to={100} durationInFrames={35} suffix="%" color="#00f2fe" fontSize="7rem" />
            <GlitchText text="CÓDIGO" fontSize="6.5rem" color="#ffffff" glitchIntensity={0.35} />
          </div>

          <p
            style={{
              margin: 0,
              fontSize: '1.3rem',
              fontWeight: 600,
              color: '#94a3b8',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
            }}
          >
            FRAME-A-FRAME DETERMINÍSTICO
          </p>
        </div>
      )}

      {/* Conteúdo Parte 2: ZERO LIMITES CRIATIVOS */}
      {isSecondPart && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '30px',
            zIndex: 10,
          }}
        >
          <KineticText
            text="ZERO LIMITES"
            startFrame={0}
            durationInFrames={20}
            fontSize="6.5rem"
            fontWeight={900}
            mode="elastic-punch"
            color="#ffffff"
            gradient="linear-gradient(135deg, #ff007f 0%, #00f2fe 100%)"
            glow
            glowColor="rgba(255, 0, 127, 0.5)"
          />

          <p
            style={{
              margin: 0,
              fontSize: '1.4rem',
              fontWeight: 700,
              color: '#cbd5e1',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
            }}
          >
            CRIE ANIMAÇÕES INFINITAS VIA PROMPT
          </p>

          {/* Badges animados com timeline GSAP */}
          <div style={{ display: 'flex', gap: '20px', marginTop: '10px' }}>
            {['REMOTION', 'GSAP', 'THREE.JS', 'FFMPEG'].map((badge, idx) => (
              <div
                key={idx}
                className="feature-badge"
                style={{
                  padding: '10px 22px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: '#ffffff',
                  fontSize: '1.1rem',
                  fontWeight: 800,
                  letterSpacing: '0.15em',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.37)',
                }}
              >
                {badge}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Transição */}
      <CinematicFlash progress={flashProgress} color="#ffffff" tint="#ff007f" />
      <GeometricWipe progress={exitProgress} direction="right-to-left" color="#020617" accentColor="#ff007f" />
    </AbsoluteFill>
  );
};

