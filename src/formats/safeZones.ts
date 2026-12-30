export type FormatId = '9:16' | '4:5' | '1:1' | '16:9';

export type PlatformId =
  | 'tiktok'
  | 'instagram-reels'
  | 'youtube-shorts'
  | 'meta-feed'
  | 'youtube'
  | 'universal';

export interface FormatSpec {
  id: FormatId;
  nome: string;
  width: number;
  height: number;
  layoutMode: 'vertical' | 'compact' | 'horizontal';
  defaultPlatform: PlatformId;
}

export interface SafeZoneMargins {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

export interface PlatformSafeZoneSpec {
  platform: PlatformId;
  versao: string;
  atualizado_em: string;
  fonte: string;
  fonte_url: string;
  formatos_aplicaveis: FormatId[];
  margens_px: Partial<Record<FormatId, SafeZoneMargins>> & { default: SafeZoneMargins };
  notas: string;
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface AdaptedSafeLayout {
  format: FormatSpec;
  safeZone: PlatformSafeZoneSpec;
  margins: SafeZoneMargins;
  safeRect: Rect;
  headerRect: Rect;
  stageRect: Rect;
  captionRect: Rect;
  ctaRect: Rect;
  typography: {
    titlePx: number;
    subtitlePx: number;
    captionPx: number;
    badgePx: number;
  };
}

export const FORMAT_SPECS: Record<FormatId, FormatSpec> = {
  '9:16': {
    id: '9:16',
    nome: 'Vertical Full HD (Reels / TikTok / Shorts)',
    width: 1080,
    height: 1920,
    layoutMode: 'vertical',
    defaultPlatform: 'instagram-reels',
  },
  '4:5': {
    id: '4:5',
    nome: 'Retrato Feed (Meta / Instagram 4:5)',
    width: 1080,
    height: 1350,
    layoutMode: 'compact',
    defaultPlatform: 'meta-feed',
  },
  '1:1': {
    id: '1:1',
    nome: 'Quadrado (Feed / LinkedIn / Meta Ads)',
    width: 1080,
    height: 1080,
    layoutMode: 'compact',
    defaultPlatform: 'meta-feed',
  },
  '16:9': {
    id: '16:9',
    nome: 'Horizontal Full HD (YouTube / Site / TV)',
    width: 1920,
    height: 1080,
    layoutMode: 'horizontal',
    defaultPlatform: 'youtube',
  },
};

/**
 * Zonas seguras versionadas por plataforma.
 * Cada entrada registra fonte oficial/referência e data de verificação para auditoria futura.
 */
export const PLATFORM_SAFE_ZONES: Record<PlatformId, PlatformSafeZoneSpec> = {
  tiktok: {
    platform: 'tiktok',
    versao: '2026.1',
    atualizado_em: '2026-12-29',
    fonte: 'TikTok Business Help Center — Safe Zones 9:16 (UI direita + barra inferior)',
    fonte_url: 'https://ads.tiktok.com/help/article/video-specs',
    formatos_aplicaveis: ['9:16'],
    margens_px: {
      '9:16': { top: 150, bottom: 420, left: 60, right: 140 },
      default: { top: 150, bottom: 420, left: 60, right: 140 },
    },
    notas: 'Reserva 140px à direita (ícones like/comentário/share) e 420px embaixo (legenda + áudio).',
  },
  'instagram-reels': {
    platform: 'instagram-reels',
    versao: '2026.1',
    atualizado_em: '2026-12-29',
    fonte: 'Meta Creative Hub — Instagram Reels Safe Zone Guidelines (9:16)',
    fonte_url: 'https://www.facebook.com/business/help/270447560766967',
    formatos_aplicaveis: ['9:16'],
    margens_px: {
      '9:16': { top: 210, bottom: 380, left: 64, right: 130 },
      default: { top: 210, bottom: 380, left: 64, right: 130 },
    },
    notas: 'Reserva topo (câmera/título Reels) e base (perfil, legenda e barra de ações).',
  },
  'youtube-shorts': {
    platform: 'youtube-shorts',
    versao: '2026.1',
    atualizado_em: '2026-12-29',
    fonte: 'YouTube Help — Shorts UI Overlay & Safe Area Spec (9:16)',
    fonte_url: 'https://support.google.com/youtube/answer/10059070',
    formatos_aplicaveis: ['9:16'],
    margens_px: {
      '9:16': { top: 160, bottom: 360, left: 60, right: 135 },
      default: { top: 160, bottom: 360, left: 60, right: 135 },
    },
    notas: 'Evita sobreposição com botões laterais e título/canal no rodapé do Shorts.',
  },
  'meta-feed': {
    platform: 'meta-feed',
    versao: '2026.1',
    atualizado_em: '2026-12-29',
    fonte: 'Meta Ads Manager — Aspect Ratio & Safe Zone Spec (4:5 e 1:1)',
    fonte_url: 'https://www.facebook.com/business/ads-guide/update/video',
    formatos_aplicaveis: ['4:5', '1:1'],
    margens_px: {
      '4:5': { top: 64, bottom: 110, left: 60, right: 60 },
      '1:1': { top: 56, bottom: 96, left: 56, right: 56 },
      default: { top: 64, bottom: 110, left: 60, right: 60 },
    },
    notas: 'Margens limpas para anúncios de feed 4:5 e 1:1 com espaço inferior para selo/CTA.',
  },
  youtube: {
    platform: 'youtube',
    versao: '2026.1',
    atualizado_em: '2026-12-29',
    fonte: 'YouTube Creator Studio — 16:9 Title Safe & Action Safe (90% / 93%)',
    fonte_url: 'https://support.google.com/youtube/answer/6375112',
    formatos_aplicaveis: ['16:9'],
    margens_px: {
      '16:9': { top: 64, bottom: 96, left: 96, right: 96 },
      default: { top: 64, bottom: 96, left: 96, right: 96 },
    },
    notas: 'Área segura horizontal 16:9 evitando barra de progresso inferior e cantos.',
  },
  universal: {
    platform: 'universal',
    versao: '2026.1',
    atualizado_em: '2026-12-29',
    fonte: 'MotionStudio AI — Envelope Conservador Multi-Plataforma',
    fonte_url: 'https://github.com/linkstudiobr/motionstudio-ai/blob/feat/studio-curtas/src/formats/safeZones.ts',
    formatos_aplicaveis: ['9:16', '4:5', '1:1', '16:9'],
    margens_px: {
      '9:16': { top: 210, bottom: 420, left: 64, right: 140 },
      '4:5': { top: 64, bottom: 110, left: 60, right: 60 },
      '1:1': { top: 56, bottom: 96, left: 56, right: 56 },
      '16:9': { top: 64, bottom: 96, left: 96, right: 96 },
      default: { top: 80, bottom: 120, left: 80, right: 80 },
    },
    notas: 'Interseção conservadora para publicar o mesmo vídeo em múltiplas redes sem cortes.',
  },
};

export function computeSafeLayout(
  formatId: FormatId,
  platformId?: PlatformId
): AdaptedSafeLayout {
  const format = FORMAT_SPECS[formatId];
  if (!format) {
    throw new Error(`Formato não suportado: ${formatId}`);
  }
  const resolvedPlatform = platformId || format.defaultPlatform;
  const safeZone = PLATFORM_SAFE_ZONES[resolvedPlatform];
  if (!safeZone) {
    throw new Error(`Plataforma não suportada: ${resolvedPlatform}`);
  }

  const margins = safeZone.margens_px[formatId] || safeZone.margens_px.default;
  const safeRect: Rect = {
    x: margins.left,
    y: margins.top,
    width: format.width - margins.left - margins.right,
    height: format.height - margins.top - margins.bottom,
  };

  if (format.layoutMode === 'horizontal') {
    const leftW = Math.round(safeRect.width * 0.48);
    const gap = 48;
    const rightX = safeRect.x + leftW + gap;
    const rightW = safeRect.width - leftW - gap;
    const headerH = Math.round(safeRect.height * 0.36);
    const captionH = Math.round(safeRect.height * 0.28);
    const ctaH = safeRect.height - headerH - captionH - 36;

    return {
      format,
      safeZone,
      margins,
      safeRect,
      headerRect: { x: safeRect.x, y: safeRect.y, width: leftW, height: headerH },
      captionRect: { x: safeRect.x, y: safeRect.y + headerH + 18, width: leftW, height: captionH },
      ctaRect: { x: safeRect.x, y: safeRect.y + headerH + captionH + 36, width: leftW, height: ctaH },
      stageRect: { x: rightX, y: safeRect.y, width: rightW, height: safeRect.height },
      typography: {
        titlePx: 62,
        subtitlePx: 34,
        captionPx: 40,
        badgePx: 28,
      },
    };
  }

  if (format.layoutMode === 'compact') {
    const headerH = Math.round(safeRect.height * 0.22);
    const ctaH = Math.round(safeRect.height * 0.14);
    const captionH = Math.round(safeRect.height * 0.18);
    const stageH = safeRect.height - headerH - captionH - ctaH - 48;

    return {
      format,
      safeZone,
      margins,
      safeRect,
      headerRect: { x: safeRect.x, y: safeRect.y, width: safeRect.width, height: headerH },
      stageRect: { x: safeRect.x, y: safeRect.y + headerH + 16, width: safeRect.width, height: stageH },
      captionRect: { x: safeRect.x, y: safeRect.y + headerH + stageH + 32, width: safeRect.width, height: captionH },
      ctaRect: { x: safeRect.x, y: safeRect.y + headerH + stageH + captionH + 48, width: safeRect.width, height: ctaH },
      typography: {
        titlePx: formatId === '1:1' ? 48 : 54,
        subtitlePx: 30,
        captionPx: 36,
        badgePx: 28,
      },
    };
  }

  // vertical (9:16)
  const headerH = Math.round(safeRect.height * 0.18);
  const captionH = Math.round(safeRect.height * 0.16);
  const ctaH = Math.round(safeRect.height * 0.12);
  const stageH = safeRect.height - headerH - captionH - ctaH - 54;

  return {
    format,
    safeZone,
    margins,
    safeRect,
    headerRect: { x: safeRect.x, y: safeRect.y, width: safeRect.width, height: headerH },
    stageRect: { x: safeRect.x, y: safeRect.y + headerH + 18, width: safeRect.width, height: stageH },
    captionRect: { x: safeRect.x, y: safeRect.y + headerH + stageH + 36, width: safeRect.width, height: captionH },
    ctaRect: { x: safeRect.x, y: safeRect.y + headerH + stageH + captionH + 54, width: safeRect.width, height: ctaH },
    typography: {
      titlePx: 62,
      subtitlePx: 34,
      captionPx: 44,
      badgePx: 28,
    },
  };
}

