import React from 'react';
import {
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  Audio,
  staticFile,
  Img,
} from 'remotion';
import { PlaquinhaDualStack3D } from '../three/PlaquinhaDualStack3D';
import { Sparkles, ArrowRight } from 'lucide-react';

export const PlaquinhaScene7ClosingCTA: React.FC = () => {
  const rawFrame = useCurrentFrame();
  const speed = 720 / 450; // Voz enérgica ZYCQDYoXnl78dNdU6JeG (pausa ~1.20s)
  const frame = Math.round(rawFrame * speed);
  const { fps } = useVideoConfig();

  // Fase 1: 0 a 330 frames — Apresentação dos 2 modelos (Azul na frente, Preta atrás deslocada e amplamente visível)
  // Fase 2: 330 a 720 frames — Revelação do Logotipo Oficial LinkStudio com CTA
  const isLogoPhase = frame >= 330;

  // Animação 3D suave do conjunto com rotação cinematográfica
  const rotY = interpolate(frame, [0, 330], [-0.10, 0.08], { extrapolateRight: 'clamp' });

  // Animação do Logotipo Oficial LinkStudio
  const logoSpring = spring({
    frame: frame - 330,
    fps,
    config: { damping: 16, stiffness: 70 },
  });
  const logoScale = interpolate(logoSpring, [0, 1], [0.75, 1.0]);
  const logoOpacity = interpolate(logoSpring, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 50% 40%, #1e1b4b 0%, #090a14 70%, #030407 100%)',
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
        src={staticFile('audio/plaquinha_google/cena7.mp3')}
        startFrom={0}
        volume={1.0}
      />

      {/* Brilho volumétrico dourado central */}
      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          width: 800,
          height: 800,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(251, 191, 36, 0.18) 0%, rgba(99, 102, 241, 0.1) 45%, transparent 75%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      {/* Cabeçalho */}
      <div
        style={{
          zIndex: 10,
          textAlign: 'center',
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
            background: 'rgba(251, 191, 36, 0.15)',
            border: '1px solid rgba(251, 191, 36, 0.4)',
            color: '#fbbf24',
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 20,
          }}
        >
          <Sparkles size={24} color="#fbbf24" />
          Exclusividade LinkStudio
        </div>

        <h1
          style={{
            fontSize: '4.8rem',
            lineHeight: 1.1,
            fontWeight: 900,
            color: '#ffffff',
            margin: 0,
            letterSpacing: '-0.02em',
          }}
        >
          DESTAQUE O SEU NEGÓCIO <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #60a5fa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            NO GOOGLE HOJE MESMO
          </span>
        </h1>
      </div>

      {/* Conteúdo Central: Plaquinhas 3D Sobrepostas (Preta na FRENTE em 1º plano, Azul ATRÁS com ~50% visível) */}
      {!isLogoPhase ? (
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
          <PlaquinhaDualStack3D
            rotY={rotY}
            rotX={0.03}
            cameraZ={10.8}
            lightIntensity={1.4}
            overlapPercent={0.50}
          />
        </div>
      ) : (
        <div
          style={{
            zIndex: 15,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transform: `scale(${logoScale})`,
            opacity: logoOpacity,
            gap: 28,
          }}
        >
          {/* Moldura Dourada Nobre do Logotipo Oficial LinkStudio */}
          <div
            style={{
              width: 320,
              height: 320,
              borderRadius: 48,
              padding: 10,
              background: 'linear-gradient(135deg, #fbbf24 0%, #d97706 50%, #fef08a 100%)',
              boxShadow: '0 25px 60px rgba(0,0,0,0.8), 0 0 50px rgba(251, 191, 36, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Img
              src={staticFile('images/logo.jpg')}
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 40,
                objectFit: 'cover',
                border: '3px solid #0f172a',
              }}
            />
          </div>

          <div style={{ textAlign: 'center' }}>
            <h2
              style={{
                fontSize: '3.6rem',
                fontWeight: 900,
                color: '#ffffff',
                margin: 0,
                letterSpacing: '0.04em',
              }}
            >
              LINKSTUDIO
            </h2>
            <p style={{ fontSize: 28, color: '#fbbf24', fontWeight: 700, margin: '8px 0 0 0' }}>
              Tecnologia & Inovação para o seu Negócio
            </p>
          </div>
        </div>
      )}

      {/* Chamada para Ação no Rodapé */}
      <div
        style={{
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          width: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            padding: '22px 48px',
            borderRadius: 9999,
            background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
            boxShadow: '0 15px 35px rgba(37, 99, 235, 0.5), 0 0 25px rgba(37, 99, 235, 0.3)',
            color: '#ffffff',
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: '0.04em',
          }}
        >
          Adquira Já a Sua Plaquinha <ArrowRight size={32} />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            fontSize: 24,
            color: '#94a3b8',
            fontWeight: 600,
          }}
        >
          <span>Entrega para todo o Brasil</span>
          <span>•</span>
          <span>Configuração Pronta para Uso</span>
        </div>
      </div>
    </div>
  );
};
