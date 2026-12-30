import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Series,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  Sparkles,
  Tag,
  TrendingUp,
  Star,
  MessageCircle,
  QrCode,
  MapPin,
  Clock,
  Award,
  Mic,
} from 'lucide-react';
import { computeSafeLayout } from '../formats/safeZones';
import { getBrandById, getCharacterById, getStyleById } from '../registry/loader';
import type { BrandKit, VisualStylePreset } from '../registry/types';
import { getSceneDurationFrames, type VideoDocument, type VideoScene } from '../video/types';

export interface StoryReelProps {
  document: VideoDocument;
}

function getCameraTransform(
  scene: VideoScene,
  frame: number,
  durationInFrames: number,
  style: VisualStylePreset
): React.CSSProperties {
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames - 1)));
  let scale = 1;
  let tx = 0;
  let ty = 0;

  switch (scene.camera.movimento) {
    case 'zoom-in':
      scale = interpolate(progress, [0, 1], [1.0, 1.09]);
      break;
    case 'zoom-out':
      scale = interpolate(progress, [0, 1], [1.1, 1.0]);
      break;
    case 'pan-left':
      scale = 1.06;
      tx = interpolate(progress, [0, 1], [24, -24]);
      break;
    case 'pan-right':
      scale = 1.06;
      tx = interpolate(progress, [0, 1], [-24, 24]);
      break;
    case 'shake':
      tx = Math.sin(frame * 1.1) * 5;
      ty = Math.cos(frame * 0.9) * 4;
      scale = 1.03;
      break;
    case 'fixo':
    default:
      scale = interpolate(
        progress,
        [0, 1],
        [style.camera_padrao.zoom_inicial, style.camera_padrao.zoom_final]
      );
      break;
  }

  return {
    transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
  };
}

function getEntranceStyle(
  scene: VideoScene,
  frame: number,
  fps: number
): React.CSSProperties {
  const dur = Math.min(18, Math.max(8, Math.round(fps * 0.25)));
  const p = spring({ frame, fps, config: { damping: 16, stiffness: 140 }, durationInFrames: dur });

  switch (scene.transicao_entrada) {
    case 'fade':
      return { opacity: interpolate(frame, [0, dur], [0, 1], { extrapolateRight: 'clamp' }) };
    case 'slide':
      return {
        transform: `translateX(${interpolate(p, [0, 1], [140, 0])}px)`,
        opacity: interpolate(p, [0, 0.3, 1], [0, 1, 1]),
      };
    case 'zoom':
      return {
        transform: `scale(${interpolate(p, [0, 1], [0.88, 1])})`,
        opacity: interpolate(p, [0, 0.3, 1], [0, 1, 1]),
      };
    case 'wipe':
      return {
        clipPath: `inset(0 ${interpolate(p, [0, 1], [100, 0])}% 0 0)`,
      };
    case 'corte':
    default:
      return {};
  }
}

const KineticWordCaption: React.FC<{
  text: string;
  frame: number;
  fps: number;
  durationInFrames: number;
  style: VisualStylePreset;
  wordTimings?: Array<{ word: string; startSec: number; endSec: number }>;
}> = ({ text, frame, fps, durationInFrames, style, wordTimings }) => {
  const words = wordTimings && wordTimings.length > 0 ? wordTimings.map((w) => w.word) : text.split(/\s+/).filter(Boolean);
  let activeIdx = 0;
  if (wordTimings && wordTimings.length > 0) {
    const t = frame / fps;
    const found = wordTimings.findIndex((w) => t >= w.startSec && t <= w.endSec);
    if (found >= 0) activeIdx = found;
    else {
      const passed = wordTimings.filter((w) => t > w.endSec).length;
      activeIdx = Math.min(words.length - 1, passed);
    }
  } else {
    activeIdx = Math.min(
      words.length - 1,
      Math.floor((frame / Math.max(1, durationInFrames - 10)) * words.length)
    );
  }
  const windowStart = Math.max(0, Math.min(words.length - 5, activeIdx - 2));
  const visibleWords = words.slice(windowStart, windowStart + 5);

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '10px 14px',
        padding: '14px 22px',
        backgroundColor: 'rgba(0,0,0,0.52)',
        borderRadius: 18,
        border: `2px solid ${style.paleta.primaria}`,
      }}
    >
      {visibleWords.map((word, idx) => {
        const globalIdx = windowStart + idx;
        const isCurrent = globalIdx === activeIdx;
        return (
          <span
            key={`${globalIdx}-${word}`}
            style={{
              fontSize: style.legenda.tamanho_px,
              fontWeight: 900,
              fontFamily: `${style.legenda.fonte}, sans-serif`,
              color: isCurrent ? style.legenda.cor_destaque : style.legenda.cor,
              transform: isCurrent ? 'scale(1.1)' : 'scale(1)',
              textShadow: `0 3px 10px ${style.paleta.sombra}`,
              display: 'inline-block',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

const LipSyncMouthSvg: React.FC<{ viseme: string }> = ({ viseme }) => {
  // Rhubarb A-H / X + legacy M/O/neutral
  if (viseme === 'D' || viseme === 'H') {
    return (
      <svg width={36} height={24} viewBox="0 0 36 24">
        <ellipse cx={18} cy={12} rx={12} ry={9} fill="#7f1d1d" stroke="#201923" strokeWidth={2} />
        <path d="M 10 15 Q 18 19 26 15" fill="#f43f5e" />
      </svg>
    );
  }
  if (viseme === 'E' || viseme === 'F' || viseme === 'O') {
    return (
      <svg width={36} height={24} viewBox="0 0 36 24">
        <circle cx={18} cy={12} r={viseme === 'F' ? 6 : 8} fill="#7f1d1d" stroke="#201923" strokeWidth={2} />
      </svg>
    );
  }
  if (viseme === 'B' || viseme === 'C' || viseme === 'G') {
    return (
      <svg width={36} height={24} viewBox="0 0 36 24">
        <rect x={6} y={7} width={24} height={10} rx={5} fill="#7f1d1d" stroke="#201923" strokeWidth={2} />
        <line x1={8} y1={10} x2={28} y2={10} stroke="#ffffff" strokeWidth={2.5} />
      </svg>
    );
  }
  if (viseme === 'A' || viseme === 'M') {
    return (
      <svg width={36} height={24} viewBox="0 0 36 24">
        <line x1={7} y1={12} x2={29} y2={12} stroke="#201923" strokeWidth={3.5} strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width={36} height={24} viewBox="0 0 36 24">
      <path d="M 9 11 Q 18 16 27 11" fill="none" stroke="#201923" strokeWidth={2.5} strokeLinecap="round" />
    </svg>
  );
};

const SceneRenderer: React.FC<{
  scene: VideoScene;
  doc: VideoDocument;
  brand: BrandKit;
  style: VisualStylePreset;
  durationInFrames: number;
}> = ({ scene, doc, brand, style, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const layout = computeSafeLayout(doc.formato, doc.plataforma);

  const [visemes, setVisemes] = useState<string[] | null>(null);
  const [wordTimings, setWordTimings] = useState<Array<{ word: string; startSec: number; endSec: number }> | undefined>(undefined);

  useEffect(() => {
    const vFile = scene.fala?.visemas_arquivo;
    const cFile = scene.fala?.legenda_arquivo;
    if (!vFile && !cFile) return;

    const handle = delayRender(`Carregando lip-sync e legenda de ${scene.id}`);
    Promise.all([
      vFile ? fetch(staticFile(vFile.replace(/^public\//, ''))).then((r) => r.json()).catch(() => null) : Promise.resolve(null),
      cFile ? fetch(staticFile(cFile.replace(/^public\//, ''))).then((r) => r.json()).catch(() => null) : Promise.resolve(null),
    ])
      .then(([vData, cData]) => {
        if (vData?.visemes) setVisemes(vData.visemes);
        if (cData?.words) setWordTimings(cData.words);
      })
      .finally(() => continueRender(handle));
  }, [scene.id, scene.fala?.visemas_arquivo, scene.fala?.legenda_arquivo]);

  const currentViseme = visemes ? visemes[Math.min(visemes.length - 1, frame)] || 'neutral' : 'neutral';

  const bgColors = style.fundo.gradiente_cores || [style.paleta.fundo, style.paleta.superficie];
  const bgGradient = `linear-gradient(155deg, ${bgColors[0]} 0%, ${bgColors[1] || bgColors[0]} 100%)`;
  const logoSrc = brand.logo.caminho.replace(/^public\//, '');

  const entranceStyle = getEntranceStyle(scene, frame, fps);
  const cameraStyle = getCameraTransform(scene, frame, durationInFrames, style);

  const titlePop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill
      style={{
        background: bgGradient,
        color: style.paleta.texto,
        fontFamily: `${style.legenda.fonte}, sans-serif`,
        ...entranceStyle,
      }}
    >
      {/* Per-scene Speech Audio & Transition SFX */}
      {scene.fala?.audio_arquivo && (
        <Audio src={staticFile(scene.fala.audio_arquivo.replace(/^public\//, ''))} volume={1.0} />
      )}
      {scene.transicao_entrada !== 'corte' && (
        <Audio
          src={staticFile(scene.tipo === 'oferta' || scene.tipo === 'cta' ? 'audio/sfx/pop.wav' : 'audio/sfx/whoosh.wav')}
          volume={0.35}
        />
      )}

      {/* Background Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 45%, transparent 45%, rgba(0,0,0,${style.pos_processamento.vinheta}) 100%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Camera Layer */}
      <AbsoluteFill style={cameraStyle}>
        {/* Top Brand Badge inside safe zone */}
        <div
          style={{
            position: 'absolute',
            left: layout.safeRect.x,
            top: layout.safeRect.y,
            width: layout.safeRect.width,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Img
              src={staticFile(logoSrc)}
              style={{
                width: 54,
                height: 54,
                borderRadius: 12,
                border: `2px solid ${style.paleta.primaria}`,
                objectFit: 'cover',
              }}
            />
            <span style={{ fontSize: 28, fontWeight: 800, color: style.paleta.primaria }}>
              {brand.nome}
            </span>
          </div>
          {scene.efeitos?.texto_impacto && (
            <div
              style={{
                backgroundColor: style.paleta.primaria,
                color: '#0c0a09',
                padding: '6px 16px',
                borderRadius: 999,
                fontSize: 28,
                fontWeight: 900,
              }}
            >
              {scene.efeitos.texto_impacto}
            </div>
          )}
        </div>

        {/* Main Safe Stage Content */}
        <div
          style={{
            position: 'absolute',
            left: layout.safeRect.x,
            top: layout.safeRect.y + 76,
            width: layout.safeRect.width,
            height: layout.safeRect.height - 76,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          {/* SCENE TYPE: fala-personagem */}
          {scene.tipo === 'fala-personagem' && (
            <>
              <div
                style={{
                  flex: 1,
                  backgroundColor: style.paleta.superficie,
                  borderRadius: 28,
                  border: `${Math.max(2, style.contorno.espessura_px)}px solid ${
                    style.contorno.ativo ? style.contorno.cor : style.paleta.primaria
                  }`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 24,
                  gap: 16,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {scene.cenario && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 16,
                      left: 20,
                      fontSize: 28,
                      fontWeight: 700,
                      color: style.paleta.destaque,
                      opacity: 0.85,
                    }}
                  >
                    Cenário: {scene.cenario}
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 28, height: '78%' }}>
                  {(scene.personagens && scene.personagens.length > 0
                    ? scene.personagens
                    : [{ characterId: scene.fala?.characterId || doc.elenco[0] || 'rafa', posicao: 'centro', acao: 'talk', expressao: 'happy' }]
                  ).map((p, idx) => {
                    const sheet = getCharacterById(p.characterId);
                    const imgSrc = (sheet.modelo.preview_png || 'public/images/characters/rafa_preview.png').replace(/^public\//, '');
                    const isSpeaker = p.characterId === scene.fala?.characterId;
                    const bob = isSpeaker ? Math.sin(frame * 0.25) * 6 : Math.sin(frame * 0.1 + idx) * 2;
                    return (
                      <div
                        key={`${p.characterId}-${idx}`}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: 8,
                          transform: `translateY(${bob}px) scale(${isSpeaker ? 1.04 : 0.94})`,
                        }}
                      >
                        <div
                          style={{
                            backgroundColor: '#ebe7e1',
                            borderRadius: 22,
                            padding: 8,
                            height: 440,
                            aspectRatio: '300 / 455',
                            border: `3px solid ${isSpeaker ? style.paleta.primaria : style.paleta.sombra}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Img src={staticFile(imgSrc)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                        </div>
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
                            backgroundColor: style.paleta.fundo,
                            padding: '6px 14px',
                            borderRadius: 999,
                            fontSize: 28,
                            fontWeight: 700,
                            border: `1.5px solid ${style.paleta.primaria}`,
                          }}
                        >
                          {isSpeaker && <Mic size={22} color={style.paleta.primaria} />}
                          {isSpeaker && <LipSyncMouthSvg viseme={currentViseme} />}
                          <span>
                            {sheet.nome} · {p.acao} ({p.expressao})
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {scene.fala?.texto && (
                <KineticWordCaption
                  text={scene.fala.texto}
                  frame={frame}
                  fps={fps}
                  durationInFrames={durationInFrames}
                  style={style}
                  wordTimings={wordTimings}
                />
              )}
            </>
          )}

          {/* SCENE TYPE: texto-cinetico */}
          {scene.tipo === 'texto-cinetico' && (
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                gap: 24,
                padding: 24,
                transform: `scale(${interpolate(titlePop, [0, 1], [0.9, 1])})`,
              }}
            >
              <Sparkles size={56} color={style.paleta.primaria} />
              {(scene.conteudo?.linhas || [scene.conteudo?.titulo || doc.titulo]).map((linha, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: i === 0 ? layout.typography.titlePx + 10 : layout.typography.titlePx,
                    fontWeight: 900,
                    lineHeight: 1.08,
                    color: i === 0 ? style.paleta.primaria : style.paleta.texto,
                  }}
                >
                  {linha}
                </div>
              ))}
              {scene.conteudo?.subtitulo && (
                <div style={{ fontSize: layout.typography.subtitlePx, color: style.paleta.destaque, fontWeight: 700 }}>
                  {scene.conteudo.subtitulo}
                </div>
              )}
            </div>
          )}

          {/* SCENE TYPE: oferta */}
          {scene.tipo === 'oferta' && (
            <div
              style={{
                flex: 1,
                backgroundColor: style.paleta.superficie,
                borderRadius: 28,
                border: `3px solid ${style.paleta.primaria}`,
                padding: 36,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                gap: 22,
                transform: `scale(${interpolate(titlePop, [0, 1], [0.92, 1])})`,
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  backgroundColor: style.paleta.primaria,
                  color: '#0c0a09',
                  padding: '10px 24px',
                  borderRadius: 999,
                  fontSize: 32,
                  fontWeight: 900,
                }}
              >
                <Tag size={28} />
                <span>{scene.conteudo?.desconto_badge || 'OFERTA ESPECIAL'}</span>
              </div>
              <div style={{ fontSize: layout.typography.titlePx, fontWeight: 900, lineHeight: 1.1 }}>
                {scene.conteudo?.titulo || 'Condição Exclusiva'}
              </div>
              {scene.conteudo?.preco_original && (
                <div style={{ fontSize: 36, textDecoration: 'line-through', opacity: 0.65 }}>
                  De {scene.conteudo.preco_original}
                </div>
              )}
              {scene.conteudo?.preco_promocional && (
                <div style={{ fontSize: 78, fontWeight: 900, color: style.paleta.destaque }}>
                  {scene.conteudo.preco_promocional}
                </div>
              )}
              {scene.conteudo?.prazo && (
                <div style={{ fontSize: 30, color: style.paleta.primaria, fontWeight: 700 }}>
                  {scene.conteudo.prazo}
                </div>
              )}
            </div>
          )}

          {/* SCENE TYPE: infografico */}
          {scene.tipo === 'infografico' && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: layout.typography.titlePx - 6, fontWeight: 900 }}>
                <TrendingUp size={42} color={style.paleta.primaria} />
                <span>{scene.conteudo?.titulo || 'Resultados Comprovados'}</span>
              </div>
              {(scene.conteudo?.metricas || []).map((m, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: style.paleta.superficie,
                    border: `2px solid ${style.paleta.primaria}`,
                    borderRadius: 20,
                    padding: '22px 28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: 32, fontWeight: 700 }}>{m.label}</span>
                  <span style={{ fontSize: 48, fontWeight: 900, color: style.paleta.destaque }}>
                    {m.valor} {m.unidade || ''}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* SCENE TYPE: produto */}
          {scene.tipo === 'produto' && (
            <div
              style={{
                flex: 1,
                backgroundColor: style.paleta.superficie,
                borderRadius: 28,
                border: `2px solid ${style.paleta.primaria}`,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                gap: 20,
              }}
            >
              <div style={{ fontSize: layout.typography.titlePx, fontWeight: 900 }}>
                {scene.conteudo?.titulo || 'Nosso Serviço'}
              </div>
              {scene.conteudo?.subtitulo && (
                <div style={{ fontSize: layout.typography.subtitlePx, opacity: 0.9 }}>
                  {scene.conteudo.subtitulo}
                </div>
              )}
              {scene.conteudo?.destaque && (
                <div style={{ fontSize: 36, fontWeight: 800, color: style.paleta.primaria }}>
                  {scene.conteudo.destaque}
                </div>
              )}
            </div>
          )}

          {/* SCENE TYPE: depoimento */}
          {scene.tipo === 'depoimento' && (
            <div
              style={{
                flex: 1,
                backgroundColor: style.paleta.superficie,
                borderRadius: 28,
                border: `2px solid ${style.paleta.primaria}`,
                padding: 36,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 20,
              }}
            >
              <div style={{ display: 'flex', gap: 8 }}>
                {Array.from({ length: scene.conteudo?.nota_estrelas || 5 }).map((_, i) => (
                  <Star key={i} size={36} fill={style.paleta.primaria} color={style.paleta.primaria} />
                ))}
              </div>
              <div style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.25 }}>
                “{scene.conteudo?.titulo || 'Atendimento excelente!'}”
              </div>
              <div style={{ fontSize: 30, color: style.paleta.destaque, fontWeight: 700 }}>
                — {scene.conteudo?.autor || 'Cliente'}
              </div>
            </div>
          )}

          {/* SCENE TYPE: cta */}
          {scene.tipo === 'cta' && (
            <div
              style={{
                flex: 1,
                backgroundColor: style.paleta.superficie,
                borderRadius: 28,
                border: `3px solid ${style.paleta.primaria}`,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                gap: 20,
              }}
            >
              <div style={{ fontSize: layout.typography.titlePx, fontWeight: 900, color: style.paleta.primaria }}>
                {scene.conteudo?.titulo || 'Fale com a gente'}
              </div>
              <div style={{ fontSize: layout.typography.subtitlePx }}>
                {scene.conteudo?.subtitulo || brand.assinatura_padrao.texto_cta}
              </div>

              {scene.conteudo?.qr_code && (
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    padding: 18,
                    borderRadius: 20,
                    display: 'inline-flex',
                  }}
                >
                  <QrCode size={140} color="#0c0a09" />
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 28, alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <MessageCircle size={26} color={style.paleta.primaria} />
                  <span>WhatsApp: {brand.contato.whatsapp}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <MapPin size={26} color={style.paleta.primaria} />
                  <span>{brand.contato.endereco}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Clock size={26} color={style.paleta.primaria} />
                  <span>{brand.contato.horario}</span>
                </div>
              </div>
            </div>
          )}

          {/* SCENE TYPE: assinatura-marca */}
          {scene.tipo === 'assinatura-marca' && (
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                gap: 24,
              }}
            >
              <div
                style={{
                  padding: 10,
                  borderRadius: 32,
                  border: `4px solid ${brand.cores.primaria}`,
                  boxShadow: `0 0 48px rgba(251, 191, 36, 0.35)`,
                }}
              >
                <Img
                  src={staticFile(logoSrc)}
                  style={{ width: 220, height: 220, borderRadius: 24, objectFit: 'cover' }}
                />
              </div>
              <div style={{ fontSize: 58, fontWeight: 900, color: brand.cores.primaria }}>
                {brand.nome}
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 30, color: style.paleta.texto }}>
                <Award size={28} color={brand.cores.primaria} />
                <span>{brand.slogan}</span>
              </div>
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const StoryReel: React.FC<StoryReelProps> = ({ document }) => {
  const brand = getBrandById(document.brandId);
  const style = getStyleById(document.styleId);
  const fps = document.fps || 60;
  const frame = useCurrentFrame();

  // Compute ducking curve based on whether current global frame is inside a speech scene
  const speechRanges: Array<{ start: number; end: number }> = [];
  let cursor = 0;
  for (const c of document.cenas) {
    const dur = getSceneDurationFrames(c, fps);
    if (c.tipo === 'fala-personagem') {
      speechRanges.push({ start: cursor, end: cursor + dur });
    }
    cursor += dur;
  }
  const baseVol = document.audio?.trilha?.volume ?? 0.22;
  const isSpeakingNow = speechRanges.some((r) => frame >= r.start && frame < r.end);
  const musicVol = isSpeakingNow ? baseVol * 0.28 : baseVol;

  return (
    <AbsoluteFill>
      {document.audio?.trilha?.caminho && (
        <Audio
          src={staticFile(document.audio.trilha.caminho.replace(/^public\//, ''))}
          volume={musicVol}
        />
      )}
      <Series>
        {document.cenas.map((scene) => {
          const dur = getSceneDurationFrames(scene, fps);
          return (
            <Series.Sequence key={scene.id} durationInFrames={dur}>
              <SceneRenderer
                scene={scene}
                doc={document}
                brand={brand}
                style={style}
                durationInFrames={dur}
              />
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};

