import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { Terminal, Sparkles, Send, MessageCircle } from 'lucide-react';

export const PromptTerminalCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const promptText = 'shatter the dashboard, melt the coins';
  // Digitação caractere por caractere
  const charsShown = Math.min(promptText.length, Math.floor(interpolate(frame, [5, 45], [0, promptText.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));
  const cursorBlink = Math.floor(frame / 8) % 2 === 0;

  // Entrada dos comentários e do CTA
  const ctaSpr = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 12, stiffness: 140 },
  });

  const comments = [
    { user: 'you', text: 'PROMPTS', color: '#ff5500', time: 'now' },
    { user: 'kayla.makes', text: 'the melting coin?? how?! insane', color: '#8b5cf6', time: '1m' },
    { user: 'studio.nine', text: 'this is insane, prompts pls', color: '#10b981', time: '3m' },
  ];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '28px',
        width: '100%',
        maxWidth: '820px',
        fontFamily: "'Plus Jakarta Sans', Inter, sans-serif",
      }}
    >
      {/* Barra de Prompt Interativa */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          padding: '16px 24px',
          borderRadius: '35px',
          backgroundColor: '#0a0d18',
          border: '2px solid rgba(255, 85, 0, 0.6)',
          boxShadow: '0 15px 40px rgba(0, 0, 0, 0.4), 0 0 30px rgba(255, 85, 0, 0.3)',
        }}
      >
        <Terminal size={24} color="#ff5500" strokeWidth={2.4} />
        <div style={{ flex: 1, fontFamily: 'monospace', fontSize: '1.4rem', color: '#ffffff' }}>
          <span style={{ color: '#ff5500', marginRight: '8px' }}>&gt;</span>
          <span>{promptText.slice(0, charsShown)}</span>
          <span style={{ opacity: cursorBlink ? 1 : 0, color: '#ff5500', fontWeight: 900 }}>|</span>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 22px',
            borderRadius: '25px',
            backgroundColor: '#ff5500',
            color: '#ffffff',
            fontSize: '1.1rem',
            fontWeight: 800,
            boxShadow: '0 4px 15px rgba(255, 85, 0, 0.5)',
          }}
        >
          <Sparkles size={18} strokeWidth={2.4} />
          <span>Generate</span>
        </div>
      </div>

      {/* Caixa de Comentários Flutuante */}
      <div
        style={{
          width: '100%',
          maxWidth: '560px',
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          padding: '22px 26px',
          boxShadow: '0 20px 45px rgba(0, 0, 0, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          transform: `scale(${interpolate(frame, [25, 45], [0.9, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>Comments</span>
          <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#94a3b8' }}>384 replies</span>
        </div>

        {comments.map((c, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: c.color,
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.85rem',
                fontWeight: 900,
              }}
            >
              {c.user[0].toUpperCase()}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#334155' }}>{c.user}</span>
              <span style={{ fontSize: '1.05rem', fontWeight: 600, color: '#0f172a' }}>{c.text}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Botão de Fechamento: Comment PROMPTS */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          padding: '18px 48px',
          borderRadius: '45px',
          backgroundColor: '#0f172a',
          border: '3px solid #ff5500',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), 0 0 40px rgba(255, 85, 0, 0.4)',
          transform: `scale(${ctaSpr})`,
        }}
      >
        <MessageCircle size={32} color="#ff5500" strokeWidth={2.6} />
        <div style={{ display: 'flex', gap: '8px', fontSize: '2.1rem', fontWeight: 900, letterSpacing: '0.02em' }}>
          <span style={{ color: '#ffffff' }}>Comment</span>
          <span style={{ color: '#ff5500' }}>PROMPTS</span>
        </div>
      </div>
    </div>
  );
};

