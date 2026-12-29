import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { DynamicGrid } from '../../components/backgrounds/DynamicGrid';
import { ParticleField2D } from '../../components/backgrounds/ParticleField2D';
import { MotionShapes } from '../../components/shapes/MotionShapes';
import { SchoolBuilding } from '../../components/infographics/SchoolBuilding';
import { KineticText } from '../../components/typography/KineticText';
import { CinematicFlash } from '../../components/transitions/CinematicFlash';
import { EASINGS } from '../../utilities/easing';

export const SchoolScene1Exterior: React.FC = () => {
  const frame = useCurrentFrame();

  // Movimento de câmera: Zoom suave no início, e push-through intenso nos últimos 30 frames
  const cameraScale = interpolate(
    frame,
    [0, 75, 110],
    [1, 1.15, 3.6],
    {
      easing: EASINGS.easeInOutExpo,
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Efeito de flash/luz entrando pelo portal
  const flashProgress = interpolate(frame, [95, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const textOpacity = interpolate(frame, [75, 95], [1, 0], {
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
        justifyContent: 'space-between',
        padding: '120px 60px 100px 60px',
      }}
    >
      <DynamicGrid color="rgba(0, 242, 254, 0.22)" horizonColor="#00f2fe" speed={2} />
      <ParticleField2D count={50} color="#00f2fe" seed={701} />
      <MotionShapes accentColor="#00f2fe" color="rgba(0, 242, 254, 0.3)" />

      {/* Topo: Selo / Badge */}
      <div
        style={{
          opacity: textOpacity,
          zIndex: 20,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
        }}
      >
        <div
          style={{
            padding: '10px 28px',
            borderRadius: '30px',
            border: '2px solid #00f2fe',
            backgroundColor: 'rgba(0, 242, 254, 0.12)',
            color: '#00f2fe',
            fontSize: '1.35rem',
            fontWeight: 900,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            boxShadow: '0 0 30px rgba(0, 242, 254, 0.35)',
          }}
        >
          // SEGURANÇA DIGITAL NAS ESCOLAS
        </div>

        {/* Título Principal Impactante */}
        <div style={{ maxWidth: '960px', width: '100%' }}>
          <KineticText
            text="SUA ESCOLA ESTÁ REALMENTE SEGURA?"
            startFrame={8}
            durationInFrames={28}
            fontSize="4.4rem"
            fontWeight={900}
            mode="word"
            color="#ffffff"
            accentColor="#00f2fe"
            glow
            glowColor="rgba(0, 242, 254, 0.6)"
          />
        </div>
      </div>

      {/* Centro: Fachada Cibernética da Escola com Zoom Imersivo para Dentro dela */}
      <div
        style={{
          position: 'relative',
          transform: `scale(${cameraScale}) translateY(${interpolate(frame, [75, 110], [0, 80])}px)`,
          transformOrigin: '50% 68%', // Zoom focado diretamente na porta de entrada da escola!
          zIndex: 15,
        }}
      >
        <SchoolBuilding color="#38bdf8" accentColor="#00f2fe" secondaryColor="#ff007f" />
      </div>

      {/* Rodapé: Aviso de vulnerabilidade invisível */}
      <div
        style={{
          opacity: textOpacity,
          zIndex: 20,
          textAlign: 'center',
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: '1.3rem',
            fontWeight: 700,
            color: '#94a3b8',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
          }}
        >
          O PERIGO INVISÍVEL NA CONECTIVIDADE DOS ALUNOS
        </p>
      </div>

      {/* Transição de flash entrando na escola */}
      <CinematicFlash progress={flashProgress} color="#ffffff" tint="#00f2fe" />
    </AbsoluteFill>
  );
};

