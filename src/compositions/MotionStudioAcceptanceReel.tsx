import React from 'react';
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Img,
} from 'remotion';
import {
  Sparkles,
  ShieldCheck,
  Zap,
  TrendingUp,
  Cpu,
  CheckCircle2,
  AlertTriangle,
  Send,
  Layers,
} from 'lucide-react';

import { GoldenParticlesField } from '../components/ui/GoldenParticlesField';
import { SmartSafeCard } from '../components/ui/SmartSafeCard';
import { SPRING_CONFIGS, calculateAnticipation, calculateSecondaryMotion } from '../utilities/organicMotion';
import { verifyAndClampCamera, DEFAULT_916_SAFE_MARGINS } from '../utilities/cameraGuard';

// =========================================================================
// MATRIZ TEMPORAL — 20 SEGUNDOS (1.200 FRAMES A 60 FPS)
// =========================================================================
const TIMELINE = {
  CENA_1_KINETIC:  { start: 0,   end: 360  }, // 0s – 6s  (Tipografia Cinética Monumental, Zoom Protegido & Movimento Secundário)
  CENA_2_CARDS:    { start: 360, end: 780  }, // 6s – 13s (Transição Contínua, 3 Elementos Coordenados & SmartSafeCard Anti-Overflow)
  CENA_3_BRAND:    { start: 780, end: 1200 }, // 13s – 20s (Revelação Cerimonial da Logo em 5 Fases & Fixação de Marca)
};

export const MotionStudioAcceptanceReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fundo de luxo Black & Gold com iluminação volumétrica
  const bgStyle: React.CSSProperties = {
    backgroundColor: '#050508',
    backgroundImage: `
      radial-gradient(circle at 50% 18%, rgba(212, 175, 55, 0.18) 0%, transparent 60%),
      radial-gradient(circle at 50% 82%, rgba(243, 199, 102, 0.12) 0%, transparent 65%)
    `,
  };

  const continuousPulse = Math.sin((frame / fps) * 3) * 0.05 + 1;
  const shimmerPos = (frame * 2.5) % 1000;

  // Câmera Virtual Protegida pelo camera-safe-guard
  const rawZoom = interpolate(frame, [0, 360], [1.0, 1.15], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cameraCheck = verifyAndClampCamera(
    { x: 50, y: 350, width: 980, height: 400 },
    { scale: rawZoom, translateX: 0, translateY: interpolate(frame, [0, 360], [0, -18]) },
    { width: 1080, height: 1920, ...DEFAULT_916_SAFE_MARGINS }
  );
  const safeCamera = cameraCheck.adjustedCamera;

  return (
    <AbsoluteFill style={{ ...bgStyle, overflow: 'hidden' }}>
      {/* Camada 1: Campo de Partículas Cósmicas em Parallax */}
      <GoldenParticlesField count={45} speed={0.4} />

      {/* Trilha Sonora Energética */}
      <Audio src={staticFile('audio/energetic_track_60s.mp3')} volume={0.8} />

      {/* ========================================================================= */}
      {/* CENA 1 (0s–6s | Frames 0–360): TIPOGRAFIA CINÉTICA, ZOOM & MOV. SECUNDÁRIO */}
      {/* ========================================================================= */}
      {frame >= TIMELINE.CENA_1_KINETIC.start && frame < TIMELINE.CENA_1_KINETIC.end && (
        <AbsoluteFill
          style={{
            transform: `scale(${safeCamera.scale}) translateY(${safeCamera.translateY}px)`,
            transformOrigin: 'center center',
          }}
        >
          {/* Header Superior com Badge */}
          <div
            style={{
              position: 'absolute',
              top: 130,
              left: 0,
              right: 0,
              textAlign: 'center',
              padding: '0 40px',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 24px',
                borderRadius: 999,
                background: 'rgba(212, 175, 55, 0.18)',
                border: '1.5px solid #D4AF37',
                color: '#F3C766',
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.45rem',
                fontWeight: 800,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                boxShadow: '0 0 30px rgba(212, 175, 55, 0.35)',
              }}
            >
              <Cpu size={22} color="#F3C766" />
              <span>MotionStudio AI • v3.0 Master Engine</span>
            </div>
          </div>

          {/* TÍTULO MONUMENTAL PALAVRA POR PALAVRA (REQUISITO 1) */}
          <div
            style={{
              position: 'absolute',
              top: 380,
              left: 50,
              right: 50,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0.24em',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '6.2rem',
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
              }}
            >
              {['ENGENHARIA', 'VISUAL', '&', 'MOTION', 'DE', 'ALTO', 'PADRÃO.'].map((word, i) => {
                const wordRel = frame - (20 + i * 5);
                const spr = spring({
                  frame: wordRel,
                  fps,
                  config: SPRING_CONFIGS.SNAPPY_CLEAN,
                });
                const isHighlight = ['MOTION', 'ALTO', 'PADRÃO.'].includes(word);

                return (
                  <span
                    key={i}
                    style={{
                      display: 'inline-block',
                      transform: `scale(${spr}) translateY(${(1 - spr) * 40}px)`,
                      opacity: Math.min(Math.max(spr, 0), 1),
                      ...(isHighlight
                        ? {
                            background: 'linear-gradient(135deg, #FFF0B3 0%, #F3C766 50%, #D4AF37 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            textShadow: '0 0 40px rgba(212, 175, 55, 0.45)',
                          }
                        : { color: '#FFFFFF' }),
                    }}
                  >
                    {word}
                  </span>
                );
              })}
            </div>

            {/* ELEMENTO COM MOVIMENTO SECUNDÁRIO / INÉRCIA (REQUISITO 6) */}
            {(() => {
              const primaryProgress = spring({
                frame: frame - 65,
                fps,
                config: SPRING_CONFIGS.SNAPPY_CLEAN,
              });
              const secondaryProgress = calculateSecondaryMotion(frame - 65, fps, primaryProgress, 6);

              return (
                <div
                  style={{
                    marginTop: 48,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 16,
                    transform: `translateY(${(1 - secondaryProgress) * 30}px)`,
                    opacity: Math.min(Math.max(secondaryProgress, 0), 1),
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '2.4rem',
                      fontWeight: 500,
                      color: 'rgba(255, 255, 255, 0.8)',
                      maxWidth: 820,
                      lineHeight: 1.35,
                    }}
                  >
                    Animações orgânicas, tipografia cinética com snap elástico e cálculo preventivo de layout.
                  </div>

                  {/* Tag Secundária Reagindo à Inércia */}
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '8px 20px',
                      borderRadius: 999,
                      background: 'rgba(56, 189, 248, 0.15)',
                      border: '1px solid #38BDF8',
                      color: '#38BDF8',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '1.35rem',
                      fontWeight: 700,
                    }}
                  >
                    <Layers size={18} color="#38BDF8" />
                    <span>Movimento Secundário & Física Harmônica Ativa</span>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Safe-Frame Guard Indicator no Rodapé */}
          <div
            style={{
              position: 'absolute',
              bottom: 140,
              left: 0,
              right: 0,
              textAlign: 'center',
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.4rem',
              color: 'rgba(212, 175, 55, 0.7)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}
          >
            Camera Guard: {cameraCheck.isSafe ? 'Enquadramento Seguro Verificado' : 'Ajustado Automaticamente'}
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 2 (6s–13s | Frames 360–780): TRANSIÇÃO CONTÍNUA & SMART LAYOUT       */}
      {/* ========================================================================= */}
      {frame >= TIMELINE.CENA_2_CARDS.start && frame < TIMELINE.CENA_2_CARDS.end && (
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '100px 50px 140px',
            gap: 24, // Espaçamento físico absoluto: NADA sobrepõe nada
            boxSizing: 'border-box',
          }}
        >
          {/* TRANSIÇÃO CONTÍNUA (REQUISITO 5): Impact Flash + Chicote com Easing Suave */}
          {frame < 380 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(243, 199, 102, 0.85)',
                opacity: interpolate(frame - 360, [0, 4, 20], [0, 0.95, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
                mixBlendMode: 'screen',
                zIndex: 999,
              }}
            />
          )}

          {/* Header Superior da Cena 2: Fluxo Flexbox Unificado (Zero Colisão) */}
          <div
            style={{
              textAlign: 'center',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '8px 22px',
                borderRadius: 999,
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid #10B981',
                color: '#10B981',
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.4rem',
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              <ShieldCheck size={20} color="#10B981" />
              <span>Smart Layout & Anti-Collision</span>
            </div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '3.8rem',
                fontWeight: 900,
                color: '#FFFFFF',
                margin: 0,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
              }}
            >
              Zero Textos Cortados.<br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Cálculo em Tempo Real.
              </span>
            </h2>
          </div>

          {/* SEQUÊNCIA DE 3 ELEMENTOS COORDENADOS (REQUISITO 4) & CARDS ANTI-COLISÃO */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              alignItems: 'center',
              width: '100%',
            }}
          >
            {/* Elemento Coordenado 1: Card com Texto Médio */}
            {(() => {
              const spr1 = spring({
                frame: frame - 380,
                fps,
                config: SPRING_CONFIGS.SNAPPY_CLEAN,
              });
              return (
                <div style={{ transform: `scale(${spr1}) translateY(${(1 - spr1) * 30}px)`, opacity: Math.min(spr1, 1), width: '100%', maxWidth: 720 }}>
                  <SmartSafeCard
                    title="Cálculo Geométrico Preventivo"
                    bodyText="O sistema mede o bounding box de cada caractere antes de renderizar, garantindo que o texto nunca ultrapasse a moldura interna."
                    tag="Elemento 01 • Auto-Fit"
                    icon={Cpu}
                    width={720}
                    height={230}
                    desiredTitleSize={32}
                    desiredBodySize={20}
                    theme="gold"
                  />
                </div>
              );
            })()}

            {/* Elemento Coordenado 2: Card com Texto Longo e Denso (Prova de Fogo Anti-Overflow) */}
            {(() => {
              const spr2 = spring({
                frame: frame - 405,
                fps,
                config: SPRING_CONFIGS.SNAPPY_CLEAN,
              });
              return (
                <div style={{ transform: `scale(${spr2}) translateY(${(1 - spr2) * 30}px)`, opacity: Math.min(spr2, 1), width: '100%', maxWidth: 720 }}>
                  <SmartSafeCard
                    title="Adaptabilidade a Textos Extensos e Variados"
                    bodyText="Mesmo quando um parágrafo é longo e complexo, com termos técnicos detalhados e múltiplas orações subordinadas, o motor inteligente recalcula o espaçamento e o tamanho da fonte para que nenhuma palavra seja cortada ou escondida por máscaras de corte."
                    tag="Elemento 02 • Parágrafo Longo"
                    icon={ShieldCheck}
                    width={720}
                    height={270}
                    desiredTitleSize={30}
                    desiredBodySize={18}
                    theme="emerald"
                  />
                </div>
              );
            })()}

            {/* Elemento Coordenado 3: Pill de Estatística e Auditoria (REQUISITO 8) */}
            {(() => {
              const spr3 = spring({
                frame: frame - 430,
                fps,
                config: SPRING_CONFIGS.SNAPPY_CLEAN,
              });
              return (
                <div
                  style={{
                    transform: `scale(${spr3}) translateY(${(1 - spr3) * 30}px)`,
                    opacity: Math.min(spr3, 1),
                    width: '100%',
                    maxWidth: 720,
                    padding: '18px 30px',
                    borderRadius: 22,
                    background: 'linear-gradient(135deg, #1C1910 0%, #0E0D08 100%)',
                    border: '1.5px solid #D4AF37',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: '0 15px 40px rgba(212, 175, 55, 0.25)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <CheckCircle2 size={30} color="#10B981" />
                    <div>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.9rem', fontWeight: 800, color: '#FFFFFF' }}>
                        Auditoria de Layout: 100% Aprovada
                      </div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '1.3rem', color: '#94A3B8' }}>
                        Overflow: 0px • Colisões: 0 • Emojis: 0
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      padding: '8px 18px',
                      borderRadius: 999,
                      background: 'rgba(16, 185, 129, 0.15)',
                      border: '1px solid #10B981',
                      color: '#10B981',
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '1.35rem',
                      fontWeight: 800,
                    }}
                  >
                    STATUS: PASS
                  </div>
                </div>
              );
            })()}
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 3 (13s–20s | Frames 780–1200): REVELAÇÃO CERIMONIAL DA LOGO (REQ. 7) */}
      {/* ========================================================================= */}
      {frame >= TIMELINE.CENA_3_BRAND.start && frame < TIMELINE.CENA_3_BRAND.end && (
        <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 50px' }}>
          {/* Anéis de Pulso Luminoso e Convergência de Feixes */}
          <div
            style={{
              position: 'absolute',
              width: 760,
              height: 760,
              borderRadius: '50%',
              border: '2px solid rgba(212, 175, 55, 0.3)',
              transform: `scale(${continuousPulse})`,
              boxShadow: '0 0 90px rgba(212, 175, 55, 0.25)',
              pointerEvents: 'none',
            }}
          />

          {/* Header Superior de Marca */}
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.6rem',
                fontWeight: 800,
                color: '#F3C766',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginBottom: 10,
              }}
            >
              Estúdio de Motion Graphics por Código
            </div>
            <h1
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '5.6rem',
                fontWeight: 900,
                color: '#FFFFFF',
                margin: 0,
                lineHeight: 1.05,
              }}
            >
              MOTIONSTUDIO{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #FFF0B3 0%, #F3C766 50%, #D4AF37 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: '0 0 40px rgba(212, 175, 55, 0.5)',
                }}
              >
                AI
              </span>
            </h1>
          </div>

          {/* CARD DA LOGO COM ROTAÇÃO 3D, ESCALA ELÁSTICA E SHIMMER (REQUISITO 7) */}
          {(() => {
            const logoRel = frame - 800;
            const logoSpring = spring({
              frame: logoRel,
              fps,
              config: SPRING_CONFIGS.SNAPPY_CLEAN,
            });

            return (
              <div
                style={{
                  position: 'relative',
                  width: 330,
                  height: 330,
                  borderRadius: 44,
                  padding: 8,
                  background: 'linear-gradient(135deg, #F3C766 0%, #D4AF37 40%, #8C6D2D 70%, #F5D77F 100%)',
                  boxShadow: '0 30px 80px rgba(0, 0, 0, 0.9), 0 0 60px rgba(212, 175, 55, 0.4)',
                  marginBottom: 36,
                  transform: `scale(${Math.min(logoSpring, 1)}) rotateY(${Math.sin((frame / fps) * 1.5) * 5}deg)`,
                  transformStyle: 'preserve-3d',
                  perspective: 1200,
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 36,
                    overflow: 'hidden',
                    backgroundColor: '#050508',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Img
                    src={staticFile('images/logo.jpg')}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>

                {/* Shimmer especular percorrendo a borda em 45 graus */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 44,
                    background: `linear-gradient(135deg, transparent 40%, rgba(255, 255, 255, 0.6) 50%, transparent 60%)`,
                    backgroundSize: '200% 200%',
                    backgroundPosition: `${shimmerPos}% ${shimmerPos}%`,
                    pointerEvents: 'none',
                  }}
                />
              </div>
            );
          })()}

          {/* Subtítulo de Fixação */}
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '2.4rem',
              color: 'rgba(255, 255, 255, 0.85)',
              fontWeight: 600,
              textAlign: 'center',
              marginBottom: 32,
              maxWidth: 780,
              lineHeight: 1.35,
            }}
          >
            Precisão matemática, física orgânica e excelência visual para o seu negócio.
          </div>

          {/* Botão de Ação Estilizado */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '20px 44px',
              borderRadius: 999,
              background: 'linear-gradient(135deg, #F3C766 0%, #D4AF37 100%)',
              boxShadow: '0 12px 40px rgba(212, 175, 55, 0.45)',
              transform: `scale(${continuousPulse})`,
            }}
          >
            <Send size={28} color="#050508" />
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '2.1rem',
                fontWeight: 900,
                color: '#050508',
              }}
            >
              Fale com a LinkStudio
            </span>
          </div>

          {/* Assinatura no Rodapé */}
          <div
            style={{
              marginTop: 36,
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.45rem',
              color: 'rgba(255, 255, 255, 0.5)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}
          >
            LinkStudio • Engenharia Visual de Alto Padrão
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

