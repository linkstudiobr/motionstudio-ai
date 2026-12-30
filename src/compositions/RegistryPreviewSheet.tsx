import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { User, Palette, Mic, Ruler, Layers, AlertCircle, CheckCircle2 } from 'lucide-react';
import type { BrandKit, CharacterSheet } from '../registry/types';

import rafaJson from '../../characters/rafa.json';
import luaJson from '../../characters/lua.json';
import betoJson from '../../characters/beto.json';
import cidaJson from '../../characters/cida.json';
import kaiJson from '../../characters/kai.json';
import linkstudioJson from '../../brands/linkstudio.json';

const CHARACTERS = [rafaJson, luaJson, betoJson, cidaJson, kaiJson] as CharacterSheet[];
const BRAND = linkstudioJson as BrandKit;

const CharacterAvatar2D: React.FC<{ char: CharacterSheet }> = ({ char }) => {
  const scaleFactor = char.altura_m / 1.98;
  const svgH = 190;
  const headR = char.id === 'beto' ? 28 : 23;
  const bodyH = Math.round(78 * scaleFactor);
  const legH = Math.round(48 * scaleFactor);
  const groundY = 178;
  const hipY = groundY - legH;
  const shoulderY = hipY - bodyH;
  const headY = shoulderY - headR - 6;

  return (
    <svg width={130} height={svgH} viewBox={`0 0 130 ${svgH}`}>
      {/* Ground shadow */}
      <ellipse cx={65} cy={groundY + 3} rx={30} ry={6} fill="rgba(0,0,0,0.45)" />

      {/* Legs */}
      <rect x={48} y={hipY} width={13} height={legH} rx={6} fill={char.paleta.secundaria} stroke={char.paleta.contorno} strokeWidth={2.5} />
      <rect x={69} y={hipY} width={13} height={legH} rx={6} fill={char.paleta.secundaria} stroke={char.paleta.contorno} strokeWidth={2.5} />

      {/* Shoes */}
      <rect x={44} y={groundY - 10} width={19} height={11} rx={5} fill={char.paleta.calcado} stroke={char.paleta.contorno} strokeWidth={2} />
      <rect x={67} y={groundY - 10} width={19} height={11} rx={5} fill={char.paleta.calcado} stroke={char.paleta.contorno} strokeWidth={2} />

      {/* Torso */}
      <rect
        x={char.id === 'beto' ? 34 : 38}
        y={shoulderY}
        width={char.id === 'beto' ? 62 : 54}
        height={bodyH + 6}
        rx={14}
        fill={char.paleta.primaria}
        stroke={char.paleta.contorno}
        strokeWidth={2.5}
      />

      {/* Detail accent */}
      {char.paleta.detalhe && (
        <rect x={56} y={shoulderY + 8} width={18} height={Math.max(18, bodyH - 18)} rx={6} fill={char.paleta.detalhe} />
      )}

      {/* Arms */}
      <rect x={24} y={shoulderY + 4} width={12} height={Math.round(bodyH * 0.78)} rx={6} fill={char.paleta.primaria} stroke={char.paleta.contorno} strokeWidth={2.5} />
      <rect x={94} y={shoulderY + 4} width={12} height={Math.round(bodyH * 0.78)} rx={6} fill={char.paleta.primaria} stroke={char.paleta.contorno} strokeWidth={2.5} />

      {/* Head */}
      <circle cx={65} cy={headY} r={headR} fill={char.paleta.pele} stroke={char.paleta.contorno} strokeWidth={2.5} />

      {/* Hair / Accessories */}
      {char.id === 'kai' ? (
        <path d={`M ${65 - headR} ${headY - 4} Q 65 ${headY - headR - 16} ${65 + headR} ${headY - 4} Z`} fill={char.paleta.detalhe || char.paleta.cabelo} stroke={char.paleta.contorno} strokeWidth={2} />
      ) : (
        <path d={`M ${65 - headR} ${headY - 2} Q 65 ${headY - headR - 14} ${65 + headR} ${headY - 2} Q 65 ${headY - 12} ${65 - headR} ${headY - 2} Z`} fill={char.paleta.cabelo} />
      )}

      {/* Cida bun */}
      {char.id === 'cida' && (
        <circle cx={65} cy={headY - headR - 4} r={10} fill={char.paleta.cabelo} stroke={char.paleta.contorno} strokeWidth={2} />
      )}

      {/* Eyes */}
      <circle cx={56} cy={headY - 1} r={3} fill={char.paleta.contorno} />
      <circle cx={74} cy={headY - 1} r={3} fill={char.paleta.contorno} />

      {/* Cida glasses */}
      {char.acessorios.includes('oculos_redondos') && (
        <g fill="none" stroke="#fbbf24" strokeWidth={2}>
          <circle cx={56} cy={headY - 1} r={7} />
          <circle cx={74} cy={headY - 1} r={7} />
          <line x1={63} y1={headY - 1} x2={67} y2={headY - 1} />
        </g>
      )}

      {/* Rafa mustache */}
      {char.acessorios.includes('bigode') && (
        <path d={`M 55 ${headY + 7} Q 65 ${headY + 3} 75 ${headY + 7}`} stroke={char.paleta.cabelo} strokeWidth={3.5} strokeLinecap="round" fill="none" />
      )}

      {/* Smile */}
      <path d={`M 58 ${headY + 11} Q 65 ${headY + 16} 72 ${headY + 11}`} stroke={char.paleta.contorno} strokeWidth={2} strokeLinecap="round" fill="none" />
    </svg>
  );
};

export const RegistryPreviewSheet: React.FC = () => {
  const logoSrc = BRAND.logo.caminho.replace(/^public\//, '');
  const pendingFields = Object.entries(BRAND.contato)
    .filter(([, v]) => v === 'PREENCHER')
    .map(([k]) => k);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.cores.fundo,
        color: BRAND.cores.texto,
        fontFamily: `${BRAND.fontes.corpo}, sans-serif`,
        padding: 44,
        display: 'flex',
        flexDirection: 'column',
        gap: 28,
      }}
    >
      {/* Header / Brand Kit */}
      <div
        style={{
          backgroundColor: BRAND.cores.superficie,
          border: `2px solid ${BRAND.cores.primaria}`,
          borderRadius: 24,
          padding: 28,
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <Img
              src={staticFile(logoSrc)}
              style={{
                width: 96,
                height: 96,
                borderRadius: 18,
                objectFit: 'cover',
                border: `2px solid ${BRAND.cores.primaria}`,
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: BRAND.cores.primaria, letterSpacing: 1 }}>
                FASE 1 — BRAND KIT &amp; ELENCO CANÔNICO
              </div>
              <div style={{ fontSize: 42, fontWeight: 800, fontFamily: `${BRAND.fontes.titulo}, sans-serif` }}>
                {BRAND.nome} (id: {BRAND.id})
              </div>
              <div style={{ fontSize: 28, color: BRAND.cores.neutro }}>
                Fontes: {BRAND.fontes.titulo} / {BRAND.fontes.corpo}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#10b981', fontSize: 28, fontWeight: 700 }}>
            <CheckCircle2 size={28} />
            <span>Padrão</span>
          </div>
        </div>

        {/* Brand Color Swatches */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <Palette size={26} color={BRAND.cores.primaria} />
          {Object.entries(BRAND.cores).map(([name, hex]) => (
            <div
              key={name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                backgroundColor: '#0c0a09',
                padding: '6px 12px',
                borderRadius: 10,
                border: '1px solid #292524',
                fontSize: 28,
              }}
            >
              <div style={{ width: 20, height: 20, borderRadius: 5, backgroundColor: hex, border: '1px solid #44403c' }} />
              <span>{name}</span>
            </div>
          ))}
        </div>

        {/* Pending Placeholders */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: BRAND.cores.destaque, fontSize: 28 }}>
          <AlertCircle size={26} />
          <span>A preencher: slogan, texto_cta, {pendingFields.join(', ')}</span>
        </div>
      </div>

      {/* Section Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 34, fontWeight: 800, color: BRAND.cores.primaria }}>
        <User size={32} />
        <span>ELENCO CANÔNICO PIXAL V3 (5 PERSONAGENS — RIG 23 OSSOS)</span>
      </div>

      {/* 5 Character Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, flex: 1 }}>
        {CHARACTERS.map((char) => (
          <div
            key={char.id}
            style={{
              backgroundColor: BRAND.cores.superficie,
              border: '1.5px solid #292524',
              borderRadius: 20,
              padding: '16px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              flex: 1,
            }}
          >
            <div
              style={{
                backgroundColor: '#ebe7e1',
                borderRadius: 16,
                padding: 4,
                border: `2px solid ${char.paleta.primaria}`,
                width: 142,
                height: 204,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              {char.modelo.preview_png ? (
                <Img
                  src={staticFile(char.modelo.preview_png.replace(/^public\//, ''))}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                  }}
                />
              ) : (
                <CharacterAvatar2D char={char} />
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ fontSize: 36, fontWeight: 800 }}>
                  {char.nome} <span style={{ color: BRAND.cores.primaria, fontSize: 28 }}>({char.id})</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 28, color: BRAND.cores.destaque }}>
                  <Ruler size={24} />
                  <span>{char.altura_m.toFixed(2)}m</span>
                </div>
              </div>

              <div style={{ fontSize: 28, color: '#d6d3d1' }}>
                {char.papel}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 28, color: '#a8a29e' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Mic size={22} color={BRAND.cores.primaria} />
                  <span>Voz: {char.voz_vinculada.perfil}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Layers size={22} color={BRAND.cores.primaria} />
                  <span>{char.animacoes_disponiveis.length} ações</span>
                </div>
              </div>

              {/* Character Palette Swatches */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                {Object.entries(char.paleta).map(([k, hex]) => (
                  <div
                    key={k}
                    title={k}
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 6,
                      backgroundColor: hex,
                      border: '1.5px solid #fafaf9',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

