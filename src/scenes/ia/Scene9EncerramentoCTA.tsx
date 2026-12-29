import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { Sparkles, ArrowRight, Zap, Bot } from 'lucide-react';

export const Scene9EncerramentoCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 60;

  // 1. Convergência de partículas para o centro (frames 0 a 80)
  const convergence = interpolate(frame, [0, 80], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Aparição do emblema central (frame 70)
  const emblemSpring = spring({
    frame: frame - 60,
    fps,
    config: { damping: 12, mass: 0.6, stiffness: 140 },
  });

  // 3. Tipografia Principal (frame 80)
  const text1Spring = spring({
    frame: frame - 80,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
  });

  // 4. Tipografia Secundária (frame 110)
  const text2Spring = spring({
    frame: frame - 110,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
  });

  // 5. Botão de Chamada para Ação (frame 140)
  const ctaSpring = spring({
    frame: frame - 140,
    fps,
    config: { damping: 12, mass: 0.6, stiffness: 150 },
  });

  // 6. Fade Out suave para preto nos últimos 25 frames (275 a 300)
  const fadeOut = interpolate(frame, [270, 300], [1, 0], {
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
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
        opacity: fadeOut,
      }}
    >
      {/* Luz volumétrica de fundo */}
      <div
        style={{
          position: 'absolute',
          width: 1000,
          height: 1000,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 229, 255, 0.15) 0%, rgba(54, 120, 255, 0.08) 40%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
          transform: `scale(${1 + Math.sin(frame * 0.06) * 0.1})`,
        }}
      />

      {/* Partículas luminosas convergindo para o centro */}
      {[...Array(36)].map((_, i) => {
        const angle = (i * 360) / 36;
        const rad = (angle * Math.PI) / 180;
        const dist = 700 * convergence;
        const x = 960 + Math.cos(rad) * dist;
        const y = 460 + Math.sin(rad) * dist;
        return (
          <div
            key={`converge-${i}`}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 5,
              height: 5,
              borderRadius: '50%',
              backgroundColor: i % 2 === 0 ? '#00E5FF' : '#3678FF',
              boxShadow: `0 0 14px ${i % 2 === 0 ? '#00E5FF' : '#3678FF'}`,
              opacity: convergence > 0 ? 0.8 : 0,
            }}
          />
        );
      })}

      {/* Emblema Tecnológico Geométrico da Criatividade com IA */}
      <div
        style={{
          width: 100,
          height: 100,
          borderRadius: 28,
          background: 'linear-gradient(135deg, #00E5FF 0%, #3678FF 50%, #9867FF 100%)',
          boxShadow: '0 0 60px rgba(0, 229, 255, 0.6), 0 0 120px rgba(54, 120, 255, 0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${Math.min(1, Math.max(0, emblemSpring))}) rotate(${frame * 0.3}deg)`,
          marginBottom: 32,
        }}
      >
        <Zap size={52} color="#080B12" />
      </div>

      {/* TEXTO PRINCIPAL: APRENDA A USAR IA. */}
      <div
        style={{
          fontSize: 82,
          fontWeight: 900,
          letterSpacing: '-0.03em',
          color: '#F5F7FF',
          textAlign: 'center',
          lineHeight: 1.1,
          transform: `scale(${Math.min(1, Math.max(0, text1Spring))})`,
          opacity: Math.min(1, Math.max(0, text1Spring)),
          textShadow: '0 10px 40px rgba(0, 0, 0, 0.8)',
        }}
      >
        APRENDA A <span style={{ color: '#00E5FF', textShadow: '0 0 50px rgba(0, 229, 255, 0.7)' }}>USAR IA</span>.
      </div>

      {/* TEXTO SECUNDÁRIO: TRANSFORME IDEIAS EM REALIDADE. */}
      <div
        style={{
          fontSize: 38,
          fontWeight: 800,
          letterSpacing: '-0.01em',
          color: '#94A3B8',
          textAlign: 'center',
          marginTop: 18,
          transform: `scale(${Math.min(1, Math.max(0, text2Spring))})`,
          opacity: Math.min(1, Math.max(0, text2Spring)),
        }}
      >
        TRANSFORME IDEIAS EM <span style={{ color: '#3678FF' }}>REALIDADE</span>.
      </div>

      {/* BOTÃO CTA: COMECE A CRIAR. */}
      <div
        style={{
          marginTop: 48,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          padding: '20px 52px',
          borderRadius: 24,
          backgroundColor: '#3678FF',
          color: '#FFFFFF',
          fontSize: 24,
          fontWeight: 900,
          letterSpacing: '0.04em',
          boxShadow: '0 15px 50px rgba(54, 120, 255, 0.5), 0 0 40px rgba(0, 229, 255, 0.3)',
          transform: `scale(${Math.min(1, Math.max(0, ctaSpring))})`,
          opacity: Math.min(1, Math.max(0, ctaSpring)),
        }}
      >
        <Sparkles size={24} color="#00E5FF" />
        <span>COMECE A CRIAR</span>
        <ArrowRight size={24} color="#FFFFFF" />
      </div>
    </div>
  );
};

