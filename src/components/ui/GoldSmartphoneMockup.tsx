import React from 'react';
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';

export interface GoldSmartphoneMockupProps {
  children?: React.ReactNode;
  width?: number;
  height?: number;
  scale?: number;
  rotationY?: number;
  rotationX?: number;
  bobbing?: boolean;
  style?: React.CSSProperties;
}

export const GoldSmartphoneMockup: React.FC<GoldSmartphoneMockupProps> = ({
  children,
  width = 380,
  height = 780,
  scale = 1,
  rotationY = 0,
  rotationX = 0,
  bobbing = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Flutuação sutil de luxo
  const bobY = bobbing ? Math.sin((frame / fps) * 1.5) * 8 : 0;
  const bobRotZ = bobbing ? Math.sin((frame / fps) * 1.2) * 0.8 : 0;

  const outerRadius = Math.round(width * 0.12);
  const innerRadius = Math.round(width * 0.105);
  const screenRadius = Math.round(width * 0.09);
  const islandWidth = Math.round(width * 0.26);
  const islandHeight = Math.round(width * 0.07);

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        transform: `scale(${scale}) translateY(${bobY}px) rotateY(${rotationY}deg) rotateX(${rotationX}deg) rotateZ(${bobRotZ}deg)`,
        transformStyle: 'preserve-3d',
        perspective: '1200px',
        ...style,
      }}
    >
      {/* Moldura Externa de Ouro Polido / Ouro Champanhe */}
      <div
        style={{
          position: 'absolute',
          inset: -4,
          borderRadius: outerRadius,
          background: 'linear-gradient(135deg, #F3C766 0%, #D4AF37 30%, #8C6D2D 60%, #F5D77F 100%)',
          boxShadow: '0 35px 80px rgba(0, 0, 0, 0.85), 0 0 50px rgba(212, 175, 55, 0.3)',
          padding: 3,
        }}
      >
        {/* Borda interna de titânio escuro */}
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: innerRadius,
            backgroundColor: '#09090D',
            padding: Math.round(width * 0.02),
            boxSizing: 'border-box',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Dynamic Island no topo */}
          <div
            style={{
              position: 'absolute',
              top: 14,
              left: '50%',
              transform: 'translateX(-50%)',
              width: islandWidth,
              height: islandHeight,
              backgroundColor: '#000000',
              borderRadius: islandHeight / 2,
              zIndex: 50,
              border: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              paddingRight: 10,
            }}
          >
            {/* Lente da câmera */}
            <div
              style={{
                width: Math.round(islandHeight * 0.4),
                height: Math.round(islandHeight * 0.4),
                borderRadius: '50%',
                backgroundColor: '#1E1B4B',
                border: '1px solid #312E81',
              }}
            />
          </div>

          {/* Tela interna com recorte arredondado */}
          <div
            style={{
              width: '100%',
              height: '100%',
              borderRadius: screenRadius,
              overflow: 'hidden',
              backgroundColor: '#050508',
              position: 'relative',
            }}
          >
            {children}
          </div>

          {/* Reflexo especular de vidro sobre a tela */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: '-50%',
              width: '200%',
              height: '100%',
              background: 'linear-gradient(105deg, transparent 40%, rgba(255, 255, 255, 0.06) 45%, rgba(243, 199, 102, 0.08) 50%, transparent 55%)',
              pointerEvents: 'none',
              zIndex: 60,
            }}
          />
        </div>
      </div>
    </div>
  );
};

