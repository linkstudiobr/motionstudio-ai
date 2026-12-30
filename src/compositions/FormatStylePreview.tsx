import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { computeSafeLayout, type FormatId, type PlatformId } from '../formats/safeZones';
import type { BrandKit, CharacterSheet, VisualStylePreset } from '../registry/types';

import rafaJson from '../../characters/rafa.json';
import linkstudioJson from '../../brands/linkstudio.json';
import flatChibiJson from '../../styles/flat-chibi.json';
import posterLimitadoJson from '../../styles/poster-limitado.json';
import cartoonPintadoJson from '../../styles/cartoon-pintado.json';
import editorialComercialJson from '../../styles/editorial-comercial.json';

const STYLES: Record<string, VisualStylePreset> = {
  'flat-chibi': flatChibiJson as VisualStylePreset,
  'poster-limitado': posterLimitadoJson as VisualStylePreset,
  'cartoon-pintado': cartoonPintadoJson as VisualStylePreset,
  'editorial-comercial': editorialComercialJson as VisualStylePreset,
};

const RAFA = rafaJson as CharacterSheet;
const BRAND = linkstudioJson as BrandKit;

export interface FormatStylePreviewProps {
  formatId?: FormatId;
  platformId?: PlatformId;
  styleId?: string;
  showSafeZoneOverlay?: boolean;
}

export const FormatStylePreview: React.FC<FormatStylePreviewProps> = ({
  formatId = '9:16',
  platformId,
  styleId = 'cartoon-pintado',
  showSafeZoneOverlay = true,
}) => {
  const stylePreset = STYLES[styleId] || STYLES['cartoon-pintado'];
  const layout = computeSafeLayout(formatId, platformId);
  const bgColors = stylePreset.fundo.gradiente_cores || [
    stylePreset.paleta.fundo,
    stylePreset.paleta.superficie,
  ];
  const bgGradient = `linear-gradient(155deg, ${bgColors[0]} 0%, ${bgColors[1] || bgColors[0]} 100%)`;

  const logoSrc = BRAND.logo.caminho.replace(/^public\//, '');
  const charSrc = (RAFA.modelo.preview_png || 'public/images/characters/rafa_preview.png').replace(
    /^public\//,
    ''
  );

  const isHorizontal = layout.format.layoutMode === 'horizontal';

  return (
    <AbsoluteFill
      style={{
        background: bgGradient,
        color: stylePreset.paleta.texto,
        fontFamily: `${stylePreset.legenda.fonte}, sans-serif`,
      }}
    >
      {/* Subtle Vignette / Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 45%, transparent 45%, rgba(0,0,0,${stylePreset.pos_processamento.vinheta}) 100%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Header Region (strictly inside safe zone) */}
      <div
        style={{
          position: 'absolute',
          left: layout.headerRect.x,
          top: layout.headerRect.y,
          width: layout.headerRect.width,
          height: layout.headerRect.height,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Img
            src={staticFile(logoSrc)}
            style={{
              width: isHorizontal ? 68 : 60,
              height: isHorizontal ? 68 : 60,
              borderRadius: 14,
              border: `2px solid ${stylePreset.paleta.primaria}`,
              objectFit: 'cover',
            }}
          />
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: stylePreset.paleta.superficie,
              border: `2px solid ${stylePreset.paleta.primaria}`,
              color: stylePreset.paleta.primaria,
              padding: '6px 14px',
              borderRadius: 999,
              fontSize: layout.typography.badgePx,
              fontWeight: 700,
            }}
          >
            <Sparkles size={22} />
            <span>
              {stylePreset.nome} · {layout.format.id}
            </span>
          </div>
        </div>

        <div
          style={{
            fontSize: layout.typography.titlePx,
            fontWeight: 900,
            lineHeight: 1.06,
            color: stylePreset.paleta.texto,
            textShadow: stylePreset.contorno.ativo
              ? `0 4px 0 ${stylePreset.contorno.cor}`
              : '0 6px 24px rgba(0,0,0,0.45)',
          }}
        >
          Motion profissional em qualquer formato
        </div>
      </div>

      {/* Stage Region (Character + Card) */}
      <div
        style={{
          position: 'absolute',
          left: layout.stageRect.x,
          top: layout.stageRect.y,
          width: layout.stageRect.width,
          height: layout.stageRect.height,
          backgroundColor: stylePreset.paleta.superficie,
          borderRadius: 28,
          border: `${Math.max(2, stylePreset.contorno.espessura_px)}px solid ${
            stylePreset.contorno.ativo ? stylePreset.contorno.cor : stylePreset.paleta.primaria
          }`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          boxShadow: `0 18px 48px rgba(0,0,0,0.35)`,
        }}
      >
        <div
          style={{
            backgroundColor: '#ebe7e1',
            borderRadius: 22,
            padding: 10,
            height: '86%',
            aspectRatio: '300 / 455',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: `3px solid ${stylePreset.paleta.primaria}`,
          }}
        >
          <Img
            src={staticFile(charSrc)}
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </div>
      </div>

      {/* Caption Region */}
      <div
        style={{
          position: 'absolute',
          left: layout.captionRect.x,
          top: layout.captionRect.y,
          width: layout.captionRect.width,
          height: layout.captionRect.height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: isHorizontal ? 'flex-start' : 'center',
          textAlign: isHorizontal ? 'left' : 'center',
        }}
      >
        <div
          style={{
            fontSize: stylePreset.legenda.tamanho_px,
            fontWeight: 900,
            lineHeight: 1.15,
            color: stylePreset.legenda.cor,
            WebkitTextStroke:
              stylePreset.legenda.contorno_px > 0
                ? `${Math.min(3, stylePreset.legenda.contorno_px * 0.5)}px ${stylePreset.legenda.contorno_cor}`
                : undefined,
            textShadow: `0 3px 12px ${stylePreset.paleta.sombra}`,
          }}
        >
          Seu vídeo adaptado{' '}
          <span style={{ color: stylePreset.legenda.cor_destaque }}>sem cortar nada</span>
        </div>
      </div>

      {/* CTA Region */}
      <div
        style={{
          position: 'absolute',
          left: layout.ctaRect.x,
          top: layout.ctaRect.y,
          width: layout.ctaRect.width,
          height: layout.ctaRect.height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: isHorizontal ? 'flex-start' : 'center',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            backgroundColor: stylePreset.paleta.primaria,
            color: stylePreset.paleta.sombra === '#000000' ? '#000000' : '#0c0a09',
            padding: '14px 28px',
            borderRadius: 16,
            fontSize: layout.typography.subtitlePx,
            fontWeight: 800,
            border: stylePreset.contorno.ativo
              ? `3px solid ${stylePreset.contorno.cor}`
              : 'none',
          }}
        >
          <span>{BRAND.nome} · Saiba mais</span>
          <ArrowRight size={28} />
        </div>
      </div>

      {/* Safe Zone Overlay (for Phase 2 visual proof) */}
      {showSafeZoneOverlay && (
        <>
          {/* Unsafe margin tint */}
          <div
            style={{
              position: 'absolute',
              left: layout.safeRect.x,
              top: layout.safeRect.y,
              width: layout.safeRect.width,
              height: layout.safeRect.height,
              border: '3px dashed #22c55e',
              boxShadow: '0 0 0 9999px rgba(239, 68, 68, 0.14)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: layout.safeRect.x + 10,
              top: layout.safeRect.y - 40,
              backgroundColor: 'rgba(15, 23, 42, 0.9)',
              color: '#4ade80',
              border: '1.5px solid #22c55e',
              padding: '4px 12px',
              borderRadius: 8,
              fontSize: 28,
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <ShieldCheck size={24} />
            <span>
              Safe Zone: {layout.safeZone.platform} (v{layout.safeZone.versao} ·{' '}
              {layout.safeZone.atualizado_em})
            </span>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

