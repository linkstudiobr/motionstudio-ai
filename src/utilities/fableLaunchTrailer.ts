/**
 * Fable Launch Trailer Helpers
 * Utilitários de cinemática e styling para trailers de produtos e lançamentos de SaaS
 * Inspirado em PostRush, Paracortex Terminal e Nintendo Switch snap
 */

export interface IsometricCardTransform {
  perspective: string;
  transform: string;
  boxShadow: string;
}

export function computeIsometricCardStyle(
  frame: number,
  enterFrame: number = 0,
  durationFrames: number = 30,
  targetTiltX: number = 18,
  targetTiltY: number = -14
): IsometricCardTransform {
  const age = frame - enterFrame;
  const progress = Math.max(0, Math.min(1, age / durationFrames));

  // Curva de mola com leve overshoot de assentamento
  const springProgress = progress < 1 
    ? 1 - Math.pow(2, -10 * progress) * Math.cos(progress * Math.PI * 2.5)
    : 1;

  const currentTiltX = targetTiltX * springProgress;
  const currentTiltY = targetTiltY * springProgress;
  const currentScale = 0.85 + 0.15 * springProgress;
  const translateY = (1 - springProgress) * 60;

  // Sombra de profundidade que se afasta conforme a inclinação aumenta
  const shadowSpread = Math.round(30 * springProgress);
  const shadowBlur = Math.round(60 * springProgress);

  return {
    perspective: '1400px',
    transform: `perspective(1400px) translateY(${translateY}px) rotateX(${currentTiltX}deg) rotateY(${currentTiltY}deg) scale(${currentScale})`,
    boxShadow: `0 ${shadowSpread}px ${shadowBlur}px rgba(0, 0, 0, 0.65), 0 0 25px rgba(56, 189, 248, ${0.15 * springProgress})`
  };
}

/**
 * Cinemática de Snapping de Hardware (ex: Joy-Con encaixando no Switch)
 */
export interface SnapKinematicState {
  offsetPixels: number;
  contactImpactHit: boolean;
  cameraShakePixels: number;
  ledGlowScale: number;
}

export function computeDeviceSnapPhysics(
  frame: number,
  snapFrame: number,
  initialDistance: number = 240
): SnapKinematicState {
  if (frame < snapFrame) {
    const remainingFrames = snapFrame - frame;
    const progress = 1 - remainingFrames / 20; // 20 frames de aproximação
    const clampedProgress = Math.max(0, progress);
    // Aceleração gravitacional/magnética em direção ao trilho
    const easeIn = clampedProgress * clampedProgress;
    return {
      offsetPixels: initialDistance * (1 - easeIn),
      contactImpactHit: false,
      cameraShakePixels: 0,
      ledGlowScale: 0
    };
  }

  const postSnapAge = frame - snapFrame;

  // Impacto e tremor de câmera com decaimento exponencial
  const shake = postSnapAge < 8 
    ? Math.sin(postSnapAge * 1.5) * 6 * Math.exp(-postSnapAge * 0.35)
    : 0;

  // Pulso de LED / Tela ligando no momento do encaixe
  const glow = Math.min(1.0, postSnapAge / 10);

  return {
    offsetPixels: 0,
    contactImpactHit: postSnapAge === 0,
    cameraShakePixels: shake,
    ledGlowScale: glow
  };
}

/**
 * Gerador de Digitação Ultra-Rápida de Código em Terminal
 */
export function simulateCodeTyping(
  fullCode: string,
  frame: number,
  startFrame: number,
  charsPerFrame: number = 2.5
): { visibleText: string; isComplete: boolean; cursorVisible: boolean } {
  const age = Math.max(0, frame - startFrame);
  const visibleLength = Math.min(fullCode.length, Math.floor(age * charsPerFrame));
  const isComplete = visibleLength >= fullCode.length;
  const cursorBlink = Math.floor(frame / 15) % 2 === 0;

  return {
    visibleText: fullCode.slice(0, visibleLength),
    isComplete,
    cursorVisible: !isComplete || cursorBlink
  };
}

