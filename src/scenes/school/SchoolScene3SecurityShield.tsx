import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { DynamicGrid } from '../../components/backgrounds/DynamicGrid';
import { ParticleField2D } from '../../components/backgrounds/ParticleField2D';
import { MotionShapes } from '../../components/shapes/MotionShapes';
import { SecurityShield } from '../../components/infographics/SecurityShield';
import { KineticText } from '../../components/typography/KineticText';
import { GeometricWipe } from '../../components/transitions/GeometricWipe';
import { CinematicFlash } from '../../components/transitions/CinematicFlash';

export const SchoolScene3SecurityShield: React.FC = () => {
  const frame = useCurrentFrame();

  const flashProgress = interpolate(frame, [0, 15], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitProgress = interpolate(frame, [105, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#03140c',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '100px 60px 80px 60px',
      }}
    >
      <DynamicGrid color="rgba(16, 185, 129, 0.18)" horizonColor="#10b981" speed={2} />
      <ParticleField2D count={50} color="#10b981" seed={703} />
      <MotionShapes accentColor="#10b981" color="rgba(16, 185, 129, 0.25)" />

      {/* Topo: Como é feita a segurança */}
      <div
        style={{
          zIndex: 20,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            padding: '8px 26px',
            borderRadius: '25px',
            border: '2px solid #10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            color: '#10b981',
            fontSize: '1.25rem',
            fontWeight: 900,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            boxShadow: '0 0 25px rgba(16, 185, 129, 0.4)',
          }}
        >
          // COMO É FEITA A SEGURANÇA?
        </div>

        <div style={{ maxWidth: '960px', width: '100%' }}>
          <KineticText
            text="BLINDAGEM DIGITAL EM 3 NÍVEIS"
            startFrame={6}
            durationInFrames={24}
            fontSize="4.2rem"
            fontWeight={900}
            mode="word"
            color="#ffffff"
            accentColor="#10b981"
            glow
            glowColor="rgba(16, 185, 129, 0.6)"
          />
        </div>
      </div>

      {/* Centro: Escudo Cibernético + Contadores Numéricos + Pilares de Segurança */}
      <div style={{ zIndex: 15, width: '100%', display: 'flex', justifyContent: 'center' }}>
        <SecurityShield accentColor="#00f2fe" shieldColor="#10b981" />
      </div>

      {/* Rodapé: Conclusão de Conformidade */}
      <div
        style={{
          zIndex: 20,
          display: 'flex',
          gap: '18px',
        }}
      >
        {['PROTEÇÃO INFANTIL CIPA', 'CONFORMIDADE LGPD', 'ZERO TRUST ARCHITECTURE'].map((badge, idx) => (
          <div
            key={idx}
            style={{
              padding: '6px 16px',
              borderRadius: '6px',
              backgroundColor: 'rgba(8, 47, 29, 0.9)',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              color: '#d1fae5',
              fontSize: '0.9rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
            }}
          >
            {badge}
          </div>
        ))}
      </div>

      <CinematicFlash progress={flashProgress} color="#ffffff" tint="#10b981" />
      <GeometricWipe progress={exitProgress} direction="diagonal-down" color="#070913" accentColor="#00f2fe" />
    </AbsoluteFill>
  );
};

