import React from 'react';
import { interpolate, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene08FuturoCriador: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Desaceleração gradual e entrada monumental
  const titleSpring = spring({ frame: frame - 15, fps, config: { damping: 14, stiffness: 80 } });
  const ctaSpring = spring({ frame: frame - 60, fps, config: { damping: 12, stiffness: 90 } });

  // Feixes de convergência de partículas
  const convergence = interpolate(frame, [0, 100], [180, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: '#050814',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Background Épico com Luz Volumétrica Central */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 50%, rgba(0, 242, 254, 0.25) 0%, rgba(127, 0, 255, 0.2) 40%, #050814 85%)',
        }}
      />

      {/* Círculos de Pulso de Energia Futurista */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 800,
          height: 800,
          pointerEvents: 'none',
        }}
      >
        <svg width="800" height="800" viewBox="0 0 800 800">
          <circle
            cx="400"
            cy="400"
            r={240 + Math.sin(frame * 0.08) * 20}
            stroke="#00F2FE"
            strokeWidth="2"
            fill="none"
            opacity="0.3"
          />
          <circle
            cx="400"
            cy="400"
            r={340 + Math.cos(frame * 0.06) * 25}
            stroke="#A855F7"
            strokeWidth="1.5"
            strokeDasharray="16 12"
            fill="none"
            opacity="0.4"
          />
        </svg>
      </div>

      {/* Conteúdo Central */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
          padding: '0 160px',
          textAlign: 'center',
        }}
      >
        {/* Badge Superior */}
        <div
          style={{
            padding: '8px 24px',
            borderRadius: 30,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: '1px solid #38EF7D',
            color: '#38EF7D',
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: 28,
            boxShadow: '0 0 20px rgba(56, 239, 125, 0.3)',
          }}
        >
          O PODER DA CRIAÇÃO HUMANA + IA
        </div>

        {/* Título Principal de Impacto */}
        <div
          style={{
            fontSize: 56,
            fontWeight: 900,
            letterSpacing: '0.04em',
            color: '#FFFFFF',
            lineHeight: 1.25,
            opacity: titleSpring,
            transform: `translateY(${(1 - titleSpring) * 35}px)`,
            textShadow: '0 0 45px rgba(0, 242, 254, 0.6), 0 0 15px rgba(255,255,255,0.8)',
            maxWidth: 1300,
          }}
        >
          VOCÊ IMAGINA.{' '}
          <span style={{ color: '#00F2FE' }}>A IA AJUDA A TRANSFORMAR</span> EM REALIDADE.
        </div>

        <div
          style={{
            color: '#94A3B8',
            fontSize: 24,
            fontWeight: 500,
            marginTop: 20,
            maxWidth: 900,
            lineHeight: 1.5,
          }}
        >
          A inteligência artificial não substitui sua criatividade. Ela amplia suas possibilidades.
        </div>

        {/* Botão / CTA Final "COMECE A CRIAR." */}
        <div
          style={{
            marginTop: 48,
            opacity: ctaSpring,
            transform: `scale(${ctaSpring})`,
          }}
        >
          <div
            style={{
              padding: '22px 64px',
              borderRadius: 40,
              background: 'linear-gradient(90deg, #00F2FE, #38EF7D)',
              color: '#050814',
              fontSize: 28,
              fontWeight: 900,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              boxShadow: '0 0 50px rgba(0, 242, 254, 0.6), 0 0 20px rgba(56, 239, 125, 0.8)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              cursor: 'pointer',
            }}
          >
            <span>COMECE A CRIAR</span>
            <span style={{ fontSize: 32 }}>➔</span>
          </div>
        </div>
      </div>
    </div>
  );
};

