import React from 'react';
import {
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  Audio,
  staticFile,
} from 'remotion';
import { PlaquinhaSmart3D } from '../three/PlaquinhaSmart3D';
import { Wifi, Star, ExternalLink, ArrowRight } from 'lucide-react';

export const PlaquinhaScene3NFC: React.FC = () => {
  const rawFrame = useCurrentFrame();
  const speed = 840 / 435; // Voz enérgica ZYCQDYoXnl78dNdU6JeG (pausa ~1.23s)
  const frame = Math.round(rawFrame * speed);
  const { fps } = useVideoConfig();

  // Movimento de aproximação do smartphone:
  // Inicia fora da tela à direita e entra suavemente até se posicionar ao lado da plaquinha
  const phoneEnter = spring({
    frame: frame - 40,
    fps,
    config: { damping: 18, stiffness: 75 },
  });
  const phoneX = interpolate(phoneEnter, [0, 1], [420, 0]);
  const phoneRot = interpolate(phoneEnter, [0, 1], [8, -4]);

  // Pulso NFC ativo a partir do frame 140
  const isNfcActive = frame >= 140 && frame <= 580;
  const nfcIntensity = isNfcActive
    ? interpolate(frame, [140, 170, 540, 580], [0, 1, 1, 0], { extrapolateRight: 'clamp' })
    : 0;

  // Notificação NFC descendo DENTRO da tela do celular a partir do frame 220
  const notifSpring = spring({
    frame: frame - 220,
    fps,
    config: { damping: 15, stiffness: 110 },
  });
  const notifY = interpolate(notifSpring, [0, 1], [-90, 0]);
  const notifOpacity = interpolate(notifSpring, [0, 1], [0, 1]);

  // Toque na notificação no frame 380
  const tapSpring = spring({
    frame: frame - 380,
    fps,
    config: { damping: 12, stiffness: 160 },
  });
  const tapScale = interpolate(tapSpring, [0, 0.5, 1], [1, 0.94, 1]);

  // Transição para página web do Google Reviews no frame 430
  const showReviewPage = frame >= 430;
  const pageTransition = spring({
    frame: frame - 430,
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const pageOpacity = interpolate(pageTransition, [0, 1], [0, 1]);
  const pageY = interpolate(pageTransition, [0, 1], [40, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 50% 30%, #1e293b 0%, #0f172a 60%, #020617 100%)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '120px 60px 90px 60px',
        boxSizing: 'border-box',
      }}
    >
      <Audio
        src={staticFile('audio/plaquinha_google/cena3.mp3')}
        startFrom={0}
        volume={1.0}
      />

      {/* Superfície do Balcão Comercial com Reflexo Suave */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '38%',
          background: 'linear-gradient(180deg, #334155 0%, #1e293b 45%, #0f172a 100%)',
          borderTop: '2px solid rgba(148, 163, 184, 0.25)',
          boxShadow: '0 -20px 50px rgba(0,0,0,0.5)',
        }}
      />

      {/* Cabeçalho */}
      <div
        style={{
          zIndex: 10,
          textAlign: 'center',
          maxWidth: 960,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 24px',
            borderRadius: 9999,
            background: 'rgba(0, 229, 255, 0.15)',
            border: '1px solid rgba(0, 229, 255, 0.4)',
            color: '#00e5ff',
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: 20,
          }}
        >
          <Wifi size={26} color="#00e5ff" />
          Tecnologia Sem Contato NFC
        </div>

        <h1
          style={{
            fontSize: '5.0rem',
            lineHeight: 1.1,
            fontWeight: 900,
            color: '#ffffff',
            margin: 0,
            letterSpacing: '-0.02em',
          }}
        >
          NFC — <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #00e5ff 0%, #3b82f6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            APROXIMOU, ACESSOU!
          </span>
        </h1>
      </div>

      {/* Plaquinha 3D pura (sem suporte em L, espessura 2mm, cantos arredondados, margem segura) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 5,
        }}
      >
        <PlaquinhaSmart3D
          model="azul"
          position={[-0.95, -0.22, 0]}
          rotation={[0.08, 0.22, 0]}
          scale={0.72}
          cameraZ={11.0}
          nfcPulse={nfcIntensity}
          lightIntensity={1.35}
        />
      </div>

      {/* Smartphone Realista com Notificação NFC Dentro da Própria Tela */}
      <div
        style={{
          position: 'absolute',
          right: '5%',
          bottom: '12%',
          width: 480,
          height: 980,
          zIndex: 15,
          transform: `translateX(${phoneX}px) rotate(${phoneRot}deg)`,
          borderRadius: 52,
          background: '#090a0f',
          padding: 12,
          boxShadow: '0 30px 80px rgba(0,0,0,0.85), 0 0 40px rgba(0, 229, 255, 0.15)',
          border: '3.5px solid #334155',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
        }}
      >
        {/* Tela do Celular (Bordas e Proporção Realistas) */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: 42,
            background: 'linear-gradient(180deg, #111827 0%, #030712 100%)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Dynamic Island / Câmera Frontal */}
          <div
            style={{
              position: 'absolute',
              top: 14,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 130,
              height: 32,
              borderRadius: 20,
              background: '#000000',
              zIndex: 30,
            }}
          />

          {/* Notificação NFC do Sistema (TOTALMENTE DENTRO DA TELA DO APARELHO) */}
          {!showReviewPage ? (
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                padding: '68px 20px 20px 20px',
                boxSizing: 'border-box',
              }}
            >
              {frame >= 220 && (
                <div
                  style={{
                    transform: `translateY(${notifY}px) scale(${tapScale})`,
                    opacity: notifOpacity,
                    borderRadius: 24,
                    background: 'rgba(30, 41, 59, 0.94)',
                    border: '1.5px solid rgba(0, 229, 255, 0.6)',
                    boxShadow: '0 12px 30px rgba(0,0,0,0.6), 0 0 20px rgba(0, 229, 255, 0.3)',
                    padding: '16px 18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    backdropFilter: 'blur(16px)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 10,
                        background: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#4285f4',
                        fontWeight: 900,
                        fontSize: 22,
                        boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                      }}
                    >
                      G
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 16, color: '#94a3b8', fontWeight: 600 }}>
                        Tag NFC Detectada
                      </div>
                      <div style={{ fontSize: 19, color: '#ffffff', fontWeight: 800 }}>
                        Avaliação no Google
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderTop: '1px solid rgba(255,255,255,0.1)',
                      paddingTop: 8,
                    }}
                  >
                    <span style={{ fontSize: 15, color: '#00e5ff', fontWeight: 700 }}>
                      Toque para abrir link
                    </span>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                        color: '#ffffff',
                        fontSize: 15,
                        fontWeight: 700,
                      }}
                    >
                      Abrir <ArrowRight size={14} />
                    </div>
                  </div>
                </div>
              )}

              {/* Indicador de Toque do Dedo */}
              {frame >= 370 && frame < 430 && (
                <div
                  style={{
                    position: 'absolute',
                    top: 125,
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 48,
                    height: 48,
                    borderRadius: 9999,
                    background: 'rgba(0, 229, 255, 0.35)',
                    border: '2px solid #00e5ff',
                    boxShadow: '0 0 20px #00e5ff',
                    pointerEvents: 'none',
                  }}
                />
              )}
            </div>
          ) : (
            /* Página de Avaliação do Google Aberta Dentro do Celular */
            <div
              style={{
                width: '100%',
                height: '100%',
                background: '#ffffff',
                paddingTop: 54,
                display: 'flex',
                flexDirection: 'column',
                opacity: pageOpacity,
                transform: `translateY(${pageY}px)`,
                boxSizing: 'border-box',
              }}
            >
              {/* Barra do Navegador */}
              <div
                style={{
                  padding: '12px 18px',
                  background: '#f8fafc',
                  borderBottom: '1px solid #e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    background: '#e2e8f0',
                    borderRadius: 8,
                    padding: '6px 12px',
                    fontSize: 14,
                    color: '#475569',
                    fontWeight: 600,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  🔒 g.page/linkstudio/review
                </div>
              </div>

              {/* Conteúdo Google Review */}
              <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 10,
                      background: '#4285f4',
                      color: '#ffffff',
                      fontWeight: 900,
                      fontSize: 22,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    G
                  </div>
                  <div>
                    <div style={{ fontSize: 19, fontWeight: 800, color: '#0f172a' }}>
                      Seu Estabelecimento
                    </div>
                    <div style={{ fontSize: 14, color: '#64748b' }}>
                      Google Avaliações
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 10,
                    padding: '12px 0',
                  }}
                >
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={28} fill="#fbbf24" color="#fbbf24" />
                  ))}
                </div>

                <div
                  style={{
                    padding: '12px',
                    borderRadius: 12,
                    background: '#f1f5f9',
                    fontSize: 15,
                    color: '#334155',
                    lineHeight: 1.4,
                  }}
                >
                  Compartilhe sua experiência neste estabelecimento...
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Legenda Informativa no Rodapé */}
      <div
        style={{
          zIndex: 10,
          background: 'rgba(15, 23, 42, 0.85)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          padding: '18px 36px',
          borderRadius: 9999,
          backdropFilter: 'blur(12px)',
        }}
      >
        <span style={{ fontSize: 28, color: '#f8fafc', fontWeight: 600 }}>
          Sem digitar links • Apenas encoste o celular • Instantâneo
        </span>
      </div>
    </div>
  );
};
