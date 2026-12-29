import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { SubtitleCue } from '../types';

interface SubtitlesProps {
  cues: SubtitleCue[];
}

export const Subtitles: React.FC<SubtitlesProps> = ({ cues }) => {
  const frame = useCurrentFrame();

  // Encontra a legenda ativa no frame atual
  const activeCue = cues.find(
    (cue) => frame >= cue.startFrame && frame <= cue.endFrame
  );

  if (!activeCue) {
    return null;
  }

  // Micro fade nas pontas da transição de cada fala
  const cueProgress = frame - activeCue.startFrame;
  const cueDuration = activeCue.endFrame - activeCue.startFrame;
  const fadeIn = interpolate(cueProgress, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(cueDuration - cueProgress, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 45,
        left: '50%',
        transform: 'translateX(-50%)',
        maxWidth: 960,
        width: 'auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(15, 23, 42, 0.92)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        borderRadius: 20,
        padding: '12px 28px',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.28)',
        opacity,
        zIndex: 70,
        textAlign: 'center',
      }}
    >
      <span
        style={{
          fontFamily: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
          fontSize: 24,
          fontWeight: 600,
          color: '#f8fafc',
          lineHeight: 1.35,
          letterSpacing: '-0.01em',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textShadow: '0 2px 4px rgba(0,0,0,0.3)',
        }}
      >
        {activeCue.text}
      </span>
    </div>
  );
};

