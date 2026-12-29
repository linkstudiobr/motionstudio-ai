import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { ParticleField2D } from '../components/backgrounds/ParticleField2D';
import { TechCore3D } from '../components/three/TechCore3D';
import { GeometricWipe } from '../components/transitions/GeometricWipe';
import { EASINGS } from '../utilities/easing';

export const SceneTechStack: React.FC = () => {
  const frame = useCurrentFrame();

  const exitProgress = interpolate(frame, [105, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cards = [
    { title: 'REMOTION', desc: 'Composição frame-a-frame e renderização determinística', color: '#00f2fe' },
    { title: 'GSAP', desc: 'Tipografia cinética e timelines de movimento de alta fidelidade', color: '#ff007f' },
    { title: 'THREE.JS', desc: 'Ambientes tridimensionais, iluminação, partículas e WebGL', color: '#38bdf8' },
    { title: 'FFMPEG', desc: 'Processamento, mixagem de áudio e validação de integridade', color: '#10b981' },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#020617',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 100px',
        overflow: 'hidden',
      }}
    >
      <ParticleField2D count={40} color="#38bdf8" seed={303} />

      {/* Elemento 3D de fundo posicionado à direita */}
      <div
        style={{
          position: 'absolute',
          right: '-10%',
          top: 0,
          width: '65%',
          height: '100%',
          opacity: 0.7,
        }}
      >
        <TechCore3D color="#38bdf8" wireframeColor="#10b981" speed={0.9} scale={1.2} />
      </div>

      {/* Conteúdo à esquerda */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '24px',
          zIndex: 10,
          maxWidth: '680px',
        }}
      >
        <div
          style={{
            fontSize: '1rem',
            fontWeight: 800,
            color: '#38bdf8',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            opacity: interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}
        >
          // ARQUITETURA MULTIDISCIPLINAR
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: '3.6rem',
            fontWeight: 900,
            fontFamily: 'system-ui, sans-serif',
            color: '#ffffff',
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            opacity: interpolate(frame, [5, 25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            transform: `translateY(${interpolate(frame, [5, 25], [20, 0], { easing: EASINGS.easeOutExpo, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
          }}
        >
          ENGENHARIA VISUAL POR CÓDIGO
        </h2>

        {/* Lista de Tecnologias */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%', marginTop: '10px' }}>
          {cards.map((card, i) => {
            const start = 18 + i * 8;
            const cardProgress = interpolate(frame, [start, start + 20], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: EASINGS.easeOutExpo,
            });

            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '12px 20px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(15, 23, 42, 0.75)',
                  border: `1px solid ${card.color}44`,
                  borderLeft: `4px solid ${card.color}`,
                  boxShadow: `0 4px 20px rgba(0, 0, 0, 0.4)`,
                  opacity: cardProgress,
                  transform: `translateX(${interpolate(cardProgress, [0, 1], [-40, 0])}px)`,
                }}
              >
                <div
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 900,
                    color: card.color,
                    minWidth: '130px',
                    letterSpacing: '0.05em',
                  }}
                >
                  {card.title}
                </div>
                <div
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 500,
                    color: '#94a3b8',
                  }}
                >
                  {card.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <GeometricWipe progress={exitProgress} direction="diagonal-down" color="#070913" accentColor="#38bdf8" />
    </AbsoluteFill>
  );
};

