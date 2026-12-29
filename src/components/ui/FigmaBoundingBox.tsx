import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export interface FigmaBoundingBoxProps {
  width: number;
  height: number;
  color?: string;
  isFocused?: boolean;
  showCursor?: boolean;
  cursorProgress?: number;
  scale?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export const FigmaBoundingBox: React.FC<FigmaBoundingBoxProps> = ({
  width,
  height,
  color = '#007BE5',
  isFocused = true,
  showCursor = false,
  scale = 1,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Piscar sutil da borda de seleção ao focar
  const focusSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 200 },
  });

  const handleSize = 8;
  const halfHandle = handleSize / 2;

  const handles = [
    { id: 'tl', top: -halfHandle, left: -halfHandle },
    { id: 'tc', top: -halfHandle, left: width / 2 - halfHandle },
    { id: 'tr', top: -halfHandle, left: width - halfHandle },
    { id: 'mr', top: height / 2 - halfHandle, left: width - halfHandle },
    { id: 'br', top: height - halfHandle, left: width - halfHandle },
    { id: 'bc', top: height - halfHandle, left: width / 2 - halfHandle },
    { id: 'bl', top: height - halfHandle, left: -halfHandle },
    { id: 'ml', top: height / 2 - halfHandle, left: -halfHandle },
  ];

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        transform: `scale(${scale})`,
        ...style,
      }}
    >
      {/* Moldura de seleção do Figma */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          border: `1.5px solid ${color}`,
          boxShadow: isFocused ? `0 0 0 1px rgba(0, 123, 229, 0.25)` : 'none',
          pointerEvents: 'none',
          zIndex: 10,
        }}
      >
        {/* 8 Pontos de Âncora (Handles) */}
        {handles.map((h) => (
          <div
            key={h.id}
            style={{
              position: 'absolute',
              width: handleSize,
              height: handleSize,
              backgroundColor: '#FFFFFF',
              border: `1.5px solid ${color}`,
              borderRadius: 1,
              top: h.top,
              left: h.left,
              boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
              transform: `scale(${focusSpring})`,
            }}
          />
        ))}
      </div>

      {/* Conteúdo interno da caixa (Texto, Imagem, etc.) */}
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>

      {/* Cursor Realista (Opcional) */}
      {showCursor && (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          style={{
            position: 'absolute',
            bottom: -18,
            right: -18,
            filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.3))',
            zIndex: 20,
          }}
        >
          <path
            d="M5.5 3.5L18.5 13.5L12.5 14.5L15.5 20.5L13.5 21.5L10.5 15.5L5.5 19.5V3.5Z"
            fill="#111111"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
};

