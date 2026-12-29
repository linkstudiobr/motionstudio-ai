import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { DynamicGrid } from '../components/backgrounds/DynamicGrid';
import { ParticleField2D } from '../components/backgrounds/ParticleField2D';
import { TechCore3D } from '../components/three/TechCore3D';
import { KineticText } from '../components/typography/KineticText';
import { MotionShapes } from '../components/shapes/MotionShapes';
import { GeometricWipe } from '../components/transitions/GeometricWipe';

export const SceneOpening: React.FC = () => {
  const frame = useCurrentFrame();

  // Transição de saída nos últimos 15 frames (frames 90 a 105)
  const exitProgress = interpolate(frame, [90, 105], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Zoom lento de câmera (Push-in cinematográfico)
  const cameraZoom = interpolate(frame, [0, 105], [1, 1.08]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070913',
        transform: `scale(${cameraZoom})`,
        transformOrigin: 'center center',
      }}
    >
      <DynamicGrid color="rgba(0, 242, 254, 0.18)" horizonColor="#00f2fe" speed={2} />
      <ParticleField2D count={50} color="#00f2fe" seed={101} />
      <MotionShapes accentColor="#00f2fe" color="rgba(0, 242, 254, 0.3)" />

      {/* Núcleo 3D ao fundo com iluminação e rotação */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.85 }}>
        <TechCore3D color="#00f2fe" wireframeColor="#ff007f" speed={1.2} scale={1.1} />
      </div>

      {/* Conteúdo Tipográfico Central */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '20px',
          zIndex: 25,
          padding: '0 80px',
        }}
      >
        <KineticText
          text="O FUTURO DO MOTION"
          startFrame={8}
          durationInFrames={28}
          fontSize="5.2rem"
          fontWeight={900}
          mode="word"
          accentColor="#00f2fe"
          color="#ffffff"
          gradient="linear-gradient(135deg, #ffffff 30%, #38bdf8 100%)"
          glow
          glowColor="rgba(0, 242, 254, 0.6)"
        />

        <div style={{ opacity: interpolate(frame, [25, 45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
          <p
            style={{
              margin: 0,
              fontSize: '1.4rem',
              fontWeight: 700,
              color: '#94a3b8',
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              textAlign: 'center',
            }}
          >
            ESTÚDIO DE MOTION GRAPHICS POR CÓDIGO
          </p>
        </div>
      </div>

      {/* Transição de corte geométrico */}
      <GeometricWipe progress={exitProgress} direction="diagonal-down" color="#070913" accentColor="#00f2fe" />
    </AbsoluteFill>
  );
};

