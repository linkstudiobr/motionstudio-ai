import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { TallyMetricCard } from '../components/ui/TallyMetricCard';
import { CascadingCards } from '../components/ui/CascadingCards';
import { MacNotificationBubble } from '../components/ui/MacNotificationBubble';
import { EditorialHeroTypography } from '../components/typography/EditorialHeroTypography';
import { PromptTerminalCTA } from '../components/ui/PromptTerminalCTA';
import { RadialBackdrop } from '../components/ui/RadialBackdrop';
import { KineticText } from '../components/typography/KineticText';
import { AudioController } from '../components/audio/AudioController';
import { Layers, Sparkles, Zap, ArrowRight } from 'lucide-react';
import { EASINGS } from '../utilities/easing';

export const TallyStudioReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#ff4d00', overflow: 'hidden' }}>
      {/* Trilha Sonora Sincronizada */}
      <AudioController
        src="audio/cyber_beat_15s.wav"
        volume={0.85}
        fadeInFrames={15}
        fadeOutFrames={40}
        totalDurationFrames={900}
      />

      {/* CENA 1: TALLY SAAS METRIC CARD & GLOSSY CLAY BACKDROP (0 a 4s | Frames 0 a 240 @ 60fps) */}
      <Sequence from={0} durationInFrames={240} name="Tally Metric Card">
        <AbsoluteFill
          style={{
            backgroundColor: '#ff5500',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '90px 50px',
            position: 'relative',
          }}
        >
          {/* Bolhas de Argila Translúcidas Flutuantes (CSS 3D Clay Bubbles) */}
          {[
            { size: 90, top: '15%', left: '10%', speed: 0.04, delay: 0 },
            { size: 60, top: '30%', right: '12%', speed: 0.05, delay: 10 },
            { size: 110, bottom: '18%', left: '8%', speed: 0.035, delay: 20 },
            { size: 75, bottom: '25%', right: '14%', speed: 0.045, delay: 5 },
          ].map((bubble, i) => {
            const floatY = Math.sin((frame + bubble.delay) * bubble.speed) * 16;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  width: `${bubble.size}px`,
                  height: `${bubble.size}px`,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #ffffff 0%, #ff884d 50%, #cc3300 100%)',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25), inset -5px -5px 15px rgba(0, 0, 0, 0.2)',
                  top: bubble.top,
                  left: bubble.left,
                  right: bubble.right,
                  bottom: bubble.bottom,
                  transform: `translateY(${floatY}px)`,
                  zIndex: 1,
                  opacity: 0.85,
                }}
              />
            );
          })}

          {/* Tag de Topo */}
          <div
            style={{
              padding: '10px 24px',
              borderRadius: '25px',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              color: '#ffffff',
              fontSize: '1.25rem',
              fontWeight: 800,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '32px',
              zIndex: 10,
              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
            }}
          >
            // REAL-TIME COMMERCE OS
          </div>

          {/* O Cartão Mestre Tally */}
          <div style={{ zIndex: 10, width: '100%', display: 'flex', justifyContent: 'center' }}>
            <TallyMetricCard
              title="Your dashboard"
              amount="$1,284.38"
              trend="+24.6%"
              accentColor="#ff5500"
            />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* CENA 2: TAB STORM 3D PERSPECTIVE & BRUTALIST COUNTER (4s a 7.5s | Frames 240 a 450 @ 60fps) */}
      <Sequence from={240} durationInFrames={210} name="14 Tabs Storm">
        <AbsoluteFill
          style={{
            backgroundColor: '#0a0d14',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '90px 50px',
            position: 'relative',
            perspective: '1200px',
          }}
        >
          {/* Abas de Navegador 3D em Perspectiva Voadora */}
          {[
            { title: 'Shopify // Orders (124)', x: -280, y: -220, rot: -14, delay: 0 },
            { title: 'Meta Ads Manager (3 active)', x: 260, y: -160, rot: 12, delay: 6 },
            { title: 'Q4 Forecast.xlsx', x: -240, y: 180, rot: -8, delay: 12 },
            { title: 'Klaviyo // Abandoned Cart', x: 240, y: 220, rot: 15, delay: 18 },
          ].map((tab, i) => {
            const tabFrame = Math.max(0, (frame - 240) - tab.delay);
            const tabSpr = spring({
              frame: tabFrame,
              fps,
              config: { damping: 14, stiffness: 120 },
            });

            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  padding: '16px 26px',
                  borderRadius: '16px',
                  backgroundColor: 'rgba(30, 41, 59, 0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
                  color: '#94a3b8',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  transform: `translate(${tab.x * tabSpr}px, ${tab.y * tabSpr}px) rotate(${tab.rot}deg) scale(${tabSpr})`,
                  opacity: tabSpr,
                  zIndex: 2,
                  backdropFilter: 'blur(16px)',
                }}
              >
                {tab.title}
              </div>
            );
          })}

          {/* Título Central Monumental: 14 TABS */}
          <div style={{ zIndex: 10, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div
              style={{
                fontSize: '8.8rem',
                fontWeight: 900,
                color: '#ffffff',
                letterSpacing: '-0.05em',
                lineHeight: 0.95,
                textShadow: '0 0 60px rgba(255, 85, 0, 0.6)',
                fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
              }}
            >
              <span style={{ color: '#ff5500' }}>14</span> TABS
            </div>

            <p
              style={{
                fontSize: '1.8rem',
                fontWeight: 700,
                color: '#94a3b8',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginTop: '24px',
              }}
            >
              ESPURRADAS EM 4 MONITORES
            </p>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* CENA 3: CASCADING ADS CARDS & MAC NOTIFICATION (7.5s a 11.5s | Frames 450 a 690 @ 60fps) */}
      <Sequence from={450} durationInFrames={240} name="Cascading Cards & Alert">
        <AbsoluteFill
          style={{
            backgroundColor: '#f8fafc',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '110px 50px 90px 50px',
          }}
        >
          {/* Topo: Notificação Estilo macOS */}
          <div style={{ width: '100%', display: 'flex', justifyContent: 'center', zIndex: 20 }}>
            <MacNotificationBubble
              title="Fall Drop is losing money"
              actionText="Pause it?"
            />
          </div>

          {/* Centro: Cartões Cascata de Contas de Anúncio */}
          <div style={{ width: '100%', display: 'flex', justifyContent: 'center', zIndex: 15 }}>
            <CascadingCards />
          </div>

          {/* Rodapé: Pílula de Explicação */}
          <div
            style={{
              padding: '14px 32px',
              borderRadius: '30px',
              backgroundColor: '#0f172a',
              color: '#ffffff',
              fontSize: '1.35rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              zIndex: 20,
            }}
          >
            TODAS AS SUAS CONTAS NUM ÚNICO FEED
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* CENA 4: EDITORIAL TYPOGRAPHY & PROMPT TERMINAL CTA (11.5s a 15s | Frames 690 a 900 @ 60fps) */}
      <Sequence from={690} durationInFrames={210} name="Editorial Hero & CTA">
        <AbsoluteFill
          style={{
            backgroundColor: '#050711',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '100px 50px 80px 50px',
            gap: '36px',
            position: 'relative',
          }}
        >
          <RadialBackdrop variant="orange" />

          {/* Tipografia Editorial Dupla: Sans Bold + Serif Italic */}
          <EditorialHeroTypography
            sansText="Fewer tabs."
            serifText="More sleep."
            subText="Deixe a inteligência artificial orquestrar métricas, compras e alertas enquanto você foca na estratégia."
          />

          {/* Terminal Interativo & Fechamento */}
          <PromptTerminalCTA />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

