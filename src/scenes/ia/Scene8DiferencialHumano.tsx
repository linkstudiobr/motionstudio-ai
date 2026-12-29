import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { Bot, Globe, LayoutDashboard, Film, Sparkles, CheckCircle2, UserCheck, Zap } from 'lucide-react';

export const Scene8DiferencialHumano: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 60;

  // 1. Câmera orbital lenta (rotação suave de 3D)
  const cameraRotateY = Math.sin(frame * 0.02) * 6;
  const cameraZoom = interpolate(frame, [0, 480], [0.95, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Aparição dos hologramas flutuantes ao redor do criador
  const holo1Spring = spring({ frame: frame - 20, fps, config: { damping: 14, mass: 0.7, stiffness: 130 } });
  const holo2Spring = spring({ frame: frame - 50, fps, config: { damping: 14, mass: 0.7, stiffness: 130 } });
  const holo3Spring = spring({ frame: frame - 80, fps, config: { damping: 14, mass: 0.7, stiffness: 130 } });

  // 3. Títulos cinéticos sincronizados
  const title1Opacity = interpolate(frame, [15, 35, 220, 240], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const title2Spring = spring({
    frame: frame - 240,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
  });

  // Flutuação orgânica dos hologramas
  const floatY1 = Math.sin(frame * 0.06) * 10;
  const floatY2 = Math.cos(frame * 0.05) * 12;
  const floatY3 = Math.sin(frame * 0.07 + 1) * 10;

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
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      }}
    >
      {/* Luz volumétrica de fundo */}
      <div
        style={{
          position: 'absolute',
          width: 1300,
          height: 1300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 229, 255, 0.12) 0%, rgba(54, 120, 255, 0.06) 40%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      {/* TÍTULOS SUPERIORES */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 0,
          right: 0,
          zIndex: 50,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        {frame < 240 ? (
          <div
            style={{
              opacity: title1Opacity,
              padding: '12px 36px',
              borderRadius: 30,
              backgroundColor: 'rgba(16, 26, 46, 0.9)',
              border: '1px solid rgba(54, 120, 255, 0.4)',
              boxShadow: '0 0 35px rgba(54, 120, 255, 0.25)',
              fontSize: 30,
              fontWeight: 800,
              color: '#F5F7FF',
            }}
          >
            A IA É A <span style={{ color: '#00E5FF' }}>FERRAMENTA.</span>
          </div>
        ) : (
          <div
            style={{
              transform: `scale(${Math.min(1, Math.max(0, title2Spring))})`,
              padding: '12px 42px',
              borderRadius: 30,
              backgroundColor: 'rgba(0, 229, 255, 0.15)',
              border: '1.5px solid #00E5FF',
              boxShadow: '0 0 40px rgba(0, 229, 255, 0.4)',
              fontSize: 32,
              fontWeight: 900,
              color: '#F5F7FF',
            }}
          >
            SABER USÁ-LA É O <span style={{ color: '#00E5FF' }}>DIFERENCIAL.</span>
          </div>
        )}
      </div>

      {/* ESPAÇO 3D: CRIADOR HUMANO + 3 HOLOGRAMAS FLUTUANTES */}
      <div
        style={{
          position: 'relative',
          zIndex: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${cameraZoom}) rotateY(${cameraRotateY}deg)`,
          perspective: 1000,
          width: '100%',
          height: '100%',
        }}
      >
        {/* Linhas de conexão luminosas entre o criador e os hologramas */}
        <svg
          width="1920"
          height="1080"
          style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none', zIndex: 15 }}
        >
          <line x1="960" y1="520" x2="380" y2={500 + floatY1} stroke="#00E5FF" strokeWidth="2" strokeDasharray="6 8" opacity="0.6" />
          <line x1="960" y1="460" x2="960" y2={240 + floatY2} stroke="#3678FF" strokeWidth="2.5" strokeDasharray="6 8" opacity="0.7" />
          <line x1="960" y1="520" x2="1540" y2={500 + floatY3} stroke="#9867FF" strokeWidth="2" strokeDasharray="6 8" opacity="0.6" />
        </svg>

        {/* =================================================================== */}
        {/* HOLOGRAMA 1 (ESQUERDA): O SITE MODERNO RESPONSIVO */}
        {/* =================================================================== */}
        <div
          style={{
            position: 'absolute',
            left: 200,
            top: 360 + floatY1,
            zIndex: 25,
            width: 360,
            padding: 24,
            borderRadius: 20,
            backgroundColor: 'rgba(16, 26, 46, 0.85)',
            border: '1.5px solid rgba(0, 229, 255, 0.4)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7), 0 0 30px rgba(0, 229, 255, 0.25)',
            backdropFilter: 'blur(12px)',
            transform: `scale(${holo1Spring}) rotateY(15deg)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Globe size={22} color="#00E5FF" />
            <span style={{ fontSize: 18, fontWeight: 800, color: '#F5F7FF' }}>Projeto 1: Site Web</span>
          </div>
          <div style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.4 }}>
            Landing page de alto padrão, responsiva e pronta para múltiplos dispositivos.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#00E5FF', fontWeight: 700 }}>
            <CheckCircle2 size={16} />
            <span>Criado a partir de uma descrição</span>
          </div>
        </div>

        {/* =================================================================== */}
        {/* HOLOGRAMA 2 (TOPO): O SISTEMA COMPLETO DE GESTÃO SAAS */}
        {/* =================================================================== */}
        <div
          style={{
            position: 'absolute',
            top: 150 + floatY2,
            zIndex: 25,
            width: 420,
            padding: 24,
            borderRadius: 20,
            backgroundColor: 'rgba(16, 26, 46, 0.85)',
            border: '1.5px solid rgba(54, 120, 255, 0.4)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7), 0 0 35px rgba(54, 120, 255, 0.3)',
            backdropFilter: 'blur(12px)',
            transform: `scale(${holo2Spring})`,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <LayoutDashboard size={22} color="#3678FF" />
            <span style={{ fontSize: 18, fontWeight: 800, color: '#F5F7FF' }}>Projeto 2: Sistema SaaS</span>
          </div>
          <div style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.4 }}>
            Painel de agendamentos, clientes, financeiro e integrações reais de banco de dados.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#3678FF', fontWeight: 700 }}>
            <Zap size={16} />
            <span>Resolvendo problemas reais de negócios</span>
          </div>
        </div>

        {/* =================================================================== */}
        {/* HOLOGRAMA 3 (DIREITA): A ANIMAÇÃO MOTION DESIGN 3D */}
        {/* =================================================================== */}
        <div
          style={{
            position: 'absolute',
            right: 200,
            top: 360 + floatY3,
            zIndex: 25,
            width: 360,
            padding: 24,
            borderRadius: 20,
            backgroundColor: 'rgba(16, 26, 46, 0.85)',
            border: '1.5px solid rgba(152, 103, 255, 0.4)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7), 0 0 30px rgba(152, 103, 255, 0.25)',
            backdropFilter: 'blur(12px)',
            transform: `scale(${holo3Spring}) rotateY(-15deg)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Film size={22} color="#9867FF" />
            <span style={{ fontSize: 18, fontWeight: 800, color: '#F5F7FF' }}>Projeto 3: Motion Design</span>
          </div>
          <div style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.4 }}>
            Vídeo profissional a 60 FPS com Three.js, partículas e tipografia cinética.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: '#9867FF', fontWeight: 700 }}>
            <Sparkles size={16} />
            <span>Criatividade sem limites</span>
          </div>
        </div>

        {/* =================================================================== */}
        {/* PERSONAGEM CARTOON NO CENTRO (DE PÉ, CONFIANTE, CRIATIVO) */}
        {/* =================================================================== */}
        <div
          style={{
            position: 'relative',
            zIndex: 30,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginTop: 180,
          }}
        >
          {/* Cabeça do Personagem */}
          <div
            style={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              backgroundColor: '#FBC02D',
              border: '4px solid #1E293B',
              boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Olhos confiantes */}
            <div style={{ display: 'flex', gap: 16 }}>
              <div style={{ width: 14, height: 18, borderRadius: '40%', backgroundColor: '#0F172A' }} />
              <div style={{ width: 14, height: 18, borderRadius: '40%', backgroundColor: '#0F172A' }} />
            </div>
            {/* Sorriso sereno e inspirado */}
            <div
              style={{
                position: 'absolute',
                bottom: 16,
                width: 26,
                height: 14,
                borderBottom: '4px solid #0F172A',
                borderRadius: '0 0 16px 16px',
              }}
            />
          </div>

          {/* Tronco em pé com jaqueta azul tecnológica */}
          <div
            style={{
              width: 130,
              height: 160,
              backgroundColor: '#3678FF',
              borderRadius: '26px 26px 10px 10px',
              border: '4px solid #1E293B',
              marginTop: -10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
            }}
          >
            <UserCheck size={36} color="#FFFFFF" opacity={0.8} />
          </div>

          {/* Pernas em postura firme */}
          <div style={{ display: 'flex', gap: 30, marginTop: -6 }}>
            <div style={{ width: 34, height: 110, backgroundColor: '#1E293B', borderRadius: 8 }} />
            <div style={{ width: 34, height: 110, backgroundColor: '#1E293B', borderRadius: 8 }} />
          </div>
        </div>
      </div>
    </div>
  );
};

