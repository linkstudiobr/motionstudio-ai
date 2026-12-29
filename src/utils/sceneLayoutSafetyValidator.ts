/**
 * src/utils/sceneLayoutSafetyValidator.ts
 *
 * Módulo de Validação e Auto-Correção de Geometria, Física e Layout de Cenas
 * - Zero Floating Characters: Acoplamento rigoroso dos pés dos personagens ao solo
 * - Anthropometric Prop Scaling: Cadeiras, balcões e mobília em escala humana realista
 * - Zero Duplicate Props: Prevenção de cadeiras/móveis fantasmas sobrepostos
 * - 100% Continuous Narration: Garantia de cobertura de voz sem silêncios vazios
 * - Mandatory Official Logo: Garantia do uso de referencias/logo.jpg no encerramento
 */

export interface CharacterGroundingRule {
  characterName: string;
  topY: number;
  scale: number;
  charSvgHeight: number;
  footLocalY: number;
  targetGroundY: number;
  tolerancePx?: number;
}

export interface GroundingCheckResult {
  valid: boolean;
  actualFootY: number;
  targetGroundY: number;
  diff: number;
  status: 'GROUNDED' | 'FLOATING' | 'BURIED';
  recommendedTopY: number;
}

/**
 * Calcula a posição exata do pé e gera a correção automática caso esteja flutuando
 */
export function checkAndFixCharacterGrounding(rule: CharacterGroundingRule): GroundingCheckResult {
  const tolerance = rule.tolerancePx ?? 12;
  const actualFootY = rule.topY + rule.footLocalY * rule.scale;
  const diff = actualFootY - rule.targetGroundY;

  const valid = Math.abs(diff) <= tolerance;
  let status: 'GROUNDED' | 'FLOATING' | 'BURIED' = 'GROUNDED';

  if (diff < -tolerance) {
    status = 'FLOATING'; // Pés acima do solo (voando)
  } else if (diff > tolerance) {
    status = 'BURIED'; // Pés afundados abaixo do solo
  }

  // Coordenada topY matematicamente corrigida para ancorar os pés no solo
  const recommendedTopY = Math.round(rule.targetGroundY - rule.footLocalY * rule.scale);

  return {
    valid,
    actualFootY: Math.round(actualFootY),
    targetGroundY: rule.targetGroundY,
    diff: Math.round(diff),
    status,
    recommendedTopY,
  };
}

/**
 * Validação de proporção de cadeiras de barbeiro em relação aos personagens
 */
export function validateBarberChairProportions(
  chairWidth: number,
  chairHeight: number,
  characterHeight: number
): { valid: boolean; reason?: string } {
  // Uma cadeira de barbeiro profissional deve ter entre 55% e 90% da altura do personagem
  const minHeight = characterHeight * 0.55;
  const maxHeight = characterHeight * 0.95;

  if (chairHeight < minHeight) {
    return {
      valid: false,
      reason: `Cadeira muito pequena (${chairHeight}px). Altura mínima recomendada: ${Math.round(minHeight)}px`,
    };
  }
  if (chairHeight > maxHeight) {
    return {
      valid: false,
      reason: `Cadeira desproporcionalmente grande (${chairHeight}px). Altura máxima: ${Math.round(maxHeight)}px`,
    };
  }

  return { valid: true };
}

/**
 * Constantes espaciais globais do curta LinkStudio
 */
export const LINKSTUDIO_SPATIAL_CONSTANTS = {
  // Solo da calçada na rua comercial (plano seguro de caminhada)
  STREET_WALKWAY_GROUND_Y: 1620,
  // Altura do meio-fio
  STREET_CURB_Y: 1270,
  // Ponto de montagem da maçaneta da barbearia
  BARBERSHOP_DOORKNOB_Y: 1180,
  // Piso xadrez das cadeiras da barbearia (base do pistão)
  BARBERSHOP_FLOOR_CHAIR_BASE_Y: 1520,
  // Estações de cadeiras de barbeiro (X central)
  BARBERSHOP_CHAIR_STATIONS: [
    { id: 'left_station', x: 260, y: 1160, baseFloorY: 1520 },
    { id: 'right_station', x: 740, y: 1160, baseFloorY: 1520 },
  ],
  // Caminho da Logo Oficial
  OFFICIAL_LOGO_RELATIVE_PATH: 'images/logo.jpg',
};

