import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from 'remotion';
import { ParticleField2D } from '../components/backgrounds/ParticleField2D';
import { TechCore3D } from '../components/three/TechCore3D';
import { KineticText } from '../components/typography/KineticText';
import { AnimatedCounter } from '../components/typography/AnimatedCounter';
import { LogoReveal } from '../components/logos/LogoReveal';
import { AudioController } from '../components/audio/AudioController';

export const SquarePromo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#070913' }}>
      <AudioController src="audio/cyber_beat_15s.wav" totalDurationFrames={300} />
      <ParticleField2D count={50} color="#00f2fe" seed={606} />

      <Sequence from={0} durationInFrames={150}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.65 }}>
          <TechCore3D color="#38bdf8" wireframeColor="#ff007f" speed={1.0} scale={1.0} />
        </div>

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '24px',
            padding: '0 50px',
            zIndex: 10,
          }}
        >
          <KineticText
            text="ALTA PERFORMANCE"
            startFrame={10}
            fontSize="4rem"
            fontWeight={900}
            mode="elastic-punch"
            color="#ffffff"
            glow
          />
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <AnimatedCounter to={60} suffix=" FPS" color="#00f2fe" fontSize="3.8rem" />
            <span style={{ fontSize: '2.5rem', color: '#64748b' }}>•</span>
            <span style={{ fontSize: '3.8rem', fontWeight: 900, color: '#ff007f' }}>4K READY</span>
          </div>
        </div>
      </Sequence>

      <Sequence from={150} durationInFrames={150}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: 'scale(0.85)',
          }}
        >
          <LogoReveal
            brandName="MOTIONSTUDIO"
            tagline="100% CÓDIGO // 100% REUTILIZÁVEL"
            accentColor="#00f2fe"
            secondaryColor="#ff007f"
          />
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};

