import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { EASINGS } from '../../utilities/easing';

interface AnimatedCounterProps {
  from?: number;
  to: number;
  startFrame?: number;
  durationInFrames?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  fontSize?: string | number;
  fontWeight?: number | string;
  color?: string;
  glow?: boolean;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  from = 0,
  to,
  startFrame = 0,
  durationInFrames = 45,
  prefix = '',
  suffix = '',
  decimals = 0,
  fontSize = '3.5rem',
  fontWeight = 800,
  color = '#00f2fe',
  glow = true,
}) => {
  const currentFrame = useCurrentFrame();

  const progress = interpolate(
    currentFrame,
    [startFrame, startFrame + durationInFrames],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASINGS.easeOutExpo,
    }
  );

  const value = interpolate(progress, [0, 1], [from, to]);
  const formattedValue = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString();

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'baseline',
        fontSize,
        fontWeight,
        color,
        fontFamily: 'monospace, monospace',
        textShadow: glow ? `0 0 25px ${color}88, 0 0 50px ${color}44` : 'none',
        lineHeight: 1,
      }}
    >
      {prefix && <span style={{ opacity: 0.8, marginRight: '0.15em' }}>{prefix}</span>}
      <span>{formattedValue}</span>
      {suffix && <span style={{ opacity: 0.8, marginLeft: '0.15em' }}>{suffix}</span>}
    </div>
  );
};

