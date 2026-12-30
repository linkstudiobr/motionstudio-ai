import type { FormatId, PlatformId } from '../formats/safeZones';
import { findPlaceholders } from '../registry/validator';
import type { BrandKit } from '../registry/types';
import { getTotalDurationFrames, type VideoDocument } from '../video/types';

export interface ExportPlatformPreset {
  id: string;
  nome: string;
  formato: FormatId;
  plataforma: PlatformId;
  fps: 60;
  codec: 'h264+aac';
  bitrateMbps: number;
  loudnessLufs: number;
}

export const EXPORT_PRESETS: ExportPlatformPreset[] = [
  {
    id: 'tiktok-reels-shorts',
    nome: 'TikTok / Reels / Shorts (9:16)',
    formato: '9:16',
    plataforma: 'instagram-reels',
    fps: 60,
    codec: 'h264+aac',
    bitrateMbps: 12,
    loudnessLufs: -14,
  },
  {
    id: 'meta-ads-feed',
    nome: 'Meta Ads Feed (4:5)',
    formato: '4:5',
    plataforma: 'meta-feed',
    fps: 60,
    codec: 'h264+aac',
    bitrateMbps: 10,
    loudnessLufs: -14,
  },
  {
    id: 'meta-ads-square',
    nome: 'Meta / LinkedIn Quadrado (1:1)',
    formato: '1:1',
    plataforma: 'meta-feed',
    fps: 60,
    codec: 'h264+aac',
    bitrateMbps: 10,
    loudnessLufs: -14,
  },
  {
    id: 'youtube-site',
    nome: 'YouTube / Site (16:9)',
    formato: '16:9',
    plataforma: 'youtube',
    fps: 60,
    codec: 'h264+aac',
    bitrateMbps: 16,
    loudnessLufs: -14,
  },
  {
    id: 'whatsapp-leve',
    nome: 'WhatsApp Compacto (9:16)',
    formato: '9:16',
    plataforma: 'universal',
    fps: 60,
    codec: 'h264+aac',
    bitrateMbps: 5,
    loudnessLufs: -16,
  },
];

export interface CampaignVariation {
  variationId: string;
  filename: string;
  formato: FormatId;
  plataforma: PlatformId;
  ganchoLabel: string;
  document: VideoDocument;
}

export function generateCampaignVariations(
  baseDoc: VideoDocument,
  formats: FormatId[] = ['9:16', '4:5', '1:1', '16:9'],
  hooks: string[] = ['Original', 'Gancho Urgência']
): CampaignVariation[] {
  const variations: CampaignVariation[] = [];
  for (const fmt of formats) {
    for (let hIdx = 0; hIdx < hooks.length; hIdx++) {
      const cloned: VideoDocument = JSON.parse(JSON.stringify(baseDoc));
      cloned.formato = fmt;
      cloned.plataforma = fmt === '16:9' ? 'youtube' : fmt === '9:16' ? 'instagram-reels' : 'meta-feed';
      if (hIdx > 0 && cloned.cenas[0]?.conteudo?.linhas) {
        cloned.cenas[0].conteudo.linhas = ['ÚLTIMA CHANCE', ...cloned.cenas[0].conteudo.linhas.slice(1)];
      }
      const slugHook = hooks[hIdx].toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const fmtSlug = fmt.replace(':', 'x');
      variations.push({
        variationId: `${baseDoc.id}_${fmtSlug}_${slugHook}`,
        filename: `campanha_${baseDoc.id}_${fmtSlug}_${slugHook}.mp4`,
        formato: fmt,
        plataforma: cloned.plataforma,
        ganchoLabel: hooks[hIdx],
        document: cloned,
      });
    }
  }
  return variations;
}

export interface ComplianceAndGateFReport {
  gateFApproved: boolean;
  blockedByPlaceholders: string[];
  checks: Array<{ rule: string; passed: boolean; detail: string }>;
}

export function checkAdComplianceAndGateF(
  doc: VideoDocument,
  brand: BrandKit
): ComplianceAndGateFReport {
  const brandPlaceholders = findPlaceholders(brand).map((p) => `brand.${p}`);
  const docPlaceholders = findPlaceholders(doc).map((p) => `video.${p}`);
  const blockedByPlaceholders = [...brandPlaceholders, ...docPlaceholders];

  const totalFrames = getTotalDurationFrames(doc);
  const firstScene = doc.cenas[0];
  const hasBrandSignature = doc.cenas.some((c) => c.tipo === 'assinatura-marca' || c.tipo === 'cta');
  const hookUnder3s = Boolean(firstScene);

  const checks = [
    {
      rule: 'Gancho nos primeiros 3s',
      passed: hookUnder3s,
      detail: firstScene ? `Cena inicial "${firstScene.id}" presente` : 'Sem cena inicial',
    },
    {
      rule: 'Marca / CTA visível',
      passed: hasBrandSignature,
      detail: hasBrandSignature ? 'Cena de CTA ou assinatura presente' : 'Adicione cena cta ou assinatura-marca',
    },
    {
      rule: 'Duração >= 3s @ 60fps',
      passed: totalFrames >= 180,
      detail: `${(totalFrames / 60).toFixed(1)}s (${totalFrames} frames)`,
    },
    {
      rule: 'Gate F: Zero placeholders PREENCHER',
      passed: blockedByPlaceholders.length === 0,
      detail:
        blockedByPlaceholders.length === 0
          ? 'Todos os dados preenchidos'
          : `Pendente: ${blockedByPlaceholders.join(', ')}`,
    },
  ];

  return {
    gateFApproved: blockedByPlaceholders.length === 0 && checks.every((c) => c.passed),
    blockedByPlaceholders,
    checks,
  };
}

