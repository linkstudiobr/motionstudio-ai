import React from 'react';
import { useCurrentFrame } from 'remotion';
import { createPRNG } from '../../utilities/deterministicRandom';

interface GlitchTextProps {
  text: string;
  fontSize?: string | number;
  color?: string;
  glitchIntensity?: number; // 0 to 1
  seed?: number;
}

export const GlitchText: React.FC<GlitchTextProps> = ({
  text,
  fontSize = '4rem',
  color = '#ffffff',
  glitchIntensity = 0.4,
  seed = 42,
}) => {
  const frame = useCurrentFrame();

  // Gerador determinístico baseado no frame atual
  const prng = createPRNG(seed + frame * 100);
  const isGlitched = prng() < glitchIntensity;

  const offsetX = isGlitched ? (prng() - 0.5) * 16 : 0;
  const offsetY = isGlitched ? (prng() - 0.5) * 6 : 0;
  const redOffset = isGlitched ? (prng() - 0.5) * 8 : 0;
  const cyanOffset = isGlitched ? (prng() - 0.5) * -8 : 0;

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-block',
        fontSize,
        fontWeight: 900,
        fontFamily: 'monospace, sans-serif',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
      }}
    >
      {/* Camada principal */}
      <span
        style={{
          position: 'relative',
          color,
          display: 'block',
          transform: `translate(${offsetX}px, ${offsetY}px)`,
        }}
      >
        {text}
      </span>

      {/* Camada Ciano (Chromatic Aberration) */}
      {isGlitched && (
        <span
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            color: '#00f2fe',
            opacity: 0.85,
            transform: `translate(${cyanOffset}px, ${offsetY * 0.5}px)`,
            clipPath: `inset(${prng() * 50}% 0 ${prng() * 30}% 0)`,
            pointerEvents: 'none',
          }}
        >
          {text}
        </span>
      )}

      {/* Camada Magenta/Vermelho */}
      {isGlitched && (
        <span
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            color: '#ff007f',
            opacity: 0.85,
            transform: `translate(${redOffset}px, ${-offsetY * 0.5}px)`,
            clipPath: `inset(${prng() * 40}% 0 ${prng() * 40}% 0)`,
            pointerEvents: 'none',
          }}
        >
          {text}
        </span>
      )}
    </div>
  );
};

