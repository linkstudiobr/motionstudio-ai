import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
import { ParallaxLayerProps, AnchorPoint } from './types';
import { interpolateKeyframes } from './easing';
import { useCamera } from './CameraContext';

function anchorToOrigin(anchor?: AnchorPoint): string {
  if (!anchor) return '50% 50%';
  if (Array.isArray(anchor)) {
    return `${anchor[0] * 100}% ${anchor[1] * 100}%`;
  }
  switch (anchor) {
    case 'top-left': return '0% 0%';
    case 'top-center': return '50% 0%';
    case 'top-right': return '100% 0%';
    case 'center-left': return '0% 50%';
    case 'center': return '50% 50%';
    case 'center-right': return '100% 50%';
    case 'bottom-left': return '0% 100%';
    case 'bottom-center': return '50% 100%';
    case 'bottom-right': return '100% 100%';
    default: return '50% 50%';
  }
}

export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  id,
  children,
  x = 0,
  y = 0,
  z = 0,
  scale = 1,
  rotation = 0,
  opacity = 1,
  anchor = 'center',
  blur = 0,
  shadow,
  visible = true,
  keyframes,
  easing = 'easeInOutCubic',
  style,
  className,
}) => {
  const frame = useCurrentFrame();
  const camera = useCamera();

  if (visible === false) {
    return null;
  }

  // Interpolação de keyframes dinâmicos para cada propriedade
  const currentX = keyframes?.x ? interpolateKeyframes(keyframes.x, frame, x) : x;
  const currentY = keyframes?.y ? interpolateKeyframes(keyframes.y, frame, y) : y;
  const currentZ = keyframes?.z ? interpolateKeyframes(keyframes.z, frame, z) : z;

  const currentScaleVal = typeof scale === 'number' ? scale : 1;
  const scaleX = Array.isArray(scale) ? scale[0] : (keyframes?.scale ? interpolateKeyframes(keyframes.scale, frame, currentScaleVal) : currentScaleVal);
  const scaleY = Array.isArray(scale) ? scale[1] : scaleX;

  const currentRotVal = typeof rotation === 'number' ? rotation : 0;
  const rotZ = Array.isArray(rotation) ? rotation[2] : (keyframes?.rotation ? interpolateKeyframes(keyframes.rotation, frame, currentRotVal) : currentRotVal);
  const rotX = Array.isArray(rotation) ? rotation[0] : 0;
  const rotY = Array.isArray(rotation) ? rotation[1] : 0;

  const currentOpacity = keyframes?.opacity ? interpolateKeyframes(keyframes.opacity, frame, opacity) : opacity;
  const baseBlur = keyframes?.blur ? interpolateKeyframes(keyframes.blur, frame, blur) : blur;

  // Cálculo de Parallax 2.5D baseado no eixo Z e câmera
  // z = 0 representa o plano focal principal
  // z > 0: camada de fundo (move mais devagar que a câmera)
  // z < 0: camada de primeiro plano (move mais rápido, passando perto da lente)
  const depthFactor = currentZ >= 0 
    ? 600 / (600 + currentZ) 
    : (600 - currentZ) / 600;

  const parallaxOffsetX = (camera.panX + camera.shakeX) * (1 - depthFactor);
  const parallaxOffsetY = (camera.panY + camera.shakeY) * (1 - depthFactor);

  // Cálculo de Profundidade de Campo (DoF - Depth of Field)
  let dofBlur = 0;
  if (camera.depthOfFieldEnabled) {
    const distFromFocal = Math.abs(currentZ - camera.focalDistance);
    if (distFromFocal > camera.focalRange) {
      const blurRatio = Math.min(1, (distFromFocal - camera.focalRange) / (camera.focalRange * 1.5));
      dofBlur = blurRatio * camera.maxBlur;
    }
  }

  const totalBlur = baseBlur + dofBlur;

  // Montagem de filtros (Blur + Shadow)
  const filters: string[] = [];
  if (totalBlur > 0.1) {
    filters.push(`blur(${totalBlur.toFixed(1)}px)`);
  }
  if (shadow) {
    const sColor = shadow.color || 'rgba(0,0,0,0.35)';
    const sBlur = shadow.blur ?? 12;
    const sX = shadow.offsetX ?? 0;
    const sY = shadow.offsetY ?? 10;
    filters.push(`drop-shadow(${sX}px ${sY}px ${sBlur}px ${sColor})`);
  }

  const transformString = [
    `translate3d(${(currentX - parallaxOffsetX).toFixed(1)}px, ${(currentY - parallaxOffsetY).toFixed(1)}px, ${currentZ}px)`,
    `rotateX(${rotX}deg)`,
    `rotateY(${rotY}deg)`,
    `rotateZ(${rotZ}deg)`,
    `scale3d(${scaleX}, ${scaleY}, 1)`,
  ].join(' ');

  return (
    <div
      id={id}
      className={className}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        transformOrigin: anchorToOrigin(anchor),
        transform: transformString,
        transformStyle: 'preserve-3d',
        opacity: Math.max(0, Math.min(1, currentOpacity)),
        filter: filters.length > 0 ? filters.join(' ') : undefined,
        pointerEvents: 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

