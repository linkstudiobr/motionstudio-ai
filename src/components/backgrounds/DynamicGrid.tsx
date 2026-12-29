import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

interface DynamicGridProps {
  color?: string;
  horizonColor?: string;
  speed?: number;
  showHorizon?: boolean;
}

export const DynamicGrid: React.FC<DynamicGridProps> = ({
  color = 'rgba(0, 242, 254, 0.2)',
  horizonColor = '#00f2fe',
  speed = 1.5,
  showHorizon = true,
}) => {
  const frame = useCurrentFrame();

  // Movimento de offset infinito e determinístico para a malha
  const offset = (frame * speed) % 60;
  const horizonGlow = interpolate(Math.sin(frame * 0.05), [-1, 1], [0.3, 0.7]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#050711',
        overflow: 'hidden',
        perspective: '450px',
        zIndex: 0,
      }}
    >
      {/* Luz ambiente central */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '500px',
          background: `radial-gradient(ellipse at center, ${horizonColor}33 0%, transparent 70%)`,
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      {/* Grade em perspectiva 3D */}
      <div
        style={{
          position: 'absolute',
          bottom: '-30%',
          left: '-50%',
          width: '200%',
          height: '100%',
          transform: 'rotateX(68deg)',
          transformOrigin: 'bottom center',
          backgroundImage: `
            linear-gradient(to right, ${color} 1px, transparent 1px),
            linear-gradient(to bottom, ${color} 1px, transparent 1px)
          `,
          backgroundSize: `60px 60px`,
          backgroundPosition: `0px ${offset}px`,
          maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)',
        }}
      />

      {/* Linha do horizonte luminosa */}
      {showHorizon && (
        <div
          style={{
            position: 'absolute',
            top: '55%',
            left: 0,
            width: '100%',
            height: '2px',
            backgroundColor: horizonColor,
            boxShadow: `0 0 25px ${horizonColor}, 0 0 50px ${horizonColor}`,
            opacity: horizonGlow,
          }}
        />
      )}
    </div>
  );
};

