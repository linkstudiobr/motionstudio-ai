import { spring } from 'remotion';

/**
 * ORGANIC MOTION & PHYSICS ENGINE
 * Curvas de movimento orgânico, física de molas com antecipação, amortecimento e peso perceptual.
 * Proíbe animações lineares sem intenção física.
 */

// Configurações de Mola (Spring Physics) Calibradas por Arquétipo e Massa
export const SPRING_CONFIGS = {
  // Luxo e Sofisticação: Sem overshoot, desaceleração suave e aterrissagem perfeita
  PREMIUM_SMOOTH: { damping: 20, stiffness: 120, mass: 1.0 },

  // Snappy / Moderno: Leve overshoot (3-5%), firme e responsivo
  SNAPPY_CLEAN: { damping: 14, stiffness: 180, mass: 0.7 },

  // Alta Energia / Impacto: Entrada rápida com overshoot perceptível (12-18%)
  ENERGETIC_PUNCH: { damping: 11, stiffness: 220, mass: 0.5 },

  // Objeto Pesado / Gravitacional: Inércia marcante, aceleração e desaceleração graduais
  HEAVY_OBJECT: { damping: 24, stiffness: 90, mass: 2.2 },

  // Micro-interação / Botões e Ícones: Resposta instantânea e estabilização curta
  MICRO_ACTION: { damping: 12, stiffness: 260, mass: 0.35 },
};

/**
 * Curvas Bézier Calibradas (para interpolate com Easing.bezier ou CSS)
 */
export const ORGANIC_EASINGS = {
  // Entrada suave com desaceleração exponencial (Entrance)
  DECEL_EXPO: [0.16, 1, 0.3, 1] as const,

  // Saída acelerada com impacto (Exit)
  ACCEL_FAST: [0.7, 0, 0.84, 0] as const,

  // Antecipação: Pequeno recuo antes do disparo para frente
  ANTICIPATION: [0.36, 0, 0.66, -0.2] as const,

  // Overshoot elástico controlado
  OVERSHOOT: [0.34, 1.56, 0.64, 1] as const,

  // Transição cinematográfica fluida
  CINEMATIC_FLOW: [0.25, 0.1, 0.25, 1] as const,
};

/**
 * Calcula movimento com antecipação e overshoot combinados
 * @param frame Frame atual relativo ao início da ação
 * @param fps Taxa de quadros
 * @param config Configuração da mola
 */
export function organicSpringProgress(
  frame: number,
  fps: number,
  config = SPRING_CONFIGS.SNAPPY_CLEAN
): number {
  if (frame <= 0) return 0;
  return spring({
    frame,
    fps,
    config,
  });
}

/**
 * Efeito de Antecipação Orgânica (Anticipation dip antes da explosão)
 * @param frame Frame atual relativo
 * @param prepFrames Duração da preparação (ex: 6 frames)
 * @param dipAmount Intensidade do recuo (ex: -0.08)
 */
export function calculateAnticipation(
  frame: number,
  prepFrames: number = 6,
  dipAmount: number = -0.06
): number {
  if (frame < 0) return 0;
  if (frame < prepFrames) {
    const p = frame / prepFrames;
    // Curva de sino negativa
    return Math.sin(p * Math.PI) * dipAmount;
  }
  return 0;
}

/**
 * Movimento Secundário (Secondary Motion / Inertia)
 * Adiciona um atraso elástico harmônico para caudas, sombras e elementos acoplados
 */
export function calculateSecondaryMotion(
  frame: number,
  fps: number,
  primaryProgress: number,
  delayFrames: number = 4
): number {
  const delayedFrame = Math.max(0, frame - delayFrames);
  const secondarySpring = spring({
    frame: delayedFrame,
    fps,
    config: { damping: 12, stiffness: 140, mass: 0.8 },
  });
  return primaryProgress * 0.7 + secondarySpring * 0.3;
}

