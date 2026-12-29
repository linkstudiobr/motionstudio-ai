import React from 'react';
import { interpolate, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene02PromptIdeia: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Digitação do prompt em tempo real
  const promptFull =
    'Prompt: Um astronauta cinematográfico flutuando em órbita, iluminação volumétrica neon, 8k, hiper-realista --v 6.0';
  const charsTyped = Math.floor(interpolate(frame, [20, 160], [0, promptFull.length], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }));
  const displayedPrompt = promptFull.slice(0, charsTyped);
  const cursorBlink = Math.floor(frame / 8) % 2 === 0;

  // Animação dos 3 Pilares do Fluxo: IDEIA -> PROMPT -> IMAGEM
  const card1 = spring({ frame: frame - 110, fps, config: { damping: 14 } });
  const card2 = spring({ frame: frame - 140, fps, config: { damping: 14 } });
  const card3 = spring({ frame: frame - 170, fps, config: { damping: 14 } });

  // Renderização progressiva da imagem gerada (denoising simulation)
  const denoisingProgress = interpolate(frame, [150, 290], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: '#050814',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Background com grade cibernética sutil */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(0, 242, 254, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 242, 254, 0.05) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Header Tecnológico */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: 120,
          right: 120,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(0, 242, 254, 0.25)',
          paddingBottom: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: '#38EF7D',
              boxShadow: '0 0 10px #38EF7D',
            }}
          />
          <span style={{ color: '#00F2FE', fontSize: 20, fontWeight: 800, letterSpacing: '0.15em' }}>
            AI CREATIVE WORKSPACE // PROMPT SYNTHESIS
          </span>
        </div>
        <div style={{ color: '#94A3B8', fontSize: 16, fontFamily: 'monospace' }}>
          ENGINE: NEURAL-VISION-v6 // LATENCY: 12ms
        </div>
      </div>

      {/* Painel Central: Terminal de Prompt Holográfico */}
      <div
        style={{
          position: 'absolute',
          top: 150,
          left: 120,
          right: 120,
          height: 160,
          backgroundColor: 'rgba(11, 17, 36, 0.85)',
          border: '1px solid rgba(0, 242, 254, 0.4)',
          borderRadius: 16,
          padding: '24px 32px',
          boxShadow: '0 0 35px rgba(0, 242, 254, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div style={{ color: '#38EF7D', fontSize: 14, fontFamily: 'monospace', marginBottom: 12 }}>
          {'>'} USER_DIRECTIVE: INPUT_CREATIVE_PROMPT
        </div>
        <div
          style={{
            color: '#FFFFFF',
            fontSize: 26,
            fontWeight: 600,
            lineHeight: 1.4,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {displayedPrompt}
          {cursorBlink && <span style={{ color: '#00F2FE', fontWeight: 900 }}>|</span>}
        </div>
      </div>

      {/* Pipeline Visual: IDEIA -> PROMPT -> IMAGEM */}
      <div
        style={{
          position: 'absolute',
          top: 360,
          left: 120,
          right: 120,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 40,
        }}
      >
        {/* Card 1: IDEIA */}
        <div
          style={{
            flex: 1,
            height: 220,
            backgroundColor: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid #7F00FF',
            borderRadius: 16,
            padding: 24,
            opacity: card1,
            transform: `translateY(${(1 - card1) * 40}px)`,
            boxShadow: '0 0 30px rgba(127, 0, 255, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div style={{ fontSize: 44, color: '#A855F7', marginBottom: 8 }}>💡</div>
          <div style={{ fontSize: 26, fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.1em' }}>
            1. IDEIA
          </div>
          <div style={{ fontSize: 16, color: '#94A3B8', textAlign: 'center', marginTop: 8 }}>
            Conceito criativo na imaginação do autor
          </div>
        </div>

        {/* Conector de Fluxo 1 */}
        <div style={{ fontSize: 32, color: '#00F2FE', opacity: card2 }}>➔</div>

        {/* Card 2: PROMPT */}
        <div
          style={{
            flex: 1,
            height: 220,
            backgroundColor: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid #00F2FE',
            borderRadius: 16,
            padding: 24,
            opacity: card2,
            transform: `translateY(${(1 - card2) * 40}px)`,
            boxShadow: '0 0 30px rgba(0, 242, 254, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div style={{ fontSize: 44, color: '#00F2FE', marginBottom: 8 }}>⌨️</div>
          <div style={{ fontSize: 26, fontWeight: 800, color: '#00F2FE', letterSpacing: '0.1em' }}>
            2. PROMPT
          </div>
          <div style={{ fontSize: 16, color: '#94A3B8', textAlign: 'center', marginTop: 8 }}>
            Tradução em parâmetros, estilo e iluminação
          </div>
        </div>

        {/* Conector de Fluxo 2 */}
        <div style={{ fontSize: 32, color: '#38EF7D', opacity: card3 }}>➔</div>

        {/* Card 3: IMAGEM */}
        <div
          style={{
            flex: 1,
            height: 220,
            backgroundColor: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid #38EF7D',
            borderRadius: 16,
            padding: 24,
            opacity: card3,
            transform: `translateY(${(1 - card3) * 40}px)`,
            boxShadow: '0 0 30px rgba(56, 239, 125, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div style={{ fontSize: 44, color: '#38EF7D', marginBottom: 8 }}>🎨</div>
          <div style={{ fontSize: 26, fontWeight: 800, color: '#38EF7D', letterSpacing: '0.1em' }}>
            3. IMAGEM
          </div>
          <div style={{ fontSize: 16, color: '#94A3B8', textAlign: 'center', marginTop: 8 }}>
            Geração visual de alta resolução em segundos
          </div>
        </div>
      </div>

      {/* Monitor Inferior: Janela de Geração com Efeito de Denoising */}
      <div
        style={{
          position: 'absolute',
          bottom: 60,
          left: 120,
          right: 120,
          height: 380,
          backgroundColor: '#0A0F1D',
          borderRadius: 16,
          border: '1px solid rgba(0, 242, 254, 0.3)',
          overflow: 'hidden',
          display: 'flex',
          boxShadow: '0 0 40px rgba(0, 0, 0, 0.8)',
        }}
      >
        {/* Painel Esquerdo: Canvas com Simulação de IA Gerando Astronauta */}
        <div
          style={{
            flex: 1.3,
            position: 'relative',
            backgroundColor: '#020408',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Efeito de Denoising (Ruído -> Imagem Nítida) */}
          <svg width="420" height="320" viewBox="0 0 420 320">
            <defs>
              <radialGradient id="spaceGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#7F00FF" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#00F2FE" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Nebulosa de Fundo */}
            <circle cx="210" cy="160" r="140" fill="url(#spaceGlow)" opacity={denoisingProgress * 0.9} />

            {/* Capacete do Astronauta em Render */}
            <circle cx="210" cy="130" r="65" fill="#1E293B" stroke="#00F2FE" strokeWidth="3" opacity={Math.max(0.2, denoisingProgress)} />
            <ellipse cx="210" cy="130" rx="48" ry="36" fill="#0F172A" stroke="#38EF7D" strokeWidth="2" opacity={denoisingProgress} />
            {/* Viseira Dourada Refletiva */}
            <ellipse cx="210" cy="130" rx="42" ry="30" fill="#D97706" opacity={denoisingProgress * 0.85} />
            <path d="M 180 120 Q 210 110 240 120" stroke="#FEF08A" strokeWidth="3" fill="none" opacity={denoisingProgress} />

            {/* Traje Espacial */}
            <path d="M 140 280 L 160 195 L 260 195 L 280 280 Z" fill="#334155" stroke="#00F2FE" strokeWidth="2" opacity={denoisingProgress} />
            <rect x="185" y="215" width="50" height="45" rx="6" fill="#0F172A" stroke="#38EF7D" strokeWidth="1.5" opacity={denoisingProgress} />

            {/* Linha de Scanner de Difusão */}
            <line
              x1="0"
              y1={interpolate(frame, [150, 290], [20, 300], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
              x2="420"
              y2={interpolate(frame, [150, 290], [20, 300], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
              stroke="#00F2FE"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              opacity={frame > 150 && frame < 290 ? 0.9 : 0}
            />
          </svg>
        </div>

        {/* Painel Direito: Telemetria da Geração */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#0B1124',
            padding: 30,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            borderLeft: '1px solid rgba(0, 242, 254, 0.2)',
          }}
        >
          <div style={{ color: '#00F2FE', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
            STATUS DO MOTOR DE DIFUSÃO:
          </div>
          <div style={{ color: '#94A3B8', fontSize: 16, marginBottom: 12 }}>
            Passos de Amostragem:{' '}
            <span style={{ color: '#38EF7D', fontWeight: 700 }}>
              {Math.floor(denoisingProgress * 50)} / 50 steps
            </span>
          </div>
          <div style={{ color: '#94A3B8', fontSize: 16, marginBottom: 12 }}>
            Escala de Fidelidade (CFG): <span style={{ color: '#FFFFFF' }}>7.5</span>
          </div>
          <div style={{ color: '#94A3B8', fontSize: 16, marginBottom: 18 }}>
            Resolução de Saída:{' '}
            <span style={{ color: '#A855F7', fontWeight: 700 }}>1920x1080 (16:9 Cinema)</span>
          </div>

          {/* Barra de Progresso */}
          <div
            style={{
              width: '100%',
              height: 12,
              backgroundColor: '#1E293B',
              borderRadius: 6,
              overflow: 'hidden',
              border: '1px solid rgba(0, 242, 254, 0.3)',
            }}
          >
            <div
              style={{
                width: `${denoisingProgress * 100}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #00F2FE, #38EF7D)',
                boxShadow: '0 0 12px #00F2FE',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

