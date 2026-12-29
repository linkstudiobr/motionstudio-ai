import React from 'react';
import { useCurrentFrame, interpolate, spring } from 'remotion';
import { Sparkles, Zap, Cpu } from 'lucide-react';

export const Scene1Impacto: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 60;

  // 1. Pulso da partícula central (frames 30 a 120)
  const particleScale = spring({
    frame: frame - 30,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 120 },
  });

  const particlePulse = Math.sin(frame * 0.15) * 0.2 + 1;
  const particleOpacity = interpolate(frame, [0, 30, 40, 200, 240], [0, 0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Expansão das linhas da rede neural e circuitos (frames 60 a 240)
  const gridExpansion = interpolate(frame, [60, 220], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 3. Voo de câmera em profundidade 3D (frames 150 a 340)
  const cameraZ = interpolate(frame, [120, 320], [0, 600], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 4. Tipografia 3D "SUAS IDEIAS PODEM IR MUITO ALÉM."
  // "IDEIAS" surge primeiro (frame 180), seguido por "MUITO ALÉM" (frame 240)
  const textScale1 = spring({
    frame: frame - 180,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
  });

  const textScale2 = spring({
    frame: frame - 230,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 140 },
  });

  // 5. Fragmentação em pixels para transição (frames 370 a 420)
  const pixelDisperse = interpolate(frame, [370, 420], [0, 1], {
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
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
      }}
    >
      {/* Luz volumétrica de fundo */}
      <div
        style={{
          position: 'absolute',
          width: 1200,
          height: 1200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 229, 255, 0.12) 0%, rgba(54, 120, 255, 0.05) 40%, transparent 70%)',
          transform: `scale(${1 + Math.sin(frame * 0.05) * 0.1})`,
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      {/* Grade 3D de circuitos cibernéticos em perspectiva */}
      <div
        style={{
          position: 'absolute',
          width: 2400,
          height: 2400,
          perspective: 800,
          perspectiveOrigin: 'center center',
          opacity: gridExpansion * (1 - pixelDisperse),
          transform: `translateZ(${cameraZ * 0.5}px)`,
        }}
      >
        <svg width="2400" height="2400" style={{ position: 'absolute', top: 0, left: 0 }}>
          <defs>
            <linearGradient id="circuitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#3678FF" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#9867FF" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Linhas radiais de circuitos */}
          {[...Array(24)].map((_, i) => {
            const angle = (i * 360) / 24;
            const rad = (angle * Math.PI) / 180;
            const len = 300 + gridExpansion * 800;
            const x2 = 1200 + Math.cos(rad) * len;
            const y2 = 1200 + Math.sin(rad) * len;
            return (
              <g key={`line-${i}`}>
                <line
                  x1={1200}
                  y1={1200}
                  x2={x2}
                  y2={y2}
                  stroke="url(#circuitGrad)"
                  strokeWidth={i % 3 === 0 ? 2 : 1}
                  strokeDasharray={i % 2 === 0 ? '6 8' : 'none'}
                />
                {/* Nós de dados nas pontas */}
                <circle cx={x2} cy={y2} r={3 + (i % 3)} fill="#00E5FF" opacity={0.6} />
              </g>
            );
          })}

          {/* Anéis concêntricos de pulso */}
          {[180, 360, 560, 780].map((radius, idx) => (
            <circle
              key={`ring-${idx}`}
              cx={1200}
              cy={1200}
              r={radius * gridExpansion}
              fill="none"
              stroke="#3678FF"
              strokeWidth={1}
              strokeDasharray="8 12"
              opacity={0.3 - idx * 0.05}
            />
          ))}
        </svg>
      </div>

      {/* Partícula Central Ativadora (frames 30 a 220) */}
      {frame >= 30 && frame < 260 && (
        <div
          style={{
            position: 'absolute',
            width: 80,
            height: 80,
            borderRadius: '50%',
            backgroundColor: '#00E5FF',
            boxShadow: '0 0 60px #00E5FF, 0 0 120px rgba(54, 120, 255, 0.8)',
            transform: `scale(${particleScale * particlePulse})`,
            opacity: particleOpacity,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Sparkles color="#FFFFFF" size={36} />
        </div>
      )}

      {/* Tipografia Principal 3D (frames 180 em diante) */}
      {frame >= 170 && (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            textAlign: 'center',
            transform: `perspective(1000px) translateZ(${pixelDisperse * 300}px) scale(${1 - pixelDisperse * 0.2})`,
            opacity: 1 - pixelDisperse * 0.9,
          }}
        >
          {/* Badge Tecnológico */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 24px',
              borderRadius: 30,
              backgroundColor: 'rgba(16, 26, 46, 0.85)',
              border: '1px solid rgba(0, 229, 255, 0.4)',
              boxShadow: '0 0 30px rgba(0, 229, 255, 0.2)',
              transform: `scale(${Math.min(1, Math.max(0, textScale1))})`,
            }}
          >
            <Zap size={18} color="#00E5FF" />
            <span
              style={{
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#00E5FF',
              }}
            >
              Inteligência Artificial Aplicada
            </span>
          </div>

          {/* Linha 1: SUAS IDEIAS */}
          <div
            style={{
              fontSize: 88,
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: '#F5F7FF',
              textShadow: '0 10px 40px rgba(0, 0, 0, 0.8)',
              transform: `scale(${Math.min(1, Math.max(0, textScale1))}) translateY(${(1 - textScale1) * 30}px)`,
              opacity: Math.min(1, Math.max(0, textScale1)),
              lineHeight: 1.1,
            }}
          >
            SUAS <span style={{ color: '#00E5FF', textShadow: '0 0 40px rgba(0, 229, 255, 0.6)' }}>IDEIAS</span>
          </div>

          {/* Linha 2: PODEM IR MUITO ALÉM. */}
          {frame >= 220 && (
            <div
              style={{
                fontSize: 92,
                fontWeight: 900,
                letterSpacing: '-0.03em',
                background: 'linear-gradient(135deg, #FFFFFF 0%, #3678FF 50%, #9867FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 15px 50px rgba(54, 120, 255, 0.4)',
                transform: `scale(${Math.min(1, Math.max(0, textScale2))}) translateY(${(1 - textScale2) * 40}px)`,
                opacity: Math.min(1, Math.max(0, textScale2)),
                lineHeight: 1.1,
              }}
            >
              PODEM IR MUITO ALÉM.
            </div>
          )}
        </div>
      )}

      {/* Partículas flutuantes de dados */}
      {[...Array(30)].map((_, i) => {
        const pFrame = (frame + i * 20) % 200;
        const pProgress = pFrame / 200;
        const x = 200 + (i * 57) % 1520;
        const y = 900 - pProgress * 800;
        const size = 3 + (i % 4);
        return (
          <div
            key={`data-dot-${i}`}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: '50%',
              backgroundColor: i % 2 === 0 ? '#00E5FF' : '#3678FF',
              boxShadow: `0 0 10px ${i % 2 === 0 ? '#00E5FF' : '#3678FF'}`,
              opacity: (1 - pProgress) * 0.6,
            }}
          />
        );
      })}
    </div>
  );
};

