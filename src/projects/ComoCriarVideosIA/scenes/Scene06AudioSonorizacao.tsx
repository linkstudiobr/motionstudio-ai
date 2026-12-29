import React from 'react';
import { interpolate, useCurrentFrame, spring, useVideoConfig } from 'remotion';

export const Scene06AudioSonorizacao: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Simulação de ondas de áudio vivas e reativas
  const waveBars = 32;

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
      {/* Background com Ondas Ambientais */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 50%, rgba(56, 239, 125, 0.15) 0%, rgba(0, 242, 254, 0.1) 45%, #050814 85%)',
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
          borderBottom: '1px solid rgba(56, 239, 125, 0.3)',
          paddingBottom: 20,
        }}
      >
        <div>
          <span style={{ color: '#38EF7D', fontSize: 20, fontWeight: 800, letterSpacing: '0.15em' }}>
            VOICESTUDIO // MULTI-TRACK AUDIO ENGINE
          </span>
          <div style={{ color: '#FFFFFF', fontSize: 36, fontWeight: 900, marginTop: 4 }}>
            VOZ, MÚSICA E SOUND DESIGN SINCRONIZADOS
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            padding: '10px 24px',
            borderRadius: 20,
            border: '1px solid #38EF7D',
            color: '#38EF7D',
            fontSize: 16,
            fontWeight: 800,
            fontFamily: 'monospace',
          }}
        >
          48.000 Hz // STEREO // ZERO LATÊNCIA
        </div>
      </div>

      {/* Visualizador Espectrograma Central (Equalizador Dinâmico) */}
      <div
        style={{
          position: 'absolute',
          top: 210,
          left: 120,
          right: 120,
          height: 320,
          backgroundColor: 'rgba(11, 17, 36, 0.85)',
          borderRadius: 20,
          border: '1px solid rgba(0, 242, 254, 0.3)',
          boxShadow: '0 0 40px rgba(0, 242, 254, 0.15)',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: 14,
          padding: '0 40px 40px 40px',
        }}
      >
        {[...Array(waveBars)].map((_, i) => {
          // Curva de altura baseada em frequência harmônica
          const heightFactor = Math.abs(Math.sin((i / waveBars) * Math.PI + frame * 0.15));
          const barHeight = 40 + heightFactor * 220;
          const barColor = i < 10 ? '#00F2FE' : i < 22 ? '#38EF7D' : '#A855F7';

          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: barHeight,
                backgroundColor: barColor,
                borderRadius: '6px 6px 0 0',
                boxShadow: `0 0 16px ${barColor}aa`,
                transition: 'height 0.05s ease',
              }}
            />
          );
        })}
      </div>

      {/* Camadas da Timeline Multitrack (Três Faixas de Áudio Abaixo) */}
      <div
        style={{
          position: 'absolute',
          bottom: 70,
          left: 120,
          right: 120,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {/* Faixa 1: Narração Neural de Voz Humana */}
        <div
          style={{
            height: 90,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            borderRadius: 12,
            border: '1px solid #38EF7D',
            padding: '12px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: 24 }}>🎙️</span>
            <div>
              <div style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 800 }}>FAIXA 01: NARRAÇÃO NEURAL</div>
              <div style={{ color: '#38EF7D', fontSize: 14, fontFamily: 'monospace' }}>
                Voz pt-BR-AntonioNeural // Dicção Clara & Confiante
              </div>
            </div>
          </div>
          <div style={{ color: '#94A3B8', fontSize: 16, fontFamily: 'monospace' }}>DUCKING AUTOMÁTICO: -14dB</div>
        </div>

        {/* Faixa 2: Trilha Sonora Musical Cinematográfica */}
        <div
          style={{
            height: 90,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            borderRadius: 12,
            border: '1px solid #00F2FE',
            padding: '12px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: 24 }}>🎵</span>
            <div>
              <div style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 800 }}>FAIXA 02: TRILHA SONORA TECNOLÓGICA</div>
              <div style={{ color: '#00F2FE', fontSize: 14, fontFamily: 'monospace' }}>
                Sci-Fi Cinematic Pulse // Sintetizadores Analógicos
              </div>
            </div>
          </div>
          <div style={{ color: '#94A3B8', fontSize: 16, fontFamily: 'monospace' }}>LOUDNESS: -14 LUFS</div>
        </div>

        {/* Faixa 3: Sound Design & Foley Sincronizado */}
        <div
          style={{
            height: 90,
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            borderRadius: 12,
            border: '1px solid #A855F7',
            padding: '12px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: 24 }}>⚡</span>
            <div>
              <div style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 800 }}>FAIXA 03: SFX & TRANSIÇÕES FOLEY</div>
              <div style={{ color: '#A855F7', fontSize: 14, fontFamily: 'monospace' }}>
                Whooshes, Impactos Graves, Sinapses Digitais e Cliques
              </div>
            </div>
          </div>
          <div style={{ color: '#94A3B8', fontSize: 16, fontFamily: 'monospace' }}>SINCRONIA: ±1 FRAME</div>
        </div>
      </div>
    </div>
  );
};

