import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { DynamicGrid } from '../../components/backgrounds/DynamicGrid';
import { ParticleField2D } from '../../components/backgrounds/ParticleField2D';
import { MotionShapes } from '../../components/shapes/MotionShapes';
import { NetworkTopology } from '../../components/infographics/NetworkTopology';
import { KineticText } from '../../components/typography/KineticText';
import { GeometricWipe } from '../../components/transitions/GeometricWipe';
import { EASINGS } from '../../utilities/easing';

export const SchoolScene2InteriorInfra: React.FC = () => {
  const frame = useCurrentFrame();

  // Transição de entrada suave após o flash de zoom
  const enterScale = interpolate(frame, [0, 25], [1.25, 1], {
    easing: EASINGS.easeOutExpo,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Transição de saída nos últimos 15 frames
  const exitProgress = interpolate(frame, [100, 115], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#050714',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '100px 60px 80px 60px',
        transform: `scale(${enterScale})`,
      }}
    >
      <DynamicGrid color="rgba(56, 189, 248, 0.2)" horizonColor="#38bdf8" speed={1.8} />
      <ParticleField2D count={55} color="#38bdf8" seed={702} />
      <MotionShapes accentColor="#38bdf8" color="rgba(56, 189, 248, 0.25)" />

      {/* Topo: Título da Infraestrutura */}
      <div
        style={{
          zIndex: 20,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '18px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            padding: '8px 24px',
            borderRadius: '25px',
            border: '2px solid #38bdf8',
            backgroundColor: 'rgba(56, 189, 248, 0.12)',
            color: '#38bdf8',
            fontSize: '1.2rem',
            fontWeight: 800,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          // NÚCLEO DA REDE ESCOLAR
        </div>

        <div style={{ maxWidth: '960px', width: '100%' }}>
          <KineticText
            text="INFRAESTRUTURA DE ALTA DENSIDADE"
            startFrame={5}
            durationInFrames={24}
            fontSize="4.1rem"
            fontWeight={900}
            mode="word"
            color="#ffffff"
            accentColor="#38bdf8"
            glow
            glowColor="rgba(56, 189, 248, 0.5)"
          />
        </div>

        <p
          style={{
            margin: 0,
            fontSize: '1.2rem',
            fontWeight: 700,
            color: '#94a3b8',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
          }}
        >
          CONEXÃO INTEGRADA: SALAS • LABS • GESTÃO
        </p>
      </div>

      {/* Centro: Mapa Interativo da Topologia com Pacotes de Dados Fluindo */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          zIndex: 15,
        }}
      >
        <NetworkTopology color="#38bdf8" accentColor="#00f2fe" alertColor="#ff007f" />
      </div>

      {/* Rodapé: Indicadores de Conexão */}
      <div
        style={{
          zIndex: 20,
          display: 'flex',
          gap: '20px',
        }}
      >
        {['FIBRA 10 GBPS', 'WI-FI 6 ESCOLAR', 'FIREWALL GIGABIT'].map((badge, idx) => (
          <div
            key={idx}
            style={{
              padding: '8px 18px',
              borderRadius: '8px',
              backgroundColor: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              color: '#f8fafc',
              fontSize: '0.95rem',
              fontWeight: 800,
              letterSpacing: '0.1em',
            }}
          >
            {badge}
          </div>
        ))}
      </div>

      <GeometricWipe progress={exitProgress} direction="diagonal-down" color="#03140c" accentColor="#10b981" />
    </AbsoluteFill>
  );
};

