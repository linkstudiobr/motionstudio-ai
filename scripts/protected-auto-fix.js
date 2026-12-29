/**
 * MotionStudio AI — Protected Auto-Fix Engine
 * Motor de correção automática protegida com snapshot, diff de parâmetros,
 * preservação estrita de assets aprovados, rollback automático e pausa para aprovação humana.
 */

const fs = require('fs');
const path = require('path');

const SNAPSHOTS_DIR = path.join(process.cwd(), '.snapshots');

// Regiões críticas que exigem estritamente aprovação humana (não podem ser alteradas sem confirmação)
const PROTECTED_CATEGORIES = [
  'brand_logo',
  'approved_product',
  'main_character_identity',
  'critical_copywriting_text',
  'primary_voiceover',
  'cinematic_framing_bounds'
];

function ensureSnapshotsDir() {
  if (!fs.existsSync(SNAPSHOTS_DIR)) {
    fs.mkdirSync(SNAPSHOTS_DIR, { recursive: true });
  }
}

/**
 * Cria snapshot de segurança de um ou mais arquivos
 */
function createSnapshot(filePaths, tag = 'pre_fix') {
  ensureSnapshotsDir();
  const timestamp = Date.now();
  const snapshotId = `${tag}_${timestamp}`;
  const targetDir = path.join(SNAPSHOTS_DIR, snapshotId);
  fs.mkdirSync(targetDir, { recursive: true });

  const manifest = {
    snapshotId,
    timestamp,
    tag,
    files: []
  };

  for (const fp of filePaths) {
    if (fs.existsSync(fp)) {
      const fileName = path.basename(fp);
      const dest = path.join(targetDir, fileName);
      fs.copyFileSync(fp, dest);
      manifest.files.push({ original: fp, backup: dest });
    }
  }

  fs.writeFileSync(path.join(targetDir, 'snapshot-manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  return manifest;
}

/**
 * Restaura o snapshot em caso de rollback
 */
function rollbackSnapshot(manifest) {
  if (!manifest || !manifest.files) return false;
  let success = true;

  for (const item of manifest.files) {
    try {
      if (fs.existsSync(item.backup)) {
        fs.copyFileSync(item.backup, item.original);
      }
    } catch {
      success = false;
    }
  }
  return success;
}

/**
 * Gera diff descritivo entre o conteúdo original e o proposto
 */
function computeDiff(originalStr, newStr) {
  const origLines = originalStr.split('\n');
  const newLines = newStr.split('\n');

  const additions = [];
  const deletions = [];

  for (let i = 0; i < Math.max(origLines.length, newLines.length); i++) {
    if (origLines[i] !== newLines[i]) {
      if (origLines[i] !== undefined) deletions.push({ line: i + 1, content: origLines[i] });
      if (newLines[i] !== undefined) additions.push({ line: i + 1, content: newLines[i] });
    }
  }

  return {
    hasChanges: additions.length > 0 || deletions.length > 0,
    additionsCount: additions.length,
    deletionsCount: deletions.length,
    sampleDiff: { additions: additions.slice(0, 5), deletions: deletions.slice(0, 5) }
  };
}

/**
 * Avalia se a alteração requer parada mandatória para aprovação humana
 */
function requiresHumanApproval(touchedCategories = []) {
  const intersection = touchedCategories.filter(cat => PROTECTED_CATEGORIES.includes(cat));
  return {
    requiresApproval: intersection.length > 0,
    protectedReasons: intersection
  };
}

/**
 * Ciclo de correção automática protegida com limite de tentativas e rollback garantido
 */
async function runProtectedFix({
  targetFilePath,
  proposeNewContentFn,
  validationFn,
  categoriesTouched = [],
  maxAttempts = 3,
  tag = 'auto_fix'
}) {
  if (!fs.existsSync(targetFilePath)) {
    return { success: false, reason: 'Arquivo alvo não existe.' };
  }

  // 1. Verificação de Portão Humano
  const approvalCheck = requiresHumanApproval(categoriesTouched);
  if (approvalCheck.requiresApproval) {
    return {
      success: false,
      blockedByHumanGate: true,
      reason: `Alteração toca em elementos críticos protegidos (${approvalCheck.protectedReasons.join(', ')}). Exige aprovação humana expressa antes de aplicar.`,
      categories: approvalCheck.protectedReasons
    };
  }

  const originalContent = fs.readFileSync(targetFilePath, 'utf8');
  let baselineAudit = await validationFn();
  let baselineScore = baselineAudit.score || 0;

  // 2. Snapshot preventivo antes de qualquer modificação
  const snapshotManifest = createSnapshot([targetFilePath], tag);

  let currentContent = originalContent;
  let attempts = 0;
  let bestScore = baselineScore;

  while (attempts < maxAttempts) {
    attempts++;
    const proposedContent = proposeNewContentFn(currentContent, attempts);
    const diff = computeDiff(currentContent, proposedContent);

    if (!diff.hasChanges) {
      break;
    }

    // Escreve temporariamente
    fs.writeFileSync(targetFilePath, proposedContent, 'utf8');

    // Reaudita
    const reAudit = await validationFn();
    const newScore = reAudit.score || 0;

    // Se houve regressão crítica ou a nota caiu, executa rollback
    if (newScore < baselineScore || (reAudit.criticalErrors && reAudit.criticalErrors > 0)) {
      rollbackSnapshot(snapshotManifest);
      return {
        success: false,
        rolledBack: true,
        reason: `Regressão detectada na tentativa ${attempts}: nota caiu de ${baselineScore} para ${newScore} ou novos erros críticos surgiram. Rollback executado com sucesso.`,
        baselineScore,
        regressedScore: newScore
      };
    }

    // Se melhorou a nota ou eliminou os erros
    if (newScore >= bestScore) {
      bestScore = newScore;
      currentContent = proposedContent;

      if (newScore >= 95 && (!reAudit.criticalErrors || reAudit.criticalErrors === 0)) {
        return {
          success: true,
          attempts,
          initialScore: baselineScore,
          finalScore: newScore,
          snapshotId: snapshotManifest.snapshotId,
          diff
        };
      }
    }
  }

  // Se não atingiu a meta dentro do limite de tentativas, restaura o snapshot original
  rollbackSnapshot(snapshotManifest);
  return {
    success: false,
    rolledBack: true,
    reason: `Limite de ${maxAttempts} tentativas atingido sem atingir a pontuação alvo (>= 95). Estado original restaurado via rollback.`
  };
}

module.exports = {
  PROTECTED_CATEGORIES,
  createSnapshot,
  rollbackSnapshot,
  computeDiff,
  requiresHumanApproval,
  runProtectedFix
};

