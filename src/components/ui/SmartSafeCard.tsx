import React from 'react';
import { calculateTextBounds, getAutoFitStyles } from '../../utilities/layoutSafety';
import { LucideIcon } from 'lucide-react';

export interface SmartSafeCardProps {
  title: string;
  bodyText: string;
  tag?: string;
  icon?: LucideIcon;
  width?: number;
  height?: number;
  desiredTitleSize?: number;
  desiredBodySize?: number;
  theme?: 'gold' | 'dark' | 'emerald' | 'crimson';
  style?: React.CSSProperties;
}

export const SmartSafeCard: React.FC<SmartSafeCardProps> = ({
  title,
  bodyText,
  tag,
  icon: IconComponent,
  width = 640,
  height = 420,
  desiredTitleSize = 36,
  desiredBodySize = 24,
  theme = 'gold',
  style,
}) => {
  const padding = 36;
  const innerWidth = width - padding * 2;

  // Calcula e auto-ajusta a tipografia para garantir 0 overflow
  const titleFit = getAutoFitStyles(title, innerWidth, 120, desiredTitleSize, 20, 1.15);
  const bodyFit = getAutoFitStyles(bodyText, innerWidth, 180, desiredBodySize, 16, 1.35);

  const themeStyles = {
    gold: {
      border: '1.5px solid rgba(243, 199, 102, 0.5)',
      background: 'linear-gradient(180deg, #16151B 0%, #0B0A0E 100%)',
      glow: '0 20px 50px rgba(212, 175, 55, 0.25)',
      tagBg: 'rgba(212, 175, 55, 0.15)',
      tagColor: '#F3C766',
      iconColor: '#F3C766',
    },
    dark: {
      border: '1px solid rgba(255, 255, 255, 0.12)',
      background: 'linear-gradient(180deg, #13141C 0%, #08090D 100%)',
      glow: '0 20px 50px rgba(0, 0, 0, 0.7)',
      tagBg: 'rgba(100, 116, 139, 0.2)',
      tagColor: '#94A3B8',
      iconColor: '#94A3B8',
    },
    emerald: {
      border: '1.5px solid rgba(16, 185, 129, 0.5)',
      background: 'linear-gradient(180deg, #0D1C17 0%, #060E0B 100%)',
      glow: '0 20px 50px rgba(16, 185, 129, 0.25)',
      tagBg: 'rgba(16, 185, 129, 0.15)',
      tagColor: '#34D399',
      iconColor: '#10B981',
    },
    crimson: {
      border: '1.5px solid rgba(239, 68, 68, 0.45)',
      background: 'linear-gradient(180deg, #1C0F12 0%, #0D0708 100%)',
      glow: '0 20px 50px rgba(239, 68, 68, 0.25)',
      tagBg: 'rgba(239, 68, 68, 0.15)',
      tagColor: '#F87171',
      iconColor: '#EF4444',
    },
  }[theme];

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        padding,
        borderRadius: 32,
        background: themeStyles.background,
        border: themeStyles.border,
        boxShadow: themeStyles.glow,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Top Header: Tag + Ícone */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {tag && (
          <div
            style={{
              padding: '6px 16px',
              borderRadius: 999,
              background: themeStyles.tagBg,
              border: `1px solid ${themeStyles.tagColor}`,
              color: themeStyles.tagColor,
              fontFamily: "'Inter', sans-serif",
              fontSize: '1.3rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}
          >
            {tag}
          </div>
        )}
        {IconComponent && <IconComponent size={32} color={themeStyles.iconColor} />}
      </div>

      {/* Conteúdo Central Garantido Sem Overflow */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h3
          style={{
            margin: 0,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: `${titleFit.fontSize}px`,
            lineHeight: titleFit.lineHeight,
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </h3>
        <p
          style={{
            margin: 0,
            fontFamily: "'Inter', sans-serif",
            fontSize: `${bodyFit.fontSize}px`,
            lineHeight: bodyFit.lineHeight,
            fontWeight: 500,
            color: 'rgba(255, 255, 255, 0.75)',
          }}
        >
          {bodyText}
        </p>
      </div>

      {/* Rodapé Interno com Barra Indicadora de Segurança */}
      <div
        style={{
          width: '100%',
          height: 3,
          borderRadius: 2,
          background: `linear-gradient(90deg, ${themeStyles.tagColor} 0%, transparent 100%)`,
          opacity: 0.6,
        }}
      />
    </div>
  );
};

