import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Layers, Palette, Smile, MessageSquare, Sparkles } from 'lucide-react';
import { CHARACTER_REGISTRY, getStyleById } from '../registry/loader';
import type { CharacterSheet } from '../registry/types';

const Stylized2DFigure: React.FC<{
  char: CharacterSheet;
  pose?: 'frente' | '3/4' | 'perfil' | 'costas';
  expression?: string;
  mouth?: string;
  blink?: boolean;
  gestureAngle?: number;
  scale?: number;
}> = ({
  char,
  pose = 'frente',
  expression = 'neutro',
  mouth = 'X',
  blink = false,
  gestureAngle = 0,
  scale = 1,
}) => {
  const isChibi = char.familia_estilo === 'flat-chibi';
  const headR = isChibi ? 34 : 24;
  const bodyH = isChibi ? 52 : Math.round(78 * (char.altura_m / 1.85));
  const legH = isChibi ? 32 : Math.round(52 * (char.altura_m / 1.85));
  const groundY = 186;
  const hipY = groundY - legH;
  const shoulderY = hipY - bodyH;
  const headY = shoulderY - headR - 6;
  const strokeW = char.familia_estilo === 'poster-limitado' ? 4 : 2.5;
  const xShift = pose === 'perfil' ? 6 : pose === '3/4' ? 3 : 0;

  return (
    <svg
      width={150 * scale}
      height={200 * scale}
      viewBox="0 0 150 200"
      style={{ overflow: 'visible' }}
    >
      <ellipse cx={75} cy={groundY + 4} rx={34} ry={7} fill="rgba(0,0,0,0.4)" />
      {/* Legs */}
      <rect x={57} y={hipY} width={14} height={legH} rx={6} fill={char.paleta.secundaria} stroke={char.paleta.contorno} strokeWidth={strokeW} />
      <rect x={79} y={hipY} width={14} height={legH} rx={6} fill={char.paleta.secundaria} stroke={char.paleta.contorno} strokeWidth={strokeW} />
      {/* Shoes */}
      <rect x={52} y={groundY - 10} width={20} height={11} rx={5} fill={char.paleta.calcado} stroke={char.paleta.contorno} strokeWidth={strokeW} />
      <rect x={78} y={groundY - 10} width={20} height={11} rx={5} fill={char.paleta.calcado} stroke={char.paleta.contorno} strokeWidth={strokeW} />
      {/* Torso */}
      <rect x={46} y={shoulderY} width={58} height={bodyH + 6} rx={14} fill={char.paleta.primaria} stroke={char.paleta.contorno} strokeWidth={strokeW} />
      {char.paleta.detalhe && (
        <rect x={65} y={shoulderY + 8} width={20} height={Math.max(14, bodyH - 18)} rx={6} fill={char.paleta.detalhe} />
      )}
      {/* Arms */}
      <g transform={`rotate(${-12 + gestureAngle * 0.4} 42 ${shoulderY + 8})`}>
        <rect x={30} y={shoulderY + 4} width={13} height={Math.round(bodyH * 0.78)} rx={6} fill={char.paleta.primaria} stroke={char.paleta.contorno} strokeWidth={strokeW} />
      </g>
      <g transform={`rotate(${12 - gestureAngle} 108 ${shoulderY + 8})`}>
        <rect x={107} y={shoulderY + 4} width={13} height={Math.round(bodyH * 0.78)} rx={6} fill={char.paleta.primaria} stroke={char.paleta.contorno} strokeWidth={strokeW} />
      </g>
      {/* Head */}
      <circle cx={75} cy={headY} r={headR} fill={pose === 'costas' ? char.paleta.cabelo : char.paleta.pele} stroke={char.paleta.contorno} strokeWidth={strokeW} />
      {/* Hair cap */}
      <path
        d={`M ${75 - headR} ${headY - 4} Q 75 ${headY - headR - 18} ${75 + headR} ${headY - 4} Q 75 ${headY - 14} ${75 - headR} ${headY - 4} Z`}
        fill={char.paleta.cabelo}
        stroke={char.paleta.contorno}
        strokeWidth={strokeW * 0.7}
      />
      {pose !== 'costas' && (
        <>
          {/* Eyes */}
          {blink ? (
            <>
              <line x1={62 + xShift} y1={headY - 2} x2={70 + xShift} y2={headY - 2} stroke={char.paleta.contorno} strokeWidth={2.5} />
              <line x1={80 + xShift} y1={headY - 2} x2={88 + xShift} y2={headY - 2} stroke={char.paleta.contorno} strokeWidth={2.5} />
            </>
          ) : (
            <>
              <circle cx={66 + xShift} cy={headY - 2} r={isChibi ? 5 : 3.5} fill={char.paleta.contorno} />
              <circle cx={84 + xShift} cy={headY - 2} r={isChibi ? 5 : 3.5} fill={char.paleta.contorno} />
              {expression === 'feliz' || expression === 'rindo' ? (
                <circle cx={67 + xShift} cy={headY - 3} r={1.4} fill="#ffffff" />
              ) : null}
            </>
          )}
          {/* Mouth (Rhubarb A-H / X) */}
          {mouth === 'A' || mouth === 'D' ? (
            <ellipse cx={75 + xShift} cy={headY + 11} rx={7} ry={5} fill="#7f1d1d" stroke={char.paleta.contorno} strokeWidth={1.8} />
          ) : mouth === 'E' || mouth === 'F' ? (
            <circle cx={75 + xShift} cy={headY + 11} r={4.5} fill="#7f1d1d" stroke={char.paleta.contorno} strokeWidth={1.8} />
          ) : mouth === 'B' || mouth === 'C' ? (
            <rect x={68 + xShift} y={headY + 8} width={14} height={5} rx={2} fill="#ffffff" stroke={char.paleta.contorno} strokeWidth={1.8} />
          ) : (
            <path
              d={
                expression === 'triste' || expression === 'medo'
                  ? `M ${69 + xShift} ${headY + 13} Q ${75 + xShift} ${headY + 8} ${81 + xShift} ${headY + 13}`
                  : `M ${69 + xShift} ${headY + 10} Q ${75 + xShift} ${headY + 15} ${81 + xShift} ${headY + 10}`
              }
              stroke={char.paleta.contorno}
              strokeWidth={2.2}
              fill="none"
              strokeLinecap="round"
            />
          )}
        </>
      )}
    </svg>
  );
};

export const Biblia2DVisualSheet: React.FC<{ familyId?: string }> = ({
  familyId = 'cartoon-pintado',
}) => {
  const style = getStyleById(familyId);
  const chars = Object.values(CHARACTER_REGISTRY).filter((c) => c.familia_estilo === familyId);
  const rhuharbMouths = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'X'];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: style.paleta.fundo,
        color: style.paleta.texto,
        fontFamily: `${style.legenda.fonte}, sans-serif`,
        padding: 40,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
      }}
    >
      <div
        style={{
          backgroundColor: style.paleta.superficie,
          border: `3px solid ${style.paleta.primaria}`,
          borderRadius: 22,
          padding: '20px 26px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 28, fontWeight: 800, color: style.paleta.primaria }}>
          <Layers size={28} />
          <span>BÍBLIA VISUAL 2D — FAMÍLIA {style.nome.toUpperCase()}</span>
        </div>
        <div style={{ fontSize: 28, opacity: 0.9 }}>
          Elenco de 4 papéis · Turnaround (Frente / 3-4 / Perfil / Costas) · 10 Expressões · Bocas Rhubarb A–H/X
        </div>
      </div>

      {/* 4 Characters */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}>
        {chars.map((c) => (
          <div
            key={c.id}
            style={{
              backgroundColor: style.paleta.superficie,
              border: `2px solid ${style.paleta.primaria}`,
              borderRadius: 20,
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              flex: 1,
            }}
          >
            <div style={{ display: 'flex', gap: 6, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 14, padding: 8 }}>
              <Stylized2DFigure char={c} pose="frente" scale={0.72} />
              <Stylized2DFigure char={c} pose="3/4" scale={0.72} />
              <Stylized2DFigure char={c} pose="perfil" scale={0.72} />
              <Stylized2DFigure char={c} pose="costas" scale={0.72} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
              <div style={{ fontSize: 32, fontWeight: 900 }}>
                {c.nome} <span style={{ color: style.paleta.primaria, fontSize: 28 }}>({c.altura_m}m)</span>
              </div>
              <div style={{ fontSize: 28, color: style.paleta.destaque }}>{c.papel}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Palette size={22} color={style.paleta.primaria} />
                {Object.values(c.paleta).map((hex, idx) => (
                  <div key={idx} style={{ width: 22, height: 22, borderRadius: 5, backgroundColor: hex, border: '1px solid #ffffff' }} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Rhubarb & Expressions Legend */}
      <div
        style={{
          backgroundColor: style.paleta.superficie,
          borderRadius: 18,
          padding: '14px 22px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 28,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Smile size={26} color={style.paleta.primaria} />
          <span>10 Expressões</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <MessageSquare size={26} color={style.paleta.primaria} />
          <span>Rhubarb: {rhuharbMouths.join(' ')}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Consistencia6CenasSheet: React.FC = () => {
  const elena = CHARACTER_REGISTRY.elena;
  const style = getStyleById('cartoon-pintado');
  const scenes = [
    { cenario: 'Rua Chuvosa', pose: 'frente' as const, exp: 'determinado', mouth: 'X', roupa: 'Jaqueta Padrão' },
    { cenario: 'Café do Bairro', pose: '3/4' as const, exp: 'feliz', mouth: 'D', roupa: 'Jaqueta Padrão' },
    { cenario: 'Arquivo Antigo', pose: 'perfil' as const, exp: 'surpreso', mouth: 'E', roupa: 'Sobretudo Investigação' },
    { cenario: 'Telhado à Noite', pose: '3/4' as const, exp: 'medo', mouth: 'B', roupa: 'Capa Chuva' },
    { cenario: 'Estúdio TV', pose: 'frente' as const, exp: 'rindo', mouth: 'A', roupa: 'Blazer Claro' },
    { cenario: 'Praça Entardecer', pose: 'costas' as const, exp: 'neutro', mouth: 'X', roupa: 'Jaqueta Padrão' },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: style.paleta.fundo,
        color: style.paleta.texto,
        fontFamily: `${style.legenda.fonte}, sans-serif`,
        padding: 40,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}
    >
      <div style={{ fontSize: 40, fontWeight: 900, color: style.paleta.primaria }}>
        TESTE DE CONSISTÊNCIA — ELENA EM 6 CENAS
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, flex: 1 }}>
        {scenes.map((s, i) => (
          <div
            key={i}
            style={{
              width: '48%',
              backgroundColor: style.paleta.superficie,
              border: `2px solid ${style.paleta.primaria}`,
              borderRadius: 22,
              padding: 18,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
            }}
          >
            <Stylized2DFigure char={elena} pose={s.pose} expression={s.exp} mouth={s.mouth} scale={1.15} />
            <div style={{ fontSize: 28, fontWeight: 800, color: style.paleta.destaque }}>{s.cenario}</div>
            <div style={{ fontSize: 28, opacity: 0.9 }}>
              {s.exp} · {s.roupa}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const TesteAtuacaoClip: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elena = CHARACTER_REGISTRY.elena;
  const style = getStyleById('cartoon-pintado');

  const blink = frame % 95 >= 90;
  const mouths = ['X', 'A', 'E', 'B', 'O', 'D', 'F', 'A', 'E', 'X'];
  const currentMouth = mouths[Math.floor(frame / 6) % mouths.length];
  const expression = frame < 120 ? 'surpreso' : frame < 240 ? 'determinado' : 'feliz';
  const gesture = Math.sin(frame * 0.14) * 28;
  const pop = spring({ frame, fps, config: { damping: 14 } });

  const words = ['Olha', 'só', 'essa', 'pista', 'que', 'eu', 'descobri', 'agora!'];
  const activeIdx = Math.min(words.length - 1, Math.floor((frame / 360) * words.length));

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(155deg, ${style.paleta.fundo} 0%, #4c2b4f 100%)`,
        color: style.paleta.texto,
        fontFamily: `${style.legenda.fonte}, sans-serif`,
        padding: 64,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 34, fontWeight: 900, color: style.paleta.primaria }}>
        <Sparkles size={32} />
        <span>TESTE DE ATUAÇÃO 2D · ELENA ({expression.toUpperCase()})</span>
      </div>

      <div style={{ transform: `scale(${interpolate(pop, [0, 1], [0.9, 2.5])})` }}>
        <Stylized2DFigure
          char={elena}
          pose="3/4"
          expression={expression}
          mouth={currentMouth}
          blink={blink}
          gestureAngle={gesture}
        />
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 14,
          backgroundColor: 'rgba(0,0,0,0.55)',
          padding: '18px 28px',
          borderRadius: 20,
          border: `2px solid ${style.paleta.primaria}`,
        }}
      >
        {words.map((w, i) => (
          <span
            key={i}
            style={{
              fontSize: 48,
              fontWeight: 900,
              color: i === activeIdx ? style.paleta.destaque : style.paleta.texto,
              transform: i === activeIdx ? 'scale(1.12)' : 'scale(1)',
            }}
          >
            {w}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

