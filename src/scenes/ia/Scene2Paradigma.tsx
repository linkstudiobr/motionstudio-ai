import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { Code2, FileText, AlertCircle, Sparkles, CheckCircle2, Bot, Layers, Cpu } from 'lucide-react';
import { CartoonDeskComputer } from '../../components/cartoon/CartoonDeskComputer';

export const Scene2Paradigma: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 60;

  // Fase 1: Caos (frames 0 a 180)
  // Fase 2: Ativação da IA (frames 180 a 300)
  // Fase 3: Ordem & Confiança (frames 300 a 480)
  // Fase 4: Transição / Zoom (frames 480 a 540)

  // 1. Aparição do núcleo de IA aos 180f (~3.0s)
  const aiCoreScale = spring({
    frame: frame - 180,
    fps,
    config: { damping: 12, mass: 0.6, stiffness: 130 },
  });

  // 2. Transição de Caos para Ordem (0 = Caos total, 1 = Ordem alinhada)
  const organizationProgress = interpolate(frame, [190, 280], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3. Zoom de transição final
  const transitionZoom = interpolate(frame, [490, 540], [1, 2.6], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const transitionOpacity = interpolate(frame, [520, 540], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Texto 1 vs Texto 2
  const text1Opacity = interpolate(frame, [10, 30, 200, 220], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const text2Spring = spring({
    frame: frame - 230,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
  });

  // Posições caóticas vs organizadas para as 4 janelas flutuantes
  const chaosWobble = Math.sin(frame * 0.08) * 15;
  const chaosWobble2 = Math.cos(frame * 0.07) * 12;

  const cardsData = [
    {
      title: 'backend_api.ts',
      icon: <Code2 size={20} color="#FF5252" />,
      chaosPos: { x: 180 + chaosWobble, y: 160 + chaosWobble2, rot: -14 },
      orderPos: { x: 260, y: 320, rot: 0 },
      status: organizationProgress > 0.5 ? 'Otimizado com IA' : 'Erro de sintaxe (linha 342)',
      color: organizationProgress > 0.5 ? '#00E5FF' : '#FF5252',
    },
    {
      title: 'arquitetura_sistema.svg',
      icon: <Layers size={20} color="#FFA726" />,
      chaosPos: { x: 1440 + chaosWobble2, y: 140 - chaosWobble, rot: 16 },
      orderPos: { x: 1380, y: 320, rot: 0 },
      status: organizationProgress > 0.5 ? 'Fluxo Gerado' : 'Dependências não resolvidas',
      color: organizationProgress > 0.5 ? '#3678FF' : '#FFA726',
    },
    {
      title: 'banco_dados_schema.sql',
      icon: <Cpu size={20} color="#FF7043" />,
      chaosPos: { x: 120 - chaosWobble2, y: 640 + chaosWobble, rot: 12 },
      orderPos: { x: 260, y: 620, rot: 0 },
      status: organizationProgress > 0.5 ? 'Modelagem Automática' : 'Conexão recusada',
      color: organizationProgress > 0.5 ? '#9867FF' : '#FF7043',
    },
    {
      title: 'animacao_timeline.json',
      icon: <FileText size={20} color="#E040FB" />,
      chaosPos: { x: 1480 - chaosWobble, y: 660 - chaosWobble2, rot: -10 },
      orderPos: { x: 1380, y: 620, rot: 0 },
      status: organizationProgress > 0.5 ? 'Keyframes Sincronizados' : 'Tempo esgotado',
      color: organizationProgress > 0.5 ? '#00E5FF' : '#E040FB',
    },
  ];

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
        transform: `scale(${transitionZoom})`,
        opacity: transitionOpacity,
      }}
    >
      {/* Grid de piso cibernético com iluminação azulada */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          height: '60%',
          background: 'radial-gradient(ellipse at 50% 90%, rgba(16, 26, 46, 0.9) 0%, rgba(8, 11, 18, 0.98) 75%)',
          borderTop: '1px solid rgba(54, 120, 255, 0.15)',
        }}
      />

      {/* TÍTULO SUPERIOR SINCRONIZADO */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          zIndex: 40,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
        }}
      >
        {/* Texto 1: ANTES (frames 0 a 220) */}
        {frame < 220 && (
          <div
            style={{
              opacity: text1Opacity,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '12px 32px',
              borderRadius: 40,
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
            }}
          >
            <AlertCircle color="#EF4444" size={28} />
            <span style={{ fontSize: 32, fontWeight: 800, color: '#F5F7FF', letterSpacing: '-0.01em' }}>
              ANTES: <span style={{ color: '#EF4444' }}>TUDO PARECIA COMPLICADO.</span>
            </span>
          </div>
        )}

        {/* Texto 2: AGORA (frames 220 a 540) */}
        {frame >= 220 && (
          <div
            style={{
              transform: `scale(${Math.min(1, Math.max(0, text2Spring))})`,
              opacity: Math.min(1, Math.max(0, text2Spring)),
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '12px 36px',
              borderRadius: 40,
              backgroundColor: 'rgba(0, 229, 255, 0.12)',
              border: '1px solid rgba(0, 229, 255, 0.45)',
              boxShadow: '0 0 40px rgba(0, 229, 255, 0.25)',
            }}
          >
            <Sparkles color="#00E5FF" size={28} />
            <span style={{ fontSize: 32, fontWeight: 800, color: '#F5F7FF', letterSpacing: '-0.01em' }}>
              AGORA: <span style={{ color: '#00E5FF' }}>VOCÊ PODE COMEÇAR COM UMA IDEIA.</span>
            </span>
          </div>
        )}
      </div>

      {/* WORKSPACE DO PERSONAGEM (CENTRO) */}
      <div
        style={{
          position: 'relative',
          zIndex: 20,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 100,
        }}
      >
        {/* Mesa e Monitor Cartoon Tecnológico */}
        <CartoonDeskComputer
          frame={frame}
          fps={fps}
          scale={1.05}
          mode={organizationProgress > 0.5 ? 'strong_login' : 'weak_login'}
        />

        {/* Personagem Cartoon Estilizado Sentado */}
        {/* Postura com transição suave da cabeça e ombros */}
        <div
          style={{
            position: 'absolute',
            bottom: -30,
            right: 40,
            zIndex: 25,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transform: `translateY(${Math.sin(frame * 0.05) * 4}px)`,
          }}
        >
          {/* Cabeça do Personagem */}
          <div
            style={{
              width: 90,
              height: 90,
              borderRadius: '50%',
              backgroundColor: '#FBC02D',
              border: '4px solid #1E293B',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: organizationProgress > 0.5 ? 'rotate(-4deg)' : 'rotate(12deg)',
              transition: 'transform 0.4s ease',
            }}
          >
            {/* Olhos: confusos antes vs focados e animados depois */}
            <div style={{ display: 'flex', gap: 14 }}>
              <div
                style={{
                  width: 14,
                  height: organizationProgress > 0.5 ? 18 : 12,
                  borderRadius: organizationProgress > 0.5 ? '40%' : '50%',
                  backgroundColor: '#0F172A',
                }}
              />
              <div
                style={{
                  width: 14,
                  height: organizationProgress > 0.5 ? 18 : 12,
                  borderRadius: organizationProgress > 0.5 ? '40%' : '50%',
                  backgroundColor: '#0F172A',
                }}
              />
            </div>
            {/* Expressão / Boca: curva tensa antes vs sorriso confiante depois */}
            <div
              style={{
                position: 'absolute',
                bottom: 14,
                width: 24,
                height: organizationProgress > 0.5 ? 12 : 4,
                borderBottom: '4px solid #0F172A',
                borderRadius: organizationProgress > 0.5 ? '0 0 14px 14px' : '0',
              }}
            />
          </div>

          {/* Tronco / Camisa Azul Tecnológica */}
          <div
            style={{
              width: 110,
              height: 120,
              backgroundColor: '#3678FF',
              borderRadius: '24px 24px 0 0',
              border: '4px solid #1E293B',
              marginTop: -10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Bot size={28} color="#FFFFFF" opacity={0.6} />
          </div>
        </div>
      </div>

      {/* JANELAS FLUTUANTES (CAOS -> ORDEM) */}
      {cardsData.map((card, idx) => {
        const curX = interpolate(organizationProgress, [0, 1], [card.chaosPos.x, card.orderPos.x]);
        const curY = interpolate(organizationProgress, [0, 1], [card.chaosPos.y, card.orderPos.y]);
        const curRot = interpolate(organizationProgress, [0, 1], [card.chaosPos.rot, card.orderPos.rot]);

        return (
          <div
            key={`window-card-${idx}`}
            style={{
              position: 'absolute',
              left: curX,
              top: curY,
              zIndex: 30,
              width: 320,
              padding: '16px 20px',
              borderRadius: 16,
              backgroundColor: 'rgba(16, 26, 46, 0.92)',
              border: `1.5px solid ${organizationProgress > 0.5 ? 'rgba(0, 229, 255, 0.5)' : 'rgba(255, 82, 82, 0.4)'}`,
              boxShadow: `0 12px 35px rgba(0, 0, 0, 0.6), 0 0 20px ${card.color}33`,
              transform: `rotate(${curRot}deg)`,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              backdropFilter: 'blur(10px)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {card.icon}
                <span style={{ fontSize: 15, fontWeight: 700, color: '#F5F7FF' }}>{card.title}</span>
              </div>
              {organizationProgress > 0.5 ? (
                <CheckCircle2 size={16} color="#00E5FF" />
              ) : (
                <AlertCircle size={16} color="#FF5252" />
              )}
            </div>
            <div style={{ fontSize: 13, color: card.color, fontWeight: 600 }}>{card.status}</div>
          </div>
        );
      })}

      {/* NÚCLEO LUMINOSO DE IA (SURGE AOS 180 FRAMES) */}
      {frame >= 180 && (
        <div
          style={{
            position: 'absolute',
            zIndex: 50,
            width: 140,
            height: 140,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #00E5FF 0%, #3678FF 60%, rgba(152, 103, 255, 0.8) 100%)',
            boxShadow: '0 0 80px #00E5FF, 0 0 160px rgba(54, 120, 255, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${Math.min(1, Math.max(0, aiCoreScale))})`,
            top: 360,
          }}
        >
          <Bot size={64} color="#080B12" />
        </div>
      )}
    </div>
  );
};

