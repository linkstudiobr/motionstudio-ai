import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';

interface ProceduralOverlayProps {
  scriptName?: string;
  color?: string;
  accentColor?: string;
  showProgress?: boolean;
}

export const ProceduralOverlay: React.FC<ProceduralOverlayProps> = ({
  scriptName = 'procedural.js',
  color = '#94a3b8',
  accentColor = '#10b981',
  showProgress = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Cálculo preciso de timecode MM:SS.FF
  const totalSeconds = frame / fps;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  const hundredths = Math.floor((totalSeconds % 1) * 100);

  const pad = (n: number, z = 2) => String(n).padStart(z, '0');
  const timecode = `${pad(minutes)}:${pad(seconds)}.${pad(hundredths)}`;
  const frameCounter = `f ${pad(frame, 4)}/${pad(durationInFrames, 4)}`;

  // Progresso do vídeo (0% a 100%)
  const progressPercent = (frame / durationInFrames) * 100;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        padding: '50px 60px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        zIndex: 50,
        fontFamily: 'SF Mono, Menlo, Monaco, Consolas, monospace',
      }}
    >
      {/* Top Header: Indicador Procedural e Timecode ao vivo */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          fontSize: '1.25rem',
          fontWeight: 700,
          letterSpacing: '0.05em',
        }}
      >
        {/* Lado Esquerdo: Nome do Script com ponto pulsante */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: accentColor,
              boxShadow: `0 0 14px ${accentColor}`,
            }}
          />
          <span style={{ color }}>{scriptName}</span>
        </div>

        {/* Lado Direito: Timecode e Frame Count */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
          <span style={{ color: '#ffffff', fontWeight: 800 }}>{timecode}</span>
          <span style={{ color, fontSize: '0.95rem' }}>{frameCounter}</span>
        </div>
      </div>

      {/* Rodapé: Barra de Progresso Minimalista */}
      {showProgress && (
        <div
          style={{
            width: '100%',
            height: '3px',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '2px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progressPercent}%`,
              height: '100%',
              backgroundColor: accentColor,
              boxShadow: `0 0 10px ${accentColor}`,
            }}
          />
        </div>
      )}
    </div>
  );
};

