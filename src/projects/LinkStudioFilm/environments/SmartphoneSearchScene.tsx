/**
 * src/projects/LinkStudioFilm/environments/SmartphoneSearchScene.tsx
 *
 * Cenário 2D — Interface do Smartphone com Busca e Anúncio Patrocinado
 * - Mockup de Smartphone com ilha dinâmica e bordas de titânio
 * - Barra de pesquisa com digitação de "Barbearia perto de mim"
 * - Mapa com pins de estabelecimentos locais
 * - Card de Anúncio Patrocinado em destaque (LinkStudio Ads)
 * - Botões de rota, avaliações 5 estrelas e agendamento instantâneo
 */

import React from 'react';
import { interpolate, spring } from 'remotion';
import { Search, MapPin, Star, Navigation, Sparkles, CheckCircle2 } from 'lucide-react';

export interface SmartphoneSearchSceneProps {
  frame: number;
  tapProgress?: number; // 0 a 1 para o clique
}

export const SmartphoneSearchScene: React.FC<SmartphoneSearchSceneProps> = ({
  frame,
  tapProgress = 0,
}) => {
  // Efeito de digitação suave
  const searchLetters = 'Barbearia perto de mim';
  const charCount = Math.min(
    searchLetters.length,
    Math.floor(interpolate(frame, [270, 390], [0, searchLetters.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  );
  const currentSearchText = searchLetters.slice(0, charCount);

  // Animação de entrada do card patrocinado
  const cardSpring = spring({
    frame: frame - 380,
    fps: 30,
    config: { damping: 14 },
  });

  // Pulso do botão de toque
  const tapScale = tapProgress > 0 ? 0.95 : 1.0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(7, 10, 18, 0.92)',
        backdropFilter: 'blur(16px)',
      }}
    >
      {/* Moldura do Smartphone Moderno */}
      <div
        style={{
          position: 'relative',
          width: '780px',
          height: '1540px',
          borderRadius: '64px',
          backgroundColor: '#0F172A',
          border: '14px solid #334155',
          boxShadow: '0 30px 100px rgba(0, 0, 0, 0.8), 0 0 40px rgba(56, 189, 248, 0.2)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Ilha Dinâmica Superior / Notch */}
        <div
          style={{
            position: 'absolute',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '180px',
            height: '36px',
            borderRadius: '20px',
            backgroundColor: '#000000',
            zIndex: 50,
          }}
        />

        {/* Barra de Status */}
        <div
          style={{
            padding: '24px 40px 12px 40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '22px',
            fontWeight: 700,
            color: '#F8FAFC',
          }}
        >
          <span>09:41</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <span>5G</span>
            <span>100%</span>
          </div>
        </div>

        {/* Barra de Pesquisa */}
        <div style={{ padding: '16px 32px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '20px 24px',
              borderRadius: '24px',
              backgroundColor: '#1E293B',
              border: '2px solid #38BDF8',
              boxShadow: '0 4px 20px rgba(56, 189, 248, 0.15)',
            }}
          >
            <Search size={32} color="#38BDF8" />
            <span style={{ fontSize: '28px', color: '#F8FAFC', fontWeight: 600 }}>
              {currentSearchText}
              <span style={{ opacity: frame % 20 < 10 ? 1 : 0, color: '#38BDF8' }}>|</span>
            </span>
          </div>
        </div>

        {/* Mapa Estilizado de Fundo */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '420px',
            backgroundColor: '#0A101D',
            overflow: 'hidden',
          }}
        >
          {/* Malha de Ruas do Mapa */}
          <svg width="100%" height="100%" viewBox="0 0 780 420">
            <line x1="0" y1="120" x2="780" y2="120" stroke="#1E293B" strokeWidth="18" />
            <line x1="0" y1="310" x2="780" y2="310" stroke="#1E293B" strokeWidth="14" />
            <line x1="280" y1="0" x2="280" y2="420" stroke="#1E293B" strokeWidth="22" />
            <line x1="560" y1="0" x2="560" y2="420" stroke="#1E293B" strokeWidth="16" />

            {/* Rota traçada em azul ciano brilhante até a Barbearia */}
            <path
              d="M 390 310 L 390 120 L 560 120"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="8"
              strokeDasharray="16 10"
              strokeLinecap="round"
            />

            {/* Pin de Localização Atual do Cliente */}
            <circle cx="390" cy="310" r="14" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="4" />
            <circle cx="390" cy="310" r="32" fill="none" stroke="#3B82F6" strokeWidth="2" opacity="0.4" />

            {/* Pin Dourado de Destaque da Barbearia */}
            <g transform="translate(560, 100)">
              <circle cx="0" cy="0" r="22" fill="#D97706" stroke="#FEF08A" strokeWidth="4" />
              <circle cx="0" cy="0" r="42" fill="none" stroke="#F59E0B" strokeWidth="3" opacity="0.6" />
            </g>
          </svg>
        </div>

        {/* Área de Resultados da Pesquisa */}
        <div
          style={{
            flex: 1,
            padding: '28px 32px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            backgroundColor: '#0F172A',
          }}
        >
          {/* Tag de Patrocinado / Tráfego Pago LinkStudio */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 20px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(245, 158, 11, 0.15)',
              border: '1px solid rgba(245, 158, 11, 0.4)',
              color: '#F59E0B',
              fontSize: '20px',
              fontWeight: 800,
              width: 'fit-content',
            }}
          >
            <Sparkles size={22} />
            ANÚNCIO PATROCINADO • TOPO DAS BUSCAS
          </div>

          {/* O CARD PRINCIPAL DA BARBEARIA (ANÚNCIO) */}
          <div
            style={{
              padding: '32px',
              borderRadius: '32px',
              backgroundColor: '#1E293B',
              border: '3px solid #F59E0B',
              boxShadow: '0 15px 40px rgba(245, 158, 11, 0.25)',
              transform: `scale(${cardSpring * tapScale})`,
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '38px', fontWeight: 900, color: '#F8FAFC' }}>
                  Classic Barber Shop
                </h3>
                <p style={{ margin: '6px 0 0 0', fontSize: '24px', color: '#94A3B8' }}>
                  Corte clássico, barba na toalha quente &amp; estilo
                </p>
              </div>
              <div
                style={{
                  padding: '8px 16px',
                  borderRadius: '12px',
                  backgroundColor: '#0F172A',
                  color: '#4ADE80',
                  fontSize: '22px',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <CheckCircle2 size={22} /> ABERTO
              </div>
            </div>

            {/* Avaliações e Distância */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', fontSize: '24px', color: '#CBD5E1' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#FACC15', fontWeight: 800 }}>
                <Star size={26} fill="#FACC15" /> 5.0 (148 avaliações)
              </div>
              <div>•</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#38BDF8' }}>
                <MapPin size={24} /> A apenas 150 metros
              </div>
            </div>

            {/* Botão de Rota & Agendamento */}
            <div
              style={{
                marginTop: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '14px',
                padding: '24px',
                borderRadius: '20px',
                backgroundColor: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                background: '#D97706',
                color: '#FFFFFF',
                fontSize: '28px',
                fontWeight: 900,
                letterSpacing: '1px',
                boxShadow: '0 8px 25px rgba(217, 119, 6, 0.4)',
              }}
            >
              <Navigation size={30} />
              COMO CHEGAR • ABRIR AGORA
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

