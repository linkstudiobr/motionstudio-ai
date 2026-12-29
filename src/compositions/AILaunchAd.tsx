import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Audio,
  staticFile,
} from 'remotion';
import {
  Sparkles,
  Cpu,
  Zap,
  Terminal,
  Activity,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Layers,
  Code2,
} from 'lucide-react';
import {
  computeIsometricCardStyle,
  computeDeviceSnapPhysics,
  simulateCodeTyping,
} from '../utilities/fableLaunchTrailer';
import { computeAudioVisualFrame, createNote } from '../utilities/proceduralAudioSynth';

// Geração de notas musicais para reação das barras de frequência
const SCORE_NOTES = [
  createNote('C4', 0, 120, 0.7, 'synth_pad'),
  createNote('G4', 120, 120, 0.8, 'synth_pad'),
  createNote('C5', 240, 60, 0.9, 'kick'),
  createNote('Eb5', 300, 60, 0.85, 'synth_lead'),
  createNote('G5', 360, 60, 0.9, 'synth_lead'),
  createNote('C4', 420, 120, 0.7, 'bass'),
  createNote('F4', 540, 60, 0.95, 'kick'),
  createNote('Ab4', 600, 60, 0.85, 'synth_lead'),
  createNote('C5', 660, 60, 0.9, 'synth_lead'),
  createNote('G4', 720, 120, 0.8, 'synth_pad'),
  createNote('C5', 840, 90, 1.0, 'kick'),
  createNote('Eb5', 930, 60, 0.9, 'synth_lead'),
  createNote('G5', 990, 60, 0.95, 'synth_lead'),
  createNote('C6', 1050, 150, 1.0, 'kick'),
];

export const AILaunchAd: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Estado acústico determinístico a 60 FPS
  const audioState = useMemo(() => {
    return computeAudioVisualFrame(SCORE_NOTES, frame, fps);
  }, [frame, fps]);

  // Shake de câmera em impactos de snap
  const snap1 = computeDeviceSnapPhysics(frame, 360, 200); // 6.0s snap
  const snap2 = computeDeviceSnapPhysics(frame, 840, 240); // 14.0s snap
  const cameraShake = snap1.cameraShakePixels + snap2.cameraShakePixels + audioState.subBassKickIntensity * 3;

  // Zoom de câmera geral cinemático
  const cameraScale = interpolate(
    frame,
    [0, 240, 540, 840, 1050, 1200],
    [1.0, 1.05, 1.1, 1.02, 1.15, 1.08],
    { extrapolateRight: 'clamp' }
  );

  // Código animado para a janela de terminal
  const sampleCode = `import { AgentCore } from '@nexus/ai';

const agent = new AgentCore({
  model: 'nexus-7-ultra',
  fps: 60,
  mode: 'deterministic'
});

await agent.synthesizeVideo();
// [OK] 100% INFERENCE COMPLETE`;

  const codeTyping = simulateCodeTyping(sampleCode, frame, 560, 2.2);

  // Estilos de cards isométricos
  const mainCard3D = computeIsometricCardStyle(frame, 240, 36, 15, -12);
  const terminalCard3D = computeIsometricCardStyle(frame, 540, 30, 12, 10);
  const metricsCard3D = computeIsometricCardStyle(frame, 840, 30, 18, -14);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#06070B',
        overflow: 'hidden',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        color: '#FFFFFF',
      }}
    >
      {/* Trilha Sonora e Efeitos de Áudio */}
      <Audio src={staticFile('audio/ai_launch_sfx_20s.wav')} volume={0.95} />

      {/* Contêiner de Câmera Global com Shake e Zoom */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${cameraScale}) translate(${Math.sin(frame * 0.8) * cameraShake}px, ${Math.cos(frame * 0.7) * cameraShake}px)`,
          transformOrigin: 'center center',
          position: 'relative',
        }}
      >
        {/* Background Cósmico: Grid de Coordenadas e Gradiente Neon */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 35%, rgba(30, 58, 138, 0.35) 0%, rgba(6, 7, 11, 0.95) 75%)',
          }}
        />

        {/* Linhas de Grid Isométrico em Perspectiva */}
        <div
          style={{
            position: 'absolute',
            inset: -200,
            backgroundImage:
              'linear-gradient(rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.08) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            transform: 'perspective(600px) rotateX(45deg)',
            transformOrigin: 'center top',
            opacity: 0.6,
          }}
        />

        {/* Laser Scanner Vertical que cruza a tela no início */}
        {frame < 300 && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: `${interpolate(frame, [0, 240], [-50, 1950], { extrapolateRight: 'clamp' })}px`,
              height: '4px',
              background: 'linear-gradient(90deg, transparent, #38BDF8, #818CF8, transparent)',
              boxShadow: '0 0 25px #38BDF8, 0 0 50px #818CF8',
              opacity: interpolate(frame, [0, 40, 200, 240], [0, 1, 1, 0]),
            }}
          />
        )}

        {/* Partículas de Fundo Dinâmicas */}
        {Array.from({ length: 24 }).map((_, i) => {
          const pY = ((i * 85 + frame * 1.5) % 1920);
          const pX = (i * 47) % 1080;
          const pSize = 3 + (i % 4);
          const pOpacity = 0.2 + 0.3 * Math.sin(frame * 0.05 + i);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${pX}px`,
                top: `${pY}px`,
                width: `${pSize}px`,
                height: `${pSize}px`,
                borderRadius: '50%',
                backgroundColor: i % 2 === 0 ? '#38BDF8' : '#A855F7',
                opacity: pOpacity,
                boxShadow: `0 0 10px ${i % 2 === 0 ? '#38BDF8' : '#A855F7'}`,
              }}
            />
          );
        })}

        {/* ============================================================== */}
        {/* ATO 1: O GANCHO & AVISO DO SALTO TECNOLÓGICO (Frames 0 a 240)  */}
        {/* ============================================================== */}
        {frame >= 0 && frame < 270 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '60px',
              gap: '36px',
              opacity: interpolate(frame, [0, 25, 230, 260], [0, 1, 1, 0]),
              transform: `translateY(${interpolate(frame, [0, 30], [50, 0], { extrapolateRight: 'clamp' })}px)`,
            }}
          >
            {/* Badge de Topo */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '14px',
                padding: '12px 28px',
                borderRadius: '9999px',
                background: 'rgba(56, 189, 248, 0.12)',
                border: '1px solid rgba(56, 189, 248, 0.4)',
                boxShadow: '0 0 30px rgba(56, 189, 248, 0.25)',
              }}
            >
              <Sparkles size={32} color="#38BDF8" />
              <span
                style={{
                  fontSize: '28px',
                  fontWeight: 700,
                  letterSpacing: '3px',
                  color: '#38BDF8',
                  textTransform: 'uppercase',
                }}
              >
                Fable 5.5 Engine
              </span>
            </div>

            {/* Título de Alto Impacto */}
            <h1
              style={{
                fontSize: '76px',
                fontWeight: 900,
                lineHeight: 1.1,
                textAlign: 'center',
                margin: 0,
                background: 'linear-gradient(135deg, #FFFFFF 20%, #E0F2FE 55%, #38BDF8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 60px rgba(56, 189, 248, 0.3)',
                maxWidth: '920px',
              }}
            >
              O PRÓXIMO SALTO DA INTELIGÊNCIA ARTIFICIAL
            </h1>

            {/* Subtítulo */}
            <p
              style={{
                fontSize: '34px',
                fontWeight: 500,
                color: '#94A3B8',
                textAlign: 'center',
                margin: 0,
                maxWidth: '820px',
                lineHeight: 1.4,
              }}
            >
              Construa vídeos complexos, simulações 3D e código em tempo real a 60 FPS.
            </p>

            {/* Indicador de Status com Pulso */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                marginTop: '20px',
                padding: '14px 32px',
                borderRadius: '16px',
                background: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <div
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  backgroundColor: '#10B981',
                  boxShadow: '0 0 16px #10B981',
                }}
              />
              <span style={{ fontSize: '28px', color: '#E2E8F0', fontWeight: 600 }}>
                NEURAL CORE ONLINE
              </span>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* ATO 2: MOCKUP 3D ISOMÉTRICO & HARDWARE SNAPPING (240 a 560)   */}
        {/* ============================================================== */}
        {frame >= 230 && frame < 570 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '50px',
              gap: '40px',
              opacity: interpolate(frame, [230, 260, 530, 560], [0, 1, 1, 0]),
            }}
          >
            {/* Título de Transição */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '12px 28px',
                borderRadius: '12px',
                background: 'rgba(168, 85, 247, 0.15)',
                border: '1px solid rgba(168, 85, 247, 0.5)',
              }}
            >
              <Cpu size={32} color="#C084FC" />
              <span style={{ fontSize: '30px', fontWeight: 700, color: '#C084FC', letterSpacing: '2px' }}>
                INTERFACE MULTIDIMENSIONAL
              </span>
            </div>

            {/* Cartão 3D Isométrico Flutuante */}
            <div
              style={{
                width: '880px',
                height: '780px',
                borderRadius: '28px',
                background: 'rgba(15, 23, 42, 0.75)',
                backdropFilter: 'blur(30px)',
                border: '2px solid rgba(56, 189, 248, 0.4)',
                transform: mainCard3D.transform,
                boxShadow: mainCard3D.boxShadow,
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {/* Barra Superior estilo macOS */}
              <div
                style={{
                  height: '72px',
                  background: 'rgba(30, 41, 59, 0.85)',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 28px',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', gap: '12px' }}>
                  <div style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
                  <div style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                  <div style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                </div>
                <span style={{ fontSize: '28px', fontWeight: 600, color: '#94A3B8' }}>
                  nexus-dashboard.ai / studio
                </span>
                <Activity size={28} color="#38BDF8" />
              </div>

              {/* Corpo Interno do Mockup 3D */}
              <div
                style={{
                  flex: 1,
                  padding: '36px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '28px',
                  position: 'relative',
                }}
              >
                {/* Linha de Métricas Superiores */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                  <div
                    style={{
                      background: 'rgba(30, 41, 59, 0.6)',
                      border: '1px solid rgba(56, 189, 248, 0.3)',
                      borderRadius: '18px',
                      padding: '24px',
                    }}
                  >
                    <span style={{ fontSize: '28px', color: '#94A3B8', display: 'block' }}>Taxa de Quadros</span>
                    <strong style={{ fontSize: '48px', color: '#38BDF8', fontWeight: 800 }}>60.00 FPS</strong>
                  </div>
                  <div
                    style={{
                      background: 'rgba(30, 41, 59, 0.6)',
                      border: '1px solid rgba(168, 85, 247, 0.3)',
                      borderRadius: '18px',
                      padding: '24px',
                    }}
                  >
                    <span style={{ fontSize: '28px', color: '#94A3B8', display: 'block' }}>Latência de Síntese</span>
                    <strong style={{ fontSize: '48px', color: '#C084FC', fontWeight: 800 }}>0.016s</strong>
                  </div>
                </div>

                {/* Rede Neural com Nós e Conexões Vetoriais */}
                <div
                  style={{
                    flex: 1,
                    background: 'rgba(2, 6, 23, 0.7)',
                    borderRadius: '20px',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
                    <line x1="120" y1="180" x2="380" y2="120" stroke="#38BDF8" strokeWidth="3" opacity="0.6" />
                    <line x1="380" y1="120" x2="680" y2="190" stroke="#818CF8" strokeWidth="3" opacity="0.6" />
                    <line x1="120" y1="180" x2="380" y2="240" stroke="#A855F7" strokeWidth="3" opacity="0.6" />
                    <line x1="380" y1="240" x2="680" y2="190" stroke="#38BDF8" strokeWidth="3" opacity="0.6" />
                    
                    {/* Nós Neurais */}
                    <circle cx="120" cy="180" r="18" fill="#38BDF8" filter="drop-shadow(0 0 12px #38BDF8)" />
                    <circle cx="380" cy="120" r="22" fill="#818CF8" filter="drop-shadow(0 0 16px #818CF8)" />
                    <circle cx="380" cy="240" r="22" fill="#A855F7" filter="drop-shadow(0 0 16px #A855F7)" />
                    <circle cx="680" cy="190" r="26" fill="#10B981" filter="drop-shadow(0 0 20px #10B981)" />
                  </svg>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '24px',
                      fontSize: '30px',
                      color: '#E2E8F0',
                      fontWeight: 600,
                      background: 'rgba(15, 23, 42, 0.9)',
                      padding: '10px 24px',
                      borderRadius: '12px',
                      border: '1px solid rgba(56, 189, 248, 0.3)',
                    }}
                  >
                    Topologia Neural Totalmente Acoplada
                  </div>
                </div>

                {/* Módulo Inferior com Efeito de Snapping Físico */}
                <div
                  style={{
                    height: '110px',
                    borderRadius: '16px',
                    background: snap1.ledGlowScale > 0 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(30, 41, 59, 0.8)',
                    border: `2px solid ${snap1.ledGlowScale > 0 ? '#10B981' : 'rgba(56, 189, 248, 0.5)'}`,
                    boxShadow: snap1.ledGlowScale > 0 ? '0 0 40px rgba(16, 185, 129, 0.6)' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 32px',
                    transform: `translateY(${snap1.offsetPixels}px)`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <ShieldCheck size={40} color={snap1.ledGlowScale > 0 ? '#10B981' : '#38BDF8'} />
                    <span style={{ fontSize: '32px', fontWeight: 700, color: '#FFFFFF' }}>
                      {frame >= 360 ? 'MÓDULO DE FÍSICA ACOPLADO COM SUCESSO' : 'ACOPLANDO HARDWARE NEURAL...'}
                    </span>
                  </div>
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: snap1.ledGlowScale > 0 ? '#10B981' : '#F59E0B',
                      boxShadow: snap1.ledGlowScale > 0 ? '0 0 20px #10B981' : '0 0 10px #F59E0B',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* ATO 3: TERMINAL DE CÓDIGO CINÉTICO & SPECTROGRAMA (540 a 860)   */}
        {/* ============================================================== */}
        {frame >= 530 && frame < 860 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '50px',
              gap: '36px',
              opacity: interpolate(frame, [530, 560, 830, 860], [0, 1, 1, 0]),
            }}
          >
            {/* Header de Ativação do Terminal */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '12px 28px',
                borderRadius: '12px',
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(16, 185, 129, 0.5)',
              }}
            >
              <Terminal size={32} color="#10B981" />
              <span style={{ fontSize: '30px', fontWeight: 700, color: '#10B981', letterSpacing: '2px' }}>
                DIGITAÇÃO EM TEMPO REAL
              </span>
            </div>

            {/* Janela de Terminal de Código com Perspectiva 3D */}
            <div
              style={{
                width: '900px',
                height: '620px',
                borderRadius: '24px',
                background: 'rgba(3, 7, 18, 0.92)',
                border: '2px solid rgba(16, 185, 129, 0.4)',
                transform: terminalCard3D.transform,
                boxShadow: '0 30px 80px rgba(0, 0, 0, 0.8), 0 0 40px rgba(16, 185, 129, 0.2)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              {/* Header do Terminal */}
              <div
                style={{
                  height: '64px',
                  background: 'rgba(15, 23, 42, 0.9)',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 24px',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', gap: '10px' }}>
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                  <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                </div>
                <span style={{ fontSize: '28px', color: '#64748B', fontFamily: 'monospace' }}>
                  bash — nexus-agent-v5.ts
                </span>
                <Code2 size={28} color="#10B981" />
              </div>

              {/* Corpo de Código */}
              <div
                style={{
                  flex: 1,
                  padding: '36px',
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  fontSize: '30px',
                  lineHeight: 1.5,
                  color: '#38BDF8',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {codeTyping.visibleText}
                {codeTyping.cursorVisible && (
                  <span style={{ backgroundColor: '#10B981', color: '#000', padding: '0 4px', marginLeft: '4px' }}>
                    _
                  </span>
                )}
              </div>
            </div>

            {/* Espectrograma de Frequências Sonoras Reativo (Fable Style) */}
            <div
              style={{
                width: '900px',
                height: '180px',
                borderRadius: '20px',
                background: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                padding: '24px 32px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '28px', color: '#94A3B8', fontWeight: 600 }}>
                  ESPECTROGRAMA DE ÁUDIO HARMONIZADO
                </span>
                <span style={{ fontSize: '28px', color: '#38BDF8', fontWeight: 700 }}>128 BPM</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  gap: '16px',
                  height: '80px',
                }}
              >
                {audioState.frequencyBands.map((band, idx) => {
                  const h = Math.max(12, Math.round(band * 75 + Math.sin(frame * 0.2 + idx) * 10));
                  return (
                    <div
                      key={idx}
                      style={{
                        flex: 1,
                        height: `${h}px`,
                        borderRadius: '6px',
                        background:
                          idx < 4
                            ? 'linear-gradient(180deg, #F43F5E, #FB7185)'
                            : idx < 10
                            ? 'linear-gradient(180deg, #38BDF8, #818CF8)'
                            : 'linear-gradient(180deg, #10B981, #34D399)',
                        boxShadow: `0 0 12px ${idx < 4 ? '#F43F5E' : '#38BDF8'}`,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* ATO 4: ECOSSISTEMA MULTI-CARD EM PARALLAX 3D (840 a 1060)      */}
        {/* ============================================================== */}
        {frame >= 830 && frame < 1070 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '60px',
              gap: '40px',
              opacity: interpolate(frame, [830, 860, 1040, 1070], [0, 1, 1, 0]),
            }}
          >
            <h2
              style={{
                fontSize: '68px',
                fontWeight: 900,
                textAlign: 'center',
                margin: 0,
                background: 'linear-gradient(135deg, #FFFFFF 30%, #38BDF8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 1.15,
                maxWidth: '960px',
              }}
            >
              CRIE. ANIME. EXECUTE EM CÓDIGO.
            </h2>

            {/* Três Cards Flutuantes em Profundidade Parallax */}
            <div
              style={{
                position: 'relative',
                width: '900px',
                height: '750px',
                perspective: '1200px',
              }}
            >
              {/* Card 1: Esquerda Superior */}
              <div
                style={{
                  position: 'absolute',
                  top: '40px',
                  left: '20px',
                  width: '420px',
                  padding: '36px',
                  borderRadius: '24px',
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '2px solid rgba(56, 189, 248, 0.5)',
                  transform: 'rotateX(14deg) rotateY(-8deg) translateZ(60px)',
                  boxShadow: '0 20px 50px rgba(0,0,0,0.7)',
                }}
              >
                <Zap size={44} color="#38BDF8" />
                <h3 style={{ fontSize: '38px', margin: '18px 0 8px 0', color: '#FFFFFF' }}>10x Mais Rápido</h3>
                <p style={{ fontSize: '28px', color: '#94A3B8', margin: 0, lineHeight: 1.3 }}>
                  Renderização paralela por GPU com Chromium acelerado.
                </p>
              </div>

              {/* Card 2: Direita Central */}
              <div
                style={{
                  position: 'absolute',
                  top: '220px',
                  right: '20px',
                  width: '440px',
                  padding: '36px',
                  borderRadius: '24px',
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '2px solid rgba(168, 85, 247, 0.5)',
                  transform: 'rotateX(12deg) rotateY(10deg) translateZ(120px)',
                  boxShadow: '0 25px 60px rgba(0,0,0,0.7)',
                }}
              >
                <Layers size={44} color="#C084FC" />
                <h3 style={{ fontSize: '38px', margin: '18px 0 8px 0', color: '#FFFFFF' }}>Física Real</h3>
                <p style={{ fontSize: '28px', color: '#94A3B8', margin: 0, lineHeight: 1.3 }}>
                  Cinemática inversa determinística e acoplamento por frame.
                </p>
              </div>

              {/* Card 3: Base Inferior */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '60px',
                  left: '120px',
                  width: '660px',
                  padding: '32px 40px',
                  borderRadius: '24px',
                  background: 'rgba(15, 23, 42, 0.9)',
                  border: '2px solid rgba(16, 185, 129, 0.6)',
                  transform: 'rotateX(8deg) rotateY(-2deg) translateZ(180px)',
                  boxShadow: '0 30px 70px rgba(0,0,0,0.8), 0 0 35px rgba(16, 185, 129, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '24px',
                }}
              >
                <CheckCircle2 size={48} color="#10B981" />
                <div>
                  <h3 style={{ fontSize: '34px', margin: '0 0 6px 0', color: '#FFFFFF' }}>Código Inspecionável</h3>
                  <p style={{ fontSize: '28px', color: '#94A3B8', margin: 0 }}>
                    100% aberto em TypeScript, Canvas e Three.js.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* ATO 5: GRAND FINALE & CTA GLORIOSO (1050 a 1200)               */}
        {/* ============================================================== */}
        {frame >= 1040 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '60px',
              gap: '40px',
              opacity: interpolate(frame, [1040, 1070], [0, 1], { extrapolateRight: 'clamp' }),
            }}
          >
            {/* Logotipo Central com Halo Neon Giratório */}
            <div
              style={{
                position: 'relative',
                width: '180px',
                height: '180px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Anel Externo Giratório */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  border: '4px dashed rgba(56, 189, 248, 0.6)',
                  transform: `rotate(${frame * 1.5}deg)`,
                  boxShadow: '0 0 50px rgba(56, 189, 248, 0.4)',
                }}
              />
              {/* Núcleo Central */}
              <div
                style={{
                  width: '130px',
                  height: '130px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #38BDF8, #818CF8, #A855F7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 60px rgba(129, 140, 248, 0.8)',
                }}
              >
                <Cpu size={72} color="#FFFFFF" />
              </div>
            </div>

            {/* Título Principal de Fechamento */}
            <h1
              style={{
                fontSize: '84px',
                fontWeight: 900,
                letterSpacing: '4px',
                textAlign: 'center',
                margin: 0,
                background: 'linear-gradient(135deg, #FFFFFF 40%, #38BDF8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 80px rgba(56, 189, 248, 0.5)',
              }}
            >
              NEXUS AI 5.5
            </h1>

            {/* Subtítulo de Autoridade */}
            <p
              style={{
                fontSize: '36px',
                fontWeight: 500,
                color: '#CBD5E1',
                textAlign: 'center',
                margin: 0,
                maxWidth: '860px',
                lineHeight: 1.35,
              }}
            >
              A Nova Geração da Produção Audiovisual Programática.
            </p>

            {/* Botão de Chamada para Ação (CTA) com Pulso */}
            <div
              style={{
                marginTop: '30px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '20px',
                padding: '24px 60px',
                borderRadius: '9999px',
                background: 'linear-gradient(90deg, #2563EB, #7C3AED)',
                border: '2px solid rgba(255, 255, 255, 0.4)',
                boxShadow: '0 0 60px rgba(37, 99, 235, 0.7), 0 20px 40px rgba(0, 0, 0, 0.6)',
                transform: `scale(${1.0 + 0.04 * Math.sin(frame * 0.15)})`,
              }}
            >
              <span
                style={{
                  fontSize: '36px',
                  fontWeight: 800,
                  letterSpacing: '2px',
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                }}
              >
                COMECE AGORA • NEXUS-AI.DEV
              </span>
              <ArrowRight size={40} color="#FFFFFF" />
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
