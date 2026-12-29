import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
import { createPRNG } from '../../utilities/deterministicRandom';

interface ParticleField2DProps {
  count?: number;
  color?: string;
  seed?: number;
  maxSpeed?: number;
}

interface Particle {
  baseX: number;
  baseY: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  pulsePhase: number;
}

export const ParticleField2D: React.FC<ParticleField2DProps> = ({
  count = 60,
  color = '#00f2fe',
  seed = 1337,
  maxSpeed = 0.5,
}) => {
  const frame = useCurrentFrame();

  const particles = useMemo(() => {
    const prng = createPRNG(seed);
    const list: Particle[] = [];
    for (let i = 0; i < count; i++) {
      list.push({
        baseX: prng() * 100, // porcentagem de largura
        baseY: prng() * 100, // porcentagem de altura
        size: 1.5 + prng() * 3.5,
        speedX: (prng() - 0.5) * maxSpeed,
        speedY: -0.2 - prng() * maxSpeed, // sobem suavemente
        opacity: 0.2 + prng() * 0.7,
        pulsePhase: prng() * Math.PI * 2,
      });
    }
    return list;
  }, [count, seed, maxSpeed]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 1,
      }}
    >
      {particles.map((p, i) => {
        // Cálculo determinístico da posição sem acúmulo de estado assíncrono
        const currentY = (p.baseY + p.speedY * frame) % 100;
        const normalizedY = currentY < 0 ? currentY + 100 : currentY;
        const currentX = (p.baseX + Math.sin(frame * 0.03 + p.pulsePhase) * 2) % 100;
        const pulse = Math.sin(frame * 0.08 + p.pulsePhase);
        const currentOpacity = p.opacity * (0.6 + 0.4 * pulse);

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${currentX}%`,
              top: `${normalizedY}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: '50%',
              backgroundColor: color,
              opacity: currentOpacity,
              boxShadow: `0 0 ${p.size * 2}px ${color}`,
            }}
          />
        );
      })}
    </div>
  );
};

