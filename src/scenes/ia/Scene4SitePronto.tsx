import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { Globe, ArrowRight, ShieldCheck, Zap, Sparkles, Smartphone, Check, Layout, Layers, MousePointer } from 'lucide-react';
import { computeIsometricCardStyle, computeDeviceSnapPhysics } from '../../utilities/fableLaunchTrailer';

export const Scene4SitePronto: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 60;

  // Snapping de hardware do mockup mobile aos 480 frames
  const mobileSnap = computeDeviceSnapPhysics(frame, 480, 260);

  // 1. Câmera: Visão Geral (0-160) -> Zoom Hero (160-320) -> Scroll Serviços (320-480) -> Mockup Mobile (480-720)
  const cameraScale = interpolate(frame, [0, 60, 160, 260, 320, 480], [0.92, 1, 1, 1.15, 1.15, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Inclinação 3D dinâmica de acordo com a posição da câmera
  const tiltX = interpolate(frame, [0, 160, 460, 720], [0, 8, 10, 4]);
  const tiltY = interpolate(frame, [0, 160, 460, 720], [0, -6, -8, -2]);

  const scrollY = interpolate(frame, [280, 440], [0, 240], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Cursor animado clicando no botão (frames 220 a 270)
  const cursorX = interpolate(frame, [180, 240], [1200, 960], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(frame, [180, 240], [700, 480], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const isClicked = frame >= 240 && frame < 300;

  // Mockup Mobile deslizando da direita (frames 460 a 720)
  const mobileSlide = spring({
    frame: frame - 470,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 120 },
  });

  // Desktop reduz ligeiramente a largura para acomodar o mobile ao lado
  const desktopWidth = interpolate(frame, [460, 560], [1760, 1260], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Títulos cinéticos
  const title1Opacity = interpolate(frame, [10, 30, 160, 180], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const title2Spring = spring({
    frame: frame - 180,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
  });
  const title2Opacity = interpolate(frame, [180, 200, 340, 360], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const title3Spring = spring({
    frame: frame - 360,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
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
      }}
    >
      {/* TÍTULOS SUPERIORES */}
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
        {frame < 180 ? (
          <div
            style={{
              opacity: title1Opacity,
              padding: '10px 32px',
              borderRadius: 30,
              backgroundColor: 'rgba(16, 26, 46, 0.9)',
              border: '1px solid rgba(0, 229, 255, 0.4)',
              boxShadow: '0 0 35px rgba(0, 229, 255, 0.2)',
              fontSize: 26,
              fontWeight: 800,
              color: '#00E5FF',
            }}
          >
            UMA IDEIA.
          </div>
        ) : frame < 360 ? (
          <div
            style={{
              transform: `scale(${Math.min(1, Math.max(0, title2Spring))})`,
              opacity: title2Opacity,
              padding: '10px 32px',
              borderRadius: 30,
              backgroundColor: 'rgba(54, 120, 255, 0.2)',
              border: '1px solid rgba(54, 120, 255, 0.5)',
              boxShadow: '0 0 35px rgba(54, 120, 255, 0.3)',
              fontSize: 26,
              fontWeight: 800,
              color: '#3678FF',
            }}
          >
            UM SITE.
          </div>
        ) : (
          <div
            style={{
              transform: `scale(${Math.min(1, Math.max(0, title3Spring))})`,
              padding: '10px 36px',
              borderRadius: 30,
              backgroundColor: 'rgba(152, 103, 255, 0.2)',
              border: '1px solid rgba(152, 103, 255, 0.5)',
              boxShadow: '0 0 40px rgba(152, 103, 255, 0.3)',
              fontSize: 26,
              fontWeight: 800,
              color: '#F5F7FF',
            }}
          >
            UMA <span style={{ color: '#00E5FF' }}>EXPERIÊNCIA DIGITAL.</span>
          </div>
        )}
      </div>

      {/* ÁREA DE EXIBIÇÃO: NAVEGADOR DESKTOP + MOCKUP MOBILE COM PERSPECTIVA 3D */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 80,
          right: 80,
          bottom: 40,
          display: 'flex',
          gap: 40,
          alignItems: 'center',
          justifyContent: 'center',
          perspective: 1400,
          transform: `scale(${cameraScale}) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translate(${mobileSnap.cameraShakePixels}px, ${mobileSnap.cameraShakePixels}px)`,
          transformOrigin: 'center center',
        }}
      >
        {/* ===================================================================== */}
        {/* NAVEGADOR WEB DESKTOP */}
        {/* ===================================================================== */}
        <div
          style={{
            width: desktopWidth,
            height: '100%',
            backgroundColor: '#0D1424',
            borderRadius: 22,
            border: '2px solid rgba(0, 229, 255, 0.4)',
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.75), 0 0 40px rgba(0, 229, 255, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            transition: 'width 0.4s ease',
          }}
        >
          {/* Barra do Navegador */}
          <div
            style={{
              height: 52,
              backgroundColor: '#101A2E',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 24px',
              gap: 20,
            }}
          >
            {/* Pontos de controle da janela */}
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
              <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
              <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#27C93F' }} />
            </div>

            {/* Barra de URL segura */}
            <div
              style={{
                flex: 1,
                maxWidth: 520,
                height: 32,
                borderRadius: 8,
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 16px',
                gap: 10,
                fontSize: 13,
                color: '#94A3B8',
              }}
            >
              <Globe size={15} color="#00E5FF" />
              <span>https://novacorp.digital</span>
              <span style={{ marginLeft: 'auto', color: '#10B981', fontSize: 11, fontWeight: 700 }}>SSL 100% SEGURO</span>
            </div>
          </div>

          {/* Conteúdo Renderizado da Página Web */}
          <div
            style={{
              flex: 1,
              backgroundColor: '#090E1A',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <div
              style={{
                transform: `translateY(-${scrollY}px)`,
                display: 'flex',
                flexDirection: 'column',
                gap: 50,
                padding: '40px 60px',
              }}
            >
              {/* Header do Site */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      backgroundColor: '#3678FF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Zap size={24} color="#FFFFFF" />
                  </div>
                  <span style={{ fontSize: 24, fontWeight: 900, color: '#F5F7FF', letterSpacing: '-0.02em' }}>
                    NOVA<span style={{ color: '#00E5FF' }}>CORP</span>
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 32, fontSize: 15, fontWeight: 600, color: '#94A3B8' }}>
                  <span style={{ color: '#00E5FF' }}>Soluções</span>
                  <span>Produtos</span>
                  <span>Sobre</span>
                  <span>Contato</span>
                  <div
                    style={{
                      padding: '10px 22px',
                      borderRadius: 10,
                      backgroundColor: '#3678FF',
                      color: '#FFFFFF',
                      fontWeight: 700,
                    }}
                  >
                    Área do Cliente
                  </div>
                </div>
              </div>

              {/* Hero Section */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 880 }}>
                <div
                  style={{
                    alignSelf: 'flex-start',
                    padding: '6px 16px',
                    borderRadius: 20,
                    backgroundColor: 'rgba(0, 229, 255, 0.1)',
                    border: '1px solid rgba(0, 229, 255, 0.3)',
                    color: '#00E5FF',
                    fontSize: 13,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <Sparkles size={14} />
                  <span>Plataforma Digital de Próxima Geração</span>
                </div>

                <div
                  style={{
                    fontSize: 54,
                    fontWeight: 900,
                    color: '#F5F7FF',
                    lineHeight: 1.15,
                    letterSpacing: '-0.03em',
                  }}
                >
                  Transforme Ideias Complexas em <span style={{ color: '#00E5FF' }}>Software de Alto Padrão</span>.
                </div>

                <div style={{ fontSize: 18, color: '#94A3B8', lineHeight: 1.5, maxWidth: 680 }}>
                  Criado em minutos com inteligência artificial: arquitetura pronta, componentes reutilizáveis e performance garantida para sua empresa.
                </div>

                {/* Botão de Ação Interativo */}
                <div style={{ display: 'flex', gap: 16, marginTop: 10 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '16px 36px',
                      borderRadius: 14,
                      backgroundColor: isClicked ? '#00E5FF' : '#3678FF',
                      color: isClicked ? '#080B12' : '#FFFFFF',
                      fontSize: 18,
                      fontWeight: 800,
                      boxShadow: isClicked ? '0 0 35px #00E5FF' : '0 10px 30px rgba(54, 120, 255, 0.4)',
                      transform: isClicked ? 'scale(0.96)' : 'scale(1)',
                    }}
                  >
                    <span>Começar Projeto Agora</span>
                    <ArrowRight size={20} />
                  </div>
                </div>
              </div>

              {/* Seção de Serviços / Cards Modulares */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginTop: 20 }}>
                {[
                  {
                    icon: <Layout size={26} color="#00E5FF" />,
                    title: 'Interfaces Imersivas',
                    desc: 'Design responsivo adaptável para web, tablets e smartphones.',
                  },
                  {
                    icon: <Zap size={26} color="#3678FF" />,
                    title: 'Performance 60 FPS',
                    desc: 'Carregamento ultrarrápido com código limpo e otimizado.',
                  },
                  {
                    icon: <ShieldCheck size={26} color="#9867FF" />,
                    title: 'Segurança Total',
                    desc: 'Infraestrutura blindada com autenticação e proteção de dados.',
                  },
                ].map((srv, idx) => (
                  <div
                    key={`srv-card-${idx}`}
                    style={{
                      padding: 24,
                      borderRadius: 16,
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 14,
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {srv.icon}
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 700, color: '#F5F7FF' }}>{srv.title}</div>
                    <div style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.5 }}>{srv.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cursor virtual interagindo */}
            {frame >= 180 && frame < 310 && (
              <div
                style={{
                  position: 'absolute',
                  left: cursorX,
                  top: cursorY,
                  zIndex: 80,
                  pointerEvents: 'none',
                  filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.5))',
                }}
              >
                <MousePointer size={32} color="#00E5FF" fill="#00E5FF" />
              </div>
            )}
          </div>
        </div>

        {/* ===================================================================== */}
        {/* MOCKUP SMARTPHONE MOBILE (SURGE AOS 470 FRAMES) */}
        {/* ===================================================================== */}
        {frame >= 460 && (
          <div
            style={{
              width: 380,
              height: 760,
              backgroundColor: '#0F172A',
              borderRadius: 48,
              border: `4px solid ${mobileSnap.ledGlowScale > 0 ? '#00E5FF' : '#334155'}`,
              boxShadow: mobileSnap.ledGlowScale > 0 
                ? '0 30px 80px rgba(0, 0, 0, 0.8), 0 0 60px rgba(0, 229, 255, 0.6)' 
                : '0 30px 80px rgba(0, 0, 0, 0.8), 0 0 40px rgba(54, 120, 255, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              transform: `translateX(${(1 - mobileSlide) * 200 + mobileSnap.offsetPixels * 0.1}px) scale(${mobileSlide})`,
              opacity: mobileSlide,
              position: 'relative',
            }}
          >
            {/* Notch do celular */}
            <div
              style={{
                width: 140,
                height: 24,
                backgroundColor: '#1E293B',
                borderRadius: '0 0 16px 16px',
                alignSelf: 'center',
                zIndex: 60,
              }}
            />

            {/* Conteúdo Mobile Adaptado */}
            <div
              style={{
                flex: 1,
                padding: '24px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
                backgroundColor: '#090E1A',
                overflow: 'hidden',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 18, fontWeight: 800, color: '#F5F7FF' }}>NOVA<span style={{ color: '#00E5FF' }}>CORP</span></span>
                <Smartphone size={20} color="#00E5FF" />
              </div>

              <div style={{ fontSize: 26, fontWeight: 900, color: '#F5F7FF', lineHeight: 1.2 }}>
                Tudo pronto para <span style={{ color: '#00E5FF' }}>Mobile</span>.
              </div>

              <div
                style={{
                  padding: 16,
                  borderRadius: 14,
                  backgroundColor: 'rgba(54, 120, 255, 0.1)',
                  border: '1px solid rgba(54, 120, 255, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <Check size={20} color="#10B981" />
                <span style={{ fontSize: 13, color: '#F5F7FF', fontWeight: 600 }}>Layout 100% Responsivo</span>
              </div>

              <div
                style={{
                  padding: '14px 20px',
                  borderRadius: 12,
                  backgroundColor: '#3678FF',
                  color: '#FFFFFF',
                  textAlign: 'center',
                  fontWeight: 700,
                  fontSize: 15,
                  marginTop: 'auto',
                }}
              >
                Acessar Aplicativo
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

