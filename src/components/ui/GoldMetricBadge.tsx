import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { LucideIcon } from 'lucide-react';

export interface GoldMetricBadgeProps {
  title: string;
  value: string;
  subtitle?: string;
  icon?: LucideIcon;
  startFrame?: number;
  endFrame?: number;
  highlight?: boolean;
  style?: React.CSSProperties;
}

export const GoldMetricBadge: React.FC<GoldMetricBadgeProps> = ({
  title,
  value,
  subtitle,
  icon: IconComponent,
  startFrame = 0,
  endFrame,
  highlight = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || (endFrame !== undefined && frame > endFrame)) {
    return null;
  }

  const enterProgress = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 13, stiffness: 140, mass: 0.7 },
  });

  const exitProgress = endFrame !== undefined
    ? interpolate(frame, [endFrame - 18, endFrame], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  const totalScale = enterProgress * (0.85 + 0.15 * exitProgress);
  const totalOpacity = Math.min(enterProgress, 1) * exitProgress;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 16,
        padding: '16px 24px',
        borderRadius: 22,
        backgroundColor: 'rgba(15, 15, 20, 0.88)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: highlight
          ? '1.5px solid #F3C766'
          : '1px solid rgba(212, 175, 55, 0.35)',
        boxShadow: highlight
          ? '0 16px 36px rgba(0, 0, 0, 0.6), 0 0 25px rgba(243, 199, 102, 0.2)'
          : '0 12px 30px rgba(0, 0, 0, 0.5)',
        transform: `scale(${totalScale})`,
        opacity: totalOpacity,
        ...style,
      }}
    >
      {IconComponent && (
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            background: 'linear-gradient(135deg, rgba(243, 199, 102, 0.2) 0%, rgba(140, 109, 45, 0.1) 100%)',
            border: '1px solid rgba(243, 199, 102, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <IconComponent size={22} color="#F3C766" strokeWidth={2} />
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '1.05rem',
            fontWeight: 600,
            color: '#A1A1AA',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}
        >
          {title}
        </span>
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '1.9rem',
            fontWeight: 800,
            color: '#F3C766',
            letterSpacing: '-0.02em',
          }}
        >
          {value}
        </span>
        {subtitle && (
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.95rem',
              fontWeight: 500,
              color: '#71717A',
              marginTop: 2,
            }}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};

