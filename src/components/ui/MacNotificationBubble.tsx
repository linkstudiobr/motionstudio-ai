import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';
import { AlertTriangle, Pause, Check } from 'lucide-react';

interface MacNotificationBubbleProps {
  title?: string;
  actionText?: string;
}

export const MacNotificationBubble: React.FC<MacNotificationBubbleProps> = ({
  title = 'Fall Drop is losing money',
  actionText = 'Pause it?',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpr = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.7 },
  });

  const buttonSpr = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  const isClicked = frame > 45;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '18px',
        padding: '20px 28px',
        borderRadius: '28px',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(226, 232, 240, 0.8)',
        boxShadow: '0 20px 45px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.06)',
        transform: `scale(${enterSpr}) translateY(${interpolate(enterSpr, [0, 1], [30, 0])}px)`,
        fontFamily: "'Plus Jakarta Sans', Inter, system-ui, sans-serif",
        maxWidth: '640px',
        width: '100%',
      }}
    >
      {/* Ícone de Alerta */}
      <div
        style={{
          width: '52px',
          height: '52px',
          borderRadius: '16px',
          backgroundColor: '#fff7ed',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1.5px solid #ffedd5',
          flexShrink: 0,
        }}
      >
        <AlertTriangle size={28} color="#ea580c" strokeWidth={2.4} />
      </div>

      {/* Conteúdo */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0f172a' }}>
          {title}
        </span>
        <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#64748b' }}>
          ROAS fell below 0.8x in the last 2 hours
        </span>
      </div>

      {/* Botão de Ação Interativo */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '12px 22px',
          borderRadius: '20px',
          backgroundColor: isClicked ? '#059669' : '#0f172a',
          color: '#ffffff',
          fontSize: '1.15rem',
          fontWeight: 800,
          cursor: 'pointer',
          transform: `scale(${buttonSpr})`,
          boxShadow: isClicked
            ? '0 6px 20px rgba(5, 150, 105, 0.35)'
            : '0 6px 20px rgba(15, 23, 42, 0.25)',
          transition: 'background-color 0.2s ease',
        }}
      >
        {isClicked ? <Check size={18} strokeWidth={3} /> : <Pause size={18} strokeWidth={2.5} />}
        <span>{isClicked ? 'Paused' : actionText}</span>
      </div>
    </div>
  );
};

