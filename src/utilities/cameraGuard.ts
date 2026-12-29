/**
 * CAMERA & SAFE-FRAME GUARD
 * Sistema de proteção geométrica para impedir que zooms e movimentos de câmera
 * cortem textos, títulos e elementos principais em telas verticais (9:16), horizontais (16:9) ou quadradas (1:1).
 */

export interface ViewportBox {
  width: number;
  height: number;
  safeMarginTop?: number;
  safeMarginBottom?: number;
  safeMarginSides?: number;
}

export interface ElementBox {
  x: number;      // Posição X central ou top-left
  y: number;      // Posição Y central ou top-left
  width: number;
  height: number;
}

export interface CameraTransform {
  scale: number;
  translateX: number;
  translateY: number;
  rotateDeg?: number;
}

export interface GuardVerificationResult {
  isSafe: boolean;
  violations: string[];
  adjustedCamera: CameraTransform;
  transformedBox: {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
  };
}

/**
 * Margens seguras padronizadas para Instagram Reels, TikTok e Shorts (1080x1920)
 */
export const DEFAULT_916_SAFE_MARGINS = {
  marginTop: 120,     // Evita sobreposição com barra de status e perfil do criador
  marginBottom: 240,  // Evita legenda do Reel, botão de áudio e CTA da plataforma
  marginSides: 50,    // Margem lateral para não colar nas bordas físicas
};

/**
 * Valida e calcula os limites transformados de um elemento sob a ação da câmera.
 * Caso o elemento ultrapasse as margens, ajusta dinamicamente a escala ou o pan para mantê-lo 100% visível.
 */
export function verifyAndClampCamera(
  element: ElementBox,
  camera: CameraTransform,
  viewport: ViewportBox
): GuardVerificationResult {
  const safeTop = viewport.safeMarginTop ?? 100;
  const safeBottom = viewport.height - (viewport.safeMarginBottom ?? 200);
  const safeLeft = viewport.safeMarginSides ?? 40;
  const safeRight = viewport.width - (viewport.safeMarginSides ?? 40);

  // Calcula o centro do elemento
  const elemCenterX = element.x + element.width / 2;
  const elemCenterY = element.y + element.height / 2;

  // Centro da viewport
  const viewCenterX = viewport.width / 2;
  const viewCenterY = viewport.height / 2;

  // Posição após escala em torno do centro da viewport + translação
  const transformedCenterX = viewCenterX + (elemCenterX - viewCenterX) * camera.scale + camera.translateX;
  const transformedCenterY = viewCenterY + (elemCenterY - viewCenterY) * camera.scale + camera.translateY;

  const transformedHalfW = (element.width * camera.scale) / 2;
  const transformedHalfH = (element.height * camera.scale) / 2;

  const minX = transformedCenterX - transformedHalfW;
  const maxX = transformedCenterX + transformedHalfW;
  const minY = transformedCenterY - transformedHalfH;
  const maxY = transformedCenterY + transformedHalfH;

  const violations: string[] = [];
  let adjustedScale = camera.scale;
  let adjustedPanX = camera.translateX;
  let adjustedPanY = camera.translateY;

  // Verifica estouro lateral
  if (minX < safeLeft) {
    violations.push(`Corte na borda esquerda: ${Math.round(safeLeft - minX)}px além do limite seguro`);
    adjustedPanX += safeLeft - minX;
  }
  if (maxX > safeRight) {
    violations.push(`Corte na borda direita: ${Math.round(maxX - safeRight)}px além do limite seguro`);
    adjustedPanX -= maxX - safeRight;
  }

  // Verifica se mesmo após translação o elemento é mais largo que a safe zone
  if (element.width * adjustedScale > (safeRight - safeLeft)) {
    violations.push('Elemento mais largo que a área segura visível; reduzindo zoom da câmera');
    adjustedScale = (safeRight - safeLeft) / element.width;
  }

  // Verifica estouro vertical
  if (minY < safeTop) {
    violations.push(`Corte na borda superior: ${Math.round(safeTop - minY)}px acima do limite seguro`);
    adjustedPanY += safeTop - minY;
  }
  if (maxY > safeBottom) {
    violations.push(`Corte na borda inferior: ${Math.round(maxY - safeBottom)}px abaixo do limite seguro`);
    adjustedPanY -= maxY - safeBottom;
  }

  return {
    isSafe: violations.length === 0,
    violations,
    adjustedCamera: {
      scale: Number(adjustedScale.toFixed(3)),
      translateX: Number(adjustedPanX.toFixed(1)),
      translateY: Number(adjustedPanY.toFixed(1)),
      rotateDeg: camera.rotateDeg,
    },
    transformedBox: {
      minX: Math.round(minX),
      maxX: Math.round(maxX),
      minY: Math.round(minY),
      maxY: Math.round(maxY),
    },
  };
}

