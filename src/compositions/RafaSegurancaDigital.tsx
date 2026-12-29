/**
 * RafaSegurancaDigital.tsx — Vídeo Master de 1 Minuto: Segurança Digital com Rafa
 * MotionStudio AI — Integrado com Pack_Animacao_Cartoon (Pixal V3)
 *
 * Especificações Mandatórias:
 * - Duração: 60.00s exatos (3.600 frames a 60 FPS)
 * - Resolução: 1080 x 1920 (9:16 Vertical)
 * - Elenco: Rafa (Pack_Animacao_Cartoon) com jaqueta de camurça, bigode e cabelo cacheado
 * - Estilo: 2.5D Imersivo (Quarto modular, UI holográfica de e-mail, escudo 3D e 2FA)
 * - Narração: Voz neural masculina em português cobrindo 93.1% do vídeo (55.9s de voz contínua)
 * - SFX: Trilha procedural de efeitos sonoros estéreo 44.1kHz sincronizada
 * - Regras de Ouro: Zero Emojis, Zero Sobreposição, Zero Flutuação, Logo Oficial LinkStudio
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
  Img,
} from 'remotion';
import {
  ShieldAlert,
  ShieldCheck,
  Lock,
  Mail,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Smartphone,
  ExternalLink,
  KeyRound,
  Shield,
  Layers,
  ArrowRight,
} from 'lucide-react';

import { Rafa3DCharacter } from '../components/three/Rafa3DCharacter';
import { RafaRoomScenery } from '../components/cartoon/RafaRoomScenery';
import { PhishingEmailCard2D3D } from '../components/cartoon/PhishingEmailCard2D3D';
import { CyberShieldSecurity2D3D } from '../components/cartoon/CyberShieldSecurity2D3D';

// =========================================================================
// MATRIZ TEMPORAL — 60 SEGUNDOS EXATOS (3.600 FRAMES A 60 FPS)
// =========================================================================
export const TIMELINE = {
  CENA_1_INTRO_RAFA:       { start: 0,    end: 600  }, // 0.0s  – 10.0s:  Apresentação do Rafa, quarto acolhedor, pergunta reflexiva
  CENA_2_GOLPE_PHISHING:   { start: 600,  end: 1270 }, // 10.0s – 21.16s: E-mail falso surge em 2.5D, alerta vermelho, susto do Rafa
  CENA_3_DISSECAR_EMAIL:   { start: 1270, end: 1910 }, // 21.16s– 31.83s: Dissecação: remetente falso, laser scanner, link malicioso
  CENA_4_ESCUDO_2FA:       { start: 1910, end: 2510 }, // 31.83s– 41.83s: Escudo 3D translúcido, cadeado trava, autenticação 2FA
  CENA_5_HABITOS_SEGUROS:  { start: 2510, end: 3000 }, // 41.83s– 50.0s:  3 Regras de ouro em cascata, Rafa confiante (thumbs up)
  CENA_6_LINKSTUDIO_CLIMAX:{ start: 3000, end: 3600 }, // 50.0s– 60.0s:  Aceno final e encerramento triunfal com a logo oficial LinkStudio
};

export const RafaSegurancaDigital: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // =========================================================================
  // 1. ORQUESTRAÇÃO DE CÂMERA CINEMATOGRÁFICA 2.5D
  // =========================================================================
  // Push-in suave na introdução
  const cena1Zoom = interpolate(frame, [0, 180, 600], [1.0, 1.08, 1.12], {
    extrapolateRight: 'clamp',
  });
  const cena1PanY = interpolate(frame, [0, 300], [0, -30], {
    extrapolateRight: 'clamp',
  });

  // Travelling lateral na Cena 2 para dar espaço ao e-mail holográfico
  const cena2PanX = interpolate(frame, [600, 720], [0, -140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Câmera da Cena 6 para revelação da marca
  const cena6Zoom = interpolate(frame, [3000, 3200, 3600], [1.0, 1.05, 1.15], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Volume dinâmico da trilha sonora (ducking)
  const isOutro = frame >= 3240;
  const musicVolume = isOutro ? 0.35 : 0.12;

  return (
    <AbsoluteFill style={{ backgroundColor: '#09080e', overflow: 'hidden' }}>
      {/* ========================================================================= */}
      {/* FAIXAS DE ÁUDIO MASTER: TRILHA MUSICAL + SFX MASTER + 6 CENAS DE VOZ     */}
      {/* ========================================================================= */}
      {/* Trilha Sonora Instrumental Eletrônica e Confiante (60s) */}
      <Audio src={staticFile('audio/energetic_track_60s.mp3')} volume={musicVolume} />

      {/* SFX Master Procedural Estéreo 44.1kHz Sincronizado */}
      <Audio src={staticFile('audio/rafa_seguranca_sfx_master_60s.wav')} volume={0.65} />

      {/* Voz Neural do Rafa — 6 Cenas Perfeitamente Sincronizadas */}
      <Sequence from={15} durationInFrames={592}>
        <Audio src={staticFile('audio/rafa_seguranca/cena1.mp3')} volume={1.0} />
      </Sequence>

      <Sequence from={610} durationInFrames={667}>
        <Audio src={staticFile('audio/rafa_seguranca/cena2.mp3')} volume={1.0} />
      </Sequence>

      <Sequence from={1280} durationInFrames={621}>
        <Audio src={staticFile('audio/rafa_seguranca/cena3.mp3')} volume={1.0} />
      </Sequence>

      <Sequence from={1920} durationInFrames={580}>
        <Audio src={staticFile('audio/rafa_seguranca/cena4.mp3')} volume={1.0} />
      </Sequence>

      <Sequence from={2520} durationInFrames={431}>
        <Audio src={staticFile('audio/rafa_seguranca/cena5.mp3')} volume={1.0} />
      </Sequence>

      <Sequence from={3020} durationInFrames={464}>
        <Audio src={staticFile('audio/rafa_seguranca/cena6.mp3')} volume={1.0} />
      </Sequence>

      {/* ========================================================================= */}
      {/* CAMADA 1: CENÁRIO MODULAR 2.5D (Assets do Pack_Animacao_Cartoon)         */}
      {/* ========================================================================= */}
      <RafaRoomScenery
        frame={frame}
        cameraPanX={frame < 600 ? 0 : frame < 1270 ? cena2PanX * 0.4 : 0}
        cameraPanY={frame < 600 ? cena1PanY : 0}
        cameraZoom={frame < 600 ? cena1Zoom : 1.0}
        lightIntensity={frame >= 600 && frame < 1910 ? 0.7 : 1.0}
      />

      {/* ========================================================================= */}
      {/* CENA 1: INTRODUÇÃO DO RAFA (0 a 600 frames / 0.0s – 10.0s)               */}
      {/* ========================================================================= */}
      {frame < 600 && (
        <AbsoluteFill>
          {/* Header Tipográfico Editorial (Padrão 9:16 Vertical) */}
          <div
            style={{
              position: 'absolute',
              top: 140,
              left: 60,
              right: 60,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 16,
            }}
          >
            {/* Badge de Identidade */}
            <div
              style={{
                backgroundColor: 'rgba(245, 158, 11, 0.2)',
                border: '1.5px solid #f59e0b',
                color: '#fbbf24',
                padding: '8px 24px',
                borderRadius: 20,
                fontSize: '1.4rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Sparkles size={22} color="#fbbf24" />
              <span>DICAS COM O RAFA · CIBERSEGURANÇA</span>
            </div>

            {/* Título de Impacto (Regra: mínimo 4.5rem = 72px) */}
            <h1
              style={{
                fontSize: '4.8rem',
                fontWeight: 900,
                color: '#ffffff',
                lineHeight: 1.08,
                margin: 0,
                textShadow: '0 4px 20px rgba(0,0,0,0.8)',
              }}
            >
              COMO SE PROTEGER NA <span style={{ color: '#38bdf8' }}>INTERNET?</span>
            </h1>
          </div>

          {/* Rafa 3D Real em Destaque Central (Grounding Perfeito) */}
          <div
            style={{
              position: 'absolute',
              bottom: 30,
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          >
            <Rafa3DCharacter
              clip={frame < 140 ? 'wave' : 'talk'}
              clipOffsetSec={0}
              scale={1.25}
              width={760}
              height={1080}
              cameraDistance={4.1}
              cameraTargetY={1.12}
              rotationY={-0.12}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 2: O PERIGO DO E-MAIL FALSO / PHISHING (600 a 1270 frames)           */}
      {/* ========================================================================= */}
      {frame >= 600 && frame < 1270 && (
        <AbsoluteFill>
          {/* Header de Alerta */}
          <div
            style={{
              position: 'absolute',
              top: 130,
              left: 60,
              right: 60,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.25)',
                border: '1.5px solid #ef4444',
                color: '#f87171',
                padding: '8px 24px',
                borderRadius: 20,
                fontSize: '1.35rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <AlertTriangle size={24} color="#ef4444" />
              <span>GOLPE MAIS COMUM DA INTERNET</span>
            </div>

            <h1
              style={{
                fontSize: '4.6rem',
                fontWeight: 900,
                color: '#ffffff',
                lineHeight: 1.1,
                margin: 0,
                textShadow: '0 4px 20px rgba(0,0,0,0.8)',
              }}
            >
              CUIDADO COM <span style={{ color: '#f87171' }}>E-MAILS FALSOS!</span>
            </h1>
          </div>

          {/* E-mail Suspeito Flutuando em 2.5D na Parte Superior/Média */}
          <div
            style={{
              position: 'absolute',
              top: 360,
              left: 50,
              right: 50,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <PhishingEmailCard2D3D
              frame={frame}
              highlightSender={frame > 820}
              scale={0.96}
            />
          </div>

          {/* Rafa 3D Reagindo com Susto na Parte Inferior */}
          <div
            style={{
              position: 'absolute',
              bottom: 20,
              left: 20,
            }}
          >
            <Rafa3DCharacter
              clip={frame < 800 ? 'surprised' : 'point'}
              clipOffsetSec={0.5}
              scale={1.15}
              width={640}
              height={920}
              cameraDistance={4.2}
              cameraTargetY={1.1}
              rotationY={0.35}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 3: DISSECAÇÃO FORENSE DO E-MAIL (1270 a 1910 frames)                 */}
      {/* ========================================================================= */}
      {frame >= 1270 && frame < 1910 && (
        <AbsoluteFill>
          <div
            style={{
              position: 'absolute',
              top: 130,
              left: 60,
              right: 60,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(56, 189, 248, 0.2)',
                border: '1.5px solid #38bdf8',
                color: '#38bdf8',
                padding: '8px 24px',
                borderRadius: 20,
                fontSize: '1.35rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Layers size={24} color="#38bdf8" />
              <span>COMO IDENTIFICAR A FRAUDE</span>
            </div>

            <h1
              style={{
                fontSize: '4.6rem',
                fontWeight: 900,
                color: '#ffffff',
                lineHeight: 1.1,
                margin: 0,
                textShadow: '0 4px 20px rgba(0,0,0,0.8)',
              }}
            >
              ANALISE CADA <span style={{ color: '#38bdf8' }}>DETALHE!</span>
            </h1>
          </div>

          {/* E-mail Suspeito em 2.5D com Scanner Laser no Remetente e Link */}
          <div
            style={{
              position: 'absolute',
              top: 360,
              left: 50,
              right: 50,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <PhishingEmailCard2D3D
              frame={frame}
              highlightSender={frame < 1550}
              highlightLink={frame >= 1550 && frame < 1750}
              highlightAttachment={frame >= 1750}
              isDissected={true}
              scale={0.96}
            />
          </div>

          {/* Rafa 3D Apontando à Direita */}
          <div
            style={{
              position: 'absolute',
              bottom: 20,
              right: 20,
            }}
          >
            <Rafa3DCharacter
              clip="point"
              clipOffsetSec={1.0}
              scale={1.15}
              width={640}
              height={920}
              cameraDistance={4.2}
              cameraTargetY={1.1}
              rotationY={-0.35}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 4: O ESCUDO E VERIFICAÇÃO 2FA (1910 a 2510 frames)                   */}
      {/* ========================================================================= */}
      {frame >= 1910 && frame < 2510 && (
        <AbsoluteFill>
          <div
            style={{
              position: 'absolute',
              top: 130,
              left: 60,
              right: 60,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(16, 185, 129, 0.25)',
                border: '1.5px solid #10b981',
                color: '#34d399',
                padding: '8px 24px',
                borderRadius: 20,
                fontSize: '1.35rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <ShieldCheck size={26} color="#34d399" />
              <span>PROTEÇÃO EM CAMADAS</span>
            </div>

            <h1
              style={{
                fontSize: '4.7rem',
                fontWeight: 900,
                color: '#ffffff',
                lineHeight: 1.1,
                margin: 0,
                textShadow: '0 4px 20px rgba(0,0,0,0.8)',
              }}
            >
              BLINDAGEM COM <span style={{ color: '#34d399' }}>2FA & SENHAS!</span>
            </h1>
          </div>

          {/* Escudo 3D e Notificação 2FA Holográfica */}
          <div
            style={{
              position: 'absolute',
              top: 360,
              left: 60,
              right: 60,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <CyberShieldSecurity2D3D
              frame={frame}
              show2FA={true}
              showChecklist={false}
              scale={1.05}
            />
          </div>

          {/* Rafa 3D Explicando Abaixo */}
          <div
            style={{
              position: 'absolute',
              bottom: 20,
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          >
            <Rafa3DCharacter
              clip="talk"
              clipOffsetSec={2.0}
              scale={1.2}
              width={720}
              height={980}
              cameraDistance={4.2}
              cameraTargetY={1.12}
              rotationY={0.05}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 5: OS 3 HÁBITOS DE SEGURANÇA (2510 a 3000 frames)                    */}
      {/* ========================================================================= */}
      {frame >= 2510 && frame < 3000 && (
        <AbsoluteFill>
          <div
            style={{
              position: 'absolute',
              top: 130,
              left: 60,
              right: 60,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(56, 189, 248, 0.2)',
                border: '1.5px solid #38bdf8',
                color: '#38bdf8',
                padding: '8px 24px',
                borderRadius: 20,
                fontSize: '1.35rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <CheckCircle2 size={24} color="#38bdf8" />
              <span>CHECKLIST DE TRANQUILIDADE</span>
            </div>

            <h1
              style={{
                fontSize: '4.7rem',
                fontWeight: 900,
                color: '#ffffff',
                lineHeight: 1.1,
                margin: 0,
                textShadow: '0 4px 20px rgba(0,0,0,0.8)',
              }}
            >
              3 REGRAS DE <span style={{ color: '#38bdf8' }}>OURO!</span>
            </h1>
          </div>

          {/* Checklist dos 3 Hábitos em Cascata 2.5D */}
          <div
            style={{
              position: 'absolute',
              top: 360,
              left: 60,
              right: 60,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <CyberShieldSecurity2D3D
              frame={frame}
              show2FA={false}
              showChecklist={true}
              checklistItemsCount={
                frame < 2640 ? 1 : frame < 2780 ? 2 : 3
              }
              scale={1.05}
            />
          </div>

          {/* Rafa 3D Comemorando / Confiante */}
          <div
            style={{
              position: 'absolute',
              bottom: 20,
              left: '50%',
              transform: 'translateX(-50%)',
            }}
          >
            <Rafa3DCharacter
              clip="cheer"
              clipOffsetSec={0}
              scale={1.2}
              width={720}
              height={980}
              cameraDistance={4.2}
              cameraTargetY={1.12}
              rotationY={-0.08}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 6: ENCERRAMENTO & CLÍMAX LINKSTUDIO (3000 a 3600 frames)              */}
      {/* ========================================================================= */}
      {frame >= 3000 && (
        <AbsoluteFill>
          {/* Fase A (3000 a 3240 frames): Rafa Despedindo e Convidando */}
          {frame < 3240 && (
            <AbsoluteFill>
              <div
                style={{
                  position: 'absolute',
                  top: 160,
                  left: 60,
                  right: 60,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: 16,
                }}
              >
                <div
                  style={{
                    backgroundColor: 'rgba(245, 158, 11, 0.2)',
                    border: '1.5px solid #f59e0b',
                    color: '#fbbf24',
                    padding: '8px 24px',
                    borderRadius: 20,
                    fontSize: '1.35rem',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <Sparkles size={24} color="#fbbf24" />
                  <span>CONEXÃO COM SEGURANÇA</span>
                </div>

                <h1
                  style={{
                    fontSize: '4.8rem',
                    fontWeight: 900,
                    color: '#ffffff',
                    lineHeight: 1.1,
                    margin: 0,
                    textShadow: '0 4px 20px rgba(0,0,0,0.8)',
                  }}
                >
                  PROTEJA O QUE É <span style={{ color: '#fbbf24' }}>SEU!</span>
                </h1>
              </div>

              {/* Rafa 3D Acenando com Sorriso Amigável */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 30,
                  left: '50%',
                  transform: 'translateX(-50%)',
                }}
              >
                <Rafa3DCharacter
                  clip="wave"
                  clipOffsetSec={0.4}
                  scale={1.25}
                  width={740}
                  height={1020}
                  cameraDistance={4.1}
                  cameraTargetY={1.12}
                  rotationY={0}
                />
              </div>
            </AbsoluteFill>
          )}

          {/* ========================================================================= */}
          {/* FASE B (3240 a 3600 frames): LOGOTIPO OFICIAL LINKSTUDIO COM MOLDURA NOBRE */}
          {/* ========================================================================= */}
          {frame >= 3240 && (
            <AbsoluteFill
              style={{
                backgroundColor: '#0a0812',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 60px',
              }}
            >
              {/* Feixes de Luz Volumétrica Dourada de Fundo */}
              <div
                style={{
                  position: 'absolute',
                  width: 900,
                  height: 900,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(217, 119, 6, 0.28) 0%, rgba(0,0,0,0) 70%)',
                  filter: 'blur(40px)',
                  transform: `scale(${1 + Math.sin(frame * 0.08) * 0.05})`,
                }}
              />

              {/* MOLDURA NOBRE DOURADA COM LOGO OFICIAL (Regra Mandatória 2.9) */}
              <div
                style={{
                  position: 'relative',
                  width: 440,
                  height: 440,
                  borderRadius: 44,
                  padding: 14,
                  background: 'linear-gradient(135deg, #fef08a 0%, #d97706 45%, #78350f 100%)',
                  boxShadow: '0 30px 80px rgba(217, 119, 6, 0.45), 0 0 60px rgba(251, 191, 36, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 50,
                  transform: `scale(${interpolate(frame, [3240, 3320], [0.75, 1.0], { extrapolateRight: 'clamp' })})`,
                }}
              >
                {/* Imagem Oficial do Logotipo LinkStudio */}
                <Img
                  src={staticFile('images/logo.jpg')}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 34,
                    objectFit: 'cover',
                    border: '3px solid #1e1b2e',
                  }}
                />

                {/* Brilho Especular Deslizante Dourado */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 44,
                    background: `linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.45) 50%, transparent 65%)`,
                    transform: `translateX(${interpolate(frame, [3260, 3380], [-450, 450], { extrapolateRight: 'clamp' })}px)`,
                    pointerEvents: 'none',
                    overflow: 'hidden',
                  }}
                />
              </div>

              {/* TIPOGRAFIA INSTITUCIONAL LINKSTUDIO */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: 16,
                  zIndex: 10,
                }}
              >
                <h1
                  style={{
                    fontSize: '5.2rem',
                    fontWeight: 900,
                    color: '#ffffff',
                    letterSpacing: '0.04em',
                    margin: 0,
                    textShadow: '0 6px 25px rgba(0, 0, 0, 0.9)',
                  }}
                >
                  LINK<span style={{ color: '#fbbf24' }}>STUDIO</span>
                </h1>

                <p
                  style={{
                    fontSize: '2.2rem',
                    fontWeight: 600,
                    color: '#e2e8f0',
                    margin: 0,
                    maxWidth: 720,
                    lineHeight: 1.3,
                  }}
                >
                  Soluções Digitais & Segurança para o seu Negócio
                </p>

                {/* Badge de Call to Action */}
                <div
                  style={{
                    marginTop: 20,
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(251, 191, 36, 0.5)',
                    padding: '14px 42px',
                    borderRadius: 30,
                    fontSize: '1.6rem',
                    fontWeight: 800,
                    color: '#fbbf24',
                    letterSpacing: '0.06em',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <span>SIGA A LINKSTUDIO</span>
                  <ArrowRight size={26} color="#fbbf24" />
                </div>
              </div>
            </AbsoluteFill>
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

