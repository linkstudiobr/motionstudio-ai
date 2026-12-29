import React from 'react';
import { interpolate } from 'remotion';
import { EASINGS } from '../../utilities/easing';

interface GeometricWipeProps {
  progress: number; // 0 to 1
  direction?: 'left-to-right' | 'right-to-left' | 'diagonal-down' | 'diagonal-up';
  color?: string;
  accentColor?: string;
}

export const GeometricWipe: React.FC<GeometricWipeProps> = ({
  progress,
  direction = 'diagonal-down',
  color = '#070913',
  accentColor = '#00f2fe',
}) => {
  if (progress <= 0 || progress >= 1) {
    return null;
  }

  // Curva de transição suave
  const eased = interpolate(progress, [0, 1], [0, 1], {
    easing: EASINGS.easeInOutExpo,
  });

  const percent = eased * 140 - 20; // de -20% a 120%

  let clipPolygon = '';
  if (direction === 'diagonal-down') {
    clipPolygon = `polygon(0 0, ${percent + 20}% 0, ${percent - 20}% 100%, 0 100%)`;
  } else if (direction === 'left-to-right') {
    clipPolygon = `polygon(0 0, ${percent}% 0, ${percent}% 100%, 0 100%)`;
  } else {
    clipPolygon = `polygon(0 0, ${percent + 30}% 0, ${percent}% 100%, 0 100%)`;
  }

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
      {/* Camada principal */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: color,
          clipPath: clipPolygon,
        }}
      />

      {/* Linha de borda brilhante (Accent Edge) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(90deg, transparent 96%, ${accentColor} 98%, #ffffff 100%)`,
          clipPath: clipPolygon,
          opacity: 0.9,
          filter: `drop-shadow(0 0 15px ${accentColor})`,
        }}
      />
    </div>
  );
};

