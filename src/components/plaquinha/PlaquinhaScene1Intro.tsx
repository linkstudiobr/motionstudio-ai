import React from 'react';
import {
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  Audio,
  staticFile,
} from 'remotion';
import { PlaquinhaSmart3D } from '../three/PlaquinhaSmart3D';
import { Star, Sparkles } from 'lucide-react';

export const PlaquinhaScene1Intro: React.FC = () => {
  const rawFrame = useCurrentFrame();
  const speed = 480 / 340; // Voz enérgica ZYCQDYoXnl78dNdU6JeG (pausa ~1.10s)
  const frame = Math.round(rawFrame * speed);
  const { fps } = useVideoConfig();

  // 1. Rotação 3D da Plaquinha mostrando espessura de 2mm e cantos arredondados
  const rotY = interpolate(frame, [0, 180, 480], [-0.75, 0.12, 0.0], {
    extrapolateRight: 'clamp',
  });
  const rotX = interpolate(frame, [0, 240, 480], [0.18, -0.04, 0.0], {
    extrapolateRight: 'clamp',
  });
  // Escala contida com margem de segurança de 25% nas bordas
  const scale = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 60 },
  }) * interpolate(frame, [0, 480], [0.72, 0.84], { extrapolateRight: 'clamp' });

  // 2. Animação da Tipografia
  const titleOpacity = interpolate(frame, [15, 60], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [15, 60], [40, 0], { extrapolateRight: 'clamp' });

  // 3. Revelação sequencial das 5 estrelas amarelas
  const starDelay = 160;

  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 50% 45%, #111827 0%, #07090e 70%, #030407 100%)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '120px 60px 100px 60px',
        boxSizing: 'border-box',
      }}
    >
      <Audio
        src={staticFile('audio/plaquinha_google/cena1.mp3')}
        startFrom={0}
        volume={1.0}
      />

      {/* Feixe de Luz Volumétrica de Fundo */}
      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '50%',
          width: 700,
          height: 700,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.22) 0%, rgba(37, 99, 235, 0.05) 50%, transparent 75%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }}
      />

      {/* Cabeçalho Editorial de Abertura */}
      <div
        style={{
          zIndex: 10,
          textAlign: 'center',
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          maxWidth: 960,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 24px',
            borderRadius: 9999,
            background: 'rgba(59, 130, 246, 0.15)',
            border: '1px solid rgba(96, 165, 250, 0.35)',
            color: '#60a5fa',
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 24,
          }}
        >
          <Sparkles size={24} color="#60a5fa" />
          LinkStudio Tecnologia
        </div>

        <h1
          style={{
            fontSize: '5.2rem',
            lineHeight: 1.08,
            fontWeight: 900,
            color: '#ffffff',
            margin: 0,
            textShadow: '0 8px 32px rgba(0,0,0,0.8)',
            letterSpacing: '-0.02em',
          }}
        >
          SEU NEGÓCIO <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 50%, #93c5fd 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            MERECE SER ENCONTRADO
          </span>
        </h1>
      </div>

      {/* Plaquinha 3D em Destaque com Margens Seguras */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 5,
        }}
      >
        <PlaquinhaSmart3D
          model="azul"
          position={[0, -0.08, 0]}
          rotation={[rotX, rotY, 0]}
          scale={scale}
          cameraZ={10.5}
          lightIntensity={1.25}
        />
      </div>

      {/* 5 Estrelas Douradas Sequenciais no Rodapé */}
      <div
        style={{
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          marginBottom: 30,
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: 14,
            alignItems: 'center',
          }}
        >
          {[0, 1, 2, 3, 4].map((idx) => {
            const starAppear = spring({
              frame: frame - (starDelay + idx * 16),
              fps,
              config: { damping: 12, stiffness: 140 },
            });
            const s = Math.max(0, Math.min(1, starAppear));
            return (
              <div
                key={idx}
                style={{
                  transform: `scale(${s})`,
                  opacity: s,
                  filter: 'drop-shadow(0 0 14px rgba(251, 191, 36, 0.8))',
                }}
              >
                <Star size={48} fill="#fbbf24" color="#fbbf24" strokeWidth={1} />
              </div>
            );
          })}
        </div>

        <p
          style={{
            fontSize: 30,
            color: '#9ca3af',
            margin: 0,
            fontWeight: 500,
            letterSpacing: '0.04em',
            opacity: interpolate(frame, [220, 270], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          Avaliações reais que geram novos clientes todos os dias
        </p>
      </div>
    </div>
  );
};
