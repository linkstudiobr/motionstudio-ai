import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { Bot, Play, Sparkles, CheckCircle2, ArrowRight, Monitor, Cpu, Layers } from 'lucide-react';

export const Scene7Revelacao: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 60;

  // 1. Congelamento inicial e recuo de câmera (frames 30 a 180)
  // De tela cheia (zoom 1.0) para recuo revelando a estação de trabalho (zoom 0.58)
  const cameraDollyOut = interpolate(frame, [30, 160], [1.0, 0.62], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Rotação sutil da câmera em perspectiva de estúdio
  const cameraRotateY = interpolate(frame, [30, 160], [0, -8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Aparição do grande título revelador (frame 180 em diante)
  const titleSpring = spring({
    frame: frame - 180,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
  });

  const subtitleSpring = spring({
    frame: frame - 230,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
  });

  // 3. Cartões do Pipeline de Produção (surgem de 220 a 540)
  const pipelineStages = [
    { num: '01', title: 'Conceito', desc: 'Roteiro & Ideação' },
    { num: '02', title: 'Direção Visual', desc: 'Design System' },
    { num: '03', title: 'Criação de Telas', desc: 'Interfaces Digitais' },
    { num: '04', title: 'Animação 60 FPS', desc: 'Física & Keyframes' },
    { num: '05', title: 'Narração Neural', desc: 'Voz Brasileira' },
    { num: '06', title: 'Sound Design', desc: 'Síntese de SFX' },
    { num: '07', title: 'Master Final', desc: 'Render Determinístico' },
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
      }}
    >
      {/* Luz volumétrica de fundo do estúdio */}
      <div
        style={{
          position: 'absolute',
          width: 1400,
          height: 1000,
          background: 'radial-gradient(circle, rgba(54, 120, 255, 0.15) 0%, rgba(0, 229, 255, 0.05) 50%, transparent 75%)',
          filter: 'blur(80px)',
          pointerEvents: 'none',
        }}
      />

      {/* AMBIENTE 3D: MONITOR DE ESTÚDIO SENDO REVELADO */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          perspective: 1200,
          perspectiveOrigin: 'center center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${cameraDollyOut}) rotateY(${cameraRotateY}deg)`,
          transformOrigin: 'center 40%',
          transition: 'transform 0.1s ease-out',
        }}
      >
        {/* Carcaça do Monitor de Alta Resolução */}
        <div
          style={{
            width: 1720,
            height: 980,
            backgroundColor: '#0A0F1D',
            borderRadius: 36,
            border: '4px solid #1E293B',
            boxShadow: '0 40px 100px rgba(0, 0, 0, 0.9), 0 0 60px rgba(0, 229, 255, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Header da Ferramenta de Motion Design */}
          <div
            style={{
              height: 56,
              backgroundColor: '#101A2E',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 28px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  backgroundColor: '#00E5FF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Bot size={20} color="#080B12" />
              </div>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#F5F7FF' }}>MotionStudio AI — Runtime Engine</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div
                style={{
                  padding: '6px 16px',
                  borderRadius: 20,
                  backgroundColor: 'rgba(0, 229, 255, 0.15)',
                  border: '1px solid rgba(0, 229, 255, 0.4)',
                  color: '#00E5FF',
                  fontSize: 13,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Play size={12} fill="#00E5FF" />
                <span>Renderizando em Tempo Real (60 FPS)</span>
              </div>
            </div>
          </div>

          {/* Área Interna: O próprio vídeo sendo reproduzido no monitor */}
          <div
            style={{
              flex: 1,
              backgroundColor: '#060810',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {/* Imagem em loop da própria animação interna */}
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'radial-gradient(circle at center, rgba(54, 120, 255, 0.25) 0%, #060810 70%)',
              }}
            >
              <div
                style={{
                  fontSize: 72,
                  fontWeight: 900,
                  color: '#F5F7FF',
                  letterSpacing: '-0.02em',
                  textAlign: 'center',
                  lineHeight: 1.1,
                }}
              >
                O PODER DE CRIAR COM <br />
                <span style={{ color: '#00E5FF' }}>INTELIGÊNCIA ARTIFICIAL</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* OVERLAY PRINCIPAL DA GRANDE REVELAÇÃO (SURGE A PARTIR DO FRAME 180) */}
      {frame >= 170 && (
        <div
          style={{
            position: 'absolute',
            zIndex: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
            textAlign: 'center',
            backgroundColor: 'rgba(8, 11, 18, 0.88)',
            padding: '40px 60px',
            borderRadius: 32,
            border: '2px solid rgba(0, 229, 255, 0.5)',
            boxShadow: '0 30px 90px rgba(0, 0, 0, 0.95), 0 0 80px rgba(0, 229, 255, 0.35)',
            backdropFilter: 'blur(20px)',
            transform: `scale(${Math.min(1, Math.max(0, titleSpring))})`,
            opacity: Math.min(1, Math.max(0, titleSpring)),
            maxWidth: 1500,
          }}
        >
          {/* Badge de Destaque */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '8px 24px',
              borderRadius: 30,
              backgroundColor: 'rgba(0, 229, 255, 0.15)',
              border: '1px solid rgba(0, 229, 255, 0.4)',
              color: '#00E5FF',
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
            }}
          >
            <Sparkles size={18} />
            <span>Fable 5.5 + Remotion Dual-Engine • 60 FPS Determinístico</span>
          </div>

          {/* TÍTULO PRINCIPAL: SIM. ESTE MOTION TAMBÉM FOI CRIADO COM IA. */}
          <div
            style={{
              fontSize: 68,
              fontWeight: 900,
              letterSpacing: '-0.03em',
              color: '#F5F7FF',
              lineHeight: 1.1,
            }}
          >
            SIM. ESTE MOTION TAMBÉM FOI CRIADO COM{' '}
            <span
              style={{
                color: '#00E5FF',
                textShadow: '0 0 50px rgba(0, 229, 255, 0.8), 0 0 100px rgba(54, 120, 255, 0.6)',
              }}
            >
              IA
            </span>
            .
          </div>

          {/* SUBTÍTULO: DO CONCEITO À ANIMAÇÃO. */}
          {frame >= 220 && (
            <div
              style={{
                fontSize: 34,
                fontWeight: 800,
                color: '#9867FF',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                transform: `scale(${Math.min(1, Math.max(0, subtitleSpring))})`,
                opacity: Math.min(1, Math.max(0, subtitleSpring)),
              }}
            >
              DO CONCEITO À ANIMAÇÃO.
            </div>
          )}

          {/* CARDS DO PIPELINE EXPLICATIVO (Mostrando as 7 etapas reais) */}
          {frame >= 260 && (
            <div
              style={{
                display: 'flex',
                gap: 14,
                marginTop: 14,
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              {pipelineStages.map((stg, idx) => (
                <div
                  key={`stage-${idx}`}
                  style={{
                    padding: '12px 16px',
                    borderRadius: 14,
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#00E5FF' }}>{stg.num}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#F5F7FF' }}>{stg.title}</span>
                  <span style={{ fontSize: 11, color: '#94A3B8' }}>{stg.desc}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

