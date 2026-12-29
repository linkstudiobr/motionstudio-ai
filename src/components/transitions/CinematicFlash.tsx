import React from 'react';
import { interpolate } from 'remotion';

interface CinematicFlashProps {
  progress: number; // 0 to 1
  color?: string;
  tint?: string;
}

export const CinematicFlash: React.FC<CinematicFlashProps> = ({
  progress,
  color = '#ffffff',
  tint = '#00f2fe',
}) => {
  if (progress <= 0 || progress >= 1) {
    return null;
  }

  // Flash rápido subindo de 0 a 1 e descendo suavemente
  const opacity = interpolate(progress, [0, 0.25, 1], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: color,
        opacity,
        mixBlendMode: 'screen',
        pointerEvents: 'none',
        zIndex: 60,
        background: `radial-gradient(circle at center, ${color} 0%, ${tint} 60%, transparent 100%)`,
      }}
    />
  );
};

