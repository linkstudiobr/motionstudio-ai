import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

interface RadialBackdropProps {
  variant?: 'emerald' | 'blue' | 'cyber' | 'orange';
  intensity?: number;
}

export const RadialBackdrop: React.FC<RadialBackdropProps> = ({
  variant = 'emerald',
  intensity = 1.0,
}) => {
  const frame = useCurrentFrame();

  const pulse = interpolate(Math.sin(frame * 0.05), [-1, 1], [0.85, 1.15]);

  let bg = '#07160e';
  let glowColor = 'rgba(16, 185, 129, 0.35)';
  let centerSpot = 'rgba(52, 211, 153, 0.2)';

  if (variant === 'blue') {
    bg = '#020b1e';
    glowColor = 'rgba(37, 99, 235, 0.45)';
    centerSpot = 'rgba(96, 165, 250, 0.25)';
  } else if (variant === 'cyber') {
    bg = '#070913';
    glowColor = 'rgba(0, 242, 254, 0.4)';
    centerSpot = 'rgba(255, 0, 127, 0.2)';
  } else if (variant === 'orange') {
    bg = '#1a0c02';
    glowColor = 'rgba(249, 115, 22, 0.45)';
    centerSpot = 'rgba(251, 146, 60, 0.25)';
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: bg,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* Arco de iluminação radial na base / centro (Estilo Apple / Linear) */}
      <div
        style={{
          position: 'absolute',
          bottom: '-15%',
          left: '50%',
          transform: `translateX(-50%) scale(${pulse * intensity})`,
          width: '1200px',
          height: '900px',
          background: `radial-gradient(ellipse at center, ${glowColor} 0%, ${centerSpot} 45%, transparent 75%)`,
          filter: 'blur(90px)',
        }}
      />

      {/* Luz ambiente superior sutil */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '700px',
          height: '500px',
          background: `radial-gradient(circle at center, ${glowColor} 0%, transparent 70%)`,
          filter: 'blur(80px)',
          opacity: 0.5,
        }}
      />
    </div>
  );
};

