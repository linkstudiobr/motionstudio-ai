import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { createPRNG } from '../../utilities/deterministicRandom';

export interface ParticleDispersionProps {
  startFrame: number;
  durationFrames?: number;
  particleCount?: number;
  color?: string;
  secondaryColor?: string;
  maxRadius?: number;
  style?: React.CSSProperties;
}

interface ParticleData {
  id: number;
  initialX: number;
  initialY: number;
  angle: number;
  speed: number;
  radius: number;
  color: string;
}

export const ParticleDispersion: React.FC<ParticleDispersionProps> = ({
  startFrame,
  durationFrames = 40,
  particleCount = 380,
  color = '#E60023',
  secondaryColor = '#FF5271',
  maxRadius = 380,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Partículas calculadas 100% determinísticas com PRNG fixo
  const particles = useMemo(() => {
    const prng = createPRNG(999);
    const list: ParticleData[] = [];

    for (let i = 0; i < particleCount; i++) {
      // Dispersão ao redor de uma silhueta central
      const angle = prng() * Math.PI * 2;
      const initialDist = Math.sqrt(prng()) * 85;
      const initialX = Math.cos(angle) * initialDist;
      const initialY = Math.sin(angle) * initialDist;

      const blastAngle = angle + (prng() - 0.5) * 0.9;
      const speed = 100 + prng() * maxRadius;
      const radius = 2 + prng() * 4;
      const pColor = prng() > 0.3 ? color : secondaryColor;

      list.push({
        id: i,
        initialX,
        initialY,
        angle: blastAngle,
        speed,
        radius,
        color: pColor,
      });
    }
    return list;
  }, [particleCount, color, secondaryColor, maxRadius]);

  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  if (frame < startFrame || progress >= 1) return null;

  return (
    <svg
      width={1080}
      height={1080}
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        overflow: 'visible',
        pointerEvents: 'none',
        ...style,
      }}
    >
      {particles.map((p) => {
        // Balística não-linear (rápida no início, desacelera suavemente)
        const travel = p.speed * Math.pow(progress, 0.72);
        const x = 540 + p.initialX + Math.cos(p.angle) * travel;
        const y = 540 + p.initialY + Math.sin(p.angle) * travel;

        const opacity = interpolate(progress, [0, 0.6, 1], [1, 0.85, 0]);
        const scale = interpolate(progress, [0, 1], [1, 0.35]);

        return (
          <circle
            key={p.id}
            cx={x}
            cy={y}
            r={p.radius * scale}
            fill={p.color}
            opacity={opacity}
          />
        );
      })}
    </svg>
  );
};

