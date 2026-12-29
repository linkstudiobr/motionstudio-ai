import { EasingType, KeyframeDef } from './types';

export function evaluateEasing(t: number, type: EasingType = 'easeInOutQuad'): number {
  const clampT = Math.max(0, Math.min(1, t));

  switch (type) {
    case 'linear':
      return clampT;
    case 'easeInQuad':
      return clampT * clampT;
    case 'easeOutQuad':
      return clampT * (2 - clampT);
    case 'easeInOutQuad':
      return clampT < 0.5 ? 2 * clampT * clampT : -1 + (4 - 2 * clampT) * clampT;
    case 'easeInCubic':
      return clampT * clampT * clampT;
    case 'easeOutCubic': {
      const ot = clampT - 1;
      return ot * ot * ot + 1;
    }
    case 'easeInOutCubic':
      return clampT < 0.5 ? 4 * clampT * clampT * clampT : (clampT - 1) * (2 * clampT - 2) * (2 * clampT - 2) + 1;
    case 'easeInExpo':
      return clampT === 0 ? 0 : Math.pow(2, 10 * (clampT - 1));
    case 'easeOutExpo':
      return clampT === 1 ? 1 : -Math.pow(2, -10 * clampT) + 1;
    case 'easeInOutExpo':
      if (clampT === 0) return 0;
      if (clampT === 1) return 1;
      if ((clampT * 2) < 1) return 0.5 * Math.pow(2, 10 * (clampT * 2 - 1));
      return 0.5 * (-Math.pow(2, -10 * (clampT * 2 - 1)) + 2);
    case 'springSoft': {
      const c4 = (2 * Math.PI) / 3;
      return clampT === 0 ? 0 : clampT === 1 ? 1 : Math.pow(2, -10 * clampT) * Math.sin((clampT * 10 - 0.75) * c4) + 1;
    }
    case 'springBouncy': {
      const c4 = (2 * Math.PI) / 2.2;
      return clampT === 0 ? 0 : clampT === 1 ? 1 : Math.pow(2, -8 * clampT) * Math.sin((clampT * 8 - 0.75) * c4) + 1;
    }
    case 'springSnappy': {
      return 1 - Math.exp(-6 * clampT) * Math.cos(10 * clampT);
    }
    default:
      return clampT;
  }
}

export const easings: Record<EasingType, (t: number) => number> = {
  linear: (t) => evaluateEasing(t, 'linear'),
  easeInQuad: (t) => evaluateEasing(t, 'easeInQuad'),
  easeOutQuad: (t) => evaluateEasing(t, 'easeOutQuad'),
  easeInOutQuad: (t) => evaluateEasing(t, 'easeInOutQuad'),
  easeInCubic: (t) => evaluateEasing(t, 'easeInCubic'),
  easeOutCubic: (t) => evaluateEasing(t, 'easeOutCubic'),
  easeInOutCubic: (t) => evaluateEasing(t, 'easeInOutCubic'),
  easeInExpo: (t) => evaluateEasing(t, 'easeInExpo'),
  easeOutExpo: (t) => evaluateEasing(t, 'easeOutExpo'),
  easeInOutExpo: (t) => evaluateEasing(t, 'easeInOutExpo'),
  springSoft: (t) => evaluateEasing(t, 'springSoft'),
  springBouncy: (t) => evaluateEasing(t, 'springBouncy'),
  springSnappy: (t) => evaluateEasing(t, 'springSnappy'),
};

/**
 * Interpolação de keyframes numéricos determinística (suporta ambas as ordens de argumento).
 */
export function interpolateKeyframes(
  a: number | KeyframeDef<number>[],
  b: number | KeyframeDef<number>[],
  fallbackValue: number = 0
): number {
  let frame: number;
  let keyframes: KeyframeDef<number>[];

  if (typeof a === 'number') {
    frame = a;
    keyframes = b as KeyframeDef<number>[];
  } else {
    keyframes = a as KeyframeDef<number>[];
    frame = b as number;
  }

  if (!keyframes || keyframes.length === 0) return fallbackValue;
  if (keyframes.length === 1) return keyframes[0].value;

  const sorted = [...keyframes].sort((k1, k2) => k1.frame - k2.frame);

  if (frame <= sorted[0].frame) return sorted[0].value;
  if (frame >= sorted[sorted.length - 1].frame) return sorted[sorted.length - 1].value;

  for (let i = 0; i < sorted.length - 1; i++) {
    const k1 = sorted[i];
    const k2 = sorted[i + 1];
    if (frame >= k1.frame && frame <= k2.frame) {
      const duration = k2.frame - k1.frame;
      if (duration === 0) return k1.value;
      const progress = (frame - k1.frame) / duration;
      const ease = evaluateEasing(progress, k1.easing || 'easeInOutQuad');
      return k1.value + (k2.value - k1.value) * ease;
    }
  }

  return fallbackValue;
}
