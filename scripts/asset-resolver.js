/**
 * MotionStudio AI — Asset Resolver Multiplataforma
 * Resolve caminhos de assets respeitando case-sensitivity em Linux/macOS/Windows,
 * calculando e validando hashes SHA256 e protegendo assets contra modificações indevidas.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function computeFileHash(filePath) {
  if (!fs.existsSync(filePath)) return null;
  const buffer = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

/**
 * Resolve o caminho real do arquivo no disco navegando segmento a segmento
 * para garantir compatibilidade case-sensitive mesmo em sistemas de arquivos sensíveis a maiúsculas/minúsculas.
 */
function resolveExactCasing(targetPath, rootDir = process.cwd()) {
  const normalized = path.normalize(targetPath);
  const parts = normalized.split(path.sep).filter(p => p.length > 0 && p !== '.');
  
  let currentDir = rootDir;
  const resolvedParts = [];

  for (const part of parts) {
    if (!fs.existsSync(currentDir)) {
      return null;
    }

    try {
      const entries = fs.readdirSync(currentDir);
      // Busca exata primeiro
      let match = entries.find(e => e === part);
      // Se não achar exato, busca case-insensitive para corrigir divergências como Referencias vs referencias
      if (!match) {
        match = entries.find(e => e.toLowerCase() === part.toLowerCase());
      }

      if (!match) {
        return null; // Não encontrado
      }

      resolvedParts.push(match);
      currentDir = path.join(currentDir, match);
    } catch {
      return null;
    }
  }

  return path.join(rootDir, ...resolvedParts);
}

/**
 * Valida a integridade de um asset registrado no manifesto
 */
function validateAsset(assetEntry, rootDir = process.cwd()) {
  const resolvedPath = resolveExactCasing(assetEntry.path, rootDir);
  
  if (!resolvedPath || !fs.existsSync(resolvedPath)) {
    return {
      valid: false,
      reason: `Arquivo não encontrado no caminho especificado: ${assetEntry.path}`,
      asset: assetEntry
    };
  }

  const currentHash = computeFileHash(resolvedPath);
  if (assetEntry.hash && assetEntry.hash !== currentHash) {
    return {
      valid: false,
      reason: `Hash SHA256 divergente (esperado: ${assetEntry.hash}, atual: ${currentHash})`,
      asset: assetEntry,
      currentHash
    };
  }

  return {
    valid: true,
    resolvedPath,
    currentHash,
    allowModification: !!assetEntry.allow_modification
  };
}

module.exports = {
  computeFileHash,
  resolveExactCasing,
  validateAsset
};

