import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

interface MotionShapesProps {
  color?: string;
  accentColor?: string;
}

export const MotionShapes: React.FC<MotionShapesProps> = ({
  color = 'rgba(0, 242, 254, 0.4)',
  accentColor = '#00f2fe',
}) => {
  const frame = useCurrentFrame();

  const rotation = (frame * 0.4) % 360;
  const pulse = interpolate(Math.sin(frame * 0.08), [-1, 1], [0.7, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 5,
      }}
    >
      {/* Corner Brackets Tech */}
      {/* Top Left */}
      <svg
        style={{ position: 'absolute', top: '40px', left: '40px', width: '40px', height: '40px' }}
        viewBox="0 0 40 40"
      >
        <path d="M 0 25 L 0 0 L 25 0" fill="none" stroke={accentColor} strokeWidth="2.5" />
      </svg>
      {/* Top Right */}
      <svg
        style={{ position: 'absolute', top: '40px', right: '40px', width: '40px', height: '40px' }}
        viewBox="0 0 40 40"
      >
        <path d="M 40 25 L 40 0 L 15 0" fill="none" stroke={accentColor} strokeWidth="2.5" />
      </svg>
      {/* Bottom Left */}
      <svg
        style={{ position: 'absolute', bottom: '40px', left: '40px', width: '40px', height: '40px' }}
        viewBox="0 0 40 40"
      >
        <path d="M 0 15 L 0 40 L 25 40" fill="none" stroke={accentColor} strokeWidth="2.5" />
      </svg>
      {/* Bottom Right */}
      <svg
        style={{ position: 'absolute', bottom: '40px', right: '40px', width: '40px', height: '40px' }}
        viewBox="0 0 40 40"
      >
        <path d="M 40 15 L 40 40 L 15 40" fill="none" stroke={accentColor} strokeWidth="2.5" />
      </svg>

      {/* Círculo HUD central girando sutilmente */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '520px',
          height: '520px',
          transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${pulse})`,
          border: `1px dashed ${color}`,
          borderRadius: '50%',
          opacity: 0.35,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '560px',
          height: '560px',
          transform: `translate(-50%, -50%) rotate(${-rotation * 0.7}deg)`,
          border: `1px solid ${color}`,
          borderRadius: '50%',
          borderTopColor: accentColor,
          opacity: 0.45,
        }}
      />
    </div>
  );
};

