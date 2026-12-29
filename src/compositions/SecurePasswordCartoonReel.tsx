/**
 * SecurePasswordCartoonReel.tsx — Animação Master Cartoon: A Importância de Senhas Seguras
 * MotionStudio AI — Módulo de Composição Remotion a 60 FPS
 *
 * 100% animado em estilo cartoon 2D/3D (sem imagens reais, sem fotografias, sem emojis Unicode).
 * Resolução: 1080 x 1920 (9:16 Vertical) | Taxa: 60.00 FPS OBRIGATÓRIO | Duração: 45s (2700 frames).
 */

import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';
import {
  ShieldAlert,
  ShieldCheck,
  Lock,
  Unlock,
  AlertTriangle,
  KeyRound,
  Ban,
  Vault,
  Sparkles,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

import { CartoonUser } from '../components/cartoon/CartoonCharacters';
import { CartoonHacker } from '../components/cartoon/CartoonCharacters';
import { CartoonDeskComputer } from '../components/cartoon/CartoonDeskComputer';
import { CartoonHackerDen } from '../components/cartoon/CartoonHackerDen';
import { CartoonShield3D } from '../components/cartoon/CartoonShield3D';
import { CartoonLock3D } from '../components/cartoon/CartoonLock3D';
import { CartoonSecurityTips } from '../components/cartoon/CartoonSecurityTips';
import { CartoonTechRoom } from '../components/cartoon/CartoonTechRoom';

// =========================================================================
// MATRIZ TEMPORAL — 45 SEGUNDOS EXATOS (2.700 FRAMES A 60 FPS)
// =========================================================================
export const TIMELINE = {
  CENA_1_SENHA_FRACA:     { start: 0,    end: 580  }, // 0.0s  – 9.66s:  Quarto cartoon, zoom no monitor, digitação 123456, alerta vermelho
  CENA_2_HACKER_DESCOBRE: { start: 580,  end: 940  }, // 9.66s – 15.66s: Covil neon, hacker digita veloz, SENHA DESCOBERTA, susto do usuário
  CENA_3_SENHA_FORTE:     { start: 940,  end: 1400 }, // 15.66s– 23.33s: Usuário digita Vento!83_Lua#R7p, barra verde, escudo 3D elástico
  CENA_4_HACKER_FALHA:    { start: 1400, end: 1810 }, // 23.33s– 30.16s: Hacker tenta quebrar nova senha, trava, relógio gira, escudo deflete
  CENA_5_DICAS_SEGURANCA: { start: 1810, end: 2230 }, // 30.16s– 37.16s: Usuário confiante, 5 cartões flutuantes com dicas essenciais
  CENA_6_FINAL_PROTECAO:  { start: 2230, end: 2700 }, // 37.16s– 45.00s: Laptop fecha, cadeado mestre fecha com impacto, mensagem final
};

export const SecurePasswordCartoonReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // =========================================================================
  // INTERPOLAÇÕES GLOBAIS DE CÂMERA E TRANSIÇÃO
  // =========================================================================

  // Câmera Zoom na Cena 1 (aproximação suave em direção ao monitor)
  const cena1CameraZoom = interpolate(frame, [0, 180], [1.0, 1.22], {
    extrapolateRight: 'clamp',
  });
  const cena1CameraPanY = interpolate(frame, [0, 180], [0, 80], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#050711', overflow: 'hidden' }}>
      {/* ========================================================================= */}
      {/* ÁUDIO MASTER: MÚSICA DE FUNDO + SFX MASTER PROCEDURAL + VOZ NEURAL PT-BR */}
      {/* ========================================================================= */}

      {/* 1. Trilha Sonora Eletrônica Leve e Tecnológica */}
      <Audio src={staticFile('audio/energetic_track_60s.mp3')} volume={0.16} />

      {/* 2. Efeitos Sonoros Cartoon Master (45s Sincronizados com Teclas, Boings, Slams e Sinos) */}
      <Audio src={staticFile('audio/senha_sfx_master_45s.wav')} volume={0.88} />

      {/* 3. Narração Neural em Português Brasileiro (pt-BR-AntonioNeural) Sincronizada */}
      {/* Cena 1 */}
      <Sequence from={20} durationInFrames={TIMELINE.CENA_1_SENHA_FRACA.end - 20}>
        <Audio src={staticFile('audio/senha_narration_cena1.mp3')} volume={1.0} />
      </Sequence>

      {/* Cena 2 */}
      <Sequence from={TIMELINE.CENA_2_HACKER_DESCOBRE.start + 15} durationInFrames={360}>
        <Audio src={staticFile('audio/senha_narration_cena2.mp3')} volume={1.0} />
      </Sequence>

      {/* Cena 3 */}
      <Sequence from={TIMELINE.CENA_3_SENHA_FORTE.start + 20} durationInFrames={440}>
        <Audio src={staticFile('audio/senha_narration_cena3.mp3')} volume={1.0} />
      </Sequence>

      {/* Cena 4 */}
      <Sequence from={TIMELINE.CENA_4_HACKER_FALHA.start + 20} durationInFrames={390}>
        <Audio src={staticFile('audio/senha_narration_cena4.mp3')} volume={1.0} />
      </Sequence>

      {/* Cena 5 */}
      <Sequence from={TIMELINE.CENA_5_DICAS_SEGURANCA.start + 15} durationInFrames={400}>
        <Audio src={staticFile('audio/senha_narration_cena5.mp3')} volume={1.0} />
      </Sequence>

      {/* Cena 6 */}
      <Sequence from={TIMELINE.CENA_6_FINAL_PROTECAO.start + 15} durationInFrames={440}>
        <Audio src={staticFile('audio/senha_narration_cena6.mp3')} volume={1.0} />
      </Sequence>

      {/* ========================================================================= */}
      {/* CENA 1: O COMPUTADOR E A SENHA FRACA (Frames 0 a 580)                     */}
      {/* ========================================================================= */}
      {frame < TIMELINE.CENA_1_SENHA_FRACA.end && (
        <AbsoluteFill>
          {/* Cenário do Quarto Tecnológico Cartoon */}
          <CartoonTechRoom frame={frame} />

          {/* Contêiner da Câmera com Zoom In suave */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              transform: `scale(${cena1CameraZoom}) translateY(${cena1CameraPanY}px)`,
              transformOrigin: '50% 60%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Personagem Usuário Cartoon sentado atrás da mesa */}
            <div
              style={{
                position: 'absolute',
                top: 560,
                left: 380,
                zIndex: 3,
              }}
            >
              <CartoonUser
                frame={frame}
                mood={frame > 380 ? 'shocked' : 'typing_calm'}
                isTyping={frame >= 100 && frame < 240}
                scale={1.35}
              />
            </div>

            {/* Computador Cartoon com Monitor e Teclado */}
            <div
              style={{
                position: 'absolute',
                top: 760,
                zIndex: 8,
              }}
            >
              <CartoonDeskComputer
                frame={frame}
                mode="weak_login"
                scale={1.22}
              />
            </div>
          </div>

          {/* ========================================================================= */}
          {/* CAMADA DE TEXTO E ALERTA SEGURO — CENA 1 */}
          {/* ========================================================================= */}
          {/* Título Principal no Topo (Safe Margin: Top 130px) */}
          <div
            style={{
              position: 'absolute',
              top: 130,
              left: 50,
              right: 50,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
              zIndex: 25,
            }}
          >
            {/* Badge de Contexto */}
            <div
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                border: '2px solid #EF4444',
                borderRadius: 20,
                padding: '6px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <AlertTriangle size={24} color="#EF4444" />
              <span style={{ fontSize: 28, fontWeight: 800, color: '#FCA5A5', letterSpacing: 1 }}>
                ALERTA DE SEGURANÇA
              </span>
            </div>

            {/* Título de Impacto (>= 72px) */}
            <h1
              style={{
                fontSize: 76,
                fontWeight: 900,
                color: '#FFFFFF',
                textAlign: 'center',
                lineHeight: 1.1,
                letterSpacing: -1.5,
                margin: 0,
                textShadow: '0 8px 30px rgba(0, 0, 0, 0.8)',
              }}
            >
              SENHAS SIMPLES SÃO UM PERIGO!
            </h1>
          </div>

          {/* Alerta de Senha Fraca Flutuante (aparece a partir do frame 260) */}
          {frame >= 240 && (
            <div
              style={{
                position: 'absolute',
                bottom: 260,
                left: 60,
                right: 60,
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: '4px solid #EF4444',
                borderRadius: 32,
                padding: '24px 32px',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                boxShadow: '0 20px 50px rgba(239, 68, 68, 0.35)',
                zIndex: 30,
                transform: `scale(${spring({ frame: frame - 240, fps, config: { damping: 10, mass: 0.8 } })})`,
              }}
            >
              {/* Cadeado Cartoon Aberto */}
              <div style={{ flexShrink: 0 }}>
                <CartoonLock3D frame={frame - 240} isOpen={true} color="danger" scale={0.48} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ fontSize: 38, fontWeight: 900, color: '#EF4444' }}>
                  “Ops! Essa senha é muito fraca!”
                </div>
                <div style={{ fontSize: 30, fontWeight: 600, color: '#CBD5E1' }}>
                  Sequências como 123456 são o primeiro alvo de invasores.
                </div>
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 2: O HACKER CARTOON DESCOBRE A SENHA (Frames 580 a 940)              */}
      {/* ========================================================================= */}
      {frame >= TIMELINE.CENA_2_HACKER_DESCOBRE.start && frame < TIMELINE.CENA_2_HACKER_DESCOBRE.end && (
        <AbsoluteFill>
          {/* Ambiente Neon do Hacker Cartoon */}
          <CartoonHackerDen
            frame={frame - TIMELINE.CENA_2_HACKER_DESCOBRE.start}
            mode="cracking_weak"
            scale={1}
          />

          {/* Hacker Cartoon na frente dos monitores */}
          <div
            style={{
              position: 'absolute',
              top: 860,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 14,
            }}
          >
            <CartoonHacker
              frame={frame - TIMELINE.CENA_2_HACKER_DESCOBRE.start}
              mood={frame - TIMELINE.CENA_2_HACKER_DESCOBRE.start > 180 ? 'victorious' : 'blitz_typing'}
              scale={1.35}
            />
          </div>

          {/* Título Superior Seguro — Cena 2 */}
          <div
            style={{
              position: 'absolute',
              top: 130,
              left: 50,
              right: 50,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
              zIndex: 25,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.25)',
                border: '2px solid #EF4444',
                borderRadius: 20,
                padding: '6px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <ShieldAlert size={24} color="#EF4444" />
              <span style={{ fontSize: 28, fontWeight: 800, color: '#FCA5A5', letterSpacing: 1 }}>
                INVASÃO EM SEGUNDOS
              </span>
            </div>

            <h1
              style={{
                fontSize: 74,
                fontWeight: 900,
                color: '#FFFFFF',
                textAlign: 'center',
                lineHeight: 1.1,
                letterSpacing: -1.5,
                margin: 0,
                textShadow: '0 8px 30px rgba(0, 0, 0, 0.8)',
              }}
            >
              COMBINAÇÕES COMUNS NÃO RESISTEM!
            </h1>
          </div>

          {/* Texto de Conscientização na Faixa Segura Inferior */}
          <div
            style={{
              position: 'absolute',
              bottom: 240,
              left: 50,
              right: 50,
              backgroundColor: 'rgba(15, 23, 42, 0.92)',
              border: '3px solid #38BDF8',
              borderRadius: 28,
              padding: '22px 30px',
              textAlign: 'center',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6)',
              zIndex: 25,
            }}
          >
            <span style={{ fontSize: 34, fontWeight: 700, color: '#F1F5F9', lineHeight: 1.35 }}>
              “Uma senha fraca pode facilitar o acesso indevido à sua conta.”
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 3: CRIANDO UMA SENHA FORTE (Frames 940 a 1400)                       */}
      {/* ========================================================================= */}
      {frame >= TIMELINE.CENA_3_SENHA_FORTE.start && frame < TIMELINE.CENA_3_SENHA_FORTE.end && (
        <AbsoluteFill>
          {/* Cenário do Quarto com Tom Mais Seguro */}
          <CartoonTechRoom frame={frame} />

          {/* Escudo Verde Gigante Surgindo atrás do computador (a partir do frame 180 da cena) */}
          {frame - TIMELINE.CENA_3_SENHA_FORTE.start >= 160 && (
            <div
              style={{
                position: 'absolute',
                top: 520,
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 4,
              }}
            >
              <CartoonShield3D
                frame={frame - TIMELINE.CENA_3_SENHA_FORTE.start - 160}
                scale={1.65}
              />
            </div>
          )}

          {/* Personagem Usuário Confiante */}
          <div
            style={{
              position: 'absolute',
              top: 560,
              left: 380,
              zIndex: 5,
            }}
          >
            <CartoonUser
              frame={frame - TIMELINE.CENA_3_SENHA_FORTE.start}
              mood="confident_typing"
              isTyping={true}
              scale={1.35}
            />
          </div>

          {/* Computador Cartoon com Nova Senha Forte */}
          <div
            style={{
              position: 'absolute',
              top: 760,
              zIndex: 8,
            }}
          >
            <CartoonDeskComputer
              frame={frame - TIMELINE.CENA_3_SENHA_FORTE.start}
              mode="strong_login"
              scale={1.22}
            />
          </div>

          {/* Título Superior Seguro — Cena 3 */}
          <div
            style={{
              position: 'absolute',
              top: 130,
              left: 50,
              right: 50,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
              zIndex: 25,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(16, 185, 129, 0.25)',
                border: '2px solid #10B981',
                borderRadius: 20,
                padding: '6px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <ShieldCheck size={24} color="#10B981" />
              <span style={{ fontSize: 28, fontWeight: 800, color: '#A7F3D0', letterSpacing: 1 }}>
                PROTEÇÃO MÁXIMA
              </span>
            </div>

            <h1
              style={{
                fontSize: 76,
                fontWeight: 900,
                color: '#FFFFFF',
                textAlign: 'center',
                lineHeight: 1.1,
                letterSpacing: -1.5,
                margin: 0,
                textShadow: '0 8px 30px rgba(0, 0, 0, 0.8)',
              }}
            >
              CRIE UMA SENHA ROBUSTA!
            </h1>
          </div>

          {/* Card Flutuante com 3 Critérios de Segurança */}
          <div
            style={{
              position: 'absolute',
              bottom: 240,
              left: 50,
              right: 50,
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              border: '3px solid #10B981',
              borderRadius: 28,
              padding: '20px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              boxShadow: '0 20px 50px rgba(16, 185, 129, 0.3)',
              zIndex: 25,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 34, fontWeight: 900, color: '#10B981' }}>
                “Agora sim! Uma senha muito mais forte.”
              </span>
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  backgroundColor: '#064E3B',
                  color: '#A7F3D0',
                  padding: '4px 14px',
                  borderRadius: 14,
                }}
              >
                15 CARACTERES
              </span>
            </div>

            {/* Badges de Critérios */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <div
                style={{
                  padding: '6px 14px',
                  borderRadius: 12,
                  backgroundColor: '#1E293B',
                  border: '1.5px solid #334155',
                  color: '#F1F5F9',
                  fontSize: 28,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <CheckCircle2 size={24} color="#10B981" /> Letras Maiúsculas & Minúsculas
              </div>
              <div
                style={{
                  padding: '6px 14px',
                  borderRadius: 12,
                  backgroundColor: '#1E293B',
                  border: '1.5px solid #334155',
                  color: '#F1F5F9',
                  fontSize: 28,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <CheckCircle2 size={24} color="#10B981" /> Números e Símbolos (! # _)
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 4: O HACKER NÃO CONSEGUE DESCOBRIR A SENHA (Frames 1400 a 1810)      */}
      {/* ========================================================================= */}
      {frame >= TIMELINE.CENA_4_HACKER_FALHA.start && frame < TIMELINE.CENA_4_HACKER_FALHA.end && (
        <AbsoluteFill>
          {/* Covil do Hacker com Ataque Travado */}
          <CartoonHackerDen
            frame={frame - TIMELINE.CENA_4_HACKER_FALHA.start}
            mode="cracking_strong_stalled"
            scale={1}
          />

          {/* Hacker Confuso e Frustrado */}
          <div
            style={{
              position: 'absolute',
              top: 860,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 14,
            }}
          >
            <CartoonHacker
              frame={frame - TIMELINE.CENA_4_HACKER_FALHA.start}
              mood={
                frame - TIMELINE.CENA_4_HACKER_FALHA.start > 220
                  ? 'frustrated'
                  : 'confused_stalled'
              }
              scale={1.35}
            />
          </div>

          {/* Título Superior Seguro — Cena 4 */}
          <div
            style={{
              position: 'absolute',
              top: 130,
              left: 50,
              right: 50,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
              zIndex: 25,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(245, 158, 11, 0.25)',
                border: '2px solid #F59E0B',
                borderRadius: 20,
                padding: '6px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <ShieldCheck size={24} color="#F59E0B" />
              <span style={{ fontSize: 28, fontWeight: 800, color: '#FDE68A', letterSpacing: 1 }}>
                RESISTÊNCIA COMPROVADA
              </span>
            </div>

            <h1
              style={{
                fontSize: 74,
                fontWeight: 900,
                color: '#FFFFFF',
                textAlign: 'center',
                lineHeight: 1.1,
                letterSpacing: -1.5,
                margin: 0,
                textShadow: '0 8px 30px rgba(0, 0, 0, 0.8)',
              }}
            >
              TENTATIVAS BLOQUEADAS!
            </h1>
          </div>

          {/* Card Inferior — Regra 10: Resistência alta sem prometer invulnerabilidade absoluta */}
          <div
            style={{
              position: 'absolute',
              bottom: 240,
              left: 50,
              right: 50,
              backgroundColor: 'rgba(15, 23, 42, 0.94)',
              border: '3px solid #10B981',
              borderRadius: 28,
              padding: '22px 30px',
              textAlign: 'center',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
              zIndex: 25,
            }}
          >
            <span style={{ fontSize: 34, fontWeight: 800, color: '#A7F3D0', lineHeight: 1.35 }}>
              “Uma senha forte dificulta muito mais a descoberta.”
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 5: DICAS DE SEGURANÇA EM ANIMAÇÕES CARTOON (Frames 1810 a 2230)      */}
      {/* ========================================================================= */}
      {frame >= TIMELINE.CENA_5_DICAS_SEGURANCA.start && frame < TIMELINE.CENA_5_DICAS_SEGURANCA.end && (
        <AbsoluteFill>
          {/* Cenário Tecnológico Limpo */}
          <CartoonTechRoom frame={frame} />

          {/* Personagem Usuário Tranquilo e Feliz ao Lado (Escala Reduzida à Direita) */}
          <div
            style={{
              position: 'absolute',
              top: 220,
              right: 20,
              zIndex: 10,
              opacity: 0.95,
            }}
          >
            <CartoonUser
              frame={frame - TIMELINE.CENA_5_DICAS_SEGURANCA.start}
              mood="happy"
              scale={0.95}
            />
          </div>

          {/* Título Superior Seguro — Cena 5 */}
          <div
            style={{
              position: 'absolute',
              top: 130,
              left: 50,
              right: 50,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
              zIndex: 25,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(59, 130, 246, 0.25)',
                border: '2px solid #3B82F6',
                borderRadius: 20,
                padding: '6px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Sparkles size={24} color="#60A5FA" />
              <span style={{ fontSize: 28, fontWeight: 800, color: '#BFDBFE', letterSpacing: 1 }}>
                BOAS PRÁTICAS ESSENCIAIS
              </span>
            </div>

            <h1
              style={{
                fontSize: 72,
                fontWeight: 900,
                color: '#FFFFFF',
                textAlign: 'center',
                lineHeight: 1.1,
                letterSpacing: -1.5,
                margin: 0,
              }}
            >
              5 DICAS PARA PROTEGER SUAS CONTAS
            </h1>
          </div>

          {/* Contêiner das 5 Dicas Flutuantes Cartoon (Flexbox Vertical Anti-Colisão) */}
          <div
            style={{
              position: 'absolute',
              top: 360,
              left: 60,
              right: 60,
              zIndex: 20,
            }}
          >
            <CartoonSecurityTips
              frame={frame - TIMELINE.CENA_5_DICAS_SEGURANCA.start}
              fps={fps}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 6: PROTEJA SUAS CONTAS — ENCERRAMENTO MASTER (Frames 2230 a 2700)     */}
      {/* ========================================================================= */}
      {frame >= TIMELINE.CENA_6_FINAL_PROTECAO.start && (
        <AbsoluteFill
          style={{
            background: 'radial-gradient(circle at 50% 40%, #1E1B4B 0%, #050711 75%)',
          }}
        >
          {/* Fundo com Partículas e Brilhos Estelares */}
          <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: (i * 135 + 40) % 1000,
                  top: (i * 220 + 100) % 1800,
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: i % 2 === 0 ? '#10B981' : '#F59E0B',
                  opacity: 0.35 + Math.sin(frame * 0.1 + i) * 0.25,
                  boxShadow: '0 0 14px currentColor',
                }}
              />
            ))}
          </div>

          {/* Grande Cadeado Master Fechando no Centro com Impacto */}
          <div
            style={{
              position: 'absolute',
              top: 480,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 10,
            }}
          >
            <CartoonLock3D
              frame={frame - TIMELINE.CENA_6_FINAL_PROTECAO.start}
              isOpen={false}
              color="emerald"
              scale={1.35}
            />
          </div>

          {/* Mensagem Final em Duas Etapas — Padrão Editorial Master */}
          <div
            style={{
              position: 'absolute',
              top: 980,
              left: 50,
              right: 50,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 24,
              textAlign: 'center',
              zIndex: 20,
            }}
          >
            {/* Etapa 1: "SUA SEGURANÇA COMEÇA COM SUA SENHA." */}
            <h1
              style={{
                fontSize: 76,
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.15,
                letterSpacing: -1.5,
                margin: 0,
                textShadow: '0 10px 40px rgba(0, 0, 0, 0.9)',
                transform: `scale(${spring({
                  frame: Math.max(0, frame - TIMELINE.CENA_6_FINAL_PROTECAO.start - 10),
                  fps,
                  config: { damping: 11, stiffness: 100 },
                })})`,
              }}
            >
              SUA SEGURANÇA COMEÇA COM SUA SENHA.
            </h1>

            {/* Etapa 2: "Proteja suas contas. Proteja seus dados." */}
            <div
              style={{
                fontSize: 38,
                fontWeight: 700,
                color: '#34D399',
                backgroundColor: 'rgba(6, 78, 59, 0.7)',
                border: '2px solid #10B981',
                borderRadius: 24,
                padding: '16px 36px',
                boxShadow: '0 12px 30px rgba(16, 185, 129, 0.3)',
                transform: `scale(${spring({
                  frame: Math.max(0, frame - TIMELINE.CENA_6_FINAL_PROTECAO.start - 60),
                  fps,
                  config: { damping: 12, stiffness: 120 },
                })})`,
              }}
            >
              Proteja suas contas. Proteja seus dados.
            </div>
          </div>

          {/* Fade-out Suave para Preto nos últimos 20 frames */}
          {frame >= 2680 && (
            <AbsoluteFill
              style={{
                backgroundColor: '#000000',
                opacity: interpolate(frame, [2680, 2700], [0, 1]),
                zIndex: 100,
              }}
            />
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

