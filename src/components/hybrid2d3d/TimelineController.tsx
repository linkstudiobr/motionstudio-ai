import React from 'react';
import { useCurrentFrame } from 'remotion';
import { TimelineControllerProps, TimelineCue } from './types';

export const TimelineController: React.FC<TimelineControllerProps> = ({
  cues,
  children,
}) => {
  const currentFrame = useCurrentFrame();

  const activeCues = cues.filter((cue) => {
    const end = cue.durationInFrames !== undefined ? cue.startFrame + cue.durationInFrames : Infinity;
    return currentFrame >= cue.startFrame && currentFrame <= end;
  });

  return <>{children(activeCues, currentFrame)}</>;
};

