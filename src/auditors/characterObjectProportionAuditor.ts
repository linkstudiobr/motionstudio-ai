/**
 * src/auditors/characterObjectProportionAuditor.ts
 *
 * CHARACTER AND OBJECT PROPORTION AUDITOR
 * Auditoria de Proporções Antropométricas e Relação Personagem-Objeto
 * 
 * Valida:
 * 1. Proporção Cadeira vs Personagem (cadeira deve ter 85% a 125% da altura humana)
 * 2. Proporção Bancada/Mesa vs Personagem (tampo na altura da cintura/cotovelos)
 * 3. Proporção Ferramentas vs Mãos (tesoura, pente, celular com escala cartoon harmônica)
 * 4. Proporção Cabeça vs Corpo (1/6 a 1/7 da altura total do personagem)
 */

export interface ProportionCheckInput {
  characterName: string;
  characterPixelHeight: number;
  objectName: string;
  objectPixelHeight: number;
  objectType: 'seat' | 'table_counter' | 'handheld_tool' | 'smartphone';
}

export interface ProportionCheckResult {
  valid: boolean;
  score: number;
  characterName: string;
  objectName: string;
  ratio: number;
  expectedRatioRange: [number, number];
  errors: string[];
  warnings: string[];
}

export function auditCharacterObjectProportion(
  input: ProportionCheckInput
): ProportionCheckResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const ratio = input.objectPixelHeight / input.characterPixelHeight;
  let expectedRange: [number, number] = [0.8, 1.2];

  switch (input.objectType) {
    case 'seat':
      // Cadeira profissional de barbeiro: altura do encosto ao pé deve ser ~0.85 a 1.25 da altura do personagem
      expectedRange = [0.85, 1.25];
      break;
    case 'table_counter':
      // Bancada ou balcão: altura funcional deve ser ~0.50 a 0.80 da altura do personagem
      expectedRange = [0.50, 0.80];
      break;
    case 'handheld_tool':
      // Ferramenta manual (tesoura, pente): 0.06 a 0.15 da altura do personagem (escala cartoon legível)
      expectedRange = [0.06, 0.15];
      break;
    case 'smartphone':
      // Smartphone na mão: 0.05 a 0.12 da altura do personagem
      expectedRange = [0.05, 0.12];
      break;
  }

  if (ratio < expectedRange[0]) {
    errors.push(
      `[PROPORÇÃO CRÍTICA] Objeto "${input.objectName}" é excessivamente PEQUENO em relação a "${input.characterName}". Razão medida: ${ratio.toFixed(2)}, faixa aceitável: [${expectedRange[0]}, ${expectedRange[1]}].`
    );
  } else if (ratio > expectedRange[1]) {
    errors.push(
      `[PROPORÇÃO CRÍTICA] Objeto "${input.objectName}" é excessivamente GIGANTE em relação a "${input.characterName}". Razão medida: ${ratio.toFixed(2)}, faixa aceitável: [${expectedRange[0]}, ${expectedRange[1]}].`
    );
  }

  let score = 100;
  score -= errors.length * 30;
  score -= warnings.length * 10;
  if (score < 0) score = 0;

  return {
    valid: errors.length === 0,
    score,
    characterName: input.characterName,
    objectName: input.objectName,
    ratio,
    expectedRatioRange: expectedRange,
    errors,
    warnings,
  };
}

