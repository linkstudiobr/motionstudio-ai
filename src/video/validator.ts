import type { VideoDocument } from './types';

const ID_REGEX = /^[a-z0-9-]+$/;
const PROJECT_TYPES = new Set([
  'curta-narrado',
  'anuncio',
  'institucional',
  'explainer',
  'logo-reveal',
  'social',
]);
const SCENE_TYPES = new Set([
  'fala-personagem',
  'produto',
  'oferta',
  'texto-cinetico',
  'infografico',
  'depoimento',
  'cta',
  'assinatura-marca',
]);
const FORMATS = new Set(['9:16', '4:5', '1:1', '16:9']);
const TRANSITIONS = new Set(['corte', 'fade', 'slide', 'wipe', 'zoom']);
const CAMERA_PLANS = new Set(['close', 'medio', 'aberto']);
const CAMERA_MOVES = new Set(['zoom-in', 'zoom-out', 'pan-left', 'pan-right', 'shake', 'fixo']);
const PRODUCTION_ROUTES = new Set([
  'ai_video_colab',
  'ai_video_local',
  'rig_2d',
  'static_motion',
  'ia-i2v',
  'hibrido',
]);

export function validateVideoDocument(doc: unknown): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (typeof doc !== 'object' || doc === null || Array.isArray(doc)) {
    return { valid: false, errors: ['Documento de vídeo deve ser um objeto JSON'] };
  }
  const d = doc as Partial<VideoDocument>;
  if (!d.id || !ID_REGEX.test(d.id)) errors.push('id inválido');
  if (!d.titulo || d.titulo.trim().length < 2) errors.push('titulo obrigatório');
  if (!d.tipo || !PROJECT_TYPES.has(d.tipo)) errors.push('tipo de projeto inválido');
  if (!d.brandId || !ID_REGEX.test(d.brandId)) errors.push('brandId inválido');
  if (!d.styleId || !ID_REGEX.test(d.styleId)) errors.push('styleId inválido');
  if (!d.formato || !FORMATS.has(d.formato)) errors.push('formato inválido');
  if (d.fps !== 60) errors.push('fps obrigatório e deve ser 60');
  if (!Array.isArray(d.elenco)) errors.push('elenco deve ser array');
  if (!Array.isArray(d.cenas) || d.cenas.length < 1) {
    errors.push('cenas deve ter ao menos 1 cena');
  } else {
    const seenIds = new Set<string>();
    d.cenas.forEach((c, idx) => {
      if (!c.id || !ID_REGEX.test(c.id)) errors.push(`cenas[${idx}].id inválido`);
      else if (seenIds.has(c.id)) errors.push(`cenas[${idx}].id duplicado: ${c.id}`);
      else seenIds.add(c.id);

      if (!c.tipo || !SCENE_TYPES.has(c.tipo)) errors.push(`cenas[${idx}].tipo inválido`);
      if (c.tipo === 'fala-personagem' && (!c.fala || !c.fala.texto)) {
        errors.push(`cenas[${idx}] (fala-personagem) exige fala.texto`);
      }
      if (!c.camera || !CAMERA_PLANS.has(c.camera.plano) || !CAMERA_MOVES.has(c.camera.movimento)) {
        errors.push(`cenas[${idx}].camera inválido`);
      }
      if (!c.transicao_entrada || !TRANSITIONS.has(c.transicao_entrada)) {
        errors.push(`cenas[${idx}].transicao_entrada inválido`);
      }
      if (c.rota_producao && !PRODUCTION_ROUTES.has(c.rota_producao)) {
        errors.push(`cenas[${idx}].rota_producao inválido: ${c.rota_producao}`);
      }
    });
  }

  return { valid: errors.length === 0, errors };
}

