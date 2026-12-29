import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export interface TypographySlotMachineProps {
  words: string[];
  targetIndex?: number;
  startFrame?: number;
  durationFrames?: number;
  itemHeight?: number;
  fontSize?: string;
  activeColor?: string;
  inactiveColor?: string;
  style?: React.CSSProperties;
}

export const TypographySlotMachine: React.FC<TypographySlotMachineProps> = ({
  words,
  targetIndex = words.length - 1,
  startFrame = 0,
  itemHeight = 72,
  fontSize = '3.8rem',
  activeColor = '#111111',
  inactiveColor = '#94A3B8',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Mola de desaceleração que culmina na parada exata
  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: {
      damping: 18,
      stiffness: 95,
      mass: 1.1,
    },
  });

  const clampedProgress = Math.min(1, Math.max(0, progress));

  // Posição vertical exata calculada a cada frame
  const targetY = -targetIndex * itemHeight;
  const currentY = interpolate(clampedProgress, [0, 1], [0, targetY]);

  // Velocidade para aplicar motion blur direcional vertical
  const prevProgress = spring({
    frame: frame - 1 - startFrame,
    fps,
    config: { damping: 18, stiffness: 95, mass: 1.1 },
  });
  const velocity = Math.abs(clampedProgress - Math.min(1, Math.max(0, prevProgress))) * 60;
  const blurY = Math.min(velocity * 10, 14);

  return (
    <div
      style={{
        height: itemHeight,
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      <div
        style={{
          transform: `translateY(${currentY}px)`,
          filter: blurY > 0.6 ? `blur(${blurY}px)` : 'none',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {words.map((word, idx) => {
          const isTarget = idx === targetIndex;
          const distance = Math.abs(idx - (-currentY / itemHeight));
          const opacity = Math.max(0.12, 1 - distance * 0.45);

          return (
            <div
              key={idx}
              style={{
                height: itemHeight,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize,
                fontWeight: isTarget ? 900 : 600,
                color: isTarget ? activeColor : inactiveColor,
                opacity,
                letterSpacing: '-0.03em',
                whiteSpace: 'nowrap',
              }}
            >
              {word}
            </div>
          );
        })}
      </div>
    </div>
  );
};

