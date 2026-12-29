import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { Sparkles, Zap, Cpu, Code2, LucideIcon } from 'lucide-react';

export interface PillItem {
  id: string;
  text: string;
  Icon?: LucideIcon;
  iconNode?: React.ReactNode;
  color?: string;
  bgColor?: string;
  delay?: number;
}

interface FloatingPillsProps {
  pills?: PillItem[];
  accentColor?: string;
}

export const FloatingPills: React.FC<FloatingPillsProps> = ({
  pills = [
    { id: '1', text: 'PASSO 01', Icon: Sparkles, color: '#a7f3d0', bgColor: 'rgba(16, 185, 129, 0.25)', delay: 0 },
    { id: '2', text: 'mais fluido', Icon: Zap, color: '#fef08a', bgColor: 'rgba(234, 179, 8, 0.25)', delay: 5 },
    { id: '3', text: 'glow intenso', Icon: Cpu, color: '#67e8f9', bgColor: 'rgba(6, 182, 212, 0.25)', delay: 10 },
    { id: '4', text: '100% código', Icon: Code2, color: '#f472b6', bgColor: 'rgba(236, 72, 153, 0.25)', delay: 15 },
  ],
  accentColor = '#10b981',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        maxWidth: '920px',
      }}
    >
      {pills.map((pill) => {
        const itemFrame = Math.max(0, frame - (pill.delay || 0));
        const spr = spring({
          frame: itemFrame,
          fps,
          config: { damping: 12, stiffness: 130, mass: 0.7 },
        });

        const floatY = Math.sin(frame * 0.08 + (pill.delay || 0)) * 6;
        const scale = interpolate(spr, [0, 1], [0.4, 1]);
        const opacity = interpolate(spr, [0, 1], [0, 1]);

        const IconComponent = pill.Icon;

        return (
          <div
            key={pill.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '14px 28px',
              borderRadius: '40px',
              backgroundColor: pill.bgColor || 'rgba(15, 23, 42, 0.85)',
              border: `2px solid ${pill.color || accentColor}`,
              color: pill.color || '#ffffff',
              fontSize: '1.45rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              transform: `scale(${scale}) translateY(${floatY}px)`,
              opacity,
              boxShadow: `0 8px 30px rgba(0, 0, 0, 0.5), 0 0 20px ${(pill.color || accentColor)}33`,
              backdropFilter: 'blur(12px)',
            }}
          >
            {IconComponent && <IconComponent size={24} color={pill.color || accentColor} strokeWidth={2.4} />}
            {pill.iconNode}
            <span>{pill.text}</span>
          </div>
        );
      })}
    </div>
  );
};
