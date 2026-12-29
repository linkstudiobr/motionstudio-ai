import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { EASINGS } from '../../utilities/easing';

export interface CardItem {
  id: string;
  num: string;
  title: string;
  description: string;
}

interface GlassCardsProps {
  cards?: CardItem[];
  activeIndex?: number;
  accentColor?: string;
}

export const GlassCards: React.FC<GlassCardsProps> = ({
  cards = [
    {
      id: '1',
      num: '01',
      title: 'Clientes no WhatsApp',
      description: 'Anúncios feitos para gerar conversa, não curtida.',
    },
    {
      id: '2',
      num: '02',
      title: 'Anúncios para quem compra',
      description: 'Falamos com as pessoas certas da sua região.',
    },
    {
      id: '3',
      num: '03',
      title: 'Um perfil que convence',
      description: 'Quem chega pelo anúncio encontra autoridade imediata.',
    },
    {
      id: '4',
      num: '04',
      title: 'Controle de cada real',
      description: 'Relatório simples: quanto investiu e quanto retornou.',
    },
  ],
  activeIndex = 0,
  accentColor = '#2563eb',
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '24px',
        width: '100%',
        maxWidth: '920px',
      }}
    >
      {cards.map((card, idx) => {
        const start = idx * 6;
        const progress = interpolate(frame, [start, start + 20], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: EASINGS.easeOutExpo,
        });

        const isActive = idx === activeIndex;

        return (
          <div
            key={card.id}
            style={{
              padding: '30px 28px',
              borderRadius: '24px',
              backgroundColor: isActive ? accentColor : 'rgba(15, 23, 42, 0.65)',
              border: isActive
                ? `2px solid #60a5fa`
                : '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: isActive
                ? `0 20px 50px ${accentColor}88, 0 0 40px ${accentColor}44`
                : '0 10px 30px rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '220px',
              opacity: progress,
              transform: `translateY(${interpolate(progress, [0, 1], [35, 0])}px) scale(${isActive ? 1.03 : 1})`,
              transition: 'transform 0.3s ease',
            }}
          >
            {/* Número do Card */}
            <div
              style={{
                fontSize: '1.25rem',
                fontWeight: 800,
                color: isActive ? '#dbeafe' : '#64748b',
                fontFamily: 'monospace',
                letterSpacing: '0.05em',
              }}
            >
              {card.num}
            </div>

            {/* Conteúdo do Card */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <h3
                style={{
                  margin: 0,
                  fontSize: '1.8rem',
                  fontWeight: 900,
                  color: '#ffffff',
                  lineHeight: 1.15,
                }}
              >
                {card.title}
              </h3>

              <p
                style={{
                  margin: 0,
                  fontSize: '1.05rem',
                  fontWeight: 500,
                  color: isActive ? '#eff6ff' : '#94a3b8',
                  lineHeight: 1.4,
                }}
              >
                {card.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

