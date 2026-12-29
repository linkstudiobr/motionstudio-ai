import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { createPRNG } from '../../utilities/deterministicRandom';

export interface GoldenParticlesFieldProps {
  count?: number;
  speed?: number;
  style?: React.CSSProperties;
}

export const GoldenParticlesField: React.FC<GoldenParticlesFieldProps> = ({
  count = 45,
  speed = 0.5,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const particles = useMemo(() => {
    const prng = createPRNG(777);
    const list = [];
    for (let i = 0; i < count; i++) {
      list.push({
        id: i,
        x: prng() * 1080,
        y: prng() * 1920,
        size: 1.5 + prng() * 3.5,
        speedY: (0.3 + prng() * 0.7) * speed,
        speedX: (prng() - 0.5) * 0.4 * speed,
        opacity: 0.2 + prng() * 0.6,
        color: prng() > 0.4 ? '#F3C766' : '#E5B869',
      });
    }
    return list;
  }, [count, speed]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        ...style,
      }}
    >
      {particles.map((p) => {
        // Movimento ascendente contínuo
        const currentY = (p.y - (frame * p.speedY)) % 1920;
        const normalizedY = currentY < 0 ? currentY + 1920 : currentY;
        const currentX = (p.x + Math.sin(frame * 0.02 + p.id) * 20) % 1080;

        // Pulsação de brilho
        const twinkle = 0.6 + Math.sin(frame * 0.08 + p.id * 1.5) * 0.4;

        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: currentX,
              top: normalizedY,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
              opacity: p.opacity * twinkle,
            }}
          />
        );
      })}
    </div>
  );
};

