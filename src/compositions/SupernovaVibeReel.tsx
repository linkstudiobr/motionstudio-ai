import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import {
  Sparkles,
  Heart,
  Camera,
  Compass,
  Palette,
  Music,
  ShoppingBag,
  Layers,
  Send,
  MessageCircle,
  Lightbulb,
  CheckCircle2,
  FileText,
  MessageSquare,
  Flame,
} from 'lucide-react';

import { FigmaBoundingBox } from '../components/ui/FigmaBoundingBox';
import { TypographySlotMachine } from '../components/ui/TypographySlotMachine';
import { InteractiveDock } from '../components/ui/InteractiveDock';
import { CircularGalleryRing } from '../components/ui/CircularGalleryRing';
import { VoiceWaveformBar } from '../components/ui/VoiceWaveformBar';
import { ParticleDispersion } from '../components/ui/ParticleDispersion';
import { PuffyShapes3D } from '../components/three/PuffyShapes3D';
import { AudioController } from '../components/audio/AudioController';

// 60 FPS — 18 segundos = 1080 frames
export const SupernovaVibeReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Paleta vibrante e limpa inspirada no Supernova Studio
  const bgGradient = 'linear-gradient(180deg, #FFF5F7 0%, #FFFFFF 45%, #F0F4FF 100%)';

  // Micro-ícones para o grid em ondas da Cena 2
  const microIcons = [
    Heart, Compass, Camera, Palette, Music, ShoppingBag, 
    Layers, Send, Lightbulb, Flame, MessageCircle, CheckCircle2
  ];

  // Cards para o anel circular da Cena 3
  const ringCards = [
    { id: '1', title: 'Design Interior', color: 'linear-gradient(135deg, #FF6B8B, #FF8E53)', icon: <Palette size={32} color="#FFF" /> },
    { id: '2', title: 'Moda Urbana', color: 'linear-gradient(135deg, #6B73FF, #000DFF)', icon: <ShoppingBag size={32} color="#FFF" /> },
    { id: '3', title: 'Gastronomia', color: 'linear-gradient(135deg, #FFA751, #FFE259)', icon: <Flame size={32} color="#FFF" /> },
    { id: '4', title: 'Arquitetura', color: 'linear-gradient(135deg, #11998E, #38EF7D)', icon: <Layers size={32} color="#FFF" /> },
    { id: '5', title: 'Fotografia', color: 'linear-gradient(135deg, #FC5C7D, #6A82FB)', icon: <Camera size={32} color="#FFF" /> },
    { id: '6', title: 'Viagens & Praias', color: 'linear-gradient(135deg, #00C6FF, #0072FF)', icon: <Compass size={32} color="#FFF" /> },
    { id: '7', title: 'Música & Festivais', color: 'linear-gradient(135deg, #B92B27, #1565C0)', icon: <Music size={32} color="#FFF" /> },
    { id: '8', title: 'Inspiração Diária', color: 'linear-gradient(135deg, #8E2DE2, #4A00E0)', icon: <Sparkles size={32} color="#FFF" /> },
  ];

  // Palavras para a Slot Machine da Cena 6
  const slotWords = [
    'Explore', 'Imagine', 'Visualize', 'Inspire', 
    'Colecione', 'Crie', 'Guarde', 'Reinvente', 'Salve'
  ];

  return (
    <AbsoluteFill style={{ background: bgGradient, overflow: 'hidden' }}>
      {/* ============================================================ */}
      {/* CENA 1 (0s–3.5s | Frames 0–210): Hook & Smartphone com Floating Icons */}
      {/* ============================================================ */}
      <Sequence from={0} durationInFrames={210}>
        <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Névoa de fundo com gradiente radial */}
          <div
            style={{
              position: 'absolute',
              width: 800,
              height: 800,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255, 99, 132, 0.28) 0%, rgba(255, 255, 255, 0) 70%)',
              filter: 'blur(40px)',
            }}
          />

          {/* Título Superior */}
          <div
            style={{
              position: 'absolute',
              top: '14%',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '4.8rem',
              fontWeight: 900,
              color: '#E60023',
              letterSpacing: '-0.04em',
              textAlign: 'center',
            }}
          >
            Pinterest
          </div>

          {/* Smartphone Mockup */}
          {(() => {
            const phoneScale = spring({
              frame,
              fps,
              config: { damping: 14, stiffness: 100 },
            });
            return (
              <div
                style={{
                  width: 320,
                  height: 640,
                  backgroundColor: '#0F172A',
                  borderRadius: 48,
                  border: '8px solid #334155',
                  boxShadow: '0 32px 64px rgba(0,0,0,0.22), 0 0 0 1px rgba(255,255,255,0.2)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  paddingTop: 18,
                  transform: `scale(${phoneScale})`,
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Dynamic Island */}
                <div style={{ width: 90, height: 26, backgroundColor: '#000', borderRadius: 14 }} />

                {/* Conteúdo interno do Smartphone */}
                <div style={{ marginTop: 40, textAlign: 'center' }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '3.8rem', fontWeight: 700, color: '#FFF' }}>
                    09:41
                  </span>
                </div>
              </div>
            );
          })()}

          {/* Ícones de Glassmorphism Flutuantes ao Redor */}
          {[
            { icon: Camera, x: -280, y: -180, delay: 5, color: '#EC4899' },
            { icon: Heart, x: 260, y: -160, delay: 10, color: '#EF4444' },
            { icon: ShoppingBag, x: -290, y: 140, delay: 15, color: '#F59E0B' },
            { icon: Palette, x: 270, y: 160, delay: 20, color: '#8B5CF6' },
            { icon: Sparkles, x: -180, y: -340, delay: 25, color: '#3B82F6' },
            { icon: Compass, x: 210, y: -320, delay: 30, color: '#10B981' },
          ].map((item, i) => {
            const floatProgress = spring({
              frame: frame - item.delay,
              fps,
              config: { damping: 12, stiffness: 140 },
            });
            const bobY = Math.sin((frame / fps) * 2 + i) * 12;
            const bobX = Math.cos((frame / fps) * 1.5 + i) * 8;
            const IconComp = item.icon;

            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  transform: `translate(${item.x + bobX}px, ${item.y + bobY}px) scale(${floatProgress})`,
                  width: 72,
                  height: 72,
                  borderRadius: 22,
                  backgroundColor: 'rgba(255, 255, 255, 0.82)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1.5px solid rgba(255, 255, 255, 0.95)',
                  boxShadow: '0 16px 32px rgba(0,0,0,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <IconComp size={36} color={item.color} strokeWidth={2} />
              </div>
            );
          })}
        </AbsoluteFill>
      </Sequence>

      {/* ============================================================ */}
      {/* CENA 2 (3.5s–7s | Frames 210–420): Dilema & Ondas de Micro-Glyphs */}
      {/* ============================================================ */}
      <Sequence from={210} durationInFrames={210}>
        <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Ondas concêntricas de micro-ícones */}
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', opacity: 0.35 }}>
            {Array.from({ length: 64 }).map((_, i) => {
              const row = Math.floor(i / 8);
              const col = i % 8;
              const posX = 135 * col + 60;
              const posY = 135 * row + 60;
              const distFromCenter = Math.sqrt(Math.pow(posX - 540, 2) + Math.pow(posY - 960, 2));

              const waveFrame = (frame - 210) - distFromCenter * 0.08;
              const waveScale = spring({
                frame: waveFrame,
                fps,
                config: { damping: 10, stiffness: 180 },
              });

              const Icon = microIcons[i % microIcons.length];

              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: posX,
                    top: posY,
                    transform: `translate(-50%, -50%) scale(${Math.max(0, waveScale)})`,
                  }}
                >
                  <Icon size={24} color="#64748B" strokeWidth={1.5} />
                </div>
              );
            })}
          </div>

          {/* Texto de Impacto Narrativo */}
          <div style={{ textAlign: 'center', zIndex: 10, padding: '0 40px' }}>
            <h2
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '4.6rem',
                fontWeight: 800,
                color: '#0F172A',
                letterSpacing: '-0.03em',
                lineHeight: 1.15,
                margin: '0 0 24px 0',
              }}
            >
              Você só quer começar, né?
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '2.4rem',
                fontWeight: 600,
                color: '#64748B',
                margin: 0,
              }}
            >
              milhões de ideias...
            </p>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ============================================================ */}
      {/* CENA 3 (7s–11s | Frames 420–660): Anel Orbital 3D & Pergunta Central */}
      {/* ============================================================ */}
      <Sequence from={420} durationInFrames={240}>
        <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Pergunta Central Estática com Glow */}
          <div
            style={{
              position: 'absolute',
              zIndex: 30,
              textAlign: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(24px)',
              padding: '24px 44px',
              borderRadius: 36,
              boxShadow: '0 16px 40px rgba(0,0,0,0.1)',
            }}
          >
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '3.6rem',
                fontWeight: 800,
                color: '#E60023',
                letterSpacing: '-0.02em',
              }}
            >
              mas por onde?
            </span>
          </div>

          {/* Anel Orbital de Cards 3D com contração final */}
          {(() => {
            const collapse = interpolate(frame, [600, 650], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <CircularGalleryRing
                items={ringCards}
                radius={360}
                rotationSpeed={0.4}
                collapseProgress={collapse}
              />
            );
          })()}
        </AbsoluteFill>
      </Sequence>

      {/* ============================================================ */}
      {/* CENA 4 (11s–13.5s | Frames 660–810): macOS Dock & Cursor de Precisão */}
      {/* ============================================================ */}
      <Sequence from={660} durationInFrames={150}>
        <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center', marginBottom: 120 }}>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '2.2rem', fontWeight: 600, color: '#64748B' }}>
              abra sua inspiração
            </span>
          </div>

          <InteractiveDock
            items={[
              { id: 'notes', name: 'Notas', icon: FileText, bgGradient: 'linear-gradient(135deg, #F59E0B, #D97706)' },
              { id: 'chat', name: 'Discord', icon: MessageSquare, bgGradient: 'linear-gradient(135deg, #6366F1, #4F46E5)' },
              { id: 'pin', name: 'Pinterest', icon: Sparkles, bgGradient: 'linear-gradient(135deg, #EF4444, #B91C1C)' },
              { id: 'ae', name: 'Motion', icon: Layers, bgGradient: 'linear-gradient(135deg, #9333EA, #7E22CE)' },
              { id: 'msg', name: 'Mensagens', icon: MessageCircle, bgGradient: 'linear-gradient(135deg, #10B981, #059669)' },
            ]}
            cursorTargetId="pin"
            cursorStartFrame={665}
            clickFrame={730}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ============================================================ */}
      {/* CENA 5 (13.5s–16s | Frames 810–960): AI Search Pill & Voice Waveform */}
      {/* ============================================================ */}
      <Sequence from={810} durationInFrames={150}>
        <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32 }}>
            <VoiceWaveformBar
              promptText="Por onde eu começo com meus pins de design?"
              startFrame={815}
              typewriterDuration={50}
              width={760}
            />

            {/* Dots pulsantes de processamento IA */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.6rem', color: '#64748B', fontWeight: 600 }}>
                Juntando inspiração
              </span>
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: '#EC4899',
                    transform: `scale(${1 + Math.sin((frame * 0.2) + i) * 0.4})`,
                  }}
                />
              ))}
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ============================================================ */}
      {/* CENA 6 (16s–18s | Frames 960–1080): Figma Bounding Box + Slot Machine + Clímax 3D */}
      {/* ============================================================ */}
      <Sequence from={960} durationInFrames={120}>
        <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Se frame < 1020: Slot Machine com Bounding Box do Figma */}
          {frame < 1020 ? (
            <FigmaBoundingBox
              width={340}
              height={86}
              color="#007BE5"
              showCursor={frame >= 995}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <TypographySlotMachine
                  words={slotWords}
                  targetIndex={8} // 'Salve'
                  startFrame={960}
                  fontSize="3.8rem"
                />
                {frame >= 1005 && (
                  <span
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: '3.8rem',
                      fontWeight: 800,
                      color: '#111111',
                      marginLeft: 4,
                    }}
                  >
                    {' a'}
                  </span>
                )}
              </div>
            </FigmaBoundingBox>
          ) : (
            /* Se frame >= 1020: Explosão 3D "Salve a Vibe!" com Puffy Shapes & Particles */
            <>
              {/* Formas 3D Infladas com Three.js */}
              <PuffyShapes3D />

              {/* Dispersão de Partículas Balísticas */}
              <ParticleDispersion
                startFrame={1020}
                durationFrames={35}
                color="#E60023"
                secondaryColor="#FF4B72"
              />

              {/* Título de Alto Impacto com Tipografia Extrudada */}
              <div style={{ textAlign: 'center', zIndex: 40 }}>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: '4.2rem',
                    fontWeight: 700,
                    color: '#0F172A',
                    marginBottom: -16,
                  }}
                >
                  Salve a
                </div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: '8.4rem',
                    fontWeight: 900,
                    color: '#111111',
                    letterSpacing: '-0.05em',
                    textShadow: '3px 3px 0px #334155, 6px 12px 28px rgba(0,0,0,0.25)',
                    transform: 'rotate(-2deg)',
                  }}
                >
                  Vibe!
                </div>
              </div>
            </>
          )}
        </AbsoluteFill>
      </Sequence>

      {/* Áudio Trilha Sonora e Efeitos */}
      <AudioController
        volume={0.8}
        fadeInFrames={30}
        fadeOutFrames={60}
      />
    </AbsoluteFill>
  );
};

