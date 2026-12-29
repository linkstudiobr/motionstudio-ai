import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { LucideIcon } from 'lucide-react';

export interface DockItem {
  id: string;
  name: string;
  icon?: LucideIcon;
  customIcon?: React.ReactNode;
  bgGradient: string;
  badgeCount?: number;
}

export interface InteractiveDockProps {
  items: DockItem[];
  activeItemId?: string;
  cursorTargetId?: string;
  cursorStartFrame?: number;
  clickFrame?: number;
  style?: React.CSSProperties;
}

export const InteractiveDock: React.FC<InteractiveDockProps> = ({
  items,
  activeItemId,
  cursorTargetId,
  cursorStartFrame = 0,
  clickFrame = 40,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dimensões do dock
  const baseIconSize = 58;
  const gap = 14;
  const padding = 16;
  const totalWidth = items.length * baseIconSize + (items.length - 1) * gap + padding * 2;

  // Encontrar posição do alvo do cursor
  const targetIndex = items.findIndex((it) => it.id === cursorTargetId);
  const activeIndex = targetIndex >= 0 ? targetIndex : 2;

  // Movimento natural do cursor até o ícone alvo
  const cursorProgress = spring({
    frame: frame - cursorStartFrame,
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.8 },
  });

  const cursorTargetX = padding + activeIndex * (baseIconSize + gap) + baseIconSize / 2;
  const cursorStartX = totalWidth + 40;
  const cursorX = interpolate(cursorProgress, [0, 1], [cursorStartX, cursorTargetX]);

  // Efeito de clique do cursor no frame programado
  const isClicking = frame >= clickFrame && frame <= clickFrame + 8;
  const clickScale = isClicking ? 0.85 : 1;

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        gap,
        padding,
        backgroundColor: 'rgba(255, 255, 255, 0.72)',
        backdropFilter: 'blur(30px)',
        WebkitBackdropFilter: 'blur(30px)',
        borderRadius: 28,
        boxShadow: '0 20px 48px rgba(0, 0, 0, 0.12), 0 1px 3px rgba(0, 0, 0, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.85)',
        ...style,
      }}
    >
      {items.map((item, idx) => {
        // Cálculo de magnificação pela proximidade do cursor
        const itemCenterX = padding + idx * (baseIconSize + gap) + baseIconSize / 2;
        const distance = Math.abs(itemCenterX - cursorX);
        const maxDist = 120;
        const proximity = Math.max(0, 1 - distance / maxDist);
        const scale = 1 + proximity * 0.35 * (item.id === cursorTargetId && isClicking ? 0.9 : 1);

        const IconComponent = item.icon;

        return (
          <div
            key={item.id}
            style={{
              position: 'relative',
              width: baseIconSize,
              height: baseIconSize,
              transform: `scale(${scale})`,
              transformOrigin: '50% 100%',
              borderRadius: 16,
              background: item.bgGradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 18px rgba(0,0,0,0.18)',
              transition: 'transform 0.05s ease',
            }}
          >
            {IconComponent && <IconComponent size={28} color="#FFFFFF" strokeWidth={2} />}
            {item.customIcon}

            {/* Ponto indicador de app ativo abaixo do ícone */}
            {activeItemId === item.id && (
              <div
                style={{
                  position: 'absolute',
                  bottom: -8,
                  width: 5,
                  height: 5,
                  borderRadius: '50%',
                  backgroundColor: '#475569',
                }}
              />
            )}
          </div>
        );
      })}

      {/* Cursor Realista Animado */}
      <div
        style={{
          position: 'absolute',
          left: cursorX,
          top: baseIconSize / 2 + 10,
          transform: `scale(${clickScale})`,
          transformOrigin: '0 0',
          pointerEvents: 'none',
          zIndex: 50,
          filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.25))',
        }}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <path
            d="M5.5 3.5L18.5 13.5L12.5 14.5L15.5 20.5L13.5 21.5L10.5 15.5L5.5 19.5V3.5Z"
            fill="#111111"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};

