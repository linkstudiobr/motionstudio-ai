/**
 * validate-registry.js — Valida todas as fichas em characters/ e brands/ contra os schemas
 * Uso: npm run validate:registry
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function isObj(v) {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function isNonEmptyStr(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

function isUnitNum(v) {
  return typeof v === 'number' && !Number.isNaN(v) && v >= 0 && v <= 1;
}

const ID_REGEX = /^[a-z0-9-]+$/;
const HEX_REGEX = /^#[0-9a-fA-F]{6}$/;
const GRADE_REGEX = /^[0-9]+x[0-9]+$/;

function findPlaceholders(obj, prefix = '') {
  const found = [];
  if (typeof obj === 'string') {
    if (obj.trim().toUpperCase() === 'PREENCHER') found.push(prefix);
    return found;
  }
  if (Array.isArray(obj)) {
    obj.forEach((x, i) => found.push(...findPlaceholders(x, `${prefix}[${i}]`)));
    return found;
  }
  if (isObj(obj)) {
    for (const [k, v] of Object.entries(obj)) {
      found.push(...findPlaceholders(v, prefix ? `${prefix}.${k}` : k));
    }
  }
  return found;
}

function validateCharacter(data) {
  const errors = [];
  if (!isObj(data)) return ['Documento deve ser objeto JSON'];
  if (!isNonEmptyStr(data.id) || !ID_REGEX.test(data.id)) errors.push('id inválido');
  if (!isNonEmptyStr(data.nome)) errors.push('nome obrigatório');
  if (!isNonEmptyStr(data.descricao) || data.descricao.length < 5) errors.push('descricao obrigatória');
  if (typeof data.altura_m !== 'number' || data.altura_m < 0.5 || data.altura_m > 3.0) errors.push('altura_m inválida');
  if (!isObj(data.proporcoes)) errors.push('proporcoes obrigatório');
  else {
    for (const k of ['hip', 'knee', 'ankle', 'chest', 'neck', 'head', 'shoulderX']) {
      if (!isUnitNum(data.proporcoes[k])) errors.push(`proporcoes.${k} inválido`);
    }
    if (!isObj(data.proporcoes.face)) errors.push('proporcoes.face obrigatório');
    else {
      for (const fk of ['eyeY', 'mouthY', 'browY', 'width']) {
        if (!isUnitNum(data.proporcoes.face[fk])) errors.push(`proporcoes.face.${fk} inválido`);
      }
    }
  }
  if (!isObj(data.paleta)) errors.push('paleta obrigatório');
  else {
    for (const pk of ['pele', 'cabelo', 'primaria', 'secundaria', 'calcado', 'contorno']) {
      if (typeof data.paleta[pk] !== 'string' || !HEX_REGEX.test(data.paleta[pk])) {
        errors.push(`paleta.${pk} deve ser #RRGGBB`);
      }
    }
  }
  if (!isNonEmptyStr(data.figurino)) errors.push('figurino obrigatório');
  if (!isNonEmptyStr(data.cabelo)) errors.push('cabelo obrigatório');
  if (!Array.isArray(data.acessorios)) errors.push('acessorios deve ser array');
  if (!isObj(data.modelo) || data.modelo.rig_23_ossos !== true) errors.push('modelo.rig_23_ossos deve ser true');
  if (data.modelo?.glb_3d && !fs.existsSync(path.join(root, data.modelo.glb_3d))) {
    errors.push(`modelo.glb_3d não encontrado: ${data.modelo.glb_3d}`);
  }
  if (data.modelo?.rig_json && !fs.existsSync(path.join(root, data.modelo.rig_json))) {
    errors.push(`modelo.rig_json não encontrado: ${data.modelo.rig_json}`);
  }
  if (data.modelo?.preview_png && !fs.existsSync(path.join(root, data.modelo.preview_png))) {
    errors.push(`modelo.preview_png não encontrado: ${data.modelo.preview_png}`);
  }
  if (!isObj(data.atlas_facial) || !GRADE_REGEX.test(data.atlas_facial.grade || '')) {
    errors.push('atlas_facial.grade inválido');
  }
  if (data.atlas_facial?.olhos_png && !fs.existsSync(path.join(root, data.atlas_facial.olhos_png))) {
    errors.push(`atlas_facial.olhos_png não encontrado: ${data.atlas_facial.olhos_png}`);
  }
  if (data.atlas_facial?.boca_png && !fs.existsSync(path.join(root, data.atlas_facial.boca_png))) {
    errors.push(`atlas_facial.boca_png não encontrado: ${data.atlas_facial.boca_png}`);
  }
  for (const k of ['expressoes_disponiveis', 'animacoes_disponiveis', 'cenarios_compativeis']) {
    if (!Array.isArray(data[k]) || data[k].length < 1) errors.push(`${k} deve ser array não vazio`);
  }
  if (!isObj(data.voz_vinculada) || data.voz_vinculada.engine !== 'voicestudio') {
    errors.push('voz_vinculada inválida');
  }
  return errors;
}

function validateBrand(data) {
  const errors = [];
  if (!isObj(data)) return ['Documento deve ser objeto JSON'];
  if (!isNonEmptyStr(data.id) || !ID_REGEX.test(data.id)) errors.push('id inválido');
  if (!isNonEmptyStr(data.nome)) errors.push('nome obrigatório');
  if (typeof data.padrao !== 'boolean') errors.push('padrao deve ser boolean');
  if (!isNonEmptyStr(data.slogan)) errors.push('slogan obrigatório');
  if (!isNonEmptyStr(data.tom_de_voz)) errors.push('tom_de_voz obrigatório');
  if (!isObj(data.logo) || !isNonEmptyStr(data.logo.caminho) || !HEX_REGEX.test(data.logo.fundo_recomendado || '')) {
    errors.push('logo inválido');
  } else if (!fs.existsSync(path.join(root, data.logo.caminho))) {
    errors.push(`logo.caminho não encontrado: ${data.logo.caminho}`);
  }
  if (!isObj(data.cores)) errors.push('cores obrigatório');
  else {
    for (const ck of ['primaria', 'secundaria', 'destaque', 'fundo', 'superficie', 'texto', 'neutro']) {
      if (typeof data.cores[ck] !== 'string' || !HEX_REGEX.test(data.cores[ck])) {
        errors.push(`cores.${ck} deve ser #RRGGBB`);
      }
    }
  }
  if (!isObj(data.fontes)) errors.push('fontes obrigatório');
  else {
    for (const fk of ['titulo', 'corpo', 'destaque']) {
      if (!isNonEmptyStr(data.fontes[fk])) errors.push(`fontes.${fk} obrigatório`);
    }
  }
  if (!isObj(data.contato)) errors.push('contato obrigatório');
  else {
    for (const ct of ['whatsapp', 'endereco', 'horario', 'instagram', 'site']) {
      if (!isNonEmptyStr(data.contato[ct])) errors.push(`contato.${ct} obrigatório`);
    }
  }
  if (!isObj(data.assinatura_padrao) || !isNonEmptyStr(data.assinatura_padrao.texto_cta)) {
    errors.push('assinatura_padrao inválida');
  }
  return errors;
}

function validateStyle(data) {
  const errors = [];
  if (!isObj(data)) return ['Documento deve ser objeto JSON'];
  if (!isNonEmptyStr(data.id) || !ID_REGEX.test(data.id)) errors.push('id inválido');
  if (!isNonEmptyStr(data.nome)) errors.push('nome obrigatório');
  if (!isNonEmptyStr(data.descricao)) errors.push('descricao obrigatória');
  if (!isObj(data.paleta)) errors.push('paleta obrigatório');
  else {
    for (const k of ['fundo', 'superficie', 'primaria', 'secundaria', 'destaque', 'texto', 'sombra']) {
      if (typeof data.paleta[k] !== 'string' || !HEX_REGEX.test(data.paleta[k])) {
        errors.push(`paleta.${k} deve ser #RRGGBB`);
      }
    }
  }
  if (!isObj(data.contorno) || typeof data.contorno.ativo !== 'boolean') errors.push('contorno inválido');
  if (!isObj(data.fundo) || !['solido', 'gradiente', 'textura-papel', 'cenario-ilustrado'].includes(data.fundo.tipo)) {
    errors.push('fundo.tipo inválido');
  }
  if (!isObj(data.legenda) || typeof data.legenda.tamanho_px !== 'number' || data.legenda.tamanho_px < 28) {
    errors.push('legenda.tamanho_px deve ser >= 28');
  }
  if (!isObj(data.pos_processamento)) errors.push('pos_processamento obrigatório');
  if (!isObj(data.camera_padrao)) errors.push('camera_padrao obrigatório');
  return errors;
}

let totalErrors = 0;

console.log('\n=== VALIDANDO PERSONAGENS (characters/) ===');
const charFiles = fs
  .readdirSync(path.join(root, 'characters'))
  .filter((f) => f.endsWith('.json') && !f.endsWith('.schema.json'))
  .sort();

for (const file of charFiles) {
  const data = JSON.parse(fs.readFileSync(path.join(root, 'characters', file), 'utf8'));
  const errs = validateCharacter(data);
  if (errs.length === 0) {
    console.log(`  [PASS] characters/${file} (${data.nome}, ${data.altura_m}m, rig 23 ossos)`);
  } else {
    console.log(`  [FAIL] characters/${file}:`, errs.join('; '));
    totalErrors += errs.length;
  }
}

console.log('\n=== VALIDANDO BRAND KITS (brands/) ===');
const brandFiles = fs
  .readdirSync(path.join(root, 'brands'))
  .filter((f) => f.endsWith('.json') && !f.endsWith('.schema.json'))
  .sort();

for (const file of brandFiles) {
  const data = JSON.parse(fs.readFileSync(path.join(root, 'brands', file), 'utf8'));
  const errs = validateBrand(data);
  const placeholders = findPlaceholders(data);
  if (errs.length === 0) {
    console.log(`  [PASS] brands/${file} (${data.nome}, padrao=${data.padrao})`);
    if (placeholders.length > 0) {
      console.log(`         Campos pendentes (PREENCHER): ${placeholders.join(', ')}`);
    }
  } else {
    console.log(`  [FAIL] brands/${file}:`, errs.join('; '));
    totalErrors += errs.length;
  }
}

console.log('\n=== VALIDANDO ESTILOS VISUAIS (styles/) ===');
const styleFiles = fs
  .readdirSync(path.join(root, 'styles'))
  .filter((f) => f.endsWith('.json') && !f.endsWith('.schema.json'))
  .sort();

for (const file of styleFiles) {
  const data = JSON.parse(fs.readFileSync(path.join(root, 'styles', file), 'utf8'));
  const errs = validateStyle(data);
  if (errs.length === 0) {
    console.log(`  [PASS] styles/${file} (${data.nome}, legenda=${data.legenda.tamanho_px}px)`);
  } else {
    console.log(`  [FAIL] styles/${file}:`, errs.join('; '));
    totalErrors += errs.length;
  }
}

console.log('\n=== RESULTADO ===');
if (totalErrors > 0) {
  console.error(`Falhou com ${totalErrors} erro(s).`);
  process.exit(1);
}
console.log(`Todos os ${charFiles.length} personagens, ${brandFiles.length} brand kits e ${styleFiles.length} estilos validados com sucesso.\n`);

