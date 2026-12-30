import type { ValidationResult } from './types';

const ID_REGEX = /^[a-z0-9-]+$/;
const HEX_REGEX = /^#[0-9a-fA-F]{6}$/;
const GRADE_REGEX = /^[0-9]+x[0-9]+$/;

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function isNonEmptyStr(v: unknown): v is string {
  return typeof v === 'string' && v.trim().length > 0;
}

function isUnitNum(v: unknown): v is number {
  return typeof v === 'number' && !Number.isNaN(v) && v >= 0 && v <= 1;
}

export function findPlaceholders(obj: unknown, prefix = ''): string[] {
  const found: string[] = [];
  if (typeof obj === 'string') {
    if (obj.trim().toUpperCase() === 'PREENCHER') {
      found.push(prefix || '(root)');
    }
    return found;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      found.push(...findPlaceholders(item, `${prefix}[${idx}]`));
    });
    return found;
  }
  if (isObj(obj)) {
    for (const [k, v] of Object.entries(obj)) {
      const next = prefix ? `${prefix}.${k}` : k;
      found.push(...findPlaceholders(v, next));
    }
  }
  return found;
}

export function validateCharacterSheet(data: unknown): ValidationResult {
  const errors: string[] = [];
  if (!isObj(data)) {
    return { valid: false, errors: ['Documento deve ser um objeto JSON'], placeholders: [] };
  }

  if (!isNonEmptyStr(data.id) || !ID_REGEX.test(data.id)) {
    errors.push('id inválido (use apenas minúsculas, números e hífen)');
  }
  if (!isNonEmptyStr(data.nome)) errors.push('nome obrigatório');
  if (!isNonEmptyStr(data.descricao) || data.descricao.length < 5) {
    errors.push('descricao obrigatória (mín. 5 caracteres)');
  }
  if (typeof data.altura_m !== 'number' || data.altura_m < 0.5 || data.altura_m > 3.0) {
    errors.push('altura_m deve estar entre 0.5 e 3.0');
  }

  if (!isObj(data.proporcoes)) {
    errors.push('proporcoes obrigatório');
  } else {
    for (const k of ['hip', 'knee', 'ankle', 'chest', 'neck', 'head', 'shoulderX']) {
      if (!isUnitNum(data.proporcoes[k])) errors.push(`proporcoes.${k} deve estar entre 0 e 1`);
    }
    if (!isObj(data.proporcoes.face)) {
      errors.push('proporcoes.face obrigatório');
    } else {
      for (const fk of ['eyeY', 'mouthY', 'browY', 'width']) {
        if (!isUnitNum(data.proporcoes.face[fk])) {
          errors.push(`proporcoes.face.${fk} deve estar entre 0 e 1`);
        }
      }
    }
  }

  if (!isObj(data.paleta)) {
    errors.push('paleta obrigatório');
  } else {
    for (const pk of ['pele', 'cabelo', 'primaria', 'secundaria', 'calcado', 'contorno']) {
      const val = data.paleta[pk];
      if (typeof val !== 'string' || !HEX_REGEX.test(val)) {
        errors.push(`paleta.${pk} deve ser hex #RRGGBB`);
      }
    }
    if (data.paleta.detalhe !== undefined && (typeof data.paleta.detalhe !== 'string' || !HEX_REGEX.test(data.paleta.detalhe))) {
      errors.push('paleta.detalhe deve ser hex #RRGGBB');
    }
  }

  if (!isNonEmptyStr(data.figurino)) errors.push('figurino obrigatório');
  if (!isNonEmptyStr(data.cabelo)) errors.push('cabelo obrigatório');
  if (!Array.isArray(data.acessorios)) errors.push('acessorios deve ser array');

  if (!isObj(data.modelo)) {
    errors.push('modelo obrigatório');
  } else {
    if (data.modelo.rig_23_ossos !== true) errors.push('modelo.rig_23_ossos deve ser true');
    if (data.modelo.glb_3d !== null && typeof data.modelo.glb_3d !== 'string') {
      errors.push('modelo.glb_3d deve ser string ou null');
    }
  }

  if (!isObj(data.atlas_facial)) {
    errors.push('atlas_facial obrigatório');
  } else {
    if (typeof data.atlas_facial.grade !== 'string' || !GRADE_REGEX.test(data.atlas_facial.grade)) {
      errors.push('atlas_facial.grade inválido (ex: 4x4)');
    }
    if (!Array.isArray(data.atlas_facial.celulas_olhos) || data.atlas_facial.celulas_olhos.length < 1) {
      errors.push('atlas_facial.celulas_olhos deve ter ao menos 1 célula');
    }
    if (!Array.isArray(data.atlas_facial.celulas_boca) || data.atlas_facial.celulas_boca.length < 5) {
      errors.push('atlas_facial.celulas_boca deve ter ao menos 5 visemas');
    }
  }

  for (const arrKey of ['expressoes_disponiveis', 'animacoes_disponiveis', 'cenarios_compativeis']) {
    const arr = data[arrKey];
    if (!Array.isArray(arr) || arr.length < 1) {
      errors.push(`${arrKey} deve ser array não vazio`);
    }
  }

  if (!isObj(data.voz_vinculada)) {
    errors.push('voz_vinculada obrigatório');
  } else {
    if (data.voz_vinculada.engine !== 'voicestudio') errors.push('voz_vinculada.engine deve ser "voicestudio"');
    if (!isNonEmptyStr(data.voz_vinculada.idioma)) errors.push('voz_vinculada.idioma obrigatório');
    if (!isNonEmptyStr(data.voz_vinculada.perfil)) errors.push('voz_vinculada.perfil obrigatório');
  }

  return {
    valid: errors.length === 0,
    errors,
    placeholders: findPlaceholders(data),
  };
}

export function validateBrandKit(data: unknown): ValidationResult {
  const errors: string[] = [];
  if (!isObj(data)) {
    return { valid: false, errors: ['Documento deve ser um objeto JSON'], placeholders: [] };
  }

  if (!isNonEmptyStr(data.id) || !ID_REGEX.test(data.id)) {
    errors.push('id inválido (use apenas minúsculas, números e hífen)');
  }
  if (!isNonEmptyStr(data.nome)) errors.push('nome obrigatório');
  if (typeof data.padrao !== 'boolean') errors.push('padrao deve ser boolean');
  if (!isNonEmptyStr(data.slogan)) errors.push('slogan obrigatório (ou "PREENCHER")');
  if (!isNonEmptyStr(data.tom_de_voz)) errors.push('tom_de_voz obrigatório');

  if (!isObj(data.logo)) {
    errors.push('logo obrigatório');
  } else {
    if (!isNonEmptyStr(data.logo.caminho)) errors.push('logo.caminho obrigatório');
    if (typeof data.logo.fundo_recomendado !== 'string' || !HEX_REGEX.test(data.logo.fundo_recomendado)) {
      errors.push('logo.fundo_recomendado deve ser hex #RRGGBB');
    }
  }

  if (!isObj(data.cores)) {
    errors.push('cores obrigatório');
  } else {
    for (const ck of ['primaria', 'secundaria', 'destaque', 'fundo', 'superficie', 'texto', 'neutro']) {
      const val = data.cores[ck];
      if (typeof val !== 'string' || !HEX_REGEX.test(val)) {
        errors.push(`cores.${ck} deve ser hex #RRGGBB`);
      }
    }
  }

  if (!isObj(data.fontes)) {
    errors.push('fontes obrigatório');
  } else {
    for (const fk of ['titulo', 'corpo', 'destaque']) {
      if (!isNonEmptyStr(data.fontes[fk])) errors.push(`fontes.${fk} obrigatório`);
    }
  }

  if (!isObj(data.contato)) {
    errors.push('contato obrigatório');
  } else {
    for (const ct of ['whatsapp', 'endereco', 'horario', 'instagram', 'site']) {
      if (!isNonEmptyStr(data.contato[ct])) errors.push(`contato.${ct} obrigatório (ou "PREENCHER")`);
    }
  }

  if (!isObj(data.assinatura_padrao)) {
    errors.push('assinatura_padrao obrigatório');
  } else {
    if (!isNonEmptyStr(data.assinatura_padrao.texto_cta)) errors.push('assinatura_padrao.texto_cta obrigatório');
    if (typeof data.assinatura_padrao.duracao_segundos !== 'number' || data.assinatura_padrao.duracao_segundos < 1 || data.assinatura_padrao.duracao_segundos > 10) {
      errors.push('assinatura_padrao.duracao_segundos deve estar entre 1 e 10');
    }
    if (!isNonEmptyStr(data.assinatura_padrao.animacao)) errors.push('assinatura_padrao.animacao obrigatório');
  }

  return {
    valid: errors.length === 0,
    errors,
    placeholders: findPlaceholders(data),
  };
}

