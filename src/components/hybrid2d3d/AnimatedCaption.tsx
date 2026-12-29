import React from 'react';
import { useCurrentFrame } from 'remotion';
import { AnimatedCaptionProps } from './types';
import { calculatePresetTransform } from './presets';

export const AnimatedCaption: React.FC<AnimatedCaptionProps> = ({
  text,
  preset = 'textPop',
  startFrame = 0,
  durationInFrames = 45,
  fontSize = 64,
  color = '#ffffff',
  outlineColor = '#181210',
  outlineWidth = 8,
  backgroundColor,
  x = 540,
  y = 350,
  align = 'center',
}) => {
  const frame = useCurrentFrame();

  if (frame < startFrame || frame > startFrame + durationInFrames) {
    return null;
  }

  const transform = calculatePresetTransform(
    preset as any,
    frame,
    startFrame,
    Math.min(20, durationInFrames),
    1.0
  );

  const textAlign = align;
  const transformOrigin = align === 'left' ? '0% 50%' : align === 'right' ? '100% 50%' : '50% 50%';

  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}px`,
        top: `${y}px`,
        transform: `translate(${align === 'left' ? '0%' : align === 'right' ? '-100%' : '-50%'}, -50%) translate(${transform.x}px, ${transform.y}px) scale(${transform.scale}) rotate(${transform.rotation}deg)`,
        transformOrigin,
        opacity: transform.opacity,
        clipPath: transform.clipPath,
        zIndex: 100,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
      }}
    >
      <div
        style={{
          fontFamily: "'Montserrat', 'Inter', system-ui, sans-serif",
          fontWeight: 900,
          fontSize: `${fontSize}px`,
          textTransform: 'uppercase',
          letterSpacing: '-1px',
          color,
          WebkitTextStroke: `${outlineWidth}px ${outlineColor}`,
          paintOrder: 'stroke fill',
          textAlign,
          backgroundColor: backgroundColor || 'transparent',
          padding: backgroundColor ? '10px 24px' : 0,
          borderRadius: backgroundColor ? '12px' : 0,
          textShadow: '0 8px 24px rgba(0,0,0,0.5)',
          whiteSpace: 'pre-wrap',
          lineHeight: 1.1,
        }}
      >
        {text}
      </div>
    </div>
  );
};

