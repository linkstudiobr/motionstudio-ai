import React from 'react';
import { Audio, Sequence } from 'remotion';
import { SoundEffectProps } from './types';

export const SoundEffect: React.FC<SoundEffectProps> = ({
  src,
  frame = 0,
  volume = 1,
  playbackRate = 1,
}) => {
  return (
    <Sequence from={frame}>
      <Audio
        src={src}
        volume={volume}
        playbackRate={playbackRate}
      />
    </Sequence>
  );
};

