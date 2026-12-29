import React from 'react';
import { interpolate, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene07TimelineProfissional: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Movimento de câmera lateral pela timeline
  const playheadX = interpolate(frame, [0, 360], [200, 1600], {
    extrapolateRight: 'clamp',
  });

  const timelineLayers = [
    { name: 'CAMADA 01: VÍDEO PRINCIPAL', color: '#00F2FE', icon: '🎬' },
    { name: 'CAMADA 02: ANIMAÇÃO 2D/3D', color: '#38EF7D', icon: '✨' },
    { name: 'CAMADA 03: TIPOGRAFIA CINÉTICA', color: '#A855F7', icon: '🔤' },
    { name: 'CAMADA 04: EFEITOS & SHADERS GLSL', color: '#00F2FE', icon: '⚡' },
    { name: 'CAMADA 05: NARRAÇÃO NEURAL pt-BR', color: '#38EF7D', icon: '🎙️' },
    { name: 'CAMADA 06: TRILHA & SFX FOLEY', color: '#A855F7', icon: '🎵' },
  ];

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
      {/* Background com Grid de Software de Edição Profissional */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, #070B19 0%, #050814 100%)',
        }}
      />

      {/* Header Superior */}
      <div
        style={{
          position: 'absolute',
          top: 50,
          left: 120,
          right: 120,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(0, 242, 254, 0.25)',
          paddingBottom: 16,
        }}
      >
        <div>
          <span style={{ color: '#00F2FE', fontSize: 18, fontWeight: 800, letterSpacing: '0.15em' }}>
            PROFESSIONAL NON-LINEAR TIMELINE // 6 CAMADAS SIMULTÂNEAS
          </span>
          <div style={{ color: '#FFFFFF', fontSize: 34, fontWeight: 900, marginTop: 4 }}>
            DA IDEIA AO VÍDEO FINAL: ORQUESTRAÇÃO COMPLETA
          </div>
        </div>

        <div style={{ color: '#38EF7D', fontSize: 16, fontFamily: 'monospace', fontWeight: 700 }}>
          STATUS: EXPORTAÇÃO MASTER H.264
        </div>
      </div>

      {/* Visualizador de Timeline Multicamadas */}
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 120,
          right: 120,
          height: 520,
          backgroundColor: '#090E1E',
          borderRadius: 16,
          border: '1px solid rgba(0, 242, 254, 0.3)',
          overflow: 'hidden',
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {/* Régua de Tempo da Timeline (Marcadores) */}
        <div
          style={{
            height: 36,
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            color: '#64748B',
            fontSize: 13,
            fontFamily: 'monospace',
            gap: 140,
          }}
        >
          <span>00:00:00</span>
          <span>00:15:00</span>
          <span>00:30:00</span>
          <span>00:45:00</span>
          <span>01:00:00</span>
          <span>01:15:00</span>
          <span>01:30:00</span>
        </div>

        {/* 6 Faixas de Produção */}
        {timelineLayers.map((layer, idx) => (
          <div
            key={idx}
            style={{
              height: 58,
              backgroundColor: '#0E172E',
              borderRadius: 8,
              border: `1px solid ${layer.color}44`,
              display: 'flex',
              alignItems: 'center',
              padding: '0 20px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Bloco de Clipe na Linha do Tempo */}
            <div
              style={{
                position: 'absolute',
                left: 280,
                right: 40,
                height: 42,
                backgroundColor: `${layer.color}22`,
                borderLeft: `4px solid ${layer.color}`,
                borderRight: `4px solid ${layer.color}`,
                borderRadius: 4,
              }}
            />

            {/* Cabeçalho da Faixa */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                zIndex: 2,
                backgroundColor: '#0E172E',
                paddingRight: 20,
              }}
            >
              <span style={{ fontSize: 20 }}>{layer.icon}</span>
              <span style={{ color: '#FFFFFF', fontSize: 15, fontWeight: 700 }}>{layer.name}</span>
            </div>
          </div>
        ))}

        {/* Playhead Vermelho / Ciano Percorrendo a Linha do Tempo */}
        <div
          style={{
            position: 'absolute',
            top: 24,
            bottom: 0,
            left: playheadX,
            width: 3,
            backgroundColor: '#00F2FE',
            boxShadow: '0 0 15px #00F2FE',
            zIndex: 10,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: -8,
              width: 19,
              height: 19,
              backgroundColor: '#00F2FE',
              borderRadius: '50%',
              boxShadow: '0 0 10px #00F2FE',
            }}
          />
        </div>
      </div>

      {/* Grid de Formatos de Entrega Gerados (Inferior) */}
      <div
        style={{
          position: 'absolute',
          bottom: 60,
          left: 120,
          right: 120,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid #00F2FE',
            borderRadius: 12,
            padding: '16px 20px',
            textAlign: 'center',
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: 800,
          }}
        >
          COMERCIAIS & PRODUTO
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid #38EF7D',
            borderRadius: 12,
            padding: '16px 20px',
            textAlign: 'center',
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: 800,
          }}
        >
          INSTITUCIONAIS & MARCA
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid #A855F7',
            borderRadius: 12,
            padding: '16px 20px',
            textAlign: 'center',
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: 800,
          }}
        >
          REDES SOCIAIS (9:16)
        </div>
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid #00F2FE',
            borderRadius: 12,
            padding: '16px 20px',
            textAlign: 'center',
            color: '#FFFFFF',
            fontSize: 16,
            fontWeight: 800,
          }}
        >
          CINEMA & EXPLAINER
        </div>
      </div>
    </div>
  );
};
