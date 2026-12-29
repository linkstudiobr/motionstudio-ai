import React from 'react';
import { interpolate, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene03GeracaoImagens: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Ciclo dos 4 Estilos do Personagem (Cartoon -> 3D Stylized -> Realista -> Cyberpunk)
  // 330 frames totais: cada estilo recebe ~75 frames com interpolação suave
  const styleIndex = Math.min(3, Math.floor(frame / 75));
  const styleNames = ['1. ESTILO CARTOON 2D', '2. ESTILO 3D STYLIZED', '3. CINEMATOGRÁFICO REALISTA', '4. CYBERPUNK SCI-FI'];
  const styleColors = ['#38EF7D', '#00F2FE', '#E2E8F0', '#A855F7'];

  // Efeito de Wipe / Morph entre transformações
  const transitionProgress = (frame % 75) / 75;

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
      {/* Título de Seção */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: 120,
          right: 120,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <div>
          <span style={{ color: '#00F2FE', fontSize: 20, fontWeight: 800, letterSpacing: '0.15em' }}>
            UNIVERSAL STYLE MORPHING // MULTI-MODAL SYNTHESIS
          </span>
          <div style={{ color: '#FFFFFF', fontSize: 38, fontWeight: 900, marginTop: 4 }}>
            CRIANDO IMAGENS E ESTILOS SEM LIMITES
          </div>
        </div>

        {/* Badge do Estilo Ativo */}
        <div
          style={{
            padding: '12px 28px',
            borderRadius: 30,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            border: `2px solid ${styleColors[styleIndex]}`,
            color: styleColors[styleIndex],
            fontSize: 20,
            fontWeight: 800,
            boxShadow: `0 0 25px ${styleColors[styleIndex]}55`,
          }}
        >
          {styleNames[styleIndex]}
        </div>
      </div>

      {/* Grid Principal Dividido: Esquerda (Transformação de Cenário) | Direita (Morphing de Personagem) */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 120,
          right: 120,
          bottom: 80,
          display: 'flex',
          gap: 40,
        }}
      >
        {/* Painel Esquerdo: Transformação de Cenário (Campo Verde -> Metrópole Neon 3026) */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#0A0F1D',
            borderRadius: 20,
            border: '1px solid rgba(0, 242, 254, 0.3)',
            overflow: 'hidden',
            position: 'relative',
            boxShadow: '0 0 40px rgba(0, 0, 0, 0.6)',
          }}
        >
          {/* Label do Painel */}
          <div
            style={{
              position: 'absolute',
              top: 20,
              left: 24,
              zIndex: 5,
              backgroundColor: 'rgba(5, 8, 20, 0.8)',
              padding: '6px 16px',
              borderRadius: 8,
              border: '1px solid #00F2FE',
              color: '#00F2FE',
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            TRANSFORMAÇÃO DE CENÁRIOS EM TEMPO REAL
          </div>

          <svg width="100%" height="100%" viewBox="0 0 820 830" preserveAspectRatio="none">
            <defs>
              <linearGradient id="cyberSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0B132B" />
                <stop offset="60%" stopColor="#1C2541" />
                <stop offset="100%" stopColor="#00F2FE" stopOpacity="0.3" />
              </linearGradient>
            </defs>

            {/* Fundo do Céu */}
            <rect x="0" y="0" width="820" height="830" fill="url(#cyberSky)" />

            {/* Luas / Planetas Gêmeos no Horizonte */}
            <circle cx="240" cy="180" r="70" fill="#7F00FF" opacity="0.6" />
            <circle cx="340" cy="220" r="45" fill="#00F2FE" opacity="0.5" />

            {/* Megalópole com Plataformas Flutuantes */}
            <rect x="80" y="320" width="160" height="510" fill="#0D1B2A" stroke="#00F2FE" strokeWidth="2" opacity="0.8" />
            <rect x="280" y="260" width="200" height="570" fill="#1B263B" stroke="#A855F7" strokeWidth="2" opacity="0.85" />
            <rect x="520" y="360" width="180" height="470" fill="#0D1B2A" stroke="#38EF7D" strokeWidth="2" opacity="0.8" />

            {/* Ponte Aérea de Energia / Tráfego de Luz */}
            <path d="M 0 620 C 300 580, 500 660, 820 600" stroke="#00F2FE" strokeWidth="4" fill="none" style={{ filter: 'drop-shadow(0 0 10px #00F2FE)' }} />
            <path d="M 0 660 C 250 630, 550 700, 820 640" stroke="#A855F7" strokeWidth="3" fill="none" style={{ filter: 'drop-shadow(0 0 10px #A855F7)' }} />

            {/* Linha Divisória de Scanner da Transformação */}
            <line
              x1={interpolate(frame, [0, 330], [50, 770])}
              y1="0"
              x2={interpolate(frame, [0, 330], [50, 770])}
              y2="830"
              stroke="#FFFFFF"
              strokeWidth="3"
              style={{ filter: 'drop-shadow(0 0 12px #FFFFFF)' }}
            />
          </svg>
        </div>

        {/* Painel Direito: Morfismo de Personagem (Cartoon -> 3D -> Realista -> Cyber) */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#0A0F1D',
            borderRadius: 20,
            border: `1px solid ${styleColors[styleIndex]}55`,
            overflow: 'hidden',
            position: 'relative',
            boxShadow: `0 0 40px ${styleColors[styleIndex]}22`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Label do Painel */}
          <div
            style={{
              position: 'absolute',
              top: 20,
              left: 24,
              zIndex: 5,
              backgroundColor: 'rgba(5, 8, 20, 0.8)',
              padding: '6px 16px',
              borderRadius: 8,
              border: `1px solid ${styleColors[styleIndex]}`,
              color: styleColors[styleIndex],
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            MORFISMO DE ESTILO DO PROTAGONISTA
          </div>

          {/* Ilustração Central do Personagem de Acordo com o Estilo */}
          <svg width="480" height="580" viewBox="0 0 480 580">
            {/* Halo de Fundo com Cor do Estilo */}
            <circle cx="240" cy="240" r="170" fill={styleColors[styleIndex]} opacity="0.15" style={{ filter: 'blur(30px)' }} />

            {/* Cabeça / Feições */}
            {styleIndex === 0 && (
              // 1. CARTOON 2D
              <g>
                <circle cx="240" cy="220" r="90" fill="#FED7AA" stroke="#1E293B" strokeWidth="5" />
                <path d="M 170 180 Q 240 120 310 180 Z" fill="#7C2D12" />
                <circle cx="210" cy="210" r="14" fill="#1E293B" />
                <circle cx="270" cy="210" r="14" fill="#1E293B" />
                <path d="M 215 260 Q 240 285 265 260" stroke="#1E293B" strokeWidth="5" fill="none" strokeLinecap="round" />
                <path d="M 160 380 L 190 310 L 290 310 L 320 380 Z" fill="#38EF7D" stroke="#1E293B" strokeWidth="5" />
              </g>
            )}

            {styleIndex === 1 && (
              // 2. 3D PIXAR STYLIZED
              <g>
                <circle cx="240" cy="220" r="95" fill="#FDBA74" stroke="#00F2FE" strokeWidth="3" />
                <ellipse cx="240" cy="180" rx="90" ry="40" fill="#9A3412" />
                <circle cx="205" cy="215" r="18" fill="#FFFFFF" />
                <circle cx="205" cy="215" r="10" fill="#0284C7" />
                <circle cx="275" cy="215" r="18" fill="#FFFFFF" />
                <circle cx="275" cy="215" r="10" fill="#0284C7" />
                <path d="M 210 260 Q 240 290 270 260" stroke="#EA580C" strokeWidth="4" fill="none" />
                <path d="M 150 400 L 180 315 L 300 315 L 330 400 Z" fill="#0284C7" stroke="#00F2FE" strokeWidth="3" />
              </g>
            )}

            {styleIndex === 2 && (
              // 3. REALISTA CINEMATOGRÁFICO
              <g>
                <ellipse cx="240" cy="220" rx="85" ry="105" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
                <path d="M 165 170 Q 240 130 315 170 Q 300 240 280 250" fill="#1E293B" />
                <ellipse cx="205" cy="215" rx="14" ry="8" fill="#0F172A" />
                <ellipse cx="275" cy="215" rx="14" ry="8" fill="#0F172A" />
                <line x1="240" y1="210" x2="240" y2="245" stroke="#64748B" strokeWidth="2.5" />
                <line x1="220" y1="265" x2="260" y2="265" stroke="#94A3B8" strokeWidth="2.5" />
                <path d="M 140 420 L 175 325 L 305 325 L 340 420 Z" fill="#1E293B" stroke="#CBD5E1" strokeWidth="2" />
              </g>
            )}

            {styleIndex === 3 && (
              // 4. CYBERPUNK SCI-FI
              <g>
                <circle cx="240" cy="220" r="92" fill="#0F172A" stroke="#A855F7" strokeWidth="3.5" />
                {/* Implante Cibernético Luminoso no Rosto */}
                <path d="M 255 180 L 290 200 L 290 240 L 260 260" stroke="#00F2FE" strokeWidth="3" fill="none" style={{ filter: 'drop-shadow(0 0 8px #00F2FE)' }} />
                {/* Óculos Visor de Realidade Aumentada */}
                <rect x="165" y="200" width="150" height="30" rx="8" fill="#7F00FF" stroke="#00F2FE" strokeWidth="3" opacity="0.9" style={{ filter: 'drop-shadow(0 0 15px #00F2FE)' }} />
                <line x1="170" y1="215" x2="310" y2="215" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="8 6" />
                <path d="M 135 420 L 170 312 L 310 312 L 345 420 Z" fill="#090D1A" stroke="#A855F7" strokeWidth="3" />
                <circle cx="240" cy="360" r="16" fill="#00F2FE" style={{ filter: 'drop-shadow(0 0 12px #00F2FE)' }} />
              </g>
            )}
          </svg>

          {/* Legenda de Transformação */}
          <div style={{ color: '#94A3B8', fontSize: 16, marginTop: 10 }}>
            Interpolação contínua através de embeddings vetoriais latentes
          </div>
        </div>
      </div>
    </div>
  );
};

