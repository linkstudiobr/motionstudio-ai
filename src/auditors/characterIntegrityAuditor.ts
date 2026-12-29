/**
 * src/auditors/characterIntegrityAuditor.ts
 *
 * Módulo de Auditoria de Integridade e Biomecânica de Personagens
 * Verifica anatomia completa, encaixe de membros, cabelos, sapatos e contato físico.
 */

export interface CharacterAnatomySpec {
  name: string;
  hasHead: boolean;
  hasNeck: boolean;
  hasTorso: boolean;
  hasArmsAndForearms: boolean;
  hasHandsAndFingers: boolean;
  hasHipsAndLegs: boolean;
  hasKneesAndAnkles: boolean;
  hasFeetAndShoes: boolean;
  hairConnectedToHead: boolean;
  shoesConnectedToFeet: boolean;
  clothesFittedToBody: boolean;
  accessoriesAnchored: boolean;
}

export interface CharacterPoseVerification {
  characterName: string;
  sceneName: string;
  poseType: 'walking' | 'standing' | 'sitting' | 'cutting' | 'holding_device' | 'opening_door';
  hipAnchoredToSeat?: boolean;
  feetGrounded?: boolean;
  handsOnToolOrDevice?: boolean;
  headEyesAligned?: boolean;
}

export interface CharacterAuditReport {
  valid: boolean;
  characterName: string;
  errors: string[];
  warnings: string[];
  details: Record<string, boolean>;
}

export function auditCharacterAnatomy(spec: CharacterAnatomySpec): CharacterAuditReport {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!spec.hasHead) errors.push('Cabeça ausente na estrutura do personagem');
  if (!spec.hasNeck) warnings.push('Pescoço invisível ou excessivamente curto');
  if (!spec.hasTorso) errors.push('Tronco anatômico ausente');
  if (!spec.hasArmsAndForearms) errors.push('Braços ou antebraços desconectados dos ombros');
  if (!spec.hasHandsAndFingers) errors.push('Mãos ou dedos ausentes');
  if (!spec.hasHipsAndLegs) errors.push('Pernas ou quadril desconectados');
  if (!spec.hasKneesAndAnkles) errors.push('Articulações de joelhos ou tornozelos rompidas');
  if (!spec.hasFeetAndShoes) errors.push('Pés ou sapatos ausentes');
  if (!spec.hairConnectedToHead) errors.push('Cabelo flutuando descolado do couro cabeludo');
  if (!spec.shoesConnectedToFeet) errors.push('Calçados descolados dos tornozelos/pés');
  if (!spec.clothesFittedToBody) warnings.push('Roupas desalinhadas da volumetria corporal');
  if (!spec.accessoriesAnchored) errors.push('Acessórios flutuando no espaço sem contato');

  return {
    valid: errors.length === 0,
    characterName: spec.name,
    errors,
    warnings,
    details: {
      cabeça: spec.hasHead,
      pescoço: spec.hasNeck,
      tronco: spec.hasTorso,
      braços: spec.hasArmsAndForearms,
      mãos: spec.hasHandsAndFingers,
      pernas: spec.hasHipsAndLegs,
      pés: spec.hasFeetAndShoes,
      cabelo_conectado: spec.hairConnectedToHead,
      sapatos_conectados: spec.shoesConnectedToFeet,
    },
  };
}

export function auditCharacterPose(pose: CharacterPoseVerification): { valid: boolean; reason?: string } {
  if (pose.poseType === 'sitting' && pose.hipAnchoredToSeat === false) {
    return {
      valid: false,
      reason: `${pose.characterName} em ${pose.sceneName}: pose sentada sem quadril apoiado no assento da cadeira!`,
    };
  }
  if (pose.poseType === 'walking' && pose.feetGrounded === false) {
    return {
      valid: false,
      reason: `${pose.characterName} em ${pose.sceneName}: pose de caminhada com pés flutuando fora da calçada!`,
    };
  }
  if ((pose.poseType === 'cutting' || pose.poseType === 'holding_device' || pose.poseType === 'opening_door') && pose.handsOnToolOrDevice === false) {
    return {
      valid: false,
      reason: `${pose.characterName} em ${pose.sceneName}: mãos sem contato tangível com o objeto da ação!`,
    };
  }
  return { valid: true };
}

