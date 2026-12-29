import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

interface CodeLine {
  num: number;
  tokens: { text: string; color: string }[];
}

interface CodeWindowProps {
  filename?: string;
  badgeText?: string;
  lines?: CodeLine[];
  accentColor?: string;
}

export const CodeWindow: React.FC<CodeWindowProps> = ({
  filename = 'animacao.js',
  badgeText = '100% código',
  accentColor = '#10b981',
  lines = [
    {
      num: 1,
      tokens: [{ text: '// sem imagem, sem vídeo', color: '#64748b' }],
    },
    {
      num: 2,
      tokens: [
        { text: 'const ', color: '#ff7b72' },
        { text: 'tl = ', color: '#d2a8ff' },
        { text: 'timeline', color: '#79c0ff' },
        { text: '({ fps: 30 })', color: '#f0f6fc' },
      ],
    },
    {
      num: 3,
      tokens: [
        { text: 'tl.to', color: '#79c0ff' },
        { text: "('.texto', { blur: 0, ease: 'expo' })", color: '#f0f6fc' },
      ],
    },
    {
      num: 4,
      tokens: [
        { text: 'tl.to', color: '#79c0ff' },
        { text: "('.escudo', { scale: 1.5, rotate: 360 })", color: '#f0f6fc' },
      ],
    },
    {
      num: 5,
      tokens: [
        { text: 'tl.play', color: '#79c0ff' },
        { text: '()', color: '#f0f6fc' },
      ],
    },
  ],
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '780px',
        borderRadius: '18px',
        backgroundColor: '#0d1117',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7), 0 0 35px rgba(16, 185, 129, 0.15)',
        overflow: 'hidden',
        fontFamily: 'SF Mono, Menlo, Monaco, Consolas, monospace',
      }}
    >
      {/* Badge Flutuante no Topo Direito (como na referência do vídeo 2) */}
      {badgeText && (
        <div
          style={{
            position: 'absolute',
            top: '-16px',
            right: '25px',
            padding: '6px 16px',
            borderRadius: '12px',
            backgroundColor: accentColor,
            color: '#020617',
            fontSize: '0.95rem',
            fontWeight: 900,
            letterSpacing: '0.05em',
            boxShadow: `0 0 20px ${accentColor}`,
            zIndex: 10,
          }}
        >
          {badgeText}
        </div>
      )}

      {/* Barra de Título macOS */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '16px 20px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          backgroundColor: '#161b22',
        }}
      >
        {/* Botões da janela (Fechar, Minimizar, Expandir) */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff5f56' }} />
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffbd2e' }} />
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#27c93f' }} />
        </div>

        {/* Nome do arquivo centralizado */}
        <div
          style={{
            flex: 1,
            textAlign: 'center',
            fontSize: '0.95rem',
            fontWeight: 600,
            color: '#94a3b8',
            marginRight: '44px',
          }}
        >
          {filename}
        </div>
      </div>

      {/* Área do Código com Números de Linha */}
      <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {lines.map((line, idx) => {
          const lineProgress = interpolate(frame, [idx * 6, idx * 6 + 12], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                fontSize: '1.25rem',
                lineHeight: 1.4,
                opacity: lineProgress,
                transform: `translateX(${interpolate(lineProgress, [0, 1], [-15, 0])}px)`,
              }}
            >
              {/* Número da linha */}
              <span
                style={{
                  width: '35px',
                  color: '#475569',
                  userSelect: 'none',
                  fontSize: '1.1rem',
                }}
              >
                {line.num}
              </span>

              {/* Tokens com Syntax Highlighting */}
              <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                {line.tokens.map((token, tIdx) => (
                  <span key={tIdx} style={{ color: token.color, whiteSpace: 'pre' }}>
                    {token.text}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

