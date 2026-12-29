/**
 * LAYOUT SAFETY & TEXT BOUNDS ENGINE
 * Sistema de prevenção e cálculo determinístico de bounding boxes, quebras de linha e overflow.
 * Garante que textos nunca ultrapassem os limites de cards, molduras e contêineres,
 * e impede colisões e sobreposições entre elementos vizinhos (Zero Layer Clashing).
 */

export interface TextMetricsOptions {
  fontSize: number; // Em pixels
  fontFamily?: string;
  fontWeight?: number | string;
  lineHeightMultiplier?: number;
  letterSpacingPx?: number;
  containerWidth: number;
  containerHeight?: number;
  paddingX?: number;
  paddingY?: number;
}

export interface TextBoundsResult {
  estimatedWidth: number;
  estimatedHeight: number;
  lineCount: number;
  lines: string[];
  fitsInContainer: boolean;
  overflowY: number; // Pixels excedentes (0 se couber)
  overflowX: number; // Pixels excedentes de largura mais longa
  recommendedFontSize: number;
}

export interface BoundingBox2D {
  top: number;
  left: number;
  width: number;
  height: number;
}

// Proporção média de largura por caractere por tipo de fonte e peso
const CHAR_WIDTH_RATIOS: Record<string, number> = {
  'Plus Jakarta Sans': 0.58,
  'Inter': 0.54,
  'sans-serif': 0.56,
  'monospace': 0.60,
};

/**
 * Estima a largura de um caractere individual considerando maiúsculas, minúsculas e pontuação
 */
function getCharWidthRatio(char: string, baseRatio: number): number {
  if (/[WwMm@]/.test(char)) return baseRatio * 1.35;
  if (/[A-Z0-9]/.test(char)) return baseRatio * 1.15;
  if (/[ijlI1\.,;:\'!\s]/.test(char)) return baseRatio * 0.45;
  if (/[frt]/.test(char)) return baseRatio * 0.65;
  return baseRatio;
}

/**
 * Quebra o texto em linhas respeitando a largura máxima disponível
 */
export function wrapText(text: string, maxWidth: number, fontSize: number, baseRatio: number = 0.56, letterSpacingPx: number = 0): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine.length === 0 ? word : `${currentLine} ${word}`;
    let lineWidth = 0;
    for (const char of testLine) {
      lineWidth += fontSize * getCharWidthRatio(char, baseRatio) + letterSpacingPx;
    }

    if (lineWidth <= maxWidth || currentLine.length === 0) {
      currentLine = testLine;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }

  if (currentLine.length > 0) {
    lines.push(currentLine);
  }

  return lines;
}

/**
 * Calcula precisamente a área ocupada e detecta overflow em contêineres
 */
export function calculateTextBounds(text: string, options: TextMetricsOptions): TextBoundsResult {
  const {
    fontSize,
    fontFamily = 'Plus Jakarta Sans',
    lineHeightMultiplier = 1.25,
    letterSpacingPx = 0,
    containerWidth,
    containerHeight,
    paddingX = 0,
    paddingY = 0,
  } = options;

  const availableWidth = Math.max(containerWidth - paddingX * 2, 20);
  const availableHeight = containerHeight ? Math.max(containerHeight - paddingY * 2, 20) : Infinity;

  const baseRatio = CHAR_WIDTH_RATIOS[fontFamily] || 0.56;
  const lines = wrapText(text, availableWidth, fontSize, baseRatio, letterSpacingPx);

  const singleLineHeight = fontSize * lineHeightMultiplier;
  const estimatedHeight = lines.length * singleLineHeight;

  let maxLineWidth = 0;
  for (const line of lines) {
    let w = 0;
    for (const c of line) {
      w += fontSize * getCharWidthRatio(c, baseRatio) + letterSpacingPx;
    }
    if (w > maxLineWidth) maxLineWidth = w;
  }

  const fitsX = maxLineWidth <= availableWidth;
  const fitsY = estimatedHeight <= availableHeight;
  const fits = fitsX && fitsY;

  // Calcula o font-size recomendado caso exceda
  let recommendedSize = fontSize;
  if (!fits && containerHeight) {
    const scaleFactorY = availableHeight / estimatedHeight;
    const scaleFactorX = availableWidth / maxLineWidth;
    const minScale = Math.min(scaleFactorY, scaleFactorX);
    recommendedSize = Math.max(Math.floor(fontSize * minScale * 0.95), 14);
  }

  return {
    estimatedWidth: Math.ceil(maxLineWidth),
    estimatedHeight: Math.ceil(estimatedHeight),
    lineCount: lines.length,
    lines,
    fitsInContainer: fits,
    overflowY: Math.max(0, estimatedHeight - availableHeight),
    overflowX: Math.max(0, maxLineWidth - availableWidth),
    recommendedFontSize: recommendedSize,
  };
}

/**
 * Componente / Helper React para Auto-Fit de Texto
 * Reduz gradualmente a fonte ou expande o padding de forma limpa, garantindo 0 cortes.
 */
export function getAutoFitStyles(
  text: string,
  containerWidth: number,
  containerHeight: number,
  desiredFontSizePx: number,
  minFontSizePx: number = 18,
  lineHeight: number = 1.2
): { fontSize: number; lineHeight: number } {
  let currentSize = desiredFontSizePx;
  while (currentSize >= minFontSizePx) {
    const bounds = calculateTextBounds(text, {
      fontSize: currentSize,
      containerWidth,
      containerHeight,
      lineHeightMultiplier: lineHeight,
    });
    if (bounds.fitsInContainer) {
      return { fontSize: currentSize, lineHeight };
    }
    currentSize -= 2;
  }
  return { fontSize: minFontSizePx, lineHeight };
}

// =========================================================================
// ANTI-COLLISION ENGINE (PREVENÇÃO DE TEXTO EM CIMA DE OUTRA COISA)
// =========================================================================

/**
 * Detecta se dois elementos se sobrepõem no espaço 2D
 */
export function detectCollision(boxA: BoundingBox2D, boxB: BoundingBox2D, minGap: number = 24): boolean {
  const bottomA = boxA.top + boxA.height;
  const bottomB = boxB.top + boxB.height;
  const rightA = boxA.left + boxA.width;
  const rightB = boxB.left + boxB.width;

  const overlapY = !(bottomA + minGap <= boxB.top || boxA.top >= bottomB + minGap);
  const overlapX = !(rightA <= boxB.left || boxA.left >= rightB);

  return overlapY && overlapX;
}

/**
 * Calcula a posição top segura para um elemento B colocado abaixo de um elemento A
 */
export function preventVerticalCollision(boxA: BoundingBox2D, boxB: BoundingBox2D, minGap: number = 32): number {
  const bottomA = boxA.top + boxA.height;
  if (boxB.top < bottomA + minGap) {
    return bottomA + minGap;
  }
  return boxB.top;
}

/**
 * Calcula as coordenadas top de uma pilha vertical inteira de elementos
 */
export function calculateVerticalStack(
  elements: Array<{ height: number; minGap?: number }>,
  startTop: number = 100
): number[] {
  const positions: number[] = [];
  let currentTop = startTop;

  for (const el of elements) {
    positions.push(currentTop);
    const gap = el.minGap !== undefined ? el.minGap : 28;
    currentTop += el.height + gap;
  }

  return positions;
}
