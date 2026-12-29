import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ACADEMIC_META } from '../data';
import { Sparkles, GraduationCap } from 'lucide-react';

interface IntroCardProps {
  partNumber: string;
  speaker: string;
  theme: string;
  durationFrames?: number;
}

export const IntroCard: React.FC<IntroCardProps> = ({
  partNumber,
  speaker,
  theme,
  durationFrames = 180,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Mola de entrada
  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  // Fade out suave nos últimos 15 frames
  const fadeOut = interpolate(
    frame,
    [durationFrames - 15, durationFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = interpolate(enter, [0, 1], [0, 1]) * fadeOut;
  const scale = interpolate(enter, [0, 1], [0.94, 1]);
  const progress = interpolate(frame, [0, durationFrames], [0, 100], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: 1920,
        height: 1080,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
        opacity,
        transform: `scale(${scale})`,
        fontFamily: '"Plus Jakarta Sans", "Inter", system-ui, sans-serif',
      }}
    >
      {/* Card Central Flutuante */}
      <div
        style={{
          width: 1100,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: 32,
          padding: '50px 70px',
          border: '1px solid rgba(226, 232, 240, 0.95)',
          boxShadow: '0 25px 60px -15px rgba(15, 23, 42, 0.12), 0 0 1px 1px rgba(255, 255, 255, 0.8) inset',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Barra superior com indicador de parte */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
            color: '#ffffff',
            padding: '8px 24px',
            borderRadius: 30,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: '0.08em',
            boxShadow: '0 4px 14px rgba(37, 99, 235, 0.3)',
            marginBottom: 24,
          }}
        >
          <Sparkles size={16} />
          APRESENTAÇÃO ACADÊMICA • PARTE {partNumber} DE 10
        </div>

        {/* Nome do Integrante em destaque máximo */}
        <h1
          style={{
            fontSize: 60,
            fontWeight: 800,
            color: '#0f172a',
            margin: '0 0 12px 0',
            letterSpacing: '-0.025em',
            lineHeight: 1.1,
          }}
        >
          {speaker}
        </h1>

        {/* Tema da Parte */}
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: '#2563eb',
            marginBottom: 32,
            letterSpacing: '-0.01em',
          }}
        >
          {theme}
        </div>

        {/* Divisor elegante */}
        <div
          style={{
            width: 240,
            height: 3,
            background: 'linear-gradient(90deg, transparent, #3b82f6, transparent)',
            marginBottom: 28,
          }}
        />

        {/* Informações da Disciplina, Orientador e Projeto */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 40,
            fontSize: 15,
            fontWeight: 600,
            color: '#475569',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <GraduationCap size={20} color="#2563eb" />
            <span>{ACADEMIC_META.universitySubject}</span>
          </div>
          <div style={{ width: 4, height: 4, borderRadius: '50%', background: '#94a3b8' }} />
          <div>{ACADEMIC_META.professor}</div>
        </div>

        {/* Barra de Progresso do Card de Entrada */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            height: 5,
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #2563eb 0%, #10b981 100%)',
          }}
        />
      </div>
    </div>
  );
};

