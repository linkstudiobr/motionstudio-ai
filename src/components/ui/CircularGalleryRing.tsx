import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

export interface RingCardItem {
  id: string;
  title?: string;
  color: string;
  icon?: React.ReactNode;
  imageUrl?: string;
}

export interface CircularGalleryRingProps {
  items: RingCardItem[];
  radius?: number;
  rotationSpeed?: number;
  collapseProgress?: number; // 0 = aberto, 1 = colapsado no centro
  style?: React.CSSProperties;
}

export const CircularGalleryRing: React.FC<CircularGalleryRingProps> = ({
  items,
  radius = 340,
  rotationSpeed = 0.35,
  collapseProgress = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Rotação suave em torno do eixo Y
  const baseAngle = (frame / fps) * rotationSpeed * Math.PI;
  const currentRadius = radius * (1 - collapseProgress);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: '1400px',
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      {items.map((item, idx) => {
        const itemAngle = baseAngle + (idx / items.length) * Math.PI * 2;

        // Posição no plano elíptico 3D
        const x = Math.cos(itemAngle) * currentRadius;
        const z = Math.sin(itemAngle) * currentRadius;
        // Leve onda vertical que dá dinâmica fluida
        const y = Math.sin(itemAngle * 2 + frame * 0.05) * 16;

        // Fator de escala baseado na profundidade Z
        const depthScale = interpolate(z, [-radius, radius], [0.72, 1.08]);
        const opacity = interpolate(z, [-radius, radius], [0.55, 1]) * (1 - collapseProgress * 0.8);
        const cardScale = depthScale * (1 - collapseProgress);

        return (
          <div
            key={item.id}
            style={{
              position: 'absolute',
              width: 130,
              height: 175,
              borderRadius: 20,
              background: item.color,
              boxShadow: '0 16px 36px rgba(0, 0, 0, 0.22), 0 2px 6px rgba(0, 0, 0, 0.08)',
              border: '2px solid rgba(255, 255, 255, 0.85)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `translate3d(${x}px, ${y}px, ${z}px) scale(${cardScale}) rotateY(${-itemAngle * (180 / Math.PI) + 90}deg)`,
              opacity,
              backfaceVisibility: 'visible',
            }}
          >
            {item.icon && (
              <div style={{ marginBottom: 8, transform: 'scale(1.1)' }}>
                {item.icon}
              </div>
            )}
            {item.title && (
              <span
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  color: '#FFFFFF',
                  textAlign: 'center',
                  padding: '0 10px',
                  textShadow: '0 1px 3px rgba(0,0,0,0.4)',
                }}
              >
                {item.title}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};

