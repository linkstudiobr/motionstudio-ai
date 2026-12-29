import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';
import { TrendingUp, BarChart3, AlertCircle } from 'lucide-react';

interface AdCardItem {
  id: string;
  channel: string;
  amount: string;
  trend: string;
  positive: boolean;
  xOffset: number;
  yOffset: number;
  rotation: number;
  delay: number;
}

export const CascadingCards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cards: AdCardItem[] = [
    {
      id: '1',
      channel: 'Meta Ads // Feed',
      amount: '$402.10',
      trend: '+18.4%',
      positive: true,
      xOffset: -120,
      yOffset: -140,
      rotation: -6,
      delay: 0,
    },
    {
      id: '2',
      channel: 'Google Search // Retargeting',
      amount: '$189.40',
      trend: '+12.1%',
      positive: true,
      xOffset: -70,
      yOffset: 30,
      rotation: -2,
      delay: 8,
    },
    {
      id: '3',
      channel: 'TikTok Spark Ads',
      amount: '$142.30',
      trend: '-4.2%',
      positive: false,
      xOffset: 80,
      yOffset: 90,
      rotation: 4,
      delay: 16,
    },
    {
      id: '4',
      channel: 'Total Net Ad Revenue',
      amount: '$847.12',
      trend: '+29.5%',
      positive: true,
      xOffset: 90,
      yOffset: -90,
      rotation: 8,
      delay: 24,
    },
  ];

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '520px',
        perspective: '1000px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {cards.map((card) => {
        const itemFrame = Math.max(0, frame - card.delay);
        const spr = spring({
          frame: itemFrame,
          fps,
          config: { damping: 13, stiffness: 140, mass: 0.8 },
        });

        const scale = interpolate(spr, [0, 1], [0.5, 1]);
        const opacity = interpolate(spr, [0, 1], [0, 1]);
        const curX = interpolate(spr, [0, 1], [0, card.xOffset]);
        const curY = interpolate(spr, [0, 1], [100, card.yOffset]);
        const curRot = interpolate(spr, [0, 1], [0, card.rotation]);

        // Flutuação independente
        const float = Math.sin((frame + card.delay * 5) * 0.06) * 5;

        return (
          <div
            key={card.id}
            style={{
              position: 'absolute',
              width: '360px',
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              padding: '24px 28px',
              boxShadow: '0 20px 45px rgba(0, 0, 0, 0.18), 0 2px 6px rgba(0, 0, 0, 0.06)',
              transform: `translate(${curX}px, ${curY + float}px) rotate(${curRot}deg) scale(${scale})`,
              opacity,
              zIndex: 10 + card.delay,
              fontFamily: "'Plus Jakarta Sans', Inter, system-ui, sans-serif",
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#64748b' }}>
                {card.channel}
              </span>
              <span
                style={{
                  fontSize: '0.95rem',
                  fontWeight: 800,
                  color: card.positive ? '#10b981' : '#f43f5e',
                  backgroundColor: card.positive ? '#ecfdf5' : '#fff1f2',
                  padding: '4px 10px',
                  borderRadius: '12px',
                }}
              >
                {card.trend}
              </span>
            </div>

            <div style={{ fontSize: '3.4rem', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.03em', lineHeight: 1 }}>
              {card.amount}
            </div>

            {/* Mini barra de performance */}
            <div
              style={{
                width: '100%',
                height: '6px',
                backgroundColor: '#f1f5f9',
                borderRadius: '3px',
                marginTop: '16px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${card.positive ? 78 : 34}%`,
                  height: '100%',
                  backgroundColor: card.positive ? '#10b981' : '#f43f5e',
                  borderRadius: '3px',
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

