/**
 * src/utilities/argonProceduralArt.ts
 *
 * Módulo de geração artística procedural e cinemática de criaturas
 * inspirado no Gemini 4 Argon:
 * - Epiciclos de Fourier (DFT 2D)
 * - Pinceladas de Pintura em Código (Code Paintings estilo Surya @kickingkeys)
 * - Cinemática fechada de criatura pedalando bicicleta (Pelican on a Bicycle)
 */

export interface Epicycle {
  radius: number;
  freq: number;
  phase: number;
}

/**
 * Calcula a Transformada Discreta de Fourier de uma lista de pontos 2D
 */
export function computeFourierEpicycles(points: { x: number; y: number }[], maxEpicycles = 32): Epicycle[] {
  const N = points.length;
  const epicycles: Epicycle[] = [];

  for (let k = 0; k < N; k++) {
    let re = 0;
    let im = 0;

    for (let n = 0; n < N; n++) {
      const phi = (2 * Math.PI * k * n) / N;
      re += points[n].x * Math.cos(phi) + points[n].y * Math.sin(phi);
      im += -points[n].x * Math.sin(phi) + points[n].y * Math.cos(phi);
    }

    re /= N;
    im /= N;

    const freq = k;
    const radius = Math.sqrt(re * re + im * im);
    const phase = Math.atan2(im, re);

    epicycles.push({ radius, freq, phase });
  }

  // Ordenar pelos maiores raios e truncar para os mais expressivos
  return epicycles.sort((a, b) => b.radius - a.radius).slice(0, maxEpicycles);
}

/**
 * Pincelada procedural para efeito de pintura a óleo / aquarela em código
 */
export interface ProceduralStroke {
  id: number;
  startX: number;
  startY: number;
  ctrlX: number;
  ctrlY: number;
  endX: number;
  endY: number;
  color: string;
  width: number;
  startFrame: number;
  duration: number;
}

/**
 * Gera um conjunto determinístico de pinceladas pictóricas botânicas / artísticas
 */
export function generateBotanicalStrokes(count = 40): ProceduralStroke[] {
  const strokes: ProceduralStroke[] = [];
  const palette = [
    '#2E7D32', // Verde floresta
    '#4CAF50', // Verde vibrante
    '#81C784', // Verde folha suave
    '#FF7043', // Coral pôr do sol
    '#FFA726', // Âmbar dourado
    '#AB47BC', // Lavanda nobre
    '#E91E63', // Rosa magnólia
    '#FFEB3B', // Amarelo pólen
  ];

  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.2;
    const dist = 60 + (i % 7) * 45;
    const cx = 540;
    const cy = 960;

    const startX = cx + Math.cos(angle) * (dist * 0.3);
    const startY = cy + Math.sin(angle) * (dist * 0.3);
    const endX = cx + Math.cos(angle) * dist;
    const endY = cy + Math.sin(angle) * dist;

    const ctrlX = cx + Math.cos(angle + 0.4) * (dist * 0.7);
    const ctrlY = cy + Math.sin(angle + 0.4) * (dist * 0.7);

    strokes.push({
      id: i,
      startX,
      startY,
      ctrlX,
      ctrlY,
      endX,
      endY,
      color: palette[i % palette.length],
      width: 4 + (i % 5) * 3,
      startFrame: 1500 + i * 12,
      duration: 35,
    });
  }

  return strokes;
}

/**
 * Cinemática do Pelicano pedalando bicicleta
 */
export function computePelicanCycling(frame: number, bikeSpeed = 4) {
  // Rotação contínua da manivela do pedal (crank angle)
  const pedalAngle = (frame * 0.12 * (bikeSpeed / 4)) % (Math.PI * 2);
  const crankLength = 35;
  const pedalX = Math.cos(pedalAngle) * crankLength;
  const pedalY = Math.sin(pedalAngle) * crankLength;

  // Movimento de balanço rítmico do quadril e cabeça
  const bounce = Math.sin(pedalAngle * 2) * 5;
  const headBob = Math.sin(pedalAngle) * 4;

  // Bolsa gular flexível oscilando com o vento
  const gularSwell = Math.sin(frame * 0.15) * 6;

  // Asas balançando sutilmente para equilíbrio
  const wingAngle = Math.sin(frame * 0.08) * 8;

  return {
    pedalAngle,
    pedalX,
    pedalY,
    bounce,
    headBob,
    gularSwell,
    wingAngle,
  };
}

