import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { Film, Play, Sparkles, Box, Palette, Video, Layers, Wand2 } from 'lucide-react';
import { TechCore3D } from '../../components/three/TechCore3D';

export const Scene6Criatividade: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 60;

  // 1. Linha do tempo de edição (cabeça de reprodução avançando)
  const playheadX = interpolate(frame, [0, 660], [180, 1100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Showcase ativo:
  // Showcase 1: 3D Tech Core (frames 80 a 260)
  // Showcase 2: Personagem Cartoon Ilustrado (frames 260 a 440)
  // Showcase 3: Tipografia Cinética em Rede (frames 440 a 660)
  const currentShowcase = frame < 260 ? 1 : frame < 440 ? 2 : 3;

  // Transições suaves entre os showcases
  const showcaseTransition = spring({
    frame: frame % 180,
    fps,
    config: { damping: 14, mass: 0.7, stiffness: 140 },
  });

  // Títulos cinéticos por palavra-chave: PROGRAMAR -> DESENHAR -> ANIMAR -> CRIAR
  const title1Opacity = interpolate(frame, [10, 30, 140, 160], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const title2Opacity = interpolate(frame, [160, 180, 270, 290], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const title3Opacity = interpolate(frame, [290, 310, 420, 440], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const title4Spring = spring({
    frame: frame - 440,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
  });

  // Zoom final de transição (frames 610 a 660)
  const finalZoom = interpolate(frame, [610, 660], [1, 2.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'relative',
        width: 1920,
        height: 1080,
        backgroundColor: '#080B12',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
        transform: `scale(${finalZoom})`,
      }}
    >
      {/* TÍTULOS SUPERIORES SINCRONIZADOS */}
      <div
        style={{
          position: 'absolute',
          top: 32,
          left: 0,
          right: 0,
          zIndex: 50,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        {frame < 160 && (
          <div
            style={{
              opacity: title1Opacity,
              padding: '10px 32px',
              borderRadius: 30,
              backgroundColor: 'rgba(54, 120, 255, 0.2)',
              border: '1px solid rgba(54, 120, 255, 0.5)',
              fontSize: 26,
              fontWeight: 800,
              color: '#3678FF',
            }}
          >
            PROGRAMAR.
          </div>
        )}
        {frame >= 160 && frame < 290 && (
          <div
            style={{
              opacity: title2Opacity,
              padding: '10px 32px',
              borderRadius: 30,
              backgroundColor: 'rgba(0, 229, 255, 0.2)',
              border: '1px solid rgba(0, 229, 255, 0.5)',
              fontSize: 26,
              fontWeight: 800,
              color: '#00E5FF',
            }}
          >
            DESENHAR.
          </div>
        )}
        {frame >= 290 && frame < 440 && (
          <div
            style={{
              opacity: title3Opacity,
              padding: '10px 32px',
              borderRadius: 30,
              backgroundColor: 'rgba(152, 103, 255, 0.2)',
              border: '1px solid rgba(152, 103, 255, 0.5)',
              fontSize: 26,
              fontWeight: 800,
              color: '#9867FF',
            }}
          >
            ANIMAR.
          </div>
        )}
        {frame >= 440 && (
          <div
            style={{
              transform: `scale(${Math.min(1, Math.max(0, title4Spring))})`,
              padding: '12px 42px',
              borderRadius: 30,
              backgroundColor: 'rgba(0, 229, 255, 0.15)',
              border: '1.5px solid #00E5FF',
              boxShadow: '0 0 40px rgba(0, 229, 255, 0.4)',
              fontSize: 28,
              fontWeight: 900,
              color: '#F5F7FF',
            }}
          >
            CRIAR.
          </div>
        )}
      </div>

      {/* ÁREA CENTRAL: SUÍTE DE PRODUÇÃO AUDIOVISUAL */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 60,
          right: 60,
          bottom: 30,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {/* Painel Superior: Viewport de Pré-Visualização (Centro) + Inspetor de IA (Direita) */}
        <div style={{ flex: '0 0 68%', display: 'flex', gap: 20 }}>
          {/* VIEWPORT DA COMPOSIÇÃO DE VÍDEO (72%) */}
          <div
            style={{
              flex: '0 0 72%',
              backgroundColor: '#05070D',
              borderRadius: 18,
              border: '1.5px solid rgba(0, 229, 255, 0.3)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(0, 229, 255, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {/* Barra de Controles do Viewport */}
            <div
              style={{
                height: 42,
                backgroundColor: '#0D1322',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 20px',
                fontSize: 13,
                color: '#94A3B8',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Film size={16} color="#00E5FF" />
                <span style={{ color: '#F5F7FF', fontWeight: 700 }}>Viewport Master — 60.00 FPS</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ color: '#10B981', fontWeight: 600 }}>Renderização em GPU D3D11</span>
                <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#10B981' }} />
              </div>
            </div>

            {/* Conteúdo Dinâmico do Viewport (Alternando entre os 3 Showcases) */}
            <div
              style={{
                flex: 1,
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              {/* SHOWCASE 1: NÚCLEO 3D THREE.JS */}
              {currentShowcase === 1 && (
                <div
                  style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <TechCore3D
                    color="#00E5FF"
                    wireframeColor="#9867FF"
                    speed={1.5}
                    scale={1.2}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 24,
                      padding: '8px 20px',
                      borderRadius: 20,
                      backgroundColor: 'rgba(0, 0, 0, 0.7)',
                      border: '1px solid rgba(0, 229, 255, 0.4)',
                      color: '#00E5FF',
                      fontSize: 14,
                      fontWeight: 700,
                    }}
                  >
                    1. Tridimensional Volumétrico & Shaders PBR
                  </div>
                </div>
              )}

              {/* SHOWCASE 2: CENA CARTOON FUTURISTA */}
              {currentShowcase === 2 && (
                <div
                  style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'radial-gradient(circle, rgba(16, 26, 46, 0.9) 0%, #05070D 80%)',
                  }}
                >
                  <div
                    style={{
                      width: 140,
                      height: 140,
                      borderRadius: '50%',
                      backgroundColor: '#3678FF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 0 60px #3678FF',
                      transform: `translateY(${Math.sin(frame * 0.1) * 12}px) scale(${showcaseTransition})`,
                    }}
                  >
                    <Box size={72} color="#FFFFFF" />
                  </div>
                  <div
                    style={{
                      marginTop: 24,
                      fontSize: 28,
                      fontWeight: 800,
                      color: '#F5F7FF',
                    }}
                  >
                    Personagens & Ambientes Ilustrados
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 24,
                      padding: '8px 20px',
                      borderRadius: 20,
                      backgroundColor: 'rgba(0, 0, 0, 0.7)',
                      border: '1px solid rgba(54, 120, 255, 0.4)',
                      color: '#3678FF',
                      fontSize: 14,
                      fontWeight: 700,
                    }}
                  >
                    2. Cinemática Inversa & Biomecânica Determinística
                  </div>
                </div>
              )}

              {/* SHOWCASE 3: TIPOGRAFIA CINÉTICA EM REDE */}
              {currentShowcase === 3 && (
                <div
                  style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'radial-gradient(circle, rgba(152, 103, 255, 0.15) 0%, #05070D 80%)',
                  }}
                >
                  <div
                    style={{
                      fontSize: 64,
                      fontWeight: 900,
                      letterSpacing: '-0.02em',
                      color: '#F5F7FF',
                      textAlign: 'center',
                      lineHeight: 1.1,
                      transform: `scale(${1 + Math.sin(frame * 0.08) * 0.05})`,
                    }}
                  >
                    MOTION DESIGN <br />
                    <span style={{ color: '#00E5FF' }}>TOTALMENTE EDITÁVEL</span>
                  </div>

                  <div
                    style={{
                      position: 'absolute',
                      bottom: 24,
                      padding: '8px 20px',
                      borderRadius: 20,
                      backgroundColor: 'rgba(0, 0, 0, 0.7)',
                      border: '1px solid rgba(152, 103, 255, 0.4)',
                      color: '#9867FF',
                      fontSize: 14,
                      fontWeight: 700,
                    }}
                  >
                    3. Tipografia Cinética Editorial & Física de Molas
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* PAINEL LATERAL DE COMANDOS DA IA (28%) */}
          <div
            style={{
              flex: '0 0 28%',
              backgroundColor: '#0D1424',
              borderRadius: 18,
              border: '1px solid rgba(255, 255, 255, 0.08)',
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Wand2 size={20} color="#00E5FF" />
              <span style={{ fontSize: 16, fontWeight: 700, color: '#F5F7FF' }}>Comando Criativo de IA</span>
            </div>

            <div
              style={{
                padding: '16px 18px',
                borderRadius: 14,
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(0, 229, 255, 0.3)',
                fontSize: 14,
                lineHeight: 1.5,
                color: '#00E5FF',
                fontWeight: 600,
              }}
            >
              "Crie uma animação tecnológica com partículas, luzes, tipografia cinética e transições cinematográficas."
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#64748B' }}>CAMADAS ATIVAS NA TIMELINE</div>
              {[
                { name: 'Camada 3D Volumétrica', color: '#00E5FF' },
                { name: 'Simulação Física de Partículas', color: '#3678FF' },
                { name: 'Textos Cinéticos & Glitch', color: '#9867FF' },
                { name: 'Mixagem Master de Áudio SFX', color: '#10B981' },
              ].map((layer, idx) => (
                <div
                  key={`layer-${idx}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    fontSize: 13,
                    color: '#F5F7FF',
                    padding: '8px 12px',
                    borderRadius: 8,
                    backgroundColor: 'rgba(255, 255, 255, 0.02)',
                    borderLeft: `3px solid ${layer.color}`,
                  }}
                >
                  <Layers size={14} color={layer.color} />
                  <span>{layer.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Painel Inferior: Timeline de Animação com Faixas e Marcadores */}
        <div
          style={{
            flex: '0 0 30%',
            backgroundColor: '#0D1424',
            borderRadius: 18,
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '16px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Régua da Timeline */}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#64748B', fontWeight: 600 }}>
            <span>00:00:00 (Frame 0)</span>
            <span>00:00:03 (Frame 180)</span>
            <span>00:00:06 (Frame 360)</span>
            <span>00:00:09 (Frame 540)</span>
            <span>00:00:11 (Frame 660)</span>
          </div>

          {/* Faixas da Timeline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, position: 'relative' }}>
            {/* Faixa 1: Objetos 3D */}
            <div style={{ height: 26, borderRadius: 6, backgroundColor: 'rgba(0, 229, 255, 0.15)', border: '1px solid rgba(0, 229, 255, 0.4)', padding: '0 12px', display: 'flex', alignItems: 'center', fontSize: 12, color: '#00E5FF', fontWeight: 700 }}>
              Faixa 1 · TechCore3D.tsx (Chaveamento de Rotação)
            </div>
            {/* Faixa 2: Tipografia Cinética */}
            <div style={{ height: 26, borderRadius: 6, backgroundColor: 'rgba(54, 120, 255, 0.15)', border: '1px solid rgba(54, 120, 255, 0.4)', padding: '0 12px', display: 'flex', alignItems: 'center', fontSize: 12, color: '#3678FF', fontWeight: 700 }}>
              Faixa 2 · KineticText (Curvas de Spring Physics)
            </div>
            {/* Faixa 3: Sound Design com Espectrograma Harmônico Fable 5.5 */}
            <div
              style={{
                height: 32,
                borderRadius: 6,
                backgroundColor: 'rgba(152, 103, 255, 0.15)',
                border: '1px solid rgba(152, 103, 255, 0.4)',
                padding: '0 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 12,
                color: '#9867FF',
                fontWeight: 700,
              }}
            >
              <span>Faixa 3 · Master SFX (Síntese Procedural & 16 Bandas Harmônicas)</span>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 20 }}>
                {[...Array(16)].map((_, i) => {
                  const h = Math.max(4, Math.round(Math.abs(Math.sin(frame * 0.15 + i * 0.4)) * 18));
                  return (
                    <div
                      key={i}
                      style={{
                        width: 4,
                        height: `${h}px`,
                        borderRadius: 2,
                        backgroundColor: i < 5 ? '#38BDF8' : i < 11 ? '#A855F7' : '#10B981',
                        boxShadow: `0 0 6px ${i < 5 ? '#38BDF8' : '#A855F7'}`,
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Cabeça de Leitura Vermelha da Timeline (Playhead) */}
            <div
              style={{
                position: 'absolute',
                top: -10,
                bottom: -10,
                left: playheadX,
                width: 2,
                backgroundColor: '#EF4444',
                boxShadow: '0 0 10px #EF4444',
                zIndex: 40,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: -6,
                  width: 14,
                  height: 14,
                  backgroundColor: '#EF4444',
                  borderRadius: '50%',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

