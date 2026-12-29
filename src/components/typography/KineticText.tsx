import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { KineticTextProps } from '../../types';
import { EASINGS } from '../../utilities/easing';

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  startFrame = 0,
  durationInFrames = 30,
  fontSize = '4.5rem',
  fontWeight = 800,
  color = '#ffffff',
  accentColor = '#00f2fe',
  fontFamily = 'system-ui, -apple-system, sans-serif',
  mode = 'word',
  staggerDelay = 3,
  textAlign = 'center',
  letterSpacing = '-0.02em',
  textTransform = 'none',
  gradient,
  glow = false,
  glowColor = 'rgba(0, 242, 254, 0.5)',
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = text.split(' ');
  const chars = text.split('');

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: textAlign === 'center' ? 'center' : textAlign === 'right' ? 'flex-end' : 'flex-start',
    alignItems: 'center',
    gap: mode === 'word' ? '0.35em' : '0.02em',
    fontSize,
    fontWeight,
    fontFamily,
    color,
    letterSpacing,
    textTransform,
    textAlign,
    width: '100%',
    lineHeight: 1.15,
    textShadow: glow ? `0 0 35px ${glowColor}, 0 0 70px ${glowColor}` : 'none',
  };

  if (mode === 'word') {
    return (
      <div style={containerStyle}>
        {words.map((word, index) => {
          const itemStart = startFrame + index * staggerDelay;
          const progress = interpolate(
            currentFrame,
            [itemStart, itemStart + durationInFrames],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASINGS.easeOutExpo }
          );

          const springVal = spring({
            frame: Math.max(0, currentFrame - itemStart),
            fps,
            config: { damping: 14, stiffness: 120, mass: 0.8 },
          });

          const translateY = interpolate(progress, [0, 1], [60, 0]);
          const opacity = interpolate(progress, [0, 0.6, 1], [0, 0.9, 1]);
          const scale = interpolate(springVal, [0, 1], [0.85, 1]);
          const rotateX = interpolate(progress, [0, 1], [35, 0]);

          const isHighlighted = word.startsWith('*') && word.endsWith('*');
          const cleanWord = isHighlighted ? word.slice(1, -1) : word;

          const wordStyle: React.CSSProperties = {
            display: 'inline-block',
            transform: `perspective(600px) translateY(${translateY}px) scale(${scale}) rotateX(${rotateX}deg)`,
            opacity,
            color: isHighlighted ? accentColor : (gradient ? 'transparent' : color),
            backgroundImage: (!isHighlighted && gradient) ? gradient : undefined,
            WebkitBackgroundClip: (!isHighlighted && gradient) ? 'text' : undefined,
            filter: `blur(${interpolate(progress, [0, 1], [6, 0])}px)`,
            willChange: 'transform, opacity, filter',
          };

          return (
            <span key={index} style={wordStyle}>
              {cleanWord}
            </span>
          );
        })}
      </div>
    );
  }

  if (mode === 'char') {
    return (
      <div style={containerStyle}>
        {chars.map((char, index) => {
          const itemStart = startFrame + index * (staggerDelay * 0.4);
          const progress = interpolate(
            currentFrame,
            [itemStart, itemStart + durationInFrames],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASINGS.easeOutExpo }
          );

          const translateY = interpolate(progress, [0, 1], [50, 0]);
          const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.8, 1]);
          const scale = interpolate(progress, [0, 0.7, 1], [0.6, 1.15, 1]);

          const charStyle: React.CSSProperties = {
            display: 'inline-block',
            transform: `translateY(${translateY}px) scale(${scale})`,
            opacity,
            whiteSpace: char === ' ' ? 'pre' : 'normal',
            color: gradient ? 'transparent' : color,
            backgroundImage: gradient || undefined,
            WebkitBackgroundClip: gradient ? 'text' : undefined,
          };

          return (
            <span key={index} style={charStyle}>
              {char}
            </span>
          );
        })}
      </div>
    );
  }

  // Modo elastic-punch
  const punchProgress = spring({
    frame: Math.max(0, currentFrame - startFrame),
    fps,
    config: { damping: 10, stiffness: 140, mass: 0.6 },
  });

  const punchScale = interpolate(punchProgress, [0, 1], [0.3, 1]);
  const punchOpacity = interpolate(currentFrame - startFrame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        ...containerStyle,
        transform: `scale(${punchScale})`,
        opacity: punchOpacity,
        color: gradient ? 'transparent' : color,
        backgroundImage: gradient || undefined,
        WebkitBackgroundClip: gradient ? 'text' : undefined,
      }}
    >
      {text}
    </div>
  );
};

