/**
 * src/auditors/characterBodyIntegrityAuditor.ts
 *
 * CHARACTER BODY INTEGRITY AUDITOR
 * Auditoria Rigorosa de Integridade Completa dos Personagens
 * 
 * Verificações Mandatórias:
 * 1. Braços e Mãos:
 *    - Os dois braços devem estar completos e conectados aos ombros
 *    - Cotovelos articulados e antebraços íntegros
 *    - Punhos conectados às mãos sem lacunas
 *    - Mãos completas e dedos coerentes
 *    - Ausência de braços cortados, duplicados ou atravessando o corpo
 *    - Ferramentas/objetos conectados firmemente às mãos
 * 2. Tronco, Pernas e Pés:
 *    - Cabeça e pescoço conectados ao tronco
 *    - Tronco conectado ao quadril
 *    - Joelhos, tornozelos e pés conectados com calçados
 *    - Contato no solo (grounding)
 */

import { MASTER_REFERENCE_REGISTRY } from './masterReferenceRegistry';

export interface CharacterIntegrityCheckResult {
  valid: boolean;
  score: number; // 0 a 100
  characterName: string;
  sceneId: string;
  inspections: {
    bothArmsPresent: boolean;
    shouldersConnected: boolean;
    elbowJointsCoherent: boolean;
    forearmsIntact: boolean;
    wristsConnectedToHands: boolean;
    handsAndFingersProportional: boolean;
    toolsConnectedToHands: boolean;
    neckAndHeadConnected: boolean;
    torsoIntact: boolean;
    legsAndFeetGrounded: boolean;
  };
  errors: string[];
  warnings: string[];
}

export function auditCharacterBodyIntegrity(
  characterName: string,
  sceneId: string,
  options: {
    hasLeftArm: boolean;
    hasRightArm: boolean;
    shouldersConnected: boolean;
    elbowsArticulated: boolean;
    forearmsIntact: boolean;
    wristsConnected: boolean;
    handsProportional: boolean;
    toolsAnchoredToHand: boolean;
    neckHeadConnected: boolean;
    torsoIntact: boolean;
    legsGrounded: boolean;
  }
): CharacterIntegrityCheckResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const bothArms = options.hasLeftArm && options.hasRightArm;
  if (!bothArms) {
    errors.push(`[${characterName}] Braço incompleto ou ausente na ${sceneId}. Ambos os braços devem estar desenhados.`);
  }

  if (!options.shouldersConnected) {
    errors.push(`[${characterName}] Ombros desconectados do tronco em ${sceneId}.`);
  }

  if (!options.elbowsArticulated) {
    errors.push(`[${characterName}] Articulação do cotovelo rompida ou invertida em ${sceneId}.`);
  }

  if (!options.forearmsIntact) {
    errors.push(`[${characterName}] Antebraço interrompido ou cortado em ${sceneId}.`);
  }

  if (!options.wristsConnected) {
    errors.push(`[${characterName}] Mão flutuando desconectada do punho em ${sceneId}.`);
  }

  if (!options.handsProportional) {
    warnings.push(`[${characterName}] Proporção das mãos em relação à face requer ajuste refinado.`);
  }

  if (!options.toolsAnchoredToHand) {
    errors.push(`[${characterName}] Ferramenta ou equipamento flutuando sem contato com a mão.`);
  }

  if (!options.neckHeadConnected) {
    errors.push(`[${characterName}] Cabeça desconectada do pescoço ou tronco em ${sceneId}.`);
  }

  if (!options.torsoIntact) {
    errors.push(`[${characterName}] Tronco anatômico incompleto em ${sceneId}.`);
  }

  if (!options.legsGrounded) {
    errors.push(`[${characterName}] Pés flutuando no ar ou sem contato no piso em ${sceneId}.`);
  }

  let score = 100;
  score -= errors.length * 20;
  score -= warnings.length * 5;
  if (score < 0) score = 0;

  return {
    valid: errors.length === 0,
    score,
    characterName,
    sceneId,
    inspections: {
      bothArmsPresent: bothArms,
      shouldersConnected: options.shouldersConnected,
      elbowJointsCoherent: options.elbowsArticulated,
      forearmsIntact: options.forearmsIntact,
      wristsConnectedToHands: options.wristsConnected,
      handsAndFingersProportional: options.handsProportional,
      toolsConnectedToHands: options.toolsAnchoredToHand,
      neckAndHeadConnected: options.neckHeadConnected,
      torsoIntact: options.torsoIntact,
      legsAndFeetGrounded: options.legsGrounded,
    },
    errors,
    warnings,
  };
}

