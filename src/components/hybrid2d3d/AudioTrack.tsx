import React from 'react';
import { Audio, interpolate, useCurrentFrame } from 'remotion';
import { AudioTrackProps } from './types';

export const AudioTrack: React.FC<AudioTrackProps> = ({
  src,
  volume = 1,
  startFrom = 0,
  endAt,
  loop = false,
  fadeInFrames = 15,
  fadeOutFrames = 15,
}) => {
  const frame = useCurrentFrame();

  const volumeCurve = (f: number) => {
    let vol = volume;
    if (fadeInFrames > 0 && f < fadeInFrames) {
      vol = interpolate(f, [0, fadeInFrames], [0, volume], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    }
    if (endAt && fadeOutFrames > 0 && f > endAt - fadeOutFrames) {
      vol = interpolate(f, [endAt - fadeOutFrames, endAt], [vol, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    }
    return vol;
  };

  return (
    <Audio
      src={src}
      volume={volumeCurve}
      startFrom={startFrom}
      endAt={endAt}
      loop={loop}
    />
  );
};

