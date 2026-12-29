/**
 * sceneContinuity.ts — Coordenador de Continuidade Espacial e Narrativa Contínua
 * MotionStudio AI — Módulo de Storytelling e Continuidade Cênica
 *
 * Gerencia a física de transição física entre calçada externa, maçaneta, abertura
 * de porta em perspectiva 3D e travessia física da soleira até o interior do comércio.
 */

export interface StoreEntryChoreography {
  characterX: number;
  characterY: number;
  characterDepthZ: number; // Camada Z: 40 (calçada), 25 (soleira), 15 (interior)
  facing: 'left' | 'right';
  isReachingDoor: boolean;
  reachTarget?: { x: number; y: number };
  doorOpenProgress: number; // 0 = fechada, 1 = 85 graus aberta
  lookAtTarget?: { x: number; y: number };
  mood: 'neutral' | 'curious' | 'happy' | 'surprised';
  isInside: boolean;
}

/**
 * Calcula os parâmetros cênicos determinísticos de um personagem entrando na loja.
 *
 * @param frame Frame atual da sequência
 * @param startFrame Frame inicial da ação de aproximação
 * @param doorWorldX Posição horizontal da porta no cenário (ex: 180)
 * @param doorHandlePos Posição relativa da maçaneta
 */
export function calculateStoreEntryChoreography(
  frame: number,
  startFrame: number,
  doorWorldX: number = 180,
  doorHandlePos: { x: number; y: number } = { x: 220, y: 1020 }
): StoreEntryChoreography {
  // Timeline da Ação Contínua (Duração total: 180 frames = 3 segundos a 60 FPS)
  // Fase 1 (Frames 0 a 60): Caminhada pela calçada até em frente à porta
  // Fase 2 (Frames 60 a 90): Parada, estende o braço com IK até a maçaneta
  // Fase 3 (Frames 90 a 130): Rotação da porta (3D) abrindo para dentro da loja
  // Fase 4 (Frames 130 a 160): Travessia da soleira (Z-sorting do exterior para interior)
  // Fase 5 (Frames 160 a 180): Posicionamento interno no balcão e saudação

  const localFrame = frame - startFrame;

  if (localFrame < 60) {
    // Fase 1: Caminha na calçada aproximando-se da porta
    const progress = Math.max(0, localFrame / 60);
    const startX = -120;
    const currentX = startX + (doorWorldX - 40 - startX) * progress;

    return {
      characterX: currentX,
      characterY: 160,
      characterDepthZ: 40, // Em primeiro plano na calçada
      facing: 'right',
      isReachingDoor: false,
      doorOpenProgress: 0,
      lookAtTarget: { x: doorWorldX, y: 980 },
      mood: 'neutral',
      isInside: false,
    };
  } else if (localFrame < 90) {
    // Fase 2: Parada em frente à porta e estende a mão para a maçaneta
    const reachProgress = (localFrame - 60) / 30;

    return {
      characterX: doorWorldX - 40,
      characterY: 160,
      characterDepthZ: 40,
      facing: 'right',
      isReachingDoor: true,
      reachTarget: {
        x: 35 * reachProgress,
        y: -10 * reachProgress,
      },
      doorOpenProgress: 0,
      lookAtTarget: { x: doorHandlePos.x, y: doorHandlePos.y },
      mood: 'curious',
      isInside: false,
    };
  } else if (localFrame < 130) {
    // Fase 3: Gira a maçaneta e empurra a porta para dentro
    const doorProgress = (localFrame - 90) / 40;
    // O personagem avança ligeiramente empurrando a porta
    const currentX = (doorWorldX - 40) + doorProgress * 25;

    return {
      characterX: currentX,
      characterY: 155 - doorProgress * 15,
      characterDepthZ: 35,
      facing: 'right',
      isReachingDoor: true,
      reachTarget: { x: 35, y: -5 },
      doorOpenProgress: Math.min(1, doorProgress * 1.1),
      lookAtTarget: { x: doorWorldX + 150, y: 950 },
      mood: 'curious',
      isInside: false,
    };
  } else if (localFrame < 160) {
    // Fase 4: Atravessa fisicamente a soleira da porta (Mudança de profundidade Z)
    const crossProgress = (localFrame - 130) / 30;
    const currentX = (doorWorldX - 15) + crossProgress * 75;

    return {
      characterX: currentX,
      characterY: 140 - crossProgress * 40,
      characterDepthZ: 20, // Já inserido dentro do volume da loja (atrás da fachada)
      facing: 'right',
      isReachingDoor: false,
      doorOpenProgress: 0.95 - crossProgress * 0.2, // Porta começa a retornar suavemente
      lookAtTarget: { x: doorWorldX + 260, y: 920 },
      mood: 'happy',
      isInside: true,
    };
  } else {
    // Fase 5: Assentado no interior da loja diante do balcão
    const settleProgress = Math.min(1, (localFrame - 160) / 20);
    const finalX = doorWorldX + 60 + settleProgress * 20;

    return {
      characterX: finalX,
      characterY: 100,
      characterDepthZ: 15,
      facing: 'right',
      isReachingDoor: false,
      doorOpenProgress: 0.7,
      lookAtTarget: { x: doorWorldX + 220, y: 900 },
      mood: 'happy',
      isInside: true,
    };
  }
}
