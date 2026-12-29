import React, { createContext, useContext } from 'react';

export interface CameraState {
  type: 'perspective' | 'orthographic';
  fov: number;
  panX: number;
  panY: number;
  tiltX: number;
  tiltY: number;
  zoom: number;
  rotation: number;
  shakeX: number;
  shakeY: number;
  shakeRot: number;
  focalDistance: number;
  focalRange: number;
  maxBlur: number;
  depthOfFieldEnabled: boolean;
}

export const defaultCameraState: CameraState = {
  type: 'perspective',
  fov: 50,
  panX: 0,
  panY: 0,
  tiltX: 0,
  tiltY: 0,
  zoom: 1,
  rotation: 0,
  shakeX: 0,
  shakeY: 0,
  shakeRot: 0,
  focalDistance: 0,
  focalRange: 200,
  maxBlur: 10,
  depthOfFieldEnabled: false,
};

export const CameraContext = createContext<CameraState>(defaultCameraState);

export const useCamera = () => useContext(CameraContext);

