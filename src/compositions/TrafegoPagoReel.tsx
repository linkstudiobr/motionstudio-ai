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
  Search,
  MapPin,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Scissors,
  Utensils,
  Stethoscope,
  Briefcase,
  MessageCircle,
} from 'lucide-react';

import { ProStickFigureRig } from '../components/character/ProStickFigureRig';
import { CommercialStreetEnvironment } from '../components/scenery/CommercialStreetEnvironment';

// =========================================================================
// MATRIZ TEMPORAL — 60 SEGUNDOS EXATOS (3.600 FRAMES A 60 FPS)
// =========================================================================
export const TIMELINE = {
  CENA_1_PROBLEMA:       { start: 0,    end: 630  }, // 0s    – 10.5s: Loja vazia, calçada, pedestres passam reto
  CENA_2_PESQUISA:       { start: 630,  end: 1230 }, // 10.5s – 20.5s: Pedestres pesquisando no celular (barbearia, comida, clínica)
  CENA_3_OPORTUNIDADE:   { start: 1230, end: 1830 }, // 20.5s – 30.5s: Segmentação geográfica, mapa e anúncio patrocinado
  CENA_4_TRANSFORMACAO:  { start: 1830, end: 2520 }, // 30.5s – 42.0s: Cliente caminha, abre porta 3D, entra e loja lota
  CENA_5_SEGMENTOS:      { start: 2520, end: 3060 }, // 42.0s – 51.0s: Barbearia, Restaurante e Clínica com resultados
  CENA_6_ENCERRAMENTO:   { start: 3060, end: 3600 }, // 51.0s – 60.0s: Logo LinkStudio 3D, proposta de valor e CTA WhatsApp
};

export const TrafegoPagoReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Câmera Pan contínua ao longo de toda a avenida comercial
  const streetPan = interpolate(frame, [0, 630], [0, 80], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#040508', overflow: 'hidden' }}>
      {/* ========================================================================= */}
      {/* ÁUDIO MASTER: Efeitos Sonoros Sincronizados (SFX) + Narração Neural PT-BR  */}
      {/* ========================================================================= */}
      {/* Faixa SFX Master (Passos, Portas, Sinos, Celular, Caixa Registradora) */}
      <Audio src={staticFile('audio/trafego_pago_sfx_master_60s.wav')} volume={0.82} />

      {/* Faixas de Narração em Português Brasileiro (pt-BR-AntonioNeural) sincronizadas por cena */}
      <Sequence from={30}>
        <Audio src={staticFile('audio/narration_cena1.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={640}>
        <Audio src={staticFile('audio/narration_cena2.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={1240}>
        <Audio src={staticFile('audio/narration_cena3.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={1850}>
        <Audio src={staticFile('audio/narration_cena4.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={2530}>
        <Audio src={staticFile('audio/narration_cena5.mp3')} volume={1.0} />
      </Sequence>
      <Sequence from={3070}>
        <Audio src={staticFile('audio/narration_cena6.mp3')} volume={1.0} />
      </Sequence>

      {/* ========================================================================= */}
      {/* CENA 1 (0s–10.5s | Frames 0–630): O PROBLEMA DA INVISIBILIDADE            */}
      {/* ========================================================================= */}
      {frame < TIMELINE.CENA_1_PROBLEMA.end && (
        <AbsoluteFill>
          <CommercialStreetEnvironment
            storeType="retail"
            storeName="SEU ESTABELECIMENTO"
            doorOpenProgress={0}
            isBusy={false}
            panX={streetPan}
            // DENTRO DA LOJA: Lojista pensativo atrás do balcão (pés apoiados no chão a Y=360)
            childrenInside={
              <div style={{ position: 'absolute', left: 470, top: 360, zIndex: 12 }}>
                <ProStickFigureRig
                  scale={1.38}
                  facing="left"
                  poseMode="idle"
                  mood={frame < 360 ? 'neutral' : 'sad'}
                  hasApron={true}
                  clothingColor="#D4AF37"
                />

                {/* Balão de pensamento do lojista */}
                {frame >= 330 && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -240,
                      left: -80,
                      padding: '10px 20px',
                      borderRadius: 20,
                      background: 'rgba(15, 23, 42, 0.95)',
                      border: '2px solid #EF4444',
                      color: '#EF4444',
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: '1.6rem',
                      fontWeight: 800,
                      boxShadow: '0 8px 30px rgba(0,0,0,0.85)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Onde estão os clientes...?
                  </div>
                )}
              </div>
            }
            // NA CALÇADA EXTERNA: Pedestres com pés assentados no piso da calçada a Y=330
            childrenOutside={
              <>
                {/* Pedestre 1: Caminha da direita para a esquerda */}
                {frame >= 20 && frame < 360 && (
                  <ProStickFigureRig
                    x={interpolate(frame, [20, 350], [1080, -160])}
                    previousX={interpolate(frame - 1, [20, 350], [1080, -160])}
                    y={330}
                    scale={1.44}
                    facing="left"
                    poseMode="procedural_walk"
                    mood="neutral"
                    clothingColor="#94A3B8"
                  />
                )}

                {/* Pedestre 2: Caminha da esquerda para a direita apressado */}
                {frame >= 280 && frame < 620 && (
                  <ProStickFigureRig
                    x={interpolate(frame, [280, 610], [-160, 1080])}
                    previousX={interpolate(frame - 1, [280, 610], [-160, 1080])}
                    y={330}
                    scale={1.44}
                    facing="right"
                    poseMode="procedural_walk"
                    mood="neutral"
                    clothingColor="#CBD5E1"
                  />
                )}
              </>
            }
          />

          {/* Legenda Superior Narrativa — Anti-colisão flex */}
          <div
            style={{
              position: 'absolute',
              top: 90,
              left: 40,
              right: 40,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              zIndex: 60,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '4.8rem',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                textShadow: '0 4px 25px rgba(0, 0, 0, 0.95)',
              }}
            >
              {frame < 320 ? (
                <>
                  SEU NEGÓCIO É EXCELENTE...{' '}
                  <span style={{ color: '#F87171' }}>MAS NINGUÉM ENTRA?</span>
                </>
              ) : (
                <>
                  PESSOAS PASSAM NA RUA,{' '}
                  <span style={{ color: '#F3C766' }}>MAS NÃO CONHECEM SUA LOJA.</span>
                </>
              )}
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '2.2rem',
                fontWeight: 600,
                color: '#E2E8F0',
                textShadow: '0 2px 12px rgba(0,0,0,0.8)',
              }}
            >
              {frame < 320
                ? 'Você abre as portas todos os dias, mas o movimento não acontece.'
                : 'Como colocar sua empresa no radar das pessoas certas?'}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 2 (10.5s–20.5s | Frames 630–1230): O PÚBLICO ESTÁ PESQUISANDO        */}
      {/* ========================================================================= */}
      {frame >= TIMELINE.CENA_2_PESQUISA.start && frame < TIMELINE.CENA_2_PESQUISA.end && (
        <AbsoluteFill>
          <CommercialStreetEnvironment
            storeType="retail"
            storeName="AVENIDA COMERCIAL"
            doorOpenProgress={0}
            isBusy={false}
            panX={interpolate(frame, [630, 1230], [80, -200])}
            childrenOutside={
              <>
                {/* Pedestre 1: Pesquisando Barbearia */}
                {frame >= 640 && frame < 980 && (
                  <>
                    <ProStickFigureRig
                      x={interpolate(frame, [640, 960], [-150, 420], { extrapolateRight: 'clamp' })}
                      previousX={interpolate(frame - 1, [640, 960], [-150, 420], { extrapolateRight: 'clamp' })}
                      y={330}
                      scale={1.45}
                      facing="right"
                      poseMode="using_phone"
                      mood="curious"
                      hasPhone={true}
                      clothingColor="#38BDF8"
                    />

                    {/* Balão de Busca 1: Barbearia */}
                    {frame >= 740 && frame < 960 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: interpolate(frame, [640, 960], [-150, 420], { extrapolateRight: 'clamp' }) + 40,
                          top: 80,
                          padding: '12px 22px',
                          borderRadius: 24,
                          background: 'rgba(15, 23, 42, 0.95)',
                          border: '2px solid #38BDF8',
                          boxShadow: '0 12px 35px rgba(56, 189, 248, 0.4)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          zIndex: 70,
                        }}
                      >
                        <Scissors size={24} color="#38BDF8" />
                        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.8rem', fontWeight: 800, color: '#FFFFFF' }}>
                          Barbearia perto de mim
                        </span>
                      </div>
                    )}
                  </>
                )}

                {/* Pedestre 2: Pesquisando Restaurante / Gastronomia */}
                {frame >= 860 && frame < 1220 && (
                  <>
                    <ProStickFigureRig
                      x={interpolate(frame, [860, 1200], [1080, 560], { extrapolateRight: 'clamp' })}
                      previousX={interpolate(frame - 1, [860, 1200], [1080, 560], { extrapolateRight: 'clamp' })}
                      y={330}
                      scale={1.45}
                      facing="left"
                      poseMode="using_phone"
                      mood="curious"
                      hasPhone={true}
                      clothingColor="#F97316"
                    />

                    {/* Balão de Busca 2: Restaurante */}
                    {frame >= 960 && frame < 1200 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: interpolate(frame, [860, 1200], [1080, 560], { extrapolateRight: 'clamp' }) - 260,
                          top: 80,
                          padding: '12px 22px',
                          borderRadius: 24,
                          background: 'rgba(15, 23, 42, 0.95)',
                          border: '2px solid #F97316',
                          boxShadow: '0 12px 35px rgba(249, 115, 22, 0.4)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          zIndex: 70,
                        }}
                      >
                        <Utensils size={24} color="#F97316" />
                        <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.8rem', fontWeight: 800, color: '#FFFFFF' }}>
                          Onde almoçar hoje?
                        </span>
                      </div>
                    )}
                  </>
                )}
              </>
            }
          />

          {/* Legenda Narrativa */}
          <div
            style={{
              position: 'absolute',
              top: 90,
              left: 40,
              right: 40,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              zIndex: 60,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '4.8rem',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                textShadow: '0 4px 25px rgba(0, 0, 0, 0.95)',
              }}
            >
              AS PESSOAS PROCURAM{' '}
              <span style={{ color: '#F3C766' }}>O QUE VOCÊ VENDE.</span>
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '2.2rem',
                fontWeight: 600,
                color: '#E2E8F0',
                textShadow: '0 2px 12px rgba(0,0,0,0.8)',
              }}
            >
              Neste exato momento, clientes na sua cidade estão buscando no celular.
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 3 (20.5s–30.5s | Frames 1230–1830): A ESTRATÉGIA DO TRÁFEGO PAGO      */}
      {/* ========================================================================= */}
      {frame >= TIMELINE.CENA_3_OPORTUNIDADE.start && frame < TIMELINE.CENA_3_OPORTUNIDADE.end && (
        <AbsoluteFill
          style={{
            background: 'radial-gradient(circle at 50% 50%, #111827 0%, #05070D 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 40px',
          }}
        >
          {/* Grade de Mapa 2.5D com Raio de Segmentação Geográfica */}
          <div
            style={{
              position: 'relative',
              width: 760,
              height: 760,
              borderRadius: '50%',
              border: '2px dashed rgba(243, 199, 102, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 100px rgba(243, 199, 102, 0.15)',
              transform: `scale(${interpolate(frame, [1230, 1830], [0.92, 1.05])})`,
            }}
          >
            {/* Raio Concêntrico Pulsante */}
            <div
              style={{
                position: 'absolute',
                inset: 80,
                borderRadius: '50%',
                border: '3px solid rgba(243, 199, 102, 0.65)',
                background: 'radial-gradient(circle, rgba(243, 199, 102, 0.12) 0%, rgba(0,0,0,0) 70%)',
              }}
            />

            {/* Ponto Central: Sua Empresa */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                zIndex: 20,
              }}
            >
              <div
                style={{
                  width: 90,
                  height: 90,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #F3C766 0%, #D4AF37 100%)',
                  boxShadow: '0 0 50px rgba(243, 199, 102, 0.8)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <MapPin size={46} color="#050508" strokeWidth={2.8} />
              </div>
              <div
                style={{
                  padding: '8px 18px',
                  borderRadius: 14,
                  background: '#0F172A',
                  border: '1.5px solid #F3C766',
                  color: '#F3C766',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '1.8rem',
                  fontWeight: 900,
                }}
              >
                SUA LOJA
              </div>
            </div>

            {/* Clientes Qualificados sendo Alcançados no Raio */}
            <div style={{ position: 'absolute', top: 120, right: 140 }}>
              <ProStickFigureRig
                scale={1.05}
                facing="left"
                poseMode="using_phone"
                mood="surprised"
                hasPhone={true}
                clothingColor="#38BDF8"
              />
            </div>

            <div style={{ position: 'absolute', bottom: 140, left: 130 }}>
              <ProStickFigureRig
                scale={1.05}
                facing="right"
                poseMode="using_phone"
                mood="happy"
                hasPhone={true}
                clothingColor="#10B981"
              />
            </div>
          </div>

          {/* Card Flutuante de Anúncio Patrocinado com Alta Conversão */}
          <div
            style={{
              position: 'absolute',
              bottom: 180,
              width: 760,
              padding: '28px 36px',
              borderRadius: 28,
              background: 'linear-gradient(135deg, rgba(20, 26, 42, 0.98) 0%, rgba(8, 12, 22, 0.98) 100%)',
              border: '2px solid #F3C766',
              boxShadow: '0 25px 70px rgba(0,0,0,0.9), 0 0 50px rgba(243, 199, 102, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              zIndex: 30,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div
                style={{
                  padding: '6px 16px',
                  borderRadius: 8,
                  background: '#F3C766',
                  color: '#050508',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '1.3rem',
                  fontWeight: 900,
                  letterSpacing: '0.06em',
                }}
              >
                ANÚNCIO PATROCINADO • META & GOOGLE
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#10B981', fontWeight: 800, fontSize: '1.5rem' }}>
                <CheckCircle2 size={18} color="#10B981" />
                <span>Público Segmentado por Raio</span>
              </div>
            </div>

            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '2.6rem', fontWeight: 900, color: '#FFFFFF' }}>
              Divulgação Estratégica na sua Região
            </div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '1.8rem', color: '#CBD5E1', lineHeight: 1.3 }}>
              Sua empresa aparece diretamente para quem mora ou passa perto do seu negócio.
            </div>
          </div>

          {/* Legenda Superior */}
          <div
            style={{
              position: 'absolute',
              top: 90,
              left: 40,
              right: 40,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              zIndex: 60,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '4.8rem',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                textShadow: '0 4px 25px rgba(0, 0, 0, 0.95)',
              }}
            >
              COM TRÁFEGO PAGO,{' '}
              <span style={{ color: '#F3C766' }}>VOCÊ ATRAI O CLIENTE CERTO.</span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 4 (30.5s–42.0s | Frames 1830–2520): A TRANSFORMAÇÃO & ENTRADA NA LOJA */}
      {/* ========================================================================= */}
      {frame >= TIMELINE.CENA_4_TRANSFORMACAO.start && frame < TIMELINE.CENA_4_TRANSFORMACAO.end && (
        <AbsoluteFill>
          {(() => {
            // Coreografia contínua de aproximação e entrada
            // 1840 a 2040: Cliente caminha pela calçada de X=-120 até X=120 (em frente à porta)
            // 2040 a 2120: Parada, mão estendida na maçaneta
            // 2120 a 2240: Porta abre em 3D (progress 0 -> 1), cliente dá passo para dentro
            // 2240+: Cliente entra no interior da loja e se posiciona em frente ao balcão
            let charX = 120;
            let charPose: 'procedural_walk' | 'reaching_target' | 'idle' = 'procedural_walk';
            let charMood: 'neutral' | 'curious' | 'happy' = 'neutral';
            let isReaching = false;
            let reachTarget: { x: number; y: number } | undefined = undefined;
            let doorProgress = 0;
            let isInsideStore = false;

            if (frame < 2040) {
              charX = interpolate(frame, [1840, 2040], [-120, 120], { extrapolateRight: 'clamp' });
              charPose = 'procedural_walk';
              charMood = 'neutral';
            } else if (frame < 2120) {
              charX = 120;
              charPose = 'reaching_target';
              charMood = 'curious';
              isReaching = true;
              reachTarget = { x: 35, y: -10 };
            } else if (frame < 2240) {
              const p = (frame - 2120) / 120;
              charX = 120 + p * 40;
              charPose = 'reaching_target';
              charMood = 'happy';
              isReaching = true;
              reachTarget = { x: 35, y: -5 };
              doorProgress = p;
            } else {
              isInsideStore = true;
              doorProgress = 0.85;
            }

            return (
              <CommercialStreetEnvironment
                storeType="retail"
                storeName="SEU ESTABELECIMENTO"
                doorOpenProgress={doorProgress}
                isBusy={frame >= 2240}
                panX={0}
                // DENTRO DA LOJA: Lojista recebe o cliente com entusiasmo
                childrenInside={
                  <>
                    <div style={{ position: 'absolute', left: 470, top: 360, zIndex: 12 }}>
                      <ProStickFigureRig
                        scale={1.38}
                        facing="left"
                        poseMode={frame >= 2240 ? 'waving' : 'idle'}
                        mood={frame >= 2240 ? 'happy' : 'curious'}
                        hasApron={true}
                        clothingColor="#D4AF37"
                      />

                      {/* Balão de Recepção Calorosa */}
                      {frame >= 2240 && (
                        <div
                          style={{
                            position: 'absolute',
                            top: -240,
                            left: -60,
                            padding: '10px 22px',
                            borderRadius: 20,
                            background: 'linear-gradient(135deg, #F3C766 0%, #D4AF37 100%)',
                            color: '#050508',
                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                            fontSize: '1.7rem',
                            fontWeight: 900,
                            boxShadow: '0 8px 30px rgba(212, 175, 55, 0.6)',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Olá! Seja muito bem-vindo!
                        </div>
                      )}
                    </div>

                    {/* Cliente 1 quando cruza para o interior da loja e fala com o lojista */}
                    {isInsideStore && (
                      <div style={{ position: 'absolute', left: 260, top: 360, zIndex: 12 }}>
                        <ProStickFigureRig
                          scale={1.38}
                          facing="right"
                          poseMode="idle"
                          mood="happy"
                          clothingColor="#38BDF8"
                        />
                      </div>
                    )}
                  </>
                }
                // NA CALÇADA: O cliente caminhando até a maçaneta com pés a Y=330
                childrenOutside={
                  <>
                    {!isInsideStore && (
                      <ProStickFigureRig
                        x={charX}
                        previousX={charX - 1.5}
                        y={330}
                        scale={1.45}
                        facing="right"
                        poseMode={charPose}
                        mood={charMood}
                        reachTarget={reachTarget}
                        clothingColor="#38BDF8"
                      />
                    )}

                    {/* Segundo cliente chegando em seguida para encher a loja */}
                    {frame >= 2240 && (
                      <ProStickFigureRig
                        x={interpolate(frame, [2240, 2500], [-150, 100], { extrapolateRight: 'clamp' })}
                        previousX={interpolate(frame - 1, [2240, 2500], [-150, 100], { extrapolateRight: 'clamp' })}
                        y={330}
                        scale={1.44}
                        facing="right"
                        poseMode="procedural_walk"
                        mood="happy"
                        clothingColor="#F3C766"
                      />
                    )}
                  </>
                }
              />
            );
          })()}

          {/* Legenda Narrativa */}
          <div
            style={{
              position: 'absolute',
              top: 90,
              left: 40,
              right: 40,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              zIndex: 60,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '4.8rem',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                textShadow: '0 4px 25px rgba(0, 0, 0, 0.95)',
              }}
            >
              {frame < 2240 ? (
                <>
                  O CLIENTE VÊ O ANÚNCIO...{' '}
                  <span style={{ color: '#10B981' }}>E ENTRA NA SUA LOJA!</span>
                </>
              ) : (
                <>
                  MAIS VISIBILIDADE.{' '}
                  <span style={{ color: '#F3C766' }}>MAIS MOVIMENTO DIÁRIO!</span>
                </>
              )}
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '2.2rem',
                fontWeight: 600,
                color: '#E2E8F0',
                textShadow: '0 2px 12px rgba(0,0,0,0.8)',
              }}
            >
              Pessoas reais cruzando sua porta e gerando oportunidades de venda.
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 5 (42.0s–51.0s | Frames 2520–3060): APLICAÇÃO EM MÚLTIPLOS SEGMENTOS  */}
      {/* ========================================================================= */}
      {frame >= TIMELINE.CENA_5_SEGMENTOS.start && frame < TIMELINE.CENA_5_SEGMENTOS.end && (
        <AbsoluteFill>
          {(() => {
            // Alterna 3 comércios com fluidez
            let storeType: 'barber' | 'restaurant' | 'clinic' = 'barber';
            let storeTitle = 'BARBEARIA ESTILO';
            let innerRig = (
              <div style={{ position: 'absolute', left: 450, top: 360, zIndex: 12 }}>
                <ProStickFigureRig scale={1.38} facing="left" poseMode="idle" mood="happy" clothingColor="#EF4444" />
              </div>
            );
            let badgeText = 'Agendamento Confirmado no WhatsApp';
            let badgeIcon = <Scissors size={24} color="#EF4444" />;

            if (frame >= 2700 && frame < 2880) {
              storeType = 'restaurant';
              storeTitle = 'RESTAURANTE & GASTRONOMIA';
              innerRig = (
                <div style={{ position: 'absolute', left: 450, top: 360, zIndex: 12 }}>
                  <ProStickFigureRig scale={1.38} facing="left" poseMode="idle" mood="happy" clothingColor="#F97316" />
                </div>
              );
              badgeText = 'Mesa Reservada & Pedido Delivery';
              badgeIcon = <Utensils size={24} color="#F97316" />;
            } else if (frame >= 2880) {
              storeType = 'clinic';
              storeTitle = 'CLÍNICA & CONSULTÓRIO';
              innerRig = (
                <div style={{ position: 'absolute', left: 450, top: 360, zIndex: 12 }}>
                  <ProStickFigureRig scale={1.38} facing="left" poseMode="idle" mood="happy" clothingColor="#10B981" />
                </div>
              );
              badgeText = 'Consulta Agendada com Especialista';
              badgeIcon = <Stethoscope size={24} color="#10B981" />;
            }

            return (
              <CommercialStreetEnvironment
                storeType={storeType}
                storeName={storeTitle}
                doorOpenProgress={0.85}
                isBusy={true}
                panX={0}
                childrenInside={innerRig}
                childrenOutside={
                  <>
                    <ProStickFigureRig
                      x={interpolate(frame % 180, [0, 180], [-100, 360])}
                      previousX={interpolate((frame - 1) % 180, [0, 180], [-100, 360])}
                      y={330}
                      scale={1.44}
                      facing="right"
                      poseMode="procedural_walk"
                      mood="happy"
                      clothingColor="#FFFFFF"
                    />

                    {/* Notificação Flutuante de Resultado */}
                    <div
                      style={{
                        position: 'absolute',
                        left: 420,
                        top: 80,
                        padding: '14px 26px',
                        borderRadius: 24,
                        background: 'rgba(15, 23, 42, 0.96)',
                        border: '2px solid #F3C766',
                        boxShadow: '0 12px 35px rgba(243, 199, 102, 0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        zIndex: 70,
                      }}
                    >
                      {badgeIcon}
                      <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '1.9rem', fontWeight: 900, color: '#FFFFFF' }}>
                        {badgeText}
                      </span>
                    </div>
                  </>
                }
              />
            );
          })()}

          {/* Legenda Superior */}
          <div
            style={{
              position: 'absolute',
              top: 90,
              left: 40,
              right: 40,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              zIndex: 60,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '4.8rem',
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                textShadow: '0 4px 25px rgba(0, 0, 0, 0.95)',
              }}
            >
              FUNCIONA PARA{' '}
              <span style={{ color: '#F3C766' }}>O SEU SEGMENTO!</span>
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '2.2rem',
                fontWeight: 600,
                color: '#E2E8F0',
                textShadow: '0 2px 12px rgba(0,0,0,0.8)',
              }}
            >
              Comércio Local • Saúde • Beleza • Gastronomia • Serviços
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ========================================================================= */}
      {/* CENA 6 (51.0s–60.0s | Frames 3060–3600): AUTORIDADE & CTA LINKSTUDIO      */}
      {/* ========================================================================= */}
      {frame >= TIMELINE.CENA_6_ENCERRAMENTO.start && (
        <AbsoluteFill
          style={{
            background: 'radial-gradient(circle at 50% 40%, #151A28 0%, #05070D 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 40px',
            textAlign: 'center',
          }}
        >
          {/* Topo: Proposta de Atração */}
          <div style={{ marginBottom: 28, zIndex: 10 }}>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.9rem',
                fontWeight: 800,
                color: '#F3C766',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 10,
              }}
            >
              Quer atrair mais clientes para a sua empresa?
            </div>
            <h1
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '5.8rem',
                fontWeight: 900,
                color: '#FFFFFF',
                margin: 0,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
              }}
            >
              TRÁFEGO PAGO COM A{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #FFF0B3 0%, #F3C766 50%, #D4AF37 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                LINKSTUDIO.
              </span>
            </h1>
          </div>

          {/* Área Central: Logotipo Oficial da LinkStudio ladeado pelos personagens celebrando */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              marginBottom: 32,
              zIndex: 10,
            }}
          >
            {/* Personagem Esquerdo Celebrando */}
            <div style={{ position: 'absolute', left: 40, top: 40 }}>
              <ProStickFigureRig
                scale={1.35}
                facing="right"
                poseMode="waving"
                mood="happy"
                clothingColor="#D4AF37"
              />
            </div>

            {/* Logo LinkStudio Circular 3D */}
            <div
              style={{
                position: 'relative',
                width: 280,
                height: 280,
                borderRadius: '50%',
                padding: 7,
                background: 'linear-gradient(135deg, #F3C766 0%, #D4AF37 50%, #8C6D2D 100%)',
                boxShadow: '0 30px 80px rgba(0, 0, 0, 0.95), 0 0 60px rgba(243, 199, 102, 0.45)',
                transform: `scale(${Math.min(spring({ frame: frame - 3080, fps, config: { damping: 14, stiffness: 120 } }), 1)})`,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  backgroundColor: '#050508',
                }}
              >
                <Img
                  src={staticFile('images/logo.jpg')}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '50%',
                  }}
                />
              </div>
            </div>

            {/* Personagem Direito Celebrando */}
            <div style={{ position: 'absolute', right: 40, top: 40 }}>
              <ProStickFigureRig
                scale={1.35}
                facing="left"
                poseMode="waving"
                mood="happy"
                clothingColor="#F3C766"
              />
            </div>
          </div>

          {/* Proposta de Valor Confiável */}
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '2.5rem',
              color: '#F1F5F9',
              fontWeight: 600,
              marginBottom: 32,
              maxWidth: 780,
              lineHeight: 1.35,
              zIndex: 10,
            }}
          >
            Estratégia sob medida para colocar a sua marca no radar de quem quer comprar.
          </div>

          {/* Botão de Call to Action Oficial (WhatsApp + Link na Bio) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '24px 54px',
              borderRadius: 999,
              background: 'linear-gradient(135deg, #F3C766 0%, #D4AF37 100%)',
              boxShadow: '0 16px 50px rgba(212, 175, 55, 0.55)',
              zIndex: 10,
            }}
          >
            <MessageCircle size={32} color="#050508" strokeWidth={2.8} />
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '2.3rem',
                fontWeight: 900,
                color: '#050508',
                letterSpacing: '-0.01em',
              }}
            >
              Fale Conosco no WhatsApp • Link na Bio
            </span>
            <ArrowRight size={28} color="#050508" strokeWidth={2.8} />
          </div>

          {/* Rodapé Institucional */}
          <div
            style={{
              marginTop: 34,
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.5rem',
              color: 'rgba(255, 255, 255, 0.5)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              fontWeight: 700,
              zIndex: 10,
            }}
          >
            LinkStudio • Gestão de Tráfego Pago de Alta Performance
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
