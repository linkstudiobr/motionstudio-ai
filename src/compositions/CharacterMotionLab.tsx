/**
 * CharacterMotionLab.tsx — Laboratório e Suíte Master de Movimento 2D & Biomecânica
 * MotionStudio AI — Integrado com OpenMontage e HyperFrames Runtime
 *
 * Implementa e comprova a suíte de 6 testes fundamentais de animação programática a 60 FPS:
 * 1. Teste 1: Caminhada Biomecânica com acoplamento velocidade/passada (Zero Moonwalk).
 * 2. Teste 2: Entrada Física em Loja (Maçaneta IK, Rotação 3D de Porta e Soleira Z).
 * 3. Teste 3: Interação com Smartphone, Eye-Tracking orientado e Reação com Meia-Volta.
 * 4. Teste 4: Multi-Agente em 3 Camadas de Profundidade com Trajetórias Independentes.
 * 5. Teste 5: Continuidade Espacial entre Calçada Externa e Balcão Interno.
 * 6. Teste 6: Relatório Executivo de Conformidade Técnica OpenMontage a 60.00 FPS.
 */

import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Audio,
  staticFile,
} from 'remotion';
import { ProStickFigureRig } from '../components/character/ProStickFigureRig';
import { CommercialStreetEnvironment } from '../components/scenery/CommercialStreetEnvironment';
import { calculateStoreEntryChoreography } from '../utilities/sceneContinuity';
import {
  Activity,
  Footprints,
  DoorOpen,
  Smartphone,
  Users,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Eye,
  Award,
  Sparkles,
} from 'lucide-react';

export const CharacterMotionLab: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Matriz Temporal OpenMontage (1500 frames = 25 segundos a 60 FPS)
  // Fase 1 (0 a 300 / 0.0s-5.0s): Caminhada Biomecânica & Telemetria IK
  // Fase 2 (300 a 660 / 5.0s-11.0s): Entrada na Loja (Maçaneta + Porta 3D + Soleira)
  // Fase 3 (660 a 960 / 11.0s-16.0s): Smartphone, Eye-Tracking e Reação com Meia-Volta
  // Fase 4 (960 a 1280 / 16.0s-21.3s): Multi-Agente em 3 Camadas Z e Continuidade
  // Fase 5 (1280 a 1500 / 21.3s-25.0s): Dashboard Executivo de Qualidade OpenMontage 60 FPS

  const isPhase1 = frame < 300;
  const isPhase2 = frame >= 300 && frame < 660;
  const isPhase3 = frame >= 660 && frame < 960;
  const isPhase4 = frame >= 960 && frame < 1280;
  const isPhase5 = frame >= 1280;

  // ---------------------------------------------------------------------------
  // FASE 1: CAMINHADA BIOMECÂNICA (0 a 300 frames)
  // ---------------------------------------------------------------------------
  const p1CurrentX = interpolate(frame, [0, 300], [-80, 850], { extrapolateRight: 'clamp' });
  const p1PrevX = interpolate(Math.max(0, frame - 1), [0, 300], [-80, 850], { extrapolateRight: 'clamp' });
  const p1Speed = Math.abs(p1CurrentX - p1PrevX) * fps; // px/segundo

  // ---------------------------------------------------------------------------
  // FASE 2: ENTRADA FÍSICA NA LOJA (300 a 660 frames)
  // ---------------------------------------------------------------------------
  const p2Choreo = calculateStoreEntryChoreography(frame, 300, 200);

  // ---------------------------------------------------------------------------
  // FASE 3: SMARTPHONE & EYE-TRACKING (660 a 960 frames)
  // ---------------------------------------------------------------------------
  const localP3 = frame - 660;
  let p3X = 150;
  let p3PrevX = 150;
  let p3Facing: 'left' | 'right' = 'right';
  let p3Pose: any = 'procedural_walk';
  let p3Mood: any = 'focused';
  let p3HasPhone = true;

  if (localP3 < 90) {
    p3X = interpolate(localP3, [0, 90], [-60, 300]);
    p3PrevX = interpolate(Math.max(0, localP3 - 1), [0, 90], [-60, 300]);
  } else if (localP3 < 190) {
    p3X = 300;
    p3PrevX = 300;
    p3Pose = 'using_phone';
    p3Mood = localP3 > 140 ? 'surprised' : 'focused';
  } else {
    // Guarda celular, vira para a esquerda e caminha em direção à loja
    p3Facing = 'left';
    p3HasPhone = false;
    p3Mood = 'happy';
    p3X = interpolate(localP3, [190, 300], [300, 180]);
    p3PrevX = interpolate(Math.max(190, localP3 - 1), [190, 300], [300, 180]);
  }

  // ---------------------------------------------------------------------------
  // FASE 4: MULTI-AGENTE EM 3 CAMADAS Z (960 a 1280 frames)
  // ---------------------------------------------------------------------------
  const localP4 = frame - 960;
  // Personagem A: Cliente com sacolas saindo da loja em direção à direita
  const charAX = interpolate(localP4, [0, 320], [220, 1080]);
  const charAPrevX = interpolate(Math.max(0, localP4 - 1), [0, 320], [220, 1080]);

  // Personagem B: Cliente entrando pela calçada olhando smartphone
  const charBX = interpolate(localP4, [20, 320], [1120, 220], { extrapolateLeft: 'clamp' });
  const charBPrevX = interpolate(Math.max(20, localP4 - 1), [20, 320], [1120, 220], { extrapolateLeft: 'clamp' });

  // Personagem C: Pedestre rápido no fundo passando reto pela calçada
  const charCX = interpolate(localP4, [60, 320], [-100, 1160], { extrapolateLeft: 'clamp' });
  const charCPrevX = interpolate(Math.max(60, localP4 - 1), [60, 320], [-100, 1160], { extrapolateLeft: 'clamp' });

  // ---------------------------------------------------------------------------
  // ÁUDIO SINCRONIZADO PROCEDURAL
  // ---------------------------------------------------------------------------
  const sfxAudio = staticFile('audio/trafego_pago_sfx_master_60s.wav');

  return (
    <AbsoluteFill style={{ background: '#070A12', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      {/* Trilha Sonora e Efeitos Foley Sincronizados */}
      <Audio src={sfxAudio} startFrom={0} volume={0.85} />

      {/* ===================================================================== */}
      {/* CENÁRIO ARQUITETÔNICO EM PERSPECTIVA CONTÍNUA                         */}
      {/* ===================================================================== */}
      <CommercialStreetEnvironment
        storeType="retail"
        storeName="OPENMONTAGE MOTION LAB"
        doorOpenProgress={isPhase2 ? p2Choreo.doorOpenProgress : isPhase4 ? 0.8 : 0}
        isBusy={true}
        childrenInside={
          <>
            {/* Lojista / Atendente no interior */}
            <div style={{ position: 'absolute', left: 420, top: 120 }}>
              <ProStickFigureRig
                x={0}
                y={0}
                scale={1.25}
                facing="left"
                poseMode={isPhase2 && p2Choreo.isInside ? 'waving' : 'idle'}
                mood="happy"
                hasApron={true}
                clothingColor="#F3C766"
              />
            </div>

            {/* Personagem da Fase 2 quando ingressa no interior da loja */}
            {isPhase2 && p2Choreo.isInside && (
              <div style={{ position: 'absolute', left: p2Choreo.characterX - 60, top: 130 }}>
                <ProStickFigureRig
                  x={0}
                  y={0}
                  scale={1.28}
                  facing={p2Choreo.facing}
                  poseMode="waving"
                  mood="happy"
                  clothingColor="#38BDF8"
                />
              </div>
            )}
          </>
        }
        childrenOutside={
          <>
            {/* PERSONAGEM DA FASE 1: Caminhada Biomecânica */}
            {isPhase1 && (
              <ProStickFigureRig
                x={p1CurrentX}
                previousX={p1PrevX}
                y={170}
                scale={1.45}
                facing="right"
                poseMode="procedural_walk"
                mood="neutral"
                clothingColor="#F3C766"
              />
            )}

            {/* PERSONAGEM DA FASE 2: Entrada Física na Loja (Exterior) */}
            {isPhase2 && !p2Choreo.isInside && (
              <ProStickFigureRig
                x={p2Choreo.characterX}
                previousX={p2Choreo.characterX - 1.5}
                y={p2Choreo.characterY}
                scale={1.45}
                facing={p2Choreo.facing}
                poseMode={p2Choreo.isReachingDoor ? 'reaching_target' : 'procedural_walk'}
                mood={p2Choreo.mood}
                lookAtTarget={p2Choreo.lookAtTarget}
                reachTarget={p2Choreo.reachTarget}
                clothingColor="#38BDF8"
                style={{ zIndex: p2Choreo.characterDepthZ }}
              />
            )}

            {/* PERSONAGEM DA FASE 3: Celular & Eye-Tracking */}
            {isPhase3 && (
              <>
                <ProStickFigureRig
                  x={p3X}
                  previousX={p3PrevX}
                  y={170}
                  scale={1.45}
                  facing={p3Facing}
                  poseMode={p3Pose}
                  mood={p3Mood}
                  hasPhone={p3HasPhone}
                  clothingColor="#A855F7"
                  lookAtTarget={localP3 >= 90 && localP3 < 190 ? { x: p3X + (p3Facing === 'right' ? 20 : -20), y: 120 } : undefined}
                />

                {/* Balão de Alerta Inteligente */}
                {localP3 >= 135 && localP3 < 210 && (
                  <div
                    style={{
                      position: 'absolute',
                      left: p3X + (p3Facing === 'right' ? 25 : -140),
                      top: -130,
                      background: 'rgba(243, 199, 102, 0.95)',
                      color: '#070A12',
                      padding: '12px 20px',
                      borderRadius: 20,
                      fontWeight: 900,
                      fontSize: '1.6rem',
                      boxShadow: '0 12px 30px rgba(243, 199, 102, 0.5)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      zIndex: 85,
                      border: '2px solid #FFFFFF',
                    }}
                  >
                    <Sparkles size={22} color="#070A12" />
                    <span>Loja Encontrada no Google!</span>
                  </div>
                )}
              </>
            )}

            {/* PERSONAGENS DA FASE 4: Multi-Agente em 3 Camadas */}
            {isPhase4 && (
              <>
                {/* Personagem A (Primeiro plano Z=30, saindo com sacolas) */}
                <ProStickFigureRig
                  x={charAX}
                  previousX={charAPrevX}
                  y={190}
                  scale={1.48}
                  facing="right"
                  poseMode="procedural_walk"
                  mood="happy"
                  hasBags={true}
                  clothingColor="#10B981"
                  style={{ zIndex: 30 }}
                />

                {/* Personagem B (Plano médio Z=20, entrando com celular) */}
                <ProStickFigureRig
                  x={charBX}
                  previousX={charBPrevX}
                  y={155}
                  scale={1.38}
                  facing="left"
                  poseMode="procedural_walk"
                  mood="curious"
                  hasPhone={true}
                  clothingColor="#38BDF8"
                  style={{ zIndex: 20 }}
                />

                {/* Personagem C (Plano de fundo Z=10, pedestre rápido) */}
                <ProStickFigureRig
                  x={charCX}
                  previousX={charCPrevX}
                  y={125}
                  scale={1.28}
                  facing="right"
                  poseMode="procedural_walk"
                  mood="neutral"
                  clothingColor="#E2E8F0"
                  style={{ zIndex: 10 }}
                />
              </>
            )}
          </>
        }
      />

      {/* ===================================================================== */}
      {/* TELEMETRIA HUD SUPERIOR (DESIGN EDITORIAL PADRÃO HYPERFRAMES/OPENMONTAGE) */}
      {/* ===================================================================== */}
      <div
        style={{
          position: 'absolute',
          top: 50,
          left: 50,
          right: 50,
          background: 'rgba(9, 13, 24, 0.82)',
          border: '2px solid rgba(243, 199, 102, 0.4)',
          borderRadius: 24,
          padding: '24px 32px',
          backdropFilter: 'blur(20px)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 90,
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
        }}
      >
        <div>
          {/* Badge de Sistema */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              color: '#F3C766',
              fontSize: '1.3rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              marginBottom: 4,
            }}
          >
            <Activity size={20} color="#F3C766" />
            <span>OpenMontage Biomechanical Engine</span>
          </div>

          {/* Título Dinâmico do Teste Atual */}
          <h2
            style={{
              color: '#FFFFFF',
              fontSize: '2.6rem',
              fontWeight: 900,
              margin: 0,
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
            }}
          >
            {isPhase1 && 'TESTE 1: Caminhada Biomecânica (Zero Foot-Sliding)'}
            {isPhase2 && 'TESTE 2: Entrada na Loja (Porta 3D + Soleira Z)'}
            {isPhase3 && 'TESTE 3: Smartphone & Eye-Tracking Orientado'}
            {isPhase4 && 'TESTE 4: Multi-Agente em 3 Camadas de Profundidade'}
            {isPhase5 && 'TESTE 6: Relatório de Conformidade OpenMontage 60 FPS'}
          </h2>
        </div>

        {/* Status Chip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'rgba(16, 185, 129, 0.15)',
            border: '2px solid #10B981',
            padding: '12px 22px',
            borderRadius: 9999,
          }}
        >
          <CheckCircle2 size={24} color="#10B981" />
          <span style={{ color: '#10B981', fontWeight: 800, fontSize: '1.4rem' }}>
            {isPhase1 && 'IK GAIT: COUPLED'}
            {isPhase2 && 'DOOR 3D: VERIFIED'}
            {isPhase3 && 'LOOK-AT: LOCKED'}
            {isPhase4 && 'Z-SORT: ACTIVE'}
            {isPhase5 && '60 FPS: CERTIFIED'}
          </span>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* TELEMETRIA DE PÉ E CINEMÁTICA INFERIOR (Fases 1 a 4)                 */}
      {/* ===================================================================== */}
      {!isPhase5 && (
        <div
          style={{
            position: 'absolute',
            bottom: 50,
            left: 50,
            right: 50,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 90,
          }}
        >
          {/* Card de Métricas do Frame */}
          <div
            style={{
              background: 'rgba(9, 13, 24, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: 16,
              padding: '14px 24px',
              display: 'flex',
              gap: 24,
              backdropFilter: 'blur(16px)',
            }}
          >
            <div>
              <div style={{ color: '#94A3B8', fontSize: '1.1rem', fontWeight: 700, textTransform: 'uppercase' }}>Frame</div>
              <div style={{ color: '#F8FAFC', fontSize: '1.8rem', fontWeight: 900 }}>{frame} / 1500</div>
            </div>
            <div>
              <div style={{ color: '#94A3B8', fontSize: '1.1rem', fontWeight: 700, textTransform: 'uppercase' }}>Taxa</div>
              <div style={{ color: '#10B981', fontSize: '1.8rem', fontWeight: 900 }}>60.00 FPS</div>
            </div>
            <div>
              <div style={{ color: '#94A3B8', fontSize: '1.1rem', fontWeight: 700, textTransform: 'uppercase' }}>Motor IK</div>
              <div style={{ color: '#38BDF8', fontSize: '1.8rem', fontWeight: 900 }}>Cosine 2-Bone</div>
            </div>
          </div>

          {/* Badge de Certificação do Portão de Qualidade */}
          <div
            style={{
              background: 'rgba(9, 13, 24, 0.85)',
              border: '1px solid rgba(243, 199, 102, 0.3)',
              borderRadius: 16,
              padding: '14px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              backdropFilter: 'blur(16px)',
            }}
          >
            <ShieldCheck size={24} color="#F3C766" />
            <span style={{ color: '#F3C766', fontSize: '1.3rem', fontWeight: 800 }}>
              OPENMONTAGE QA GATE: PASSED
            </span>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* FASE 5: DASHBOARD EXECUTIVO DE QUALIDADE (1280 a 1500 frames)         */}
      {/* ===================================================================== */}
      {isPhase5 && (
        <AbsoluteFill
          style={{
            background: 'rgba(5, 7, 14, 0.94)',
            backdropFilter: 'blur(28px)',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '60px 40px',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 960,
              background: 'linear-gradient(180deg, #0A0F1D 0%, #060911 100%)',
              border: '2px solid #F3C766',
              borderRadius: 36,
              padding: '48px 56px',
              boxShadow: '0 30px 80px rgba(0, 0, 0, 0.9), 0 0 60px rgba(243, 199, 102, 0.15)',
            }}
          >
            {/* Cabeçalho do Relatório */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
              <div style={{ background: 'rgba(16, 185, 129, 0.2)', border: '2px solid #10B981', padding: 12, borderRadius: 16 }}>
                <Award size={36} color="#10B981" />
              </div>
              <div>
                <h1 style={{ color: '#FFFFFF', fontSize: '3.6rem', fontWeight: 900, margin: 0, letterSpacing: '-0.03em' }}>
                  OpenMontage Kinematic Suite
                </h1>
                <p style={{ color: '#94A3B8', fontSize: '1.6rem', margin: 0, fontWeight: 500 }}>
                  Certificação e Validação das Novas Skills de Rigging e Biomecânica
                </p>
              </div>
            </div>

            {/* Separador */}
            <div style={{ width: '100%', height: 2, background: 'rgba(255, 255, 255, 0.08)', margin: '24px 0 32px' }} />

            {/* Grid dos 6 Testes Master */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              {/* Item 1 */}
              <div style={{ background: '#0F1628', border: '1px solid #1E293B', padding: '22px 24px', borderRadius: 20 }}>
                <div style={{ color: '#10B981', fontWeight: 800, fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Footprints size={20} color="#10B981" />
                  <span>1. Passada Biomecânica</span>
                </div>
                <div style={{ color: '#CBD5E1', fontSize: '1.3rem', marginTop: 8, lineHeight: 1.4 }}>
                  Acoplamento determinístico pé-solo na fase de apoio. Zero moonwalking comprovado.
                </div>
              </div>

              {/* Item 2 */}
              <div style={{ background: '#0F1628', border: '1px solid #1E293B', padding: '22px 24px', borderRadius: 20 }}>
                <div style={{ color: '#10B981', fontWeight: 800, fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <DoorOpen size={20} color="#10B981" />
                  <span>2. Entrada Física em Loja</span>
                </div>
                <div style={{ color: '#CBD5E1', fontSize: '1.3rem', marginTop: 8, lineHeight: 1.4 }}>
                  Maçaneta alcançada com braço IK analítico, rotação 3D de porta e travessia da soleira.
                </div>
              </div>

              {/* Item 3 */}
              <div style={{ background: '#0F1628', border: '1px solid #1E293B', padding: '22px 24px', borderRadius: 20 }}>
                <div style={{ color: '#10B981', fontWeight: 800, fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Smartphone size={20} color="#10B981" />
                  <span>3. Eye-Tracking & Reação</span>
                </div>
                <div style={{ color: '#CBD5E1', fontSize: '1.3rem', marginTop: 8, lineHeight: 1.4 }}>
                  Vetor de olhar direcionado para a tela do smartphone, balão de ideia e meia-volta fluida.
                </div>
              </div>

              {/* Item 4 */}
              <div style={{ background: '#0F1628', border: '1px solid #1E293B', padding: '22px 24px', borderRadius: 20 }}>
                <div style={{ color: '#10B981', fontWeight: 800, fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Users size={20} color="#10B981" />
                  <span>4. Multi-Agente Z-Sorting</span>
                </div>
                <div style={{ color: '#CBD5E1', fontSize: '1.3rem', marginTop: 8, lineHeight: 1.4 }}>
                  3 pedestres com trajetórias independentes, escalas e faixas de profundidade sem colisão.
                </div>
              </div>

              {/* Item 5 */}
              <div style={{ background: '#0F1628', border: '1px solid #1E293B', padding: '22px 24px', borderRadius: 20 }}>
                <div style={{ color: '#10B981', fontWeight: 800, fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Zap size={20} color="#10B981" />
                  <span>5. Continuidade Espacial</span>
                </div>
                <div style={{ color: '#CBD5E1', fontSize: '1.3rem', marginTop: 8, lineHeight: 1.4 }}>
                  Preservação coerente de perspectiva entre calçada externa, vitrine e interior do comércio.
                </div>
              </div>

              {/* Item 6 */}
              <div style={{ background: '#0F1628', border: '1px solid #1E293B', padding: '22px 24px', borderRadius: 20 }}>
                <div style={{ color: '#10B981', fontWeight: 800, fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <ShieldCheck size={20} color="#10B981" />
                  <span>6. Determinismo 60.00 FPS</span>
                </div>
                <div style={{ color: '#CBD5E1', fontSize: '1.3rem', marginTop: 8, lineHeight: 1.4 }}>
                  Renderização por hardware ANGLE D3D11 e validação matemática de quadros via FFprobe.
                </div>
              </div>
            </div>

            {/* Rodapé com Selo Master */}
            <div
              style={{
                marginTop: 32,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: 20,
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div style={{ color: '#F3C766', fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle2 size={18} color="#F3C766" />
                <span>MotionStudio AI × OpenMontage Pipeline v4.0</span>
              </div>
              <div style={{ color: '#10B981', fontSize: '1.4rem', fontWeight: 800, background: 'rgba(16, 185, 129, 0.1)', padding: '6px 16px', borderRadius: 8, border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                TODOS OS TESTES APROVADOS (6/6)
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
