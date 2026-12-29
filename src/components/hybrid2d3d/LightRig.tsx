import React from 'react';
import { useCurrentFrame } from 'remotion';
import { LightRigProps } from './types';

export const LightRig: React.FC<LightRigProps> = ({
  warmSunlight = true,
  sunlightAngle = 38,
  sunlightIntensity = 0.85,
  ambientColor = 'rgba(255, 243, 224, 0.08)',
  lightBeamColor = 'rgba(255, 236, 179, 0.22)',
  shadowSoftness = 16,
  dustParticles = true,
  dustParticleCount = 28,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      {/* Luz ambiente quente difusa */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: ambientColor,
          mixBlendMode: 'screen',
        }}
      />

      {/* Feixe diagonal volumétrico de sol (Warm Sunlight Shaft) */}
      {warmSunlight && (
        <svg
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            overflow: 'visible',
            mixBlendMode: 'screen',
            opacity: sunlightIntensity,
          }}
        >
          <defs>
            <linearGradient id="sunBeamGrad" x1="0%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#fff8e1" stopOpacity="0.45" />
              <stop offset="40%" stopColor="#ffe082" stopOpacity="0.25" />
              <stop offset="85%" stopColor="#ffb74d" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#ff9800" stopOpacity="0.0" />
            </linearGradient>

            <linearGradient id="windowGlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ffe082" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Feixe primário angular (da janela no canto superior esquerdo cruzando a cena) */}
          <polygon
            points="-100,-50 350,-50 1200,1920 400,1920"
            fill="url(#sunBeamGrad)"
            style={{
              filter: `blur(${shadowSoftness}px)`,
            }}
          />

          {/* Feixe secundário suave mais focado */}
          <polygon
            points="50,-30 240,-30 850,1700 450,1700"
            fill="url(#sunBeamGrad)"
            opacity={0.6}
            style={{
              filter: `blur(${Math.round(shadowSoftness * 1.5)}px)`,
            }}
          />
        </svg>
      )}

      {/* Partículas de poeira suspensas flutuando na luz do sol */}
      {dustParticles && (
        <svg
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            overflow: 'hidden',
            pointerEvents: 'none',
          }}
        >
          {Array.from({ length: dustParticleCount }).map((_, i) => {
            // Posições e movimentos determinísticos baseados no índice e frame
            const seed = (i + 1) * 73.19;
            const baseX = ((seed * 13) % 900) + 90;
            const baseY = ((seed * 29) % 1700) + 100;
            const size = ((seed * 7) % 3.5) + 1.5;
            const speed = 0.02 + ((seed % 5) * 0.008);

            const floatX = Math.sin(frame * speed + seed) * 18;
            const floatY = -((frame * (speed * 25) + seed * 10) % 500) + 250;
            const particleOpacity = 0.25 + 0.5 * Math.sin(frame * 0.05 + seed);

            return (
              <circle
                key={`dust-${i}`}
                cx={baseX + floatX}
                cy={(baseY + floatY + 1920) % 1920}
                r={size}
                fill="#fff9c4"
                opacity={Math.max(0.1, particleOpacity * 0.7)}
                style={{
                  filter: 'blur(0.8px)',
                }}
              />
            );
          })}
        </svg>
      )}
    </div>
  );
};

