/**
 * Gerador de números pseudo-aleatórios determinístico (Mulberry32).
 * Garante que qualquer renderização com a mesma semente (seed) produza exatamente os mesmos valores,
 * sem flutuações ou glitches entre frames de renderização do Remotion.
 */
export function createPRNG(seed: number) {
  let s = seed >>> 0;
  return function next(): number {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Retorna uma lista de N números determinísticos gerados a partir da semente informada.
 */
export function getSeededNumbers(seed: number, count: number): number[] {
  const prng = createPRNG(seed);
  const result: number[] = new Array(count);
  for (let i = 0; i < count; i++) {
    result[i] = prng();
  }
  return result;
}

/**
 * Retorna um float determinístico no intervalo [min, max].
 */
export function seededRandomRange(seed: number, min: number, max: number): number {
  const prng = createPRNG(seed);
  return min + prng() * (max - min);
}

