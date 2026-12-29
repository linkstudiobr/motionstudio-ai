import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from 'remotion';
import { DynamicGrid } from '../components/backgrounds/DynamicGrid';
import { ParticleField2D } from '../components/backgrounds/ParticleField2D';
import { TechCore3D } from '../components/three/TechCore3D';
import { KineticText } from '../components/typography/KineticText';
import { LogoReveal } from '../components/logos/LogoReveal';
import { AudioController } from '../components/audio/AudioController';

export const VerticalReel: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#070913' }}>
      <AudioController src="audio/cyber_beat_15s.wav" totalDurationFrames={300} />
      <DynamicGrid color="rgba(0, 242, 254, 0.2)" horizonColor="#00f2fe" speed={2.5} />
      <ParticleField2D count={45} color="#00f2fe" seed={505} />

      {/* Núcleo 3D adaptado para formato vertical */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.75 }}>
        <TechCore3D color="#00f2fe" wireframeColor="#ff007f" speed={1.2} scale={0.85} />
      </div>

      <Sequence from={0} durationInFrames={150}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 60px',
            gap: '30px',
          }}
        >
          <div
            style={{
              padding: '8px 24px',
              borderRadius: '25px',
              border: '1px solid #00f2fe',
              backgroundColor: 'rgba(0, 242, 254, 0.15)',
              color: '#00f2fe',
              fontSize: '1.6rem',
              fontWeight: 800,
              letterSpacing: '0.2em',
            }}
          >
            REELS // SHORTS
          </div>

          <KineticText
            text="MOTION GRAPHICS POR CÓDIGO"
            startFrame={10}
            durationInFrames={25}
            fontSize="4.5rem"
            fontWeight={900}
            mode="word"
            color="#ffffff"
            accentColor="#00f2fe"
            glow
          />
        </div>
      </Sequence>

      <Sequence from={150} durationInFrames={150}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transform: 'scale(0.9)',
          }}
        >
          <LogoReveal
            brandName="MOTIONSTUDIO"
            tagline="CRIE VÍDEOS COM IA E CÓDIGO"
            accentColor="#00f2fe"
            secondaryColor="#ff007f"
          />
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};

