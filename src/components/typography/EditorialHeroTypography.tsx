import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { Moon, Sparkles } from 'lucide-react';
import { EASINGS } from '../../utilities/easing';

interface EditorialHeroTypographyProps {
  sansText?: string;
  serifText?: string;
  subText?: string;
}

export const EditorialHeroTypography: React.FC<EditorialHeroTypographyProps> = ({
  sansText = 'Fewer tabs.',
  serifText = 'More sleep.',
  subText = 'One unified command center for your entire e-commerce ecosystem.',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Revelação de linha 1 (Sans)
  const line1Spr = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Revelação de linha 2 (Serif Italic)
  const line2Spr = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { damping: 13, stiffness: 110 },
  });

  // Revelação do subtítulo
  const subOpacity = interpolate(frame, [25, 45], [0, 1], {
    easing: EASINGS.easeOutExpo,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Flutuação da lua e estrelas
  const moonRotate = Math.sin(frame * 0.04) * 8;
  const starGlow = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.6, 1]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: '24px',
        maxWidth: '920px',
        width: '100%',
        position: 'relative',
        zIndex: 10,
      }}
    >
      {/* Lua Crescente Flutuante e Estrelas */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '10px 24px',
          borderRadius: '30px',
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(16px)',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.3)',
          transform: `rotate(${moonRotate}deg)`,
        }}
      >
        <Moon size={24} color="#fde047" fill="#fde047" strokeWidth={1.5} />
        <span
          style={{
            fontSize: '1.15rem',
            fontWeight: 800,
            color: '#f8fafc',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
          }}
        >
          AUTONOMOUS OS
        </span>
        <Sparkles size={20} color="#fde047" style={{ opacity: starGlow }} />
      </div>

      {/* Bloco Tipográfico Duplo */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0px' }}>
        {/* Linha 1: Bold Grotesque Sans */}
        <div
          style={{
            fontSize: '6.2rem',
            fontWeight: 900,
            color: '#ffffff',
            letterSpacing: '-0.04em',
            lineHeight: 1.05,
            transform: `translateY(${interpolate(line1Spr, [0, 1], [50, 0])}px)`,
            opacity: line1Spr,
            fontFamily: "'Plus Jakarta Sans', Inter, -apple-system, sans-serif",
          }}
        >
          {sansText}
        </div>

        {/* Linha 2: Serif Italic Editorial de Alto Contraste */}
        <div
          style={{
            fontSize: '6.8rem',
            fontWeight: 400,
            fontStyle: 'italic',
            color: '#fed7aa',
            textShadow: '0 0 40px rgba(254, 215, 170, 0.45)',
            letterSpacing: '-0.02em',
            lineHeight: 1.05,
            transform: `translateY(${interpolate(line2Spr, [0, 1], [50, 0])}px)`,
            opacity: line2Spr,
            fontFamily: "Georgia, 'Playfair Display', serif",
          }}
        >
          {serifText}
        </div>
      </div>

      {/* Subtítulo elegante */}
      <p
        style={{
          margin: 0,
          fontSize: '1.45rem',
          fontWeight: 500,
          color: '#cbd5e1',
          maxWidth: '720px',
          lineHeight: 1.5,
          opacity: subOpacity,
          fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
        }}
      >
        {subText}
      </p>
    </div>
  );
};

