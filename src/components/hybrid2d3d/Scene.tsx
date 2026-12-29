import React from 'react';
import { SceneProps } from './types';
import { CameraRig } from './CameraRig';
import { LightRig } from './LightRig';

export const Scene: React.FC<SceneProps> = ({
  id,
  width = 1080,
  height = 1920,
  backgroundColor = '#2c1e19', // Tom quente base de madeira/estudo
  paperTexture = true,
  paperTextureOpacity = 0.07,
  celShading = true,
  camera,
  light,
  children,
  style,
}) => {
  return (
    <div
      id={id}
      style={{
        position: 'relative',
        width: `${width}px`,
        height: `${height}px`,
        backgroundColor,
        overflow: 'hidden',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Câmera 2.5D envolvendo todas as camadas com parallax */}
      <CameraRig {...camera}>
        {children}
      </CameraRig>

      {/* Rig de Iluminação Cel-Shaded e Luz Solar Quente */}
      {light !== undefined ? <LightRig {...light} /> : <LightRig />}

      {/* Textura de papel / granulação orgânica sobreposta */}
      {paperTexture && (
        <svg
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 90,
            opacity: paperTextureOpacity,
            mixBlendMode: 'overlay',
          }}
        >
          <filter id="paperNoise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#paperNoise)" />
        </svg>
      )}

      {/* Vinheta suave de bordas para foco cinematográfico */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 85,
          background: 'radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 60%, rgba(18,10,6,0.38) 100%)',
        }}
      />
    </div>
  );
};

