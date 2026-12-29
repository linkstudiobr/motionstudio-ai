import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { Mic, Search, Sparkles } from 'lucide-react';

export interface VoiceWaveformBarProps {
  promptText: string;
  startFrame?: number;
  typewriterDuration?: number;
  width?: number;
  style?: React.CSSProperties;
}

export const VoiceWaveformBar: React.FC<VoiceWaveformBarProps> = ({
  promptText,
  startFrame = 0,
  typewriterDuration = 45,
  width = 620,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animação de entrada do pill
  const enterSpring = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.7 },
  });

  // Typewriter de texto
  const typeProgress = interpolate(
    frame,
    [startFrame + 10, startFrame + 10 + typewriterDuration],
    [0, promptText.length],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const currentChars = Math.floor(typeProgress);
  const displayedText = promptText.slice(0, currentChars);

  // Cursor piscante após término
  const cursorBlink = Math.floor((frame / 15) % 2) === 0;

  // Waveform bars pulsando em tempo real
  const WAVE_BARS = 5;
  const WAVE_COLORS = ['#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#06B6D4'];

  return (
    <div
      style={{
        width,
        height: 64,
        borderRadius: 32,
        backgroundColor: 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(32px)',
        WebkitBackdropFilter: 'blur(32px)',
        boxShadow: '0 20px 45px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.04)',
        border: '1px solid rgba(255, 255, 255, 0.95)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 22px',
        gap: 16,
        transform: `scale(${enterSpring})`,
        ...style,
      }}
    >
      {/* Ícone de Busca ou Logo Sparkle */}
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: '50%',
          backgroundColor: '#E60023',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Sparkles size={18} color="#FFFFFF" strokeWidth={2.2} />
      </div>

      {/* Campo de Texto com Typewriter */}
      <div
        style={{
          flex: 1,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '1.35rem',
          fontWeight: 600,
          color: '#1E293B',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <span>{displayedText}</span>
        {currentChars < promptText.length ? (
          <span style={{ opacity: 1, color: '#E60023', marginLeft: 2 }}>|</span>
        ) : (
          <span style={{ opacity: cursorBlink ? 1 : 0, color: '#94A3B8', marginLeft: 2 }}>|</span>
        )}
      </div>

      {/* Visualizador de Ondas de Voz (Voice Waveform) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 3.5, height: 26 }}>
        {Array.from({ length: WAVE_BARS }).map((_, i) => {
          const waveHeight = 6 + Math.abs(Math.sin(frame * 0.2 + i * 1.1)) * 18;
          return (
            <div
              key={i}
              style={{
                width: 3.5,
                height: waveHeight,
                borderRadius: 2,
                backgroundColor: WAVE_COLORS[i],
              }}
            />
          );
        })}
      </div>

      {/* Microfone */}
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          backgroundColor: '#F1F5F9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Mic size={18} color="#475569" strokeWidth={2} />
      </div>
    </div>
  );
};

