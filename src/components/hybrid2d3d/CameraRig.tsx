import React, { useMemo } from 'react';
import { useCurrentFrame } from 'remotion';
import { CameraRigProps } from './types';
import { CameraContext, CameraState } from './CameraContext';
import { easings } from './easing';

export const CameraRig: React.FC<CameraRigProps> = ({
  type = 'perspective',
  fov = 50,
  pan = [0, 0],
  tilt = [0, 0],
  zoom = 1,
  rotation = 0,
  pushIn,
  pullOut,
  depthOfField,
  subtleShake,
  children,
}) => {
  const frame = useCurrentFrame();

  // Cálculo de Push-in dinâmico
  let pushInZoom = 0;
  if (pushIn && frame >= pushIn.startFrame) {
    const pDuration = Math.max(1, pushIn.endFrame - pushIn.startFrame);
    const progress = Math.min(1, Math.max(0, (frame - pushIn.startFrame) / pDuration));
    const easeFn = pushIn.easing ? easings[pushIn.easing] : easings.easeInOutCubic;
    pushInZoom = easeFn(progress) * pushIn.amount;
  }

  // Cálculo de Pull-out dinâmico
  let pullOutZoom = 0;
  if (pullOut && frame >= pullOut.startFrame) {
    const pDuration = Math.max(1, pullOut.endFrame - pullOut.startFrame);
    const progress = Math.min(1, Math.max(0, (frame - pullOut.startFrame) / pDuration));
    const easeFn = pullOut.easing ? easings[pullOut.easing] : easings.easeInOutCubic;
    pullOutZoom = -easeFn(progress) * pullOut.amount;
  }

  // Tremor orgânico sutil (subtleShake) determinístico
  let shakeX = 0;
  let shakeY = 0;
  let shakeRot = 0;
  if (subtleShake?.enabled) {
    const intensity = subtleShake.intensity ?? 1;
    const speed = subtleShake.speed ?? 1;
    const t = frame * 0.15 * speed;
    shakeX = Math.sin(t * 1.7) * 3 * intensity + Math.cos(t * 2.3) * 2 * intensity;
    shakeY = Math.cos(t * 1.3) * 3 * intensity + Math.sin(t * 2.7) * 2 * intensity;
    shakeRot = Math.sin(t * 0.9) * 0.35 * intensity;
  }

  const finalZoom = Math.max(0.1, zoom + pushInZoom + pullOutZoom);
  const finalPanX = pan[0] + shakeX;
  const finalPanY = pan[1] + shakeY;
  const finalTiltX = tilt[0];
  const finalTiltY = tilt[1];
  const finalRotZ = rotation + shakeRot;

  const cameraState: CameraState = useMemo(() => ({
    type,
    fov,
    panX: finalPanX,
    panY: finalPanY,
    tiltX: finalTiltX,
    tiltY: finalTiltY,
    zoom: finalZoom,
    rotation: finalRotZ,
    shakeX,
    shakeY,
    shakeRot,
    focalDistance: depthOfField?.focalDistance ?? 0,
    focalRange: depthOfField?.focalRange ?? 200,
    maxBlur: depthOfField?.maxBlur ?? 10,
    depthOfFieldEnabled: depthOfField?.enabled ?? false,
  }), [
    type, fov, finalPanX, finalPanY, finalTiltX, finalTiltY, finalZoom, finalRotZ,
    shakeX, shakeY, shakeRot, depthOfField
  ]);

  // Se for perspectiva, aplicamos perspective CSS em pixels (baseado em fov e 1920)
  const perspectivePx = type === 'perspective' ? Math.round(1080 / Math.tan((fov * Math.PI) / 360)) : 10000;

  return (
    <CameraContext.Provider value={cameraState}>
      <div
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          perspective: `${perspectivePx}px`,
          perspectiveOrigin: '50% 50%',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            position: 'absolute',
            top: 0,
            left: 0,
            transformStyle: 'preserve-3d',
            transformOrigin: '50% 50%',
            transform: [
              `scale(${finalZoom.toFixed(4)})`,
              `translate3d(${(-finalPanX).toFixed(1)}px, ${(-finalPanY).toFixed(1)}px, 0px)`,
              `rotateX(${finalTiltX.toFixed(2)}deg)`,
              `rotateY(${finalTiltY.toFixed(2)}deg)`,
              `rotateZ(${finalRotZ.toFixed(2)}deg)`,
            ].join(' '),
          }}
        >
          {children}
        </div>
      </div>
    </CameraContext.Provider>
  );
};

