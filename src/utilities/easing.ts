import { interpolate, Easing } from 'remotion';

/**
 * Funções de easing matemáticas e determinísticas
 */
export const EASINGS = {
  // Cubic Bezier equivalentes
  easeOutExpo: Easing.bezier(0.16, 1, 0.3, 1),
  easeInOutExpo: Easing.bezier(0.87, 0, 0.13, 1),
  easeOutBack: Easing.bezier(0.34, 1.56, 0.64, 1),
  easeInOutCubic: Easing.bezier(0.65, 0, 0.35, 1),
  easeOutQuart: Easing.bezier(0.25, 1, 0.5, 1),
  smoothSpring: Easing.bezier(0.175, 0.885, 0.32, 1.275),
};

/**
 * Mapeia progresso de frame determinístico com clamp
 */
export function animateFrame(
  frame: number,
  startFrame: number,
  durationInFrames: number,
  from: number,
  to: number,
  easing = EASINGS.easeOutExpo
): number {
  return interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [from, to],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing,
    }
  );
}

