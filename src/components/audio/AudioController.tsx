import React from 'react';
import { Audio, staticFile, useCurrentFrame, interpolate } from 'remotion';

interface AudioControllerProps {
  src?: string;
  volume?: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  totalDurationFrames?: number;
}

export const AudioController: React.FC<AudioControllerProps> = ({
  src = 'audio/cyber_beat_15s.wav',
  volume = 0.8,
  fadeInFrames = 15,
  fadeOutFrames = 30,
  totalDurationFrames = 450,
}) => {
  const frame = useCurrentFrame();

  const currentVolume = interpolate(
    frame,
    [0, fadeInFrames, totalDurationFrames - fadeOutFrames, totalDurationFrames],
    [0, volume, volume, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return (
    <Audio
      src={staticFile(src)}
      volume={currentVolume}
    />
  );
};

