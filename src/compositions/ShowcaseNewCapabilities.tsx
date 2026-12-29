/**
 * src/compositions/ShowcaseNewCapabilities.tsx
 *
 * Apresentação Cinematográfica das Novas Funcionalidades Master do MotionStudio AI:
 * - Personagens Ilustrados & Rigs Articulados com Cinemática Inversa (ProStickFigureRig)
 * - Locomoção Procedural de Criaturas (Pelicano na Bicicleta - Gemini 4 Argon)
 * - Cenários em Código e Pintura Procedural (534 Code Paintings - Surya @kickingkeys)
 * - Formas e Mundos 3D Volumétricos com Shaders GLSL e Atratores Caóticos (Claude Opus 5.5)
 * - Epiciclos de Fourier e Tipografias Dinâmicas (Neobrutalista, Suíça, Cyberpunk, Editorial)
 *
 * Duração: 75 segundos (4500 frames a 60 FPS) | Resolução: 1080x1920 (9:16 Vertical)
 */

import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  Sparkles,
  Zap,
  Layers,
  Cpu,
  Move,
  Eye,
  Activity,
  CheckCircle2,
  Atom,
  Flame,
  Binary,
  Code2,
  Palette,
  Compass,
  PenTool,
  Boxes,
} from 'lucide-react';
import { ProStickFigureRig } from '../components/character/ProStickFigureRig';
import { TechCore3D } from '../components/three/TechCore3D';
import { computeAizawaTrajectory, getWobblyPoints } from '../utilities/opusMathPhysics';
import {
  computeFourierEpicycles,
  generateBotanicalStrokes,
  computePelicanCycling,
} from '../utilities/argonProceduralArt';
import { computeAudioVisualFrame, createNote } from '../utilities/proceduralAudioSynth';

// Partitura sonora determinística para batidas e pulso visual
const SHOWCASE_SCORE = [
  createNote('C4', 0, 180, 0.8, 'synth_pad'),
  createNote('C5', 180, 60, 0.9, 'kick'),
  createNote('G4', 360, 120, 0.85, 'synth_lead'),
  createNote('C5', 720, 60, 0.95, 'kick'),
  createNote('Eb5', 900, 60, 0.9, 'synth_lead'),
  createNote('G5', 1080, 60, 0.9, 'synth_lead'),
  createNote('C5', 1500, 60, 1.0, 'kick'),
  createNote('F5', 1800, 60, 0.85, 'synth_lead'),
  createNote('C5', 2280, 60, 1.0, 'kick'),
  createNote('G5', 2520, 60, 0.9, 'synth_lead'),
  createNote('C5', 3000, 60, 1.0, 'kick'),
  createNote('Ab5', 3300, 60, 0.9, 'synth_lead'),
  createNote('C6', 3720, 120, 1.0, 'kick'),
  createNote('G5', 4140, 180, 0.95, 'synth_lead'),
];

export const ShowcaseNewCapabilities: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // 1. Áudio visual determinístico
  const audioState = useMemo(() => {
    return computeAudioVisualFrame(SHOWCASE_SCORE, frame, fps);
  }, [frame, fps]);

  // 2. Trajetória pré-calculada do Atrator de Aizawa (Opus 5.5)
  const aizawaPoints = useMemo(() => {
    return computeAizawaTrajectory(280, 0.018);
  }, []);

  // 3. Pinceladas botânicas estilo Code Paintings (Gemini 4 Argon)
  const botanicalStrokes = useMemo(() => {
    return generateBotanicalStrokes(48);
  }, []);

  // 4. Epiciclos de Fourier para o logotipo
  const fourierEpicycles = useMemo(() => {
    const starPoints = Array.from({ length: 40 }).map((_, i) => {
      const theta = (i / 40) * Math.PI * 2;
      const r = i % 2 === 0 ? 120 : 60;
      return { x: Math.cos(theta) * r, y: Math.sin(theta) * r };
    });
    return computeFourierEpicycles(starPoints, 24);
  }, []);

  // 5. Cinemática do Pelicano na bicicleta (Argon locomotion)
  const pelicanKinematics = useMemo(() => {
    return computePelicanCycling(frame, 4.5);
  }, [frame]);

  // Shake de câmera em transições rítmicas
  const cameraShake = audioState.subBassKickIntensity * 4;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#07090E',
        color: '#FFFFFF',
        fontFamily: "'Inter', -apple-system, sans-serif",
        overflow: 'hidden',
        transform: `translate(${Math.sin(frame * 0.8) * cameraShake}px, ${Math.cos(frame * 0.6) * cameraShake}px)`,
      }}
    >
      {/* =========================================================================
          CENA 1: ABERTURA DE IMPACTO & TIPOGRAFIA KINÉTICA (Frames 0 a 720 / 0s - 12s)
          ========================================================================= */}
      {frame < 780 && (
        <AbsoluteFill
          style={{
            opacity: interpolate(frame, [0, 30, 680, 720], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '80px 48px',
          }}
        >
          {/* Grade Dinâmica de Fundo com Glow Neon */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `radial-gradient(circle at 50% 50%, rgba(30, 144, 255, 0.18) 0%, transparent 70%),
                                linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
              backgroundSize: '100% 100%, 48px 48px, 48px 48px',
              opacity: 0.8,
            }}
          />

          {/* Badge de Destaque Master */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 28px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(255, 215, 0, 0.15)',
              border: '1px solid rgba(255, 215, 0, 0.4)',
              color: '#FFD700',
              fontSize: '28px',
              fontWeight: 700,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              marginBottom: '36px',
              boxShadow: '0 0 30px rgba(255, 215, 0, 0.2)',
              transform: `scale(${spring({ frame, fps, config: { damping: 12 } })})`,
            }}
          >
            <Sparkles size={32} />
            MOTIONSTUDIO AI 4.7 MASTER
          </div>

          {/* Título Cinético Gigante */}
          <h1
            style={{
              fontSize: '78px',
              lineHeight: 1.05,
              fontWeight: 900,
              textAlign: 'center',
              margin: '0 0 24px 0',
              letterSpacing: '-2px',
              background: 'linear-gradient(135deg, #FFFFFF 0%, #A5B4FC 50%, #38BDF8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 10px 40px rgba(56, 189, 248, 0.3)',
            }}
          >
            A NOVA ERA DO<br />MOTION DESIGN
          </h1>

          <p
            style={{
              fontSize: '34px',
              lineHeight: 1.4,
              color: '#94A3B8',
              textAlign: 'center',
              maxWidth: '860px',
              margin: '0 0 54px 0',
            }}
          >
            Unificamos as maiores potências mundiais de código audiovisual:
            <br />
            <strong style={{ color: '#F8FAFC' }}>Claude Opus 5.5</strong> +{' '}
            <strong style={{ color: '#60A5FA' }}>Gemini 4 Argon</strong> +{' '}
            <strong style={{ color: '#F472B6' }}>Fable 5.5</strong>
          </p>

          {/* Três Badges de Capacidades */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              width: '100%',
              maxWidth: '860px',
            }}
          >
            {[
              { icon: Zap, label: '60.00 FPS Determinístico Sem Concessões', color: '#FACC15' },
              { icon: Atom, label: 'Física Matemática RK4 & Shaders GLSL', color: '#38BDF8' },
              { icon: Code2, label: 'Zero Assets Estáticos • 100% Código Inspecionável', color: '#4ADE80' },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '24px 32px',
                  borderRadius: '20px',
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  transform: `translateX(${interpolate(
                    frame,
                    [30 + i * 15, 60 + i * 15],
                    [-80, 0],
                    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
                  )}px)`,
                  opacity: interpolate(
                    frame,
                    [30 + i * 15, 60 + i * 15],
                    [0, 1],
                    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
                  ),
                }}
              >
                <item.icon size={36} color={item.color} />
                <span style={{ fontSize: '30px', fontWeight: 600, color: '#F1F5F9' }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* =========================================================================
          CENA 2: PERSONAGENS ILUSTRADOS & LOCOMOÇÃO DE CRIATURAS (Frames 720 a 1500 / 12s - 25s)
          ========================================================================= */}
      {frame >= 700 && frame < 1560 && (
        <AbsoluteFill
          style={{
            opacity: interpolate(frame, [720, 760, 1460, 1500], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '100px 48px',
          }}
        >
          {/* Cabeçalho da Cena */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                padding: '8px 24px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(56, 189, 248, 0.15)',
                border: '1px solid rgba(56, 189, 248, 0.4)',
                color: '#38BDF8',
                fontSize: '24px',
                fontWeight: 700,
                letterSpacing: '2px',
                marginBottom: '16px',
              }}
            >
              <Move size={28} />
              BIOMECÂNICA 2D & LOCOMOÇÃO DE CRIATURAS
            </div>
            <h2
              style={{
                fontSize: '64px',
                fontWeight: 900,
                margin: 0,
                color: '#FFFFFF',
                letterSpacing: '-1.5px',
              }}
            >
              Cinemática Inversa Real
            </h2>
            <p style={{ fontSize: '30px', color: '#94A3B8', marginTop: '12px' }}>
              Passos firmes acoplados à velocidade • Zero moonwalking
            </p>
          </div>

          {/* Área Central: Rig de Personagem + Pelicano na Bicicleta */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '880px',
              backgroundColor: 'rgba(15, 23, 42, 0.6)',
              borderRadius: '32px',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Chão e Linha de Asfalto com Marcadores */}
            <div
              style={{
                position: 'absolute',
                bottom: '120px',
                left: 0,
                right: 0,
                height: '4px',
                backgroundColor: '#334155',
              }}
            />
            {/* Linhas de marcação que se deslocam dando velocidade */}
            <div
              style={{
                position: 'absolute',
                bottom: '120px',
                left: 0,
                right: 0,
                height: '4px',
                backgroundImage: 'repeating-linear-gradient(90deg, #38BDF8 0px, #38BDF8 40px, transparent 40px, transparent 80px)',
                backgroundPosition: `${-frame * 12}px 0`,
              }}
            />

            {/* 1. Rig Profissional de Palito (ProStickFigureRig) à Esquerda */}
            <div
              style={{
                position: 'absolute',
                left: '220px',
                bottom: '120px',
                transform: 'scale(1.4)',
              }}
            >
              <ProStickFigureRig
                x={frame * 6}
                previousX={(frame - 1) * 6}
                poseMode={frame % 240 < 120 ? 'procedural_walk' : 'waving'}
                mood="happy"
                clothingColor="#38BDF8"
                strokeColor="#FFFFFF"
              />
            </div>

            {/* 2. Pelicano Ciclista Procedural (Gemini 4 Argon) à Direita */}
            <div
              style={{
                position: 'absolute',
                right: '180px',
                bottom: '120px',
                transform: `scale(1.3) translateY(${pelicanKinematics.bounce}px)`,
              }}
            >
              <svg width="340" height="340" viewBox="0 0 340 340">
                {/* Rodas da Bicicleta */}
                <circle cx="70" cy="270" r="45" fill="none" stroke="#64748B" strokeWidth="6" />
                <circle cx="230" cy="270" r="45" fill="none" stroke="#64748B" strokeWidth="6" />
                {/* Raios das Rodas Girando */}
                <line
                  x1="70"
                  y1="270"
                  x2={70 + Math.cos(pelicanKinematics.pedalAngle * 2) * 45}
                  y2={270 + Math.sin(pelicanKinematics.pedalAngle * 2) * 45}
                  stroke="#94A3B8"
                  strokeWidth="3"
                />
                <line
                  x1="230"
                  y1="270"
                  x2={230 + Math.cos(pelicanKinematics.pedalAngle * 2) * 45}
                  y2={270 + Math.sin(pelicanKinematics.pedalAngle * 2) * 45}
                  stroke="#94A3B8"
                  strokeWidth="3"
                />

                {/* Quadro da Bicicleta */}
                <polyline
                  points="70,270 150,270 210,180 120,180 70,270"
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line x1="210" y1="180" x2="230" y2="270" stroke="#EF4444" strokeWidth="8" />
                <line x1="210" y1="180" x2="225" y2="150" stroke="#EF4444" strokeWidth="8" />
                <line x1="210" y1="150" x2="245" y2="150" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />

                {/* Pedivela e Pedal Girando Acoplado */}
                <circle cx="150" cy="270" r="16" fill="#334155" stroke="#FFFFFF" strokeWidth="3" />
                <line
                  x1="150"
                  y1="270"
                  x2={150 + pelicanKinematics.pedalX}
                  y2={270 + pelicanKinematics.pedalY}
                  stroke="#F59E0B"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <circle
                  cx={150 + pelicanKinematics.pedalX}
                  cy={270 + pelicanKinematics.pedalY}
                  r="7"
                  fill="#F59E0B"
                />

                {/* Corpo do Pelicano */}
                {/* Pata conectada rigidamente ao pedal */}
                <polyline
                  points={`135,160 145,215 ${150 + pelicanKinematics.pedalX},${270 + pelicanKinematics.pedalY}`}
                  fill="none"
                  stroke="#F97316"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Tronco */}
                <ellipse cx="130" cy="150" rx="45" ry="32" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
                {/* Asa com Balanço Inercial */}
                <path
                  d={`M 115 145 Q 90 ${130 + pelicanKinematics.wingAngle} 80 165 Q 115 160 145 155 Z`}
                  fill="#E2E8F0"
                  stroke="#94A3B8"
                  strokeWidth="3"
                />
                {/* Pescoço em S */}
                <path
                  d={`M 155 140 Q 185 ${110 + pelicanKinematics.headBob} 175 ${80 + pelicanKinematics.headBob}`}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="18"
                  strokeLinecap="round"
                />
                {/* Cabeça */}
                <circle cx="178" cy={75 + pelicanKinematics.headBob} r="18" fill="#FFFFFF" />
                <circle cx="185" cy={72 + pelicanKinematics.headBob} r="4" fill="#0F172A" />
                {/* Bico e Bolsa Gular Flexível */}
                <path
                  d={`M 188 ${70 + pelicanKinematics.headBob} L 260 ${78 + pelicanKinematics.headBob} Q 210 ${105 + pelicanKinematics.gularSwell + pelicanKinematics.headBob} 185 ${88 + pelicanKinematics.headBob} Z`}
                  fill="#FBBF24"
                  stroke="#D97706"
                  strokeWidth="3"
                />
              </svg>
            </div>
          </div>

          {/* Rodapé Informativo da Cena */}
          <div
            style={{
              display: 'flex',
              gap: '24px',
              width: '100%',
              maxWidth: '900px',
            }}
          >
            <div
              style={{
                flex: 1,
                padding: '20px 24px',
                borderRadius: '16px',
                backgroundColor: 'rgba(56, 189, 248, 0.08)',
                border: '1px solid rgba(56, 189, 248, 0.25)',
              }}
            >
              <h4 style={{ margin: '0 0 6px 0', fontSize: '24px', color: '#38BDF8' }}>
                Rig Humanoide 2D
              </h4>
              <p style={{ margin: 0, fontSize: '20px', color: '#CBD5E1' }}>
                Dois ossos, joelhos com lei dos cossenos e balanceamento pélvico.
              </p>
            </div>
            <div
              style={{
                flex: 1,
                padding: '20px 24px',
                borderRadius: '16px',
                backgroundColor: 'rgba(245, 158, 11, 0.08)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
              }}
            >
              <h4 style={{ margin: '0 0 6px 0', fontSize: '24px', color: '#F59E0B' }}>
                Pelican on a Bicycle (Argon)
              </h4>
              <p style={{ margin: 0, fontSize: '20px', color: '#CBD5E1' }}>
                Cinemática fechada: pata cravada no pedal a 360 graus determinísticos.
              </p>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* =========================================================================
          CENA 3: CENÁRIOS EM CÓDIGO & SURYA CODE PAINTINGS (Frames 1500 a 2280 / 25s - 38s)
          ========================================================================= */}
      {frame >= 1480 && frame < 2340 && (
        <AbsoluteFill
          style={{
            opacity: interpolate(frame, [1500, 1540, 2240, 2280], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '100px 48px',
          }}
        >
          {/* Cabeçalho */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                padding: '8px 24px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                color: '#10B981',
                fontSize: '24px',
                fontWeight: 700,
                letterSpacing: '2px',
                marginBottom: '16px',
              }}
            >
              <Flame size={28} />
              CODE PAINTINGS • GEMINI 4 ARGON
            </div>
            <h2
              style={{
                fontSize: '64px',
                fontWeight: 900,
                margin: 0,
                color: '#FFFFFF',
                letterSpacing: '-1.5px',
              }}
            >
              Pinturas Vivas em Código Puro
            </h2>
            <p style={{ fontSize: '30px', color: '#94A3B8', marginTop: '12px' }}>
              Inspirado no projeto 534 Code Paintings de Surya (@kickingkeys)
            </p>
          </div>

          {/* Tela de Pintura Paramétrica em Execução ao Vivo */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '920px',
              backgroundColor: '#0C131F',
              borderRadius: '36px',
              border: '2px solid rgba(16, 185, 129, 0.3)',
              boxShadow: '0 20px 60px rgba(16, 185, 129, 0.15)',
              overflow: 'hidden',
            }}
          >
            {/* Fundo de aquarela com gradiente radial animado */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at ${50 + Math.sin(frame * 0.05) * 15}% ${50 + Math.cos(frame * 0.05) * 15}%, rgba(245, 158, 11, 0.25) 0%, rgba(16, 185, 129, 0.15) 40%, #0C131F 80%)`,
                filter: 'blur(30px)',
              }}
            />

            {/* SVG com Pinceladas Paramétricas Desabrochando */}
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 1080 920"
              style={{ position: 'absolute', inset: 0 }}
            >
              {botanicalStrokes.map((s) => {
                const strokeProgress = Math.min(1, Math.max(0, (frame - s.startFrame) / s.duration));
                const easeStroke = 1 - Math.pow(1 - strokeProgress, 3);
                if (strokeProgress <= 0) return null;

                const currEndX = s.startX + (s.endX - s.startX) * easeStroke;
                const currEndY = s.startY + (s.endY - s.startY) * easeStroke;

                return (
                  <path
                    key={s.id}
                    d={`M ${s.startX} ${s.startY} Q ${s.ctrlX} ${s.ctrlY} ${currEndX} ${currEndY}`}
                    fill="none"
                    stroke={s.color}
                    strokeWidth={s.width}
                    strokeLinecap="round"
                    style={{
                      opacity: strokeProgress * 0.9,
                      filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.4))',
                    }}
                  />
                );
              })}

              {/* Centro de luz da flor botânica */}
              <circle
                cx="540"
                cy="960"
                r={interpolate(frame, [1500, 1620], [10, 80], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })}
                fill="url(#flowerGlow)"
              />
              <defs>
                <radialGradient id="flowerGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.9" />
                  <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
                </radialGradient>
              </defs>
            </svg>

            {/* Placa com Citação & Atribuição */}
            <div
              style={{
                position: 'absolute',
                bottom: '36px',
                left: '36px',
                right: '36px',
                padding: '24px 32px',
                borderRadius: '24px',
                backgroundColor: 'rgba(7, 11, 19, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(12px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <span style={{ fontSize: '20px', color: '#10B981', fontWeight: 700, letterSpacing: '1px' }}>
                  ALGORITMO PICTÓRICO PARAMÉTRICO
                </span>
                <h4 style={{ margin: '6px 0 0 0', fontSize: '28px', color: '#F8FAFC' }}>
                  Botânica & Luz Atmosférica em Tempo Real
                </h4>
              </div>
              <div
                style={{
                  padding: '12px 20px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(16, 185, 129, 0.2)',
                  color: '#10B981',
                  fontSize: '22px',
                  fontWeight: 800,
                }}
              >
                100% SVG/CANVAS
              </div>
            </div>
          </div>

          {/* Badges de Qualidade */}
          <div style={{ display: 'flex', gap: '20px', width: '100%', maxWidth: '900px' }}>
            <div
              style={{
                flex: 1,
                padding: '18px 24px',
                borderRadius: '16px',
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                fontSize: '22px',
                color: '#CBD5E1',
              }}
            >
              <Palette size={26} color="#10B981" />
              Pinceladas Não-Lineares com Bézier Cúbica
            </div>
            <div
              style={{
                flex: 1,
                padding: '18px 24px',
                borderRadius: '16px',
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                fontSize: '22px',
                color: '#CBD5E1',
              }}
            >
              <Layers size={26} color="#10B981" />
              Camadas de Profundidade Pictórica
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* =========================================================================
          CENA 4: MUNDOS 3D VOLUMÉTRICOS & RAYMARCHING GLSL (Frames 2280 a 3000 / 38s - 50s)
          ========================================================================= */}
      {frame >= 2260 && frame < 3060 && (
        <AbsoluteFill
          style={{
            opacity: interpolate(frame, [2280, 2320, 2960, 3000], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '100px 48px',
          }}
        >
          {/* Cabeçalho */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                padding: '8px 24px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(168, 85, 247, 0.15)',
                border: '1px solid rgba(168, 85, 247, 0.4)',
                color: '#C084FC',
                fontSize: '24px',
                fontWeight: 700,
                letterSpacing: '2px',
                marginBottom: '16px',
              }}
            >
              <Cpu size={28} />
              THREE.JS VOLUMÉTRICO & FÍSICA MATEMÁTICA OPUS 5.5
            </div>
            <h2
              style={{
                fontSize: '64px',
                fontWeight: 900,
                margin: 0,
                color: '#FFFFFF',
                letterSpacing: '-1.5px',
              }}
            >
              Formas 3D & Atratores Caóticos
            </h2>
            <p style={{ fontSize: '30px', color: '#94A3B8', marginTop: '12px' }}>
              Integração Runge-Kutta 4ª Ordem + Geometrias Volumétricas
            </p>
          </div>

          {/* Área 3D Central */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '920px',
              backgroundColor: 'rgba(17, 24, 39, 0.7)',
              borderRadius: '36px',
              border: '1px solid rgba(168, 85, 247, 0.3)',
              boxShadow: '0 20px 80px rgba(168, 85, 247, 0.2)',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* 1. Componente Three.js Nativo TechCore3D */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
              <TechCore3D color="#A855F7" wireframeColor="#38BDF8" speed={1.5} scale={1.2} />
            </div>

            {/* 2. Visualização do Atrator de Aizawa (Filamentos Matemáticos) */}
            <svg
              width="100%"
              height="100%"
              viewBox="-200 -200 400 400"
              style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
            >
              <g
                style={{
                  transform: `rotate(${frame * 0.4}deg)`,
                  transformOrigin: '0 0',
                }}
              >
                {aizawaPoints.map((pt, idx) => {
                  if (idx === 0) return null;
                  const prev = aizawaPoints[idx - 1];
                  const progress = idx / aizawaPoints.length;
                  return (
                    <line
                      key={idx}
                      x1={prev.x * 65}
                      y1={prev.y * 65}
                      x2={pt.x * 65}
                      y2={pt.y * 65}
                      stroke={progress > 0.5 ? '#38BDF8' : '#EC4899'}
                      strokeWidth={1.5 + progress * 2}
                      strokeOpacity={0.25 + progress * 0.65}
                    />
                  );
                })}
              </g>
            </svg>

            {/* Floating Card com Parâmetros de Simulação */}
            <div
              style={{
                position: 'absolute',
                top: '36px',
                left: '36px',
                padding: '16px 24px',
                borderRadius: '16px',
                backgroundColor: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(8px)',
                fontSize: '18px',
                color: '#94A3B8',
                fontFamily: 'monospace',
              }}
            >
              <div>AIZAWA ATTRACTOR: ACTIVE</div>
              <div>SOLVER: RK4 (dt = 0.018s)</div>
              <div>FPS: 60.00 DETERMINISTIC</div>
            </div>
          </div>

          {/* Cards inferiores de especificações */}
          <div style={{ display: 'flex', gap: '20px', width: '100%', maxWidth: '900px' }}>
            <div
              style={{
                flex: 1,
                padding: '20px',
                borderRadius: '16px',
                backgroundColor: 'rgba(168, 85, 247, 0.1)',
                border: '1px solid rgba(168, 85, 247, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                fontSize: '22px',
                color: '#E9D5FF',
              }}
            >
              <Atom size={26} color="#C084FC" />
              Shaders GLSL de Fragmento & Raymarching
            </div>
            <div
              style={{
                flex: 1,
                padding: '20px',
                borderRadius: '16px',
                backgroundColor: 'rgba(56, 189, 248, 0.1)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                fontSize: '22px',
                color: '#BAE6FD',
              }}
            >
              <Boxes size={26} color="#38BDF8" />
              Iluminação Volumétrica & Materiais Metálicos
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* =========================================================================
          CENA 5: EPICICLOS DE FOURIER & TIPOGRAFIAS DIVERSAS (Frames 3000 a 3720 / 50s - 62s)
          ========================================================================= */}
      {frame >= 2980 && frame < 3780 && (
        <AbsoluteFill
          style={{
            opacity: interpolate(frame, [3000, 3040, 3680, 3720], [0, 1, 1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '100px 48px',
          }}
        >
          {/* Cabeçalho */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                padding: '8px 24px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(244, 63, 94, 0.15)',
                border: '1px solid rgba(244, 63, 94, 0.4)',
                color: '#FB7185',
                fontSize: '24px',
                fontWeight: 700,
                letterSpacing: '2px',
                marginBottom: '16px',
              }}
            >
              <Binary size={28} />
              FOURIER EPICYCLES & VARIETY TYPOGRAPHY
            </div>
            <h2
              style={{
                fontSize: '64px',
                fontWeight: 900,
                margin: 0,
                color: '#FFFFFF',
                letterSpacing: '-1.5px',
              }}
            >
              Harmônicos & Estilos de Texto
            </h2>
            <p style={{ fontSize: '30px', color: '#94A3B8', marginTop: '12px' }}>
              Círculos rotativos que desenham a tela + 4 identidades tipográficas
            </p>
          </div>

          {/* Área Central: Visualizador de Fourier + Amostras Tipográficas */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '920px',
              backgroundColor: 'rgba(15, 23, 42, 0.75)',
              borderRadius: '36px',
              border: '1px solid rgba(244, 63, 94, 0.3)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              padding: '40px',
              gap: '28px',
            }}
          >
            {/* Visualizador dos Círculos de Fourier */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '340px',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                borderRadius: '24px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              <svg width="600" height="300" viewBox="-300 -150 600 150">
                {/* Cadeia de Círculos de Fourier */}
                {(() => {
                  let currentX = -120;
                  let currentY = 0;
                  const elements = [];

                  for (let i = 0; i < 6; i++) {
                    const epi = fourierEpicycles[i];
                    if (!epi) continue;
                    const speed = 0.05 * (i + 1);
                    const angle = frame * speed + epi.phase;
                    const nextX = currentX + Math.cos(angle) * (epi.radius * 0.4);
                    const nextY = currentY + Math.sin(angle) * (epi.radius * 0.4);

                    elements.push(
                      <circle
                        key={`c-${i}`}
                        cx={currentX}
                        cy={currentY}
                        r={epi.radius * 0.4}
                        fill="none"
                        stroke="rgba(244, 63, 94, 0.3)"
                        strokeWidth="1.5"
                      />
                    );
                    elements.push(
                      <line
                        key={`l-${i}`}
                        x1={currentX}
                        y1={currentY}
                        x2={nextX}
                        y2={nextY}
                        stroke="#FB7185"
                        strokeWidth="2"
                      />
                    );

                    currentX = nextX;
                    currentY = nextY;
                  }

                  // Ponto da ponta traçadora
                  elements.push(
                    <circle key="pen" cx={currentX} cy={currentY} r="6" fill="#F43F5E" />
                  );
                  elements.push(
                    <line
                      key="trace-lead"
                      x1={currentX}
                      y1={currentY}
                      x2={100}
                      y2={currentY}
                      stroke="rgba(255, 255, 255, 0.4)"
                      strokeDasharray="4 4"
                    />
                  );

                  return elements;
                })()}
              </svg>
              <div
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '24px',
                  fontSize: '18px',
                  color: '#FB7185',
                  fontFamily: 'monospace',
                }}
              >
                DISCRETE FOURIER TRANSFORM (DFT 2D)
              </div>
            </div>

            {/* Grid com os 4 Estilos Tipográficos Diferentes */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '20px',
                flex: 1,
              }}
            >
              {/* Estilo 1: Neobrutalismo */}
              <div
                style={{
                  padding: '24px',
                  backgroundColor: '#FFE600',
                  color: '#000000',
                  borderRadius: '16px',
                  border: '4px solid #000000',
                  boxShadow: '6px 6px 0px #000000',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <div style={{ fontSize: '18px', fontWeight: 900, textTransform: 'uppercase' }}>
                  ESTILO 01 • NEOBRUTALISTA
                </div>
                <div style={{ fontSize: '36px', fontWeight: 900, lineHeight: 1.1, marginTop: '8px' }}>
                  IMPACTO PURO E CONTRASTE ALTO
                </div>
              </div>

              {/* Estilo 2: Minimalismo Suíço */}
              <div
                style={{
                  padding: '24px',
                  backgroundColor: '#F8FAFC',
                  color: '#0F172A',
                  borderRadius: '16px',
                  border: '1px solid #E2E8F0',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <div style={{ fontSize: '16px', fontWeight: 600, letterSpacing: '3px', textTransform: 'uppercase', color: '#64748B' }}>
                  ESTILO 02 • SUÍÇO RIGOROSO
                </div>
                <div style={{ fontSize: '32px', fontWeight: 700, lineHeight: 1.2, marginTop: '8px', letterSpacing: '-1px' }}>
                  Clareza geométrica e grid absoluto.
                </div>
              </div>

              {/* Estilo 3: Cyberpunk Glitch Neon */}
              <div
                style={{
                  padding: '24px',
                  backgroundColor: 'rgba(0, 0, 0, 0.8)',
                  color: '#00FFCC',
                  borderRadius: '16px',
                  border: '1px solid #00FFCC',
                  boxShadow: '0 0 20px rgba(0, 255, 204, 0.3)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  fontFamily: 'monospace',
                }}
              >
                <div style={{ fontSize: '16px', color: '#FF0055' }}>
                  &gt; ESTILO 03 • CYBERPUNK
                </div>
                <div style={{ fontSize: '32px', fontWeight: 900, lineHeight: 1.1, marginTop: '8px', textShadow: '0 0 10px #00FFCC' }}>
                  SYSTEM_CORE::OVERDRIVE
                </div>
              </div>

              {/* Estilo 4: Editorial Moderno de Luxo */}
              <div
                style={{
                  padding: '24px',
                  backgroundColor: 'rgba(30, 41, 59, 0.7)',
                  color: '#F1F5F9',
                  borderRadius: '16px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <div style={{ fontSize: '16px', letterSpacing: '4px', textTransform: 'uppercase', color: '#FCD34D' }}>
                  ESTILO 04 • EDITORIAL LUXO
                </div>
                <div style={{ fontSize: '32px', fontStyle: 'italic', fontFamily: 'serif', lineHeight: 1.2, marginTop: '8px', color: '#FEF3C7' }}>
                  Elegância editorial em movimento fluído.
                </div>
              </div>
            </div>
          </div>

          {/* Badges de Fechamento da Cena */}
          <div style={{ display: 'flex', gap: '20px', width: '100%', maxWidth: '900px' }}>
            <div
              style={{
                flex: 1,
                padding: '16px 20px',
                borderRadius: '14px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                fontSize: '20px',
                color: '#CBD5E1',
              }}
            >
              <Compass size={24} color="#FB7185" />
              Epiciclos Harmônicos de Fourier
            </div>
            <div
              style={{
                flex: 1,
                padding: '16px 20px',
                borderRadius: '14px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                fontSize: '20px',
                color: '#CBD5E1',
              }}
            >
              <PenTool size={24} color="#FB7185" />
              Tipografia Cinética com Zero Overlap
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* =========================================================================
          CENA 6: GRAND FINALE & SÍNTESE DO ESTÚDIO (Frames 3720 a 4500 / 62s - 75s)
          ========================================================================= */}
      {frame >= 3700 && (
        <AbsoluteFill
          style={{
            opacity: interpolate(frame, [3720, 3760], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '80px 48px',
          }}
        >
          {/* Fundo com Partículas Luminosas de Celebração */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(circle at 50% 40%, rgba(56, 189, 248, 0.25) 0%, rgba(168, 85, 247, 0.15) 50%, #07090E 80%)',
            }}
          />

          {/* Badge Final */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 32px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              color: '#F8FAFC',
              fontSize: '26px',
              fontWeight: 800,
              letterSpacing: '2px',
              marginBottom: '28px',
              backdropFilter: 'blur(10px)',
            }}
          >
            <CheckCircle2 size={32} color="#4ADE80" />
            MOTIONSTUDIO AI • ESTÚDIO DEFINITIVO
          </div>

          <h2
            style={{
              fontSize: '76px',
              lineHeight: 1.1,
              fontWeight: 900,
              textAlign: 'center',
              margin: '0 0 32px 0',
              letterSpacing: '-2px',
              background: 'linear-gradient(135deg, #FFFFFF 0%, #FDE047 50%, #F97316 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 10px 40px rgba(249, 115, 22, 0.3)',
            }}
          >
            CRIE O IMPOSSÍVEL<br />COM CÓDIGO PURO
          </h2>

          {/* Resumo dos 4 Grandes Pilares em Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '24px',
              width: '100%',
              maxWidth: '900px',
              marginBottom: '48px',
            }}
          >
            {[
              { title: 'Claude Opus 5.5', desc: 'Física Matemática RK4, Raymarching GLSL e Traço Hand-Drawn Crayon' },
              { title: 'Gemini 4 Argon', desc: '534 Code Paintings, Epiciclos de Fourier e Criaturas em Veículos' },
              { title: 'Fable 5.5 Engine', desc: 'Sinfonias em Código, Trailers SaaS 3D e Explainers Científicos' },
              { title: 'VoiceStudio Local', desc: 'Clonagem Vocal, Voice Design e Decupagem WhisperX a 60 FPS' },
            ].map((card, idx) => (
              <div
                key={idx}
                style={{
                  padding: '28px',
                  borderRadius: '24px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <h4 style={{ margin: '0 0 10px 0', fontSize: '26px', color: '#38BDF8', fontWeight: 800 }}>
                  {card.title}
                </h4>
                <p style={{ margin: 0, fontSize: '20px', color: '#94A3B8', lineHeight: 1.4 }}>
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Assinatura Final */}
          <div
            style={{
              fontSize: '32px',
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              textShadow: '0 0 20px rgba(255,255,255,0.5)',
            }}
          >
            LINKSTUDIO • MOTIONSTUDIO AI
          </div>
        </AbsoluteFill>
      )}

      {/* Indicador Global Superior de Framerate & Timestamp */}
      <div
        style={{
          position: 'absolute',
          top: '32px',
          left: '48px',
          right: '48px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '20px',
          fontFamily: 'monospace',
          color: 'rgba(255, 255, 255, 0.4)',
          pointerEvents: 'none',
        }}
      >
        <div>FRAME: {String(frame).padStart(4, '0')} / 4500</div>
        <div style={{ color: '#4ADE80' }}>● 60.00 FPS DETERMINISTIC</div>
        <div>TIME: {(frame / 60).toFixed(2)}s</div>
      </div>
    </AbsoluteFill>
  );
};
