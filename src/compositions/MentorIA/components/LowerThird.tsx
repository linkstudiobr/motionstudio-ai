import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface LowerThirdProps {
  partNumber: string;
  speaker: string;
  theme: string;
}

export const LowerThird: React.FC<LowerThirdProps> = ({ partNumber, speaker, theme }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animação de entrada suave com mola elástica
  const enterProgress = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const translateX = interpolate(enterProgress, [0, 1], [-80, 0]);
  const opacity = interpolate(enterProgress, [0, 1], [0, 1]);

  // Micro-equalizador de voz simulando ondas de áudio ativas
  const bar1 = Math.abs(Math.sin(frame * 0.25)) * 14 + 6;
  const bar2 = Math.abs(Math.sin(frame * 0.32 + 1.2)) * 18 + 8;
  const bar3 = Math.abs(Math.sin(frame * 0.28 + 2.5)) * 16 + 7;
  const bar4 = Math.abs(Math.sin(frame * 0.35 + 0.8)) * 12 + 5;

  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        bottom: 45,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '12px 22px',
        background: 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(16px)',
        borderRadius: 16,
        border: '1px solid rgba(226, 232, 240, 0.95)',
        boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04)',
        transform: `translateX(${translateX}px)`,
        opacity,
        zIndex: 60,
        fontFamily: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
      }}
    >
      {/* Badge da Parte com Equalizador */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
          color: '#ffffff',
          borderRadius: 12,
          padding: '6px 12px',
          boxShadow: '0 4px 10px rgba(37, 99, 235, 0.25)',
        }}
      >
        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', opacity: 0.85 }}>
          PARTE
        </span>
        <span style={{ fontSize: 16, fontWeight: 800 }}>{partNumber}</span>
      </div>

      {/* Dados do Integrante e Tema */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 16, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.01em' }}>
            {speaker}
          </span>
          {/* Micro Equalizador de Voz */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 18 }}>
            <div style={{ width: 3, height: bar1, background: '#2563eb', borderRadius: 2 }} />
            <div style={{ width: 3, height: bar2, background: '#3b82f6', borderRadius: 2 }} />
            <div style={{ width: 3, height: bar3, background: '#10b981', borderRadius: 2 }} />
            <div style={{ width: 3, height: bar4, background: '#2563eb', borderRadius: 2 }} />
          </div>
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#475569' }}>
          {theme}
        </span>
      </div>
    </div>
  );
};

