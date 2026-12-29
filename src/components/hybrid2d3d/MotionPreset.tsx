import React from 'react';
import { useCurrentFrame } from 'remotion';
import { MotionPresetProps } from './types';
import { calculatePresetTransform } from './presets';

export const MotionPreset: React.FC<MotionPresetProps> = ({
  preset,
  children,
  startFrame = 0,
  durationInFrames = 30,
  intensity = 1.0,
  easing,
  style,
}) => {
  const frame = useCurrentFrame();

  const transform = calculatePresetTransform(
    preset,
    frame,
    startFrame,
    durationInFrames,
    intensity,
    easing
  );

  return (
    <div
      style={{
        transform: `translate(${transform.x.toFixed(1)}px, ${transform.y.toFixed(1)}px) scale(${transform.scale.toFixed(4)}) rotate(${transform.rotation.toFixed(2)}deg)`,
        opacity: transform.opacity,
        filter: transform.blur > 0.1 ? `blur(${transform.blur.toFixed(1)}px)` : undefined,
        clipPath: transform.clipPath,
        transformOrigin: '50% 50%',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

