import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { EASINGS } from '../../utilities/easing';

interface LogoRevealProps {
  brandName?: string;
  tagline?: string;
  accentColor?: string;
  secondaryColor?: string;
}

export const LogoReveal: React.FC<LogoRevealProps> = ({
  brandName = 'MOTIONSTUDIO AI',
  tagline = 'ESTÚDIO DE MOTION GRAPHICS POR CÓDIGO',
  accentColor = '#00f2fe',
  secondaryColor = '#ff007f',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animação de entrada do ícone
  const iconSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100, mass: 0.8 },
  });

  const iconScale = interpolate(iconSpring, [0, 1], [0.3, 1]);
  const iconRotate = interpolate(iconSpring, [0, 1], [-90, 0]);

  // Entrada do título
  const textProgress = interpolate(frame, [15, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASINGS.easeOutExpo,
  });

  const textOpacity = interpolate(textProgress, [0, 1], [0, 1]);
  const textTranslateY = interpolate(textProgress, [0, 1], [30, 0]);
  const textLetterSpacing = interpolate(textProgress, [0, 1], [0.15, 0.05]);

  // Brilho do flare passando sobre o texto (Sweep Light)
  const flarePosition = interpolate(frame, [30, 60], [-50, 150], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Tagline
  const taglineProgress = interpolate(frame, [35, 65], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASINGS.easeOutExpo,
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '24px',
        zIndex: 20,
      }}
    >
      {/* Ícone 3D / Geométrico do Logo */}
      <div
        style={{
          width: '120px',
          height: '120px',
          position: 'relative',
          transform: `scale(${iconScale}) rotate(${iconRotate}deg)`,
          filter: `drop-shadow(0 0 30px ${accentColor}88)`,
        }}
      >
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <defs>
            <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={accentColor} />
              <stop offset="100%" stopColor={secondaryColor} />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Losango externo tech */}
          <polygon
            points="50,5 95,50 50,95 5,50"
            fill="none"
            stroke="url(#logoGrad)"
            strokeWidth="4"
            filter="url(#glow)"
          />
          {/* Triângulo de reprodução / play estilizado */}
          <polygon
            points="42,32 42,68 72,50"
            fill="url(#logoGrad)"
          />
        </svg>
      </div>

      {/* Nome da Marca com Flare sweep */}
      <div
        style={{
          position: 'relative',
          opacity: textOpacity,
          transform: `translateY(${textTranslateY}px)`,
          overflow: 'hidden',
          padding: '4px 16px',
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: '4.8rem',
            fontWeight: 900,
            fontFamily: 'system-ui, -apple-system, sans-serif',
            color: '#ffffff',
            letterSpacing: `${textLetterSpacing}em`,
            textTransform: 'uppercase',
            textAlign: 'center',
            textShadow: `0 0 40px ${accentColor}66`,
          }}
        >
          {brandName}
        </h1>

        {/* Efeito de brilho de luz varrendo (Light Sweep) */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: `${flarePosition}%`,
            width: '30%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)',
            transform: 'skewX(-25deg)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Subtítulo / Tagline */}
      <div
        style={{
          opacity: taglineProgress,
          transform: `translateY(${interpolate(taglineProgress, [0, 1], [15, 0])}px)`,
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: '1.25rem',
            fontWeight: 600,
            color: '#94a3b8',
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            textAlign: 'center',
          }}
        >
          {tagline}
        </p>
      </div>
    </div>
  );
};

