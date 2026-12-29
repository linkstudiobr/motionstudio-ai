import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Img,
  OffthreadVideo,
} from 'remotion';
import {
  Calendar,
  Clock,
  Sparkles,
  TrendingUp,
  TrendingDown,
  ShieldCheck,
  Bell,
  CheckCircle2,
  DollarSign,
  Smartphone,
  Users,
  ArrowRight,
  Flame,
  Award,
  Zap,
  AlertCircle,
  MessageSquare,
  Gift,
  Check,
  BarChart3,
  Layers,
} from 'lucide-react';

import { GoldSmartphoneMockup } from '../components/ui/GoldSmartphoneMockup';
import { GoldenParticlesField } from '../components/ui/GoldenParticlesField';
import { EASINGS } from '../utilities/easing';
import { computeIsometricCardStyle, computeDeviceSnapPhysics } from '../utilities/fableLaunchTrailer';

// =========================================================================
// MATRIZ DE SINCRONIA TEMPORAL MILIMÉTRICA (ÁUDIO + VÍDEO REAL A 60 FPS)
// Baseada em análise de cortes de cena por FFmpeg e limites de locução
// =========================================================================
const TIMELINE = {
  CENA_1_WHATSAPP: { start: 0, end: 924 },       // 0.0s – 15.4s (Caos manual)
  CENA_2_VITRINE:  { start: 924, end: 2220 },     // 15.4s – 37.0s (Catálogo / Vitrine)
  CENA_3_AGENDAR:  { start: 2220, end: 2958 },    // 37.0s – 49.3s (3 Cliques no Calendário)
  CENA_4_LEMBRETE: { start: 2958, end: 3870 },    // 49.3s – 64.5s (Confirmação e Lembrete)
  CENA_5_GESTAO:   { start: 3870, end: 5250 },    // 64.5s – 87.5s (Painel & Faturamento R$ 3.645)
  CENA_6_MARKETING:{ start: 5250, end: 6270 },    // 87.5s – 104.5s (Campanhas & Aniversários)
  CENA_7_CLIMAX:   { start: 6270, end: 7477 },    // 104.5s – 124.62s (Branding LinkStudio & CTA)
};

export const LinkStudioPromoReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Fundo preto obsidiana luxuoso com gradientes radiais em ouro nobre
  const bgStyle: React.CSSProperties = {
    backgroundColor: '#050508',
    backgroundImage: `
      radial-gradient(circle at 50% 12%, rgba(212, 175, 55, 0.18) 0%, transparent 60%),
      radial-gradient(circle at 50% 88%, rgba(243, 199, 102, 0.12) 0%, transparent 65%)
    `,
  };

  // Dinâmica do smartphone com física Fable 5.5:
  // - Cena 1 (0 a 924f): Balanço e perspectiva dramática (estresse do WhatsApp manual)
  // - Cena 2 (924f): Snap de alinhamento com transição para Vitrine
  // - Cena 3 (2220f): Push-in com foco no agendamento em 3 cliques
  // - Cena 4 (2958f): Snap da notificação do WhatsApp
  // - Cena 5 (3870f): Inclinação isométrica 3D com métricas holográficas
  // - Cena 6 (5250f): Balanço de marketing com cupons flutuantes
  // - Cena 7 (6270f em diante): Recuo para clímax de marca LinkStudio
  const isVitrineOrLater = frame >= TIMELINE.CENA_2_VITRINE.start;

  // Snaps físicos de hardware
  const snapVitrine = computeDeviceSnapPhysics(frame, 924, 180);
  const snapLembrete = computeDeviceSnapPhysics(frame, 2960, 200);

  // Escala dinâmica de câmera
  const zoomScale = interpolate(
    frame,
    [0, 924, 984, 2220, 2300, 2958, 3870, 4200, 6240, 6300],
    [1.0, 1.0, 1.12, 1.12, 1.22, 1.10, 1.10, 1.02, 1.0, 0.82],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Rotações 3D contínuas
  const phoneRotY = isVitrineOrLater
    ? (frame >= TIMELINE.CENA_5_GESTAO.start && frame < TIMELINE.CENA_5_GESTAO.end
        ? interpolate(frame, [3870, 4100], [0, -12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        : 0)
    : Math.sin((frame / fps) * 0.4) * 3.5;

  const phoneRotX = isVitrineOrLater
    ? (frame >= TIMELINE.CENA_5_GESTAO.start && frame < TIMELINE.CENA_5_GESTAO.end
        ? interpolate(frame, [3870, 4100], [0, 10], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        : 0)
    : Math.cos((frame / fps) * 0.3) * 2.0;

  const phoneBobbing = !isVitrineOrLater;

  // Transição de saída do celular para o clímax da marca
  const phoneExitOpacity = interpolate(frame, [6260, 6300], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const phoneEntryScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  // Animação do Contador de Faturamento da Cena 5 (Frame 4440 a 4560):
  // Sobe dinamicamente de R$ 0 até R$ 3.645 em velocidade contínua
  const revenueProgress = interpolate(frame, [4440, 4560], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASINGS.easeOutExpo,
  });
  const animatedRevenue = Math.round(interpolate(revenueProgress, [0, 1], [0, 3645]));

  // Shake de câmera nos impactos
  const cameraShake = snapVitrine.cameraShakePixels + snapLembrete.cameraShakePixels;

  return (
    <AbsoluteFill style={{ ...bgStyle, overflow: 'hidden' }}>
      {/* Campo permanente de partículas de poeira dourada flutuantes */}
      <GoldenParticlesField count={45} speed={0.35} />

      {/* Áudio Original Completo com a Voz em Primeiro Plano */}
      <Audio src={staticFile('audio/propaganda_audio.mp3')} volume={1.0} />

      {/* ========================================================================= */}
      {/* CÂMERA GLOBAL COM MICRO-TREMOR DE IMPACTO                                 */}
      {/* ========================================================================= */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `translate(${Math.sin(frame * 0.8) * cameraShake}px, ${Math.cos(frame * 0.7) * cameraShake}px)`,
          position: 'relative',
        }}
      >
        {/* ========================================================================= */}
        {/* ZONA CENTRAL: SMARTPHONE EM DESTAQUE (0.0s a 104.5s | Frames 0 a 6270)     */}
        {/* ========================================================================= */}
        {frame < TIMELINE.CENA_7_CLIMAX.start && (
          <div
            style={{
              position: 'absolute',
              top: 345,
              left: '50%',
              transform: `translateX(-50%) scale(${phoneEntryScale * zoomScale})`,
              opacity: phoneExitOpacity,
              zIndex: 10,
            }}
          >
            <GoldSmartphoneMockup
              width={560}
              height={1160}
              rotationY={phoneRotY}
              rotationX={phoneRotX}
              bobbing={phoneBobbing}
            >
              <OffthreadVideo
                src={staticFile('video/propaganda_original.mp4')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
                muted
              />
            </GoldSmartphoneMockup>
          </div>
        )}

        {/* ========================================================================= */}
        {/* ATO 1: BOLHAS DE CAOS DO WHATSAPP MANUAL (0s a 15.4s | Frames 0 a 924)    */}
        {/* ========================================================================= */}
        {frame < TIMELINE.CENA_1_WHATSAPP.end && (
          <>
            {/* Bolha 1: "Qual o valor do corte?" (surge aos 60f) */}
            {frame >= 60 && (
              <div
                style={{
                  position: 'absolute',
                  top: 520,
                  left: 40,
                  zIndex: 25,
                  padding: '16px 24px',
                  borderRadius: '24px 24px 24px 4px',
                  background: 'rgba(30, 41, 59, 0.92)',
                  border: '2px solid rgba(239, 68, 68, 0.6)',
                  boxShadow: '0 15px 40px rgba(0,0,0,0.8), 0 0 25px rgba(239, 68, 68, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  transform: `scale(${spring({ frame: frame - 60, fps, config: { damping: 12, stiffness: 140 } })})`,
                }}
              >
                <MessageSquare size={28} color="#EF4444" />
                <span style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>
                  "Qual o valor do corte?"
                </span>
              </div>
            )}

            {/* Bolha 2: "Tem horário pra hoje?" (surge aos 180f) */}
            {frame >= 180 && (
              <div
                style={{
                  position: 'absolute',
                  top: 720,
                  right: 40,
                  zIndex: 25,
                  padding: '16px 24px',
                  borderRadius: '24px 24px 4px 24px',
                  background: 'rgba(30, 41, 59, 0.92)',
                  border: '2px solid rgba(239, 68, 68, 0.6)',
                  boxShadow: '0 15px 40px rgba(0,0,0,0.8), 0 0 25px rgba(239, 68, 68, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  transform: `scale(${spring({ frame: frame - 180, fps, config: { damping: 12, stiffness: 140 } })})`,
                }}
              >
                <MessageSquare size={28} color="#EF4444" />
                <span style={{ fontSize: 28, fontWeight: 700, color: '#FFFFFF' }}>
                  "Tem horário pra hoje às 19h?"
                </span>
              </div>
            )}

            {/* Bolha 3: "Oi??? Tô esperando!" (surge aos 360f) */}
            {frame >= 360 && (
              <div
                style={{
                  position: 'absolute',
                  top: 940,
                  left: 45,
                  zIndex: 25,
                  padding: '16px 24px',
                  borderRadius: '24px 24px 24px 4px',
                  background: 'rgba(30, 41, 59, 0.95)',
                  border: '2px solid rgba(239, 68, 68, 0.8)',
                  boxShadow: '0 15px 40px rgba(0,0,0,0.8), 0 0 30px rgba(239, 68, 68, 0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  transform: `scale(${spring({ frame: frame - 360, fps, config: { damping: 12, stiffness: 140 } })})`,
                }}
              >
                <AlertCircle size={32} color="#EF4444" />
                <span style={{ fontSize: 28, fontWeight: 800, color: '#FF6B6B' }}>
                  "Oi??? Tô esperando resposta!"
                </span>
              </div>
            )}
          </>
        )}

        {/* ========================================================================= */}
        {/* ZONA SUPERIOR: TÍTULOS CINÉTICOS (Y: 0px a 340px)                         */}
        {/* ========================================================================= */}

        {/* CENA 1: 0.0s a 15.4s (Frames 0 a 924) */}
        {frame >= TIMELINE.CENA_1_WHATSAPP.start && frame < TIMELINE.CENA_1_WHATSAPP.end && (
          <div
            style={{
              position: 'absolute',
              top: 90,
              left: 0,
              right: 0,
              textAlign: 'center',
              padding: '0 40px',
              zIndex: 30,
            }}
          >
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '28px',
                fontWeight: 700,
                color: '#EF4444',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                marginBottom: 12,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                background: 'rgba(239, 68, 68, 0.12)',
                padding: '10px 24px',
                borderRadius: '9999px',
                border: '1px solid rgba(239, 68, 68, 0.4)',
              }}
            >
              <AlertCircle size={30} color="#EF4444" />
              O Caos do Atendimento Manual
            </div>
            <h1
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '72px',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.05,
                margin: 0,
                letterSpacing: '-0.03em',
              }}
            >
              Perdendo Horas no{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #FF6B6B 0%, #EF4444 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                WhatsApp
              </span>{' '}
              Todo Dia?
            </h1>
          </div>
        )}

        {/* CENA 2: 15.4s a 37.0s (Frames 924 a 2220) — Vitrine Online Exclusiva */}
        {frame >= TIMELINE.CENA_2_VITRINE.start && frame < TIMELINE.CENA_2_VITRINE.end && (
          <div
            style={{
              position: 'absolute',
              top: 85,
              left: 0,
              right: 0,
              textAlign: 'center',
              padding: '0 40px',
              zIndex: 30,
            }}
          >
            {(() => {
              const relFrame = frame - TIMELINE.CENA_2_VITRINE.start;
              const logoScale = spring({ frame: relFrame, fps, config: { damping: 14 } });
              return (
                <div style={{ transform: `scale(${logoScale})` }}>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '28px',
                      fontWeight: 700,
                      color: '#F3C766',
                      textTransform: 'uppercase',
                      letterSpacing: '0.14em',
                      marginBottom: 12,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 12,
                      background: 'rgba(243, 199, 102, 0.12)',
                      padding: '10px 24px',
                      borderRadius: '9999px',
                      border: '1px solid rgba(243, 199, 102, 0.4)',
                    }}
                  >
                    <Sparkles size={28} color="#F3C766" />
                    A Solução Definitiva
                  </div>
                  <h2
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: '72px',
                      fontWeight: 900,
                      color: '#FFFFFF',
                      lineHeight: 1.05,
                      margin: 0,
                      letterSpacing: '-0.03em',
                    }}
                  >
                    Sua Vitrine Online{' '}
                    <span
                      style={{
                        background: 'linear-gradient(135deg, #F3C766 0%, #D4AF37 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      Exclusiva
                    </span>
                  </h2>
                </div>
              );
            })()}
          </div>
        )}

        {/* CENA 3: 37.0s a 49.3s (Frames 2220 a 2958) — Agendamento em 3 Cliques */}
        {frame >= TIMELINE.CENA_3_AGENDAR.start && frame < TIMELINE.CENA_3_AGENDAR.end && (
          <div
            style={{
              position: 'absolute',
              top: 90,
              left: 0,
              right: 0,
              textAlign: 'center',
              padding: '0 40px',
              zIndex: 30,
            }}
          >
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '28px',
                fontWeight: 700,
                color: '#F3C766',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                marginBottom: 12,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                background: 'rgba(243, 199, 102, 0.12)',
                padding: '10px 24px',
                borderRadius: '9999px',
                border: '1px solid rgba(243, 199, 102, 0.4)',
              }}
            >
              <Zap size={28} color="#F3C766" />
              Experiência do Cliente
            </div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '74px',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.05,
                margin: 0,
                letterSpacing: '-0.03em',
              }}
            >
              Agendamento em{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #F3C766 0%, #D4AF37 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                3 Cliques
              </span>
            </h2>
          </div>
        )}

        {/* CENA 4: 49.3s a 64.5s (Frames 2958 a 3870) — Confirmação e Lembrete Anti-Falta */}
        {frame >= TIMELINE.CENA_4_LEMBRETE.start && frame < TIMELINE.CENA_4_LEMBRETE.end && (
          <div
            style={{
              position: 'absolute',
              top: 80,
              left: 0,
              right: 0,
              textAlign: 'center',
              padding: '0 40px',
              zIndex: 30,
            }}
          >
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '28px',
                fontWeight: 700,
                color: '#22C55E',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                marginBottom: 12,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                background: 'rgba(34, 197, 94, 0.12)',
                padding: '10px 24px',
                borderRadius: '9999px',
                border: '1px solid rgba(34, 197, 94, 0.4)',
              }}
            >
              <ShieldCheck size={28} color="#22C55E" />
              Automação WhatsApp Inteligente
            </div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '70px',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.05,
                margin: '0 0 12px 0',
                letterSpacing: '-0.03em',
              }}
            >
              Confirmação &{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #4ADE80 0%, #22C55E 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Lembretes
              </span>
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '32px',
                fontWeight: 600,
                color: '#F3C766',
                margin: 0,
                letterSpacing: '-0.01em',
              }}
            >
              Confirme seu atendimento de forma rápida e prática
            </p>
          </div>
        )}

        {/* CENA 5: 64.5s a 87.5s (Frames 3870 a 5250) — Gestão & Financeiro */}
        {frame >= TIMELINE.CENA_5_GESTAO.start && frame < TIMELINE.CENA_5_GESTAO.end && (
          <div
            style={{
              position: 'absolute',
              top: 85,
              left: 0,
              right: 0,
              textAlign: 'center',
              padding: '0 40px',
              zIndex: 30,
            }}
          >
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '28px',
                fontWeight: 700,
                color: '#F3C766',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                marginBottom: 12,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                background: 'rgba(243, 199, 102, 0.12)',
                padding: '10px 24px',
                borderRadius: '9999px',
                border: '1px solid rgba(243, 199, 102, 0.4)',
              }}
            >
              <BarChart3 size={28} color="#F3C766" />
              Controle Total na Palma da Mão
            </div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '70px',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.05,
                margin: 0,
                letterSpacing: '-0.03em',
              }}
            >
              Gestão &{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #F3C766 0%, #D4AF37 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Financeiro em Tempo Real
              </span>
            </h2>
          </div>
        )}

        {/* CENA 6: 87.5s a 104.5s (Frames 5250 a 6270) — Marketing Automático */}
        {frame >= TIMELINE.CENA_6_MARKETING.start && frame < TIMELINE.CENA_6_MARKETING.end && (
          <div
            style={{
              position: 'absolute',
              top: 90,
              left: 0,
              right: 0,
              textAlign: 'center',
              padding: '0 40px',
              zIndex: 30,
            }}
          >
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '28px',
                fontWeight: 700,
                color: '#F3C766',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                marginBottom: 12,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                background: 'rgba(243, 199, 102, 0.12)',
                padding: '10px 24px',
                borderRadius: '9999px',
                border: '1px solid rgba(243, 199, 102, 0.4)',
              }}
            >
              <Gift size={28} color="#F3C766" />
              Máquina de Retenção
            </div>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '70px',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.05,
                margin: 0,
                letterSpacing: '-0.03em',
              }}
            >
              Campanhas de{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #F3C766 0%, #D4AF37 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Marketing Automático
              </span>
            </h2>
          </div>
        )}

        {/* ========================================================================= */}
        {/* ZONA INFERIOR: SAFE FOOTER & BADGES (Y: 1540px a 1880px)                  */}
        {/* 100% SEGURO — FICA ABAIXO DO CELULAR, SEM COBRIR A TELA DE DEMONSTRAÇÃO!   */}
        {/* ========================================================================= */}
        <div
          style={{
            position: 'absolute',
            top: 1545,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 40,
            pointerEvents: 'none',
          }}
        >
          {/* CENA 1: WhatsApp (0s–15.4s) */}
          {frame >= 75 && frame < 720 && (
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.9)',
                border: '2px solid rgba(239, 68, 68, 0.5)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(239, 68, 68, 0.25)',
                borderRadius: '24px',
                padding: '24px 44px',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <Clock size={40} color="#EF4444" />
              <div>
                <span style={{ fontSize: 28, color: '#94A3B8', display: 'block' }}>Tempo Perdido</span>
                <strong style={{ fontSize: 44, color: '#FFFFFF', fontWeight: 800 }}>4 Horas / dia</strong>
              </div>
            </div>
          )}

          {frame >= 720 && frame < 924 && (
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.9)',
                border: '2px solid rgba(239, 68, 68, 0.5)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(239, 68, 68, 0.25)',
                borderRadius: '24px',
                padding: '24px 44px',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <TrendingDown size={40} color="#EF4444" />
              <div>
                <span style={{ fontSize: 28, color: '#94A3B8', display: 'block' }}>Demora no Retorno</span>
                <strong style={{ fontSize: 44, color: '#EF4444', fontWeight: 800 }}>-35% em Vendas</strong>
              </div>
            </div>
          )}

          {/* CENA 2: Vitrine Exclusiva (15.4s–37.0s) */}
          {frame >= 990 && frame < 1560 && (
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.9)',
                border: '2px solid rgba(243, 199, 102, 0.5)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(243, 199, 102, 0.25)',
                borderRadius: '24px',
                padding: '24px 44px',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <Sparkles size={40} color="#F3C766" />
              <div>
                <span style={{ fontSize: 28, color: '#94A3B8', display: 'block' }}>Vitrine Exclusiva</span>
                <strong style={{ fontSize: 44, color: '#F3C766', fontWeight: 800 }}>100% Personalizada</strong>
              </div>
            </div>
          )}

          {frame >= 1560 && frame < 2220 && (
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.9)',
                border: '2px solid rgba(243, 199, 102, 0.5)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(243, 199, 102, 0.25)',
                borderRadius: '24px',
                padding: '24px 44px',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <Zap size={40} color="#F3C766" />
              <div>
                <span style={{ fontSize: 28, color: '#94A3B8', display: 'block' }}>Autoatendimento</span>
                <strong style={{ fontSize: 44, color: '#F3C766', fontWeight: 800 }}>Disponível 24/7</strong>
              </div>
            </div>
          )}

          {/* CENA 3: Agendamento em 3 Cliques (37.0s–49.3s) */}
          {frame >= 2220 && frame < 2958 && (
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.9)',
                border: '2px solid rgba(243, 199, 102, 0.5)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(243, 199, 102, 0.25)',
                borderRadius: '24px',
                padding: '24px 44px',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <CheckCircle2 size={40} color="#10B981" />
              <div>
                <span style={{ fontSize: 28, color: '#94A3B8', display: 'block' }}>Agendamento Rápido</span>
                <strong style={{ fontSize: 44, color: '#10B981', fontWeight: 800 }}>3 Cliques Apenas</strong>
              </div>
            </div>
          )}

          {/* CENA 4: Lembrete Automático (49.3s–64.5s) */}
          {frame >= 2958 && frame < 3870 && (
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.9)',
                border: '2px solid rgba(34, 197, 94, 0.5)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(34, 197, 94, 0.25)',
                borderRadius: '24px',
                padding: '24px 44px',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <ShieldCheck size={40} color="#22C55E" />
              <div>
                <span style={{ fontSize: 28, color: '#94A3B8', display: 'block' }}>Redução de Faltas</span>
                <strong style={{ fontSize: 44, color: '#22C55E', fontWeight: 800 }}>-80% No-Shows</strong>
              </div>
            </div>
          )}

          {/* CENA 5: Financeiro e Gestão (64.5s–87.5s) */}
          {frame >= 3870 && frame < 5250 && (
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.95)',
                border: '2px solid rgba(243, 199, 102, 0.6)',
                boxShadow: '0 25px 60px rgba(0,0,0,0.85), 0 0 40px rgba(243, 199, 102, 0.3)',
                borderRadius: '24px',
                padding: '24px 44px',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
              }}
            >
              <DollarSign size={44} color="#F3C766" />
              <div>
                <span style={{ fontSize: 28, color: '#94A3B8', display: 'block' }}>Faturamento do Mês</span>
                <strong style={{ fontSize: 48, color: '#F3C766', fontWeight: 800 }}>
                  R$ {animatedRevenue.toLocaleString('pt-BR')}
                </strong>
              </div>
            </div>
          )}

          {/* CENA 6: Marketing e Fidelização (87.5s–104.5s) */}
          {frame >= 5250 && frame < 5760 && (
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.9)',
                border: '2px solid rgba(243, 199, 102, 0.5)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(243, 199, 102, 0.25)',
                borderRadius: '24px',
                padding: '24px 44px',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <Award size={40} color="#F3C766" />
              <div>
                <span style={{ fontSize: 28, color: '#94A3B8', display: 'block' }}>Aniversariantes</span>
                <strong style={{ fontSize: 44, color: '#F3C766', fontWeight: 800 }}>Cupom Especial</strong>
              </div>
            </div>
          )}

          {frame >= 5760 && frame < 6270 && (
            <div
              style={{
                background: 'rgba(15, 23, 42, 0.9)',
                border: '2px solid rgba(243, 199, 102, 0.5)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(243, 199, 102, 0.25)',
                borderRadius: '24px',
                padding: '24px 44px',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <TrendingUp size={40} color="#10B981" />
              <div>
                <span style={{ fontSize: 28, color: '#94A3B8', display: 'block' }}>Reativação de Clientes</span>
                <strong style={{ fontSize: 44, color: '#10B981', fontWeight: 800 }}>Agenda Cheia</strong>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* CENA 7 (104.5s–124.62s | Frames 6270–7477): Clímax de Marca & CTA Nobre   */}
        {/* ========================================================================= */}
        {frame >= TIMELINE.CENA_7_CLIMAX.start && (
          <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            {/* Brilho radial dourado no fundo */}
            <div
              style={{
                position: 'absolute',
                width: 950,
                height: 950,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(243, 199, 102, 0.25) 0%, transparent 65%)',
                filter: 'blur(50px)',
              }}
            />

            {(() => {
              const endRelFrame = frame - TIMELINE.CENA_7_CLIMAX.start;
              const logoEntry = spring({
                frame: endRelFrame,
                fps,
                config: { damping: 14, stiffness: 100 },
              });
              const glowTwinkle = 0.8 + Math.sin(frame * 0.08) * 0.2;

              return (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    transform: `scale(${logoEntry})`,
                    zIndex: 30,
                    textAlign: 'center',
                    padding: '0 40px',
                    gap: 32,
                  }}
                >
                  {/* Logotipo Oficial da LinkStudio com Moldura de Ouro Nobre */}
                  <div
                    style={{
                      position: 'relative',
                      width: 260,
                      height: 260,
                      borderRadius: '50%',
                      padding: 6,
                      background: 'linear-gradient(135deg, #F3C766 0%, #D4AF37 50%, #8C6D2D 100%)',
                      boxShadow: `0 25px 70px rgba(0,0,0,0.85), 0 0 70px rgba(243, 199, 102, ${0.45 * glowTwinkle})`,
                    }}
                  >
                    <Img
                      src={staticFile('images/logo.jpg')}
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        objectFit: 'cover',
                      }}
                    />
                  </div>

                  {/* Título de Marca */}
                  <h1
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: '84px',
                      fontWeight: 900,
                      color: '#FFFFFF',
                      letterSpacing: '-0.04em',
                      lineHeight: 1.05,
                      margin: 0,
                    }}
                  >
                    Link
                    <span
                      style={{
                        background: 'linear-gradient(135deg, #F3C766 0%, #D4AF37 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      Studio.
                    </span>
                  </h1>

                  {/* Proposta de Valor */}
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '34px',
                      fontWeight: 600,
                      color: '#E4E4E7',
                      maxWidth: 840,
                      lineHeight: 1.35,
                      margin: 0,
                    }}
                  >
                    Mais clientes, zero estresse e faturamento no piloto automático.
                  </p>

                  {/* Botão de Call to Action em Ouro */}
                  <div
                    style={{
                      marginTop: 20,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 20,
                      padding: '26px 64px',
                      borderRadius: 9999,
                      background: 'linear-gradient(135deg, #F3C766 0%, #D4AF37 100%)',
                      boxShadow: '0 20px 50px rgba(243, 199, 102, 0.45), 0 0 0 1px rgba(255,255,255,0.4)',
                      transform: `scale(${1.0 + 0.03 * Math.sin(frame * 0.1)})`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: '32px',
                        fontWeight: 800,
                        color: '#0A0A0E',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      Comece Agora Mesmo
                    </span>
                    <ArrowRight size={36} color="#0A0A0E" strokeWidth={2.8} />
                  </div>
                </div>
              );
            })()}
          </AbsoluteFill>
        )}
      </div>
    </AbsoluteFill>
  );
};
