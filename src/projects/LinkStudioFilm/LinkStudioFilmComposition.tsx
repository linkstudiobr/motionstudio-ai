/**
 * src/projects/LinkStudioFilm/LinkStudioFilmComposition.tsx
 *
 * CURTA-METRAGEM PUBLICITÁRIO ANIMADO — LINKSTUDIO (60 SEGUNDOS)
 * ARQUITETURA HYBRID 2D/3D (2.5D MOTION ENGINE COMPLETO)
 *
 * Características Técnicas:
 * - Resolução: 1080x1920 (9:16 Vertical Full HD)
 * - Taxa de Quadros: 30 FPS (1800 frames exatos | 60 segundos)
 * - Motor: hybrid-2d3d-motion (Scene, CameraRig, ParallaxLayer, LightRig, AnimatedCaption)
 * - Iluminação: Feixe volumétrico diagonal de sol quente (warm sunlight shaft) + partículas de poeira (dust motes)
 * - Profundidade: Camadas Z-depth com parallax determinístico e perspectiva 2.5D
 * - Textura: Granulação orgânica de papel (feTurbulence) que elimina frieza digital
 * - Áudio: Locução contínua Francisca (pt-BR) cobrindo 100% (58s) + Trilha Master de SFX
 * - Personagens: CartoonBarber e CartoonClient com 100% de integridade anatômica (braços conectados, punhos, dedos e pés ancorados)
 * - Assinatura: Logotipo oficial LinkStudio (referencias/logo.jpg) com moldura dourada e iluminação nobre
 */

import React from 'react';
import { useCurrentFrame, staticFile, Audio, interpolate } from 'remotion';

// Módulos do Motor Hybrid 2D/3D
import {
  Scene,
  ParallaxLayer,
  LightRig,
  MotionPreset,
} from '../../components/hybrid2d3d';

// Cenários e Ambientes
import { CommercialStreetView } from './environments/CommercialStreetView';
import { BarbershopInteriorScene } from './environments/BarbershopInteriorScene';
import { SmartphoneSearchScene } from './environments/SmartphoneSearchScene';
import { MultiBusinessMontageScene } from './environments/MultiBusinessMontageScene';
import { LinkStudioBrandFinaleScene } from './environments/LinkStudioBrandFinaleScene';

// Personagens Cartoon com Integridade Anatômica Auditada
import { CartoonBarber } from './characters/CartoonBarber';
import { CartoonClient } from './characters/CartoonClient';
import { PedestrianWoman, PedestrianMan } from './characters/SecondaryCharacters';

export const LinkStudioFilmComposition: React.FC = () => {
  const frame = useCurrentFrame();

  // =========================================================================
  // ORQUESTRAÇÃO DE CÂMERA 2.5D GLOBAL (ENQUADRAMENTO ESTÁVEL E CINEMATOGRÁFICO)
  // =========================================================================
  // Mantemos zoom=1.00 e pan centralizado para garantir ancoragem pixel-perfect
  // de todos os personagens e mobílias conforme as bounding boxes canônicas.
  const cameraZoom = 1.0;
  const cameraPanX = 0;
  const cameraPanY = 0;
  const cameraTiltX = 0;
  const cameraShake = false;


  return (
    <Scene
      width={1080}
      height={1920}
      backgroundColor="#0F172A"
      paperTexture={true}
      paperTextureOpacity={0.06}
      camera={{
        type: 'perspective',
        fov: 52,
        zoom: cameraZoom,
        pan: [cameraPanX, cameraPanY],
        tilt: [cameraTiltX, 0],
        subtleShake: {
          enabled: cameraShake,
          intensity: 1.0,
        },
      }}
      light={{
        warmSunlight: true,
        sunlightIntensity: frame >= 1500 ? 0.4 : 0.65,
        ambientColor: 'rgba(255, 245, 230, 0.02)',
        dustParticles: true,
        dustParticleCount: 22,
      }}
    >
      {/* =========================================================================
          TRILHAS MASTER DE ÁUDIO (SFX CONTÍNUO E LOCUÇÃO FRANCISCA pt-BR)
          ========================================================================= */}
      <Audio src={staticFile('audio/linkstudio_film/sfx_master_60s.wav')} volume={0.65} />
      <Audio
        src={staticFile('audio/linkstudio_film/narracao_completa.mp3')}
        volume={1.0}
        startFrom={0}
      />

      {/* =========================================================================
          CENA 1: O NEGÓCIO QUE NINGUÉM ENCONTRA (00:00–00:09 | Frames 0 a 270)
          ========================================================================= */}
      {frame >= 0 && frame < 270 && (
        <>
          {frame < 130 ? (
            // Sub-etapa 1A: Rua Comercial externa em 2.5D Parallax
            <>
              {/* Camada Z: 320 — Fundo da rua e prédios distantes */}
              <ParallaxLayer z={320} id="street-bg-1a">
                <CommercialStreetView
                  frame={frame}
                  cameraPanX={interpolate(frame, [0, 130], [80, 0], { extrapolateRight: 'clamp' })}
                  zoom={interpolate(frame, [0, 130], [1.0, 1.25], { extrapolateRight: 'clamp' })}
                />
              </ParallaxLayer>

              {/* Camada Z: 0 — Pedestres no chão da calçada com sombras de contato */}
              <ParallaxLayer z={0} id="pedestrians-plane-1a">
                {/* Sombra de Contato da Pedestre Mulher */}
                <div
                  style={{
                    position: 'absolute',
                    left: `${interpolate(frame, [0, 130], [850, 180]) + 30}px`,
                    top: '1625px',
                    width: '90px',
                    height: '18px',
                    borderRadius: '50%',
                    background: 'rgba(15, 23, 42, 0.6)',
                    filter: 'blur(4px)',
                  }}
                />
                <PedestrianWoman
                  frame={frame}
                  x={interpolate(frame, [0, 130], [850, 180])}
                  y={1200}
                  scale={1.2}
                />

                {/* Sombra de Contato do Pedestre Homem */}
                <div
                  style={{
                    position: 'absolute',
                    left: `${interpolate(frame, [20, 130], [-100, 580]) + 35}px`,
                    top: '1635px',
                    width: '100px',
                    height: '20px',
                    borderRadius: '50%',
                    background: 'rgba(15, 23, 42, 0.65)',
                    filter: 'blur(5px)',
                  }}
                />
                <PedestrianMan
                  frame={frame}
                  x={interpolate(frame, [20, 130], [-100, 580])}
                  y={1190}
                  scale={1.25}
                />
              </ParallaxLayer>
            </>
          ) : (
            // Sub-etapa 1B: Interior da barbearia — Barbeiro preocupado com cadeiras vazias
            <>
              {/* Camada Z: 0 — Cenário interior, espelhos e bancadas em plano focal 1:1 */}
              <ParallaxLayer
                z={0}
                id="barbershop-interior-1b"
                opacity={interpolate(frame, [130, 145], [0, 1], { extrapolateLeft: 'clamp' })}
              >
                <BarbershopInteriorScene frame={frame} mode="empty_lonely" />
              </ParallaxLayer>

              {/* Camada Z: 0 — Barbeiro proprietário ancorado ao lado da bancada */}
              <ParallaxLayer
                z={0}
                id="barber-char-1b"
                opacity={interpolate(frame, [130, 145], [0, 1], { extrapolateLeft: 'clamp' })}
              >
                <CartoonBarber
                  frame={frame}
                  mood={frame < 200 ? 'checking_watch' : 'worried'}
                  scale={1.35}
                  x={420}
                  y={800}
                  facing="right"
                />
              </ParallaxLayer>
            </>
          )}

          {/* Camada Z: -220 — Legenda Narrativa Cinética com Contorno Espesso e Safe Area */}
          <ParallaxLayer z={-220} id="caption-c1">
            <div
              style={{
                position: 'absolute',
                top: '90px',
                left: '60px',
                right: '60px',
                padding: '24px 32px',
                borderRadius: '20px',
                backgroundColor: 'rgba(15, 23, 42, 0.88)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                textAlign: 'center',
              }}
            >
              <span style={{ fontSize: '28px', color: '#F8FAFC', fontWeight: 600, lineHeight: 1.4 }}>
                "Você tem um bom negócio, mas parece que os clientes não chegam? As pessoas passam em frente, mas não entram."
              </span>
            </div>
          </ParallaxLayer>
        </>
      )}

      {/* =========================================================================
          CENA 2: O PROBLEMA NÃO É O SEU NEGÓCIO (00:09–00:17 | Frames 270 a 510)
          ========================================================================= */}
      {frame >= 270 && frame < 510 && (
        <>
          {/* Camada Z: 300 — Fachada da rua em perspectiva estável */}
          <ParallaxLayer z={300} id="street-bg-c2">
            <CommercialStreetView frame={frame} cameraPanX={-150} zoom={1.05} />
          </ParallaxLayer>

          {/* Camada Z: 60 — Pedestre buscando serviço no smartphone */}
          <ParallaxLayer z={60} id="client-searching-c2">
            <div
              style={{
                position: 'absolute',
                left: '215px',
                top: '1625px',
                width: '120px',
                height: '24px',
                borderRadius: '50%',
                background: 'rgba(15, 23, 42, 0.7)',
                filter: 'blur(5px)',
              }}
            />
            <CartoonClient
              frame={frame}
              action={frame < 380 ? 'walking_phone' : 'stopping_searching'}
              scale={1.25}
              x={180}
              y={1150}
              facing="right"
            />
          </ParallaxLayer>

          {/* Camada Z: -80 — Interface Interativa 2.5D do Smartphone com Anúncio Patrocinado */}
          <ParallaxLayer z={-80} id="smartphone-plane-c2">
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transform: `scale(${interpolate(frame, [270, 340], [0.88, 1.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
                opacity: interpolate(frame, [270, 310], [0, 1], { extrapolateLeft: 'clamp' }),
              }}
            >
              <SmartphoneSearchScene frame={frame} tapProgress={0} />
            </div>
          </ParallaxLayer>

          {/* Camada Z: -220 — Legenda Narrativa */}
          <ParallaxLayer z={-220} id="caption-c2">
            <div
              style={{
                position: 'absolute',
                top: '90px',
                left: '60px',
                right: '60px',
                padding: '24px 32px',
                borderRadius: '20px',
                backgroundColor: 'rgba(15, 23, 42, 0.92)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(12px)',
                textAlign: 'center',
              }}
            >
              <span style={{ fontSize: '28px', color: '#F8FAFC', fontWeight: 600, lineHeight: 1.4 }}>
                "Muitas vezes, o problema não está no que você faz. Está na dificuldade das pessoas encontrarem você na hora certa."
              </span>
            </div>
          </ParallaxLayer>
        </>
      )}

      {/* =========================================================================
          CENA 3: A TRANSFORMAÇÃO COMEÇA (00:17–00:28 | Frames 510 a 840)
          ========================================================================= */}
      {frame >= 510 && frame < 840 && (
        <>
          {frame < 640 ? (
            // Sub-etapa 3A: Cliente caminha até a porta da barbearia
            <>
              <ParallaxLayer z={280} id="street-walk-c3a">
                <CommercialStreetView
                  frame={frame}
                  cameraPanX={interpolate(frame, [510, 640], [-80, 40])}
                  zoom={1.15}
                />
              </ParallaxLayer>

              <ParallaxLayer z={0} id="client-walk-c3a">
                <div
                  style={{
                    position: 'absolute',
                    left: `${interpolate(frame, [510, 640], [120, 470], { extrapolateRight: 'clamp' }) + 35}px`,
                    top: '1625px',
                    width: '120px',
                    height: '24px',
                    borderRadius: '50%',
                    background: 'rgba(15, 23, 42, 0.7)',
                    filter: 'blur(5px)',
                  }}
                />
                <CartoonClient
                  frame={frame}
                  action={frame < 600 ? 'walking_to_door' : 'opening_door'}
                  scale={1.25}
                  x={interpolate(frame, [510, 640], [120, 470], { extrapolateRight: 'clamp' })}
                  y={1150}
                  facing="right"
                />
              </ParallaxLayer>
            </>
          ) : (
            // Sub-etapa 3B: Interior — Cliente acolhido e atendimento ativo na cadeira
            <>
              <ParallaxLayer
                z={0}
                id="barbershop-interior-c3b"
                opacity={interpolate(frame, [640, 660], [0, 1], { extrapolateLeft: 'clamp' })}
              >
                <BarbershopInteriorScene
                  frame={frame}
                  leftChairOccupied={frame >= 710}
                  rightChairOccupied={false}
                  withCuttingAction={false}
                />
              </ParallaxLayer>

              <ParallaxLayer
                z={0}
                id="barber-cutting-c3b"
                opacity={interpolate(frame, [640, 660], [0, 1], { extrapolateLeft: 'clamp' })}
              >
                {/* Barbeiro ergonômico posicionado na Estação 1 (X=360) cortando cabelo com tesoura */}
                <CartoonBarber
                  frame={frame}
                  mood={frame < 710 ? 'welcoming' : 'cutting_hair'}
                  scale={1.35}
                  x={360}
                  y={800}
                  facing="left"
                  armActionProgress={interpolate(frame, [660, 710], [0, 1], { extrapolateRight: 'clamp' })}
                />
              </ParallaxLayer>
            </>
          )}

          {/* Camada Z: -220 — Legenda Narrativa */}
          <ParallaxLayer z={-220} id="caption-c3">
            <div
              style={{
                position: 'absolute',
                top: '90px',
                left: '60px',
                right: '60px',
                padding: '24px 32px',
                borderRadius: '20px',
                backgroundColor: 'rgba(15, 23, 42, 0.92)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(12px)',
                textAlign: 'center',
              }}
            >
              <span style={{ fontSize: '28px', color: '#F8FAFC', fontWeight: 600, lineHeight: 1.4 }}>
                "Com uma estratégia de tráfego pago bem planejada, seu negócio aparece no momento exato em que o cliente procura."
              </span>
            </div>
          </ParallaxLayer>
        </>
      )}

      {/* =========================================================================
          CENA 4: MAIS VISIBILIDADE, MAIS OPORTUNIDADES (00:28–00:40 | Frames 840 a 1200)
          ========================================================================= */}
      {frame >= 840 && frame < 1200 && (
        <>
          <ParallaxLayer z={100} id="multibusiness-montage-c4">
            <MultiBusinessMontageScene frame={frame} />
          </ParallaxLayer>

          {/* Camada Z: -220 — Legenda Narrativa */}
          <ParallaxLayer z={-220} id="caption-c4">
            <div
              style={{
                position: 'absolute',
                top: '90px',
                left: '60px',
                right: '60px',
                padding: '24px 32px',
                borderRadius: '20px',
                backgroundColor: 'rgba(15, 23, 42, 0.92)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(12px)',
                textAlign: 'center',
              }}
            >
              <span style={{ fontSize: '28px', color: '#F8FAFC', fontWeight: 600, lineHeight: 1.4 }}>
                "Seja em uma barbearia, restaurante, clínica ou loja: sua marca precisa estar presente diante do público certo."
              </span>
            </div>
          </ParallaxLayer>
        </>
      )}

      {/* =========================================================================
          CENA 5: O NEGÓCIO GANHA MOVIMENTO (00:40–00:50 | Frames 1200 a 1500)
          ========================================================================= */}
      {frame >= 1200 && frame < 1500 && (
        <>
          {/* Camada Z: 0 — Barbearia movimentada com ambas estações ocupadas e sala de espera */}
          <ParallaxLayer z={0} id="barbershop-busy-c5">
            <BarbershopInteriorScene
              frame={frame}
              mode="busy_successful"
              leftChairOccupied={true}
              rightChairOccupied={true}
              withCuttingAction={false}
              hasWaitingClient={true}
            />
          </ParallaxLayer>

          {/* Camada Z: 0 — Barbeiros cortando cabelo com escala padronizada 1.35 e circulação livre */}
          <ParallaxLayer z={0} id="barbers-active-c5">
            {/* Barbeiro 1: Estação 1 (esquerda), mãos no cabelo */}
            <CartoonBarber
              frame={frame}
              mood="cutting_hair"
              scale={1.35}
              x={240}
              y={800}
              facing="left"
            />

            {/* Barbeiro 2: Estação 2 (direita, X=570 com clearance x={480}), mãos no cabelo com circulação ampla */}
            <CartoonBarber
              frame={frame}
              mood="cutting_hair"
              scale={1.35}
              x={570}
              y={800}
              facing="right"
            />
          </ParallaxLayer>

          {/* Camada Z: -220 — Legenda Narrativa */}
          <ParallaxLayer z={-220} id="caption-c5">
            <div
              style={{
                position: 'absolute',
                top: '90px',
                left: '60px',
                right: '60px',
                padding: '24px 32px',
                borderRadius: '20px',
                backgroundColor: 'rgba(15, 23, 42, 0.92)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                backdropFilter: 'blur(12px)',
                textAlign: 'center',
              }}
            >
              <span style={{ fontSize: '28px', color: '#F8FAFC', fontWeight: 600, lineHeight: 1.4 }}>
                "O resultado é um negócio com movimento contínuo, clientes novos todos os dias e faturamento previsível."
              </span>
            </div>
          </ParallaxLayer>
        </>
      )}

      {/* =========================================================================
          CENA 6: ASSINATURA LINKSTUDIO COM LOGO OFICIAL (00:50–01:00 | Frames 1500 a 1800)
          ========================================================================= */}
      {frame >= 1500 && frame <= 1800 && (
        <ParallaxLayer z={0} id="brand-finale-c6">
          <LinkStudioBrandFinaleScene frame={frame} />
        </ParallaxLayer>
      )}
    </Scene>
  );
};
