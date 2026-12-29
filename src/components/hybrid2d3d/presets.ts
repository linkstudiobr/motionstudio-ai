import { EasingType, MotionPresetType } from './types';
import { interpolateKeyframes, easings } from './easing';

export interface PresetCalculatedTransform {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  opacity: number;
  blur: number;
  clipPath?: string;
}

/**
 * Calcula transformações determinísticas para qualquer um dos 13 presets baseados no frame atual.
 */
export function calculatePresetTransform(
  preset: MotionPresetType,
  frame: number,
  startFrame: number = 0,
  durationInFrames: number = 30,
  intensity: number = 1.0,
  customEasing?: EasingType
): PresetCalculatedTransform {
  const localFrame = frame - startFrame;
  const progress = Math.max(0, Math.min(1, durationInFrames > 0 ? localFrame / durationInFrames : 1));
  const easeFn = customEasing ? easings[customEasing] : easings.easeInOutCubic;
  const eased = easeFn(progress);

  const base: PresetCalculatedTransform = {
    x: 0,
    y: 0,
    scale: 1,
    rotation: 0,
    opacity: 1,
    blur: 0,
  };

  switch (preset) {
    case 'cinematicPushIn': {
      // Push-in suave com avanço no eixo Z simulado (escala de 1.0 para 1.0 + 0.35 * intensity)
      const scaleDelta = 0.35 * intensity;
      base.scale = 1.0 + scaleDelta * eased;
      base.y = -20 * intensity * eased;
      break;
    }

    case 'cinematicPullOut': {
      // Pull-out suave revelando o cenário amplo
      const scaleDelta = 0.35 * intensity;
      base.scale = 1.0 + scaleDelta * (1 - eased);
      base.y = -20 * intensity * (1 - eased);
      break;
    }

    case 'parallaxReveal': {
      // Deslocamento de entrada lateral com desfoque e fade in
      base.x = (1 - eased) * 120 * intensity;
      base.opacity = Math.min(1, progress * 1.5);
      base.blur = (1 - eased) * 8 * intensity;
      break;
    }

    case 'storybookCamera': {
      // Movimento contínuo de flutuação orgânica estilo livro ilustrado
      const t = frame * 0.04;
      base.x = Math.sin(t * 0.8) * 6 * intensity;
      base.y = Math.cos(t * 1.1) * 8 * intensity;
      base.rotation = Math.sin(t * 0.5) * 0.75 * intensity;
      break;
    }

    case 'textPop': {
      // Pop cinético com overshoot elástico (scale 0 -> 1.15 -> 1.0)
      if (progress < 0.7) {
        const pSub = progress / 0.7;
        const eSub = easings.easeOutQuad(pSub);
        base.scale = eSub * 1.18 * intensity;
        base.opacity = Math.min(1, pSub * 2);
      } else {
        const pSub = (progress - 0.7) / 0.3;
        const eSub = easings.easeInOutQuad(pSub);
        base.scale = (1.18 - 0.18 * eSub) * intensity;
        base.opacity = 1;
      }
      break;
    }

    case 'captionSlide': {
      // Deslize com frenagem rápida e fixação
      const slideEase = easings.easeOutCubic(progress);
      base.y = (1 - slideEase) * 45 * intensity;
      base.opacity = Math.min(1, progress * 2.5);
      break;
    }

    case 'maskReveal': {
      // Revelação em máscara circular/retangular expansiva
      const maskPercent = Math.min(100, Math.round(eased * 100));
      base.clipPath = `circle(${maskPercent}% at 50% 50%)`;
      base.opacity = 1;
      break;
    }

    case 'subtleShake': {
      // Tremor de impacto ou inquietação emocional determinístico
      if (localFrame >= 0 && localFrame <= durationInFrames) {
        const decay = 1 - progress;
        const seed1 = Math.sin(frame * 12.34);
        const seed2 = Math.cos(frame * 17.89);
        base.x = seed1 * 7 * intensity * decay;
        base.y = seed2 * 5 * intensity * decay;
        base.rotation = seed1 * 1.2 * intensity * decay;
      }
      break;
    }

    case 'blurTransition': {
      // Transição de foco (rack focus DoF)
      if (progress < 0.5) {
        base.blur = (progress / 0.5) * 12 * intensity;
      } else {
        base.blur = (1 - (progress - 0.5) / 0.5) * 12 * intensity;
      }
      break;
    }

    case 'lowerThird': {
      // Animação de tarja inferior: entrada da esquerda para direita com fading
      const inProgress = Math.min(1, localFrame / 15);
      const outProgress = localFrame > durationInFrames - 15 ? (localFrame - (durationInFrames - 15)) / 15 : 0;
      const easeIn = easings.easeOutCubic(inProgress);
      const easeOut = easings.easeInQuad(outProgress);
      base.x = (1 - easeIn) * -200 + easeOut * 200;
      base.opacity = Math.max(0, easeIn - easeOut);
      break;
    }

    case 'characterBlink': {
      // Piscar de olhos procedurais: pisca a cada 90 frames
      const cycle = frame % 90;
      let blinkAmount = 0; // 0 = aberto, 1 = fechado
      if (cycle >= 40 && cycle <= 46) {
        const blinkP = (cycle - 40) / 6;
        blinkAmount = Math.sin(blinkP * Math.PI);
      }
      base.scale = 1 - blinkAmount * 0.85; // escala Y do olho
      break;
    }

    case 'headTurn': {
      // Virada sutil de cabeça com deslocamento lateral e leve inclinação
      base.x = Math.sin(frame * 0.05) * 12 * intensity;
      base.rotation = Math.sin(frame * 0.05) * 3 * intensity;
      break;
    }

    case 'eyeMovement': {
      // Olhos vasculhando o ambiente ou olhando para objeto/celular
      const eyePhase = Math.floor(frame / 45) % 4;
      if (eyePhase === 0) {
        base.x = 0;
        base.y = 0;
      } else if (eyePhase === 1) {
        base.x = 4 * intensity; // olha para a direita
        base.y = 1 * intensity;
      } else if (eyePhase === 2) {
        base.x = -4 * intensity; // olha para a esquerda
        base.y = 1 * intensity;
      } else {
        base.x = 0;
        base.y = 6 * intensity; // olha para baixo (papel ou celular)
      }
      break;
    }
  }

  return base;
}

