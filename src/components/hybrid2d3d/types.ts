import React from 'react';

export type EasingType =
  | 'linear'
  | 'easeInQuad'
  | 'easeOutQuad'
  | 'easeInOutQuad'
  | 'easeInCubic'
  | 'easeOutCubic'
  | 'easeInOutCubic'
  | 'easeInExpo'
  | 'easeOutExpo'
  | 'easeInOutExpo'
  | 'springSoft'
  | 'springBouncy'
  | 'springSnappy';

export interface KeyframeDef<T = number> {
  frame: number;
  value: T;
  easing?: EasingType;
}

export type AnchorPoint =
  | 'center'
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'center-left'
  | 'center-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'
  | [number, number]; // [xPercent, yPercent], e.g. [0.5, 0.5] for center

export interface LayerShadow {
  color?: string;
  blur?: number;
  offsetX?: number;
  offsetY?: number;
  opacity?: number;
}

/**
 * Cada camada ParallaxLayer aceita todas as propriedades solicitadas
 */
export interface ParallaxLayerProps {
  id?: string;
  children?: React.ReactNode;
  x?: number;
  y?: number;
  z?: number; // Eixo Z para profundidade e cálculo de parallax
  scale?: number | [number, number];
  rotation?: number | [number, number, number]; // deg
  opacity?: number;
  anchor?: AnchorPoint;
  blur?: number;
  shadow?: LayerShadow;
  visible?: boolean;
  keyframes?: {
    x?: KeyframeDef[];
    y?: KeyframeDef[];
    z?: KeyframeDef[];
    scale?: KeyframeDef[];
    rotation?: KeyframeDef[];
    opacity?: KeyframeDef[];
    blur?: KeyframeDef[];
  };
  easing?: EasingType;
  style?: React.CSSProperties;
  className?: string;
}

/**
 * Propriedades do CameraRig (ortográfica vs perspectiva, pan, tilt, zoom, DoF, shake)
 */
export interface CameraRigProps {
  type?: 'perspective' | 'orthographic';
  fov?: number; // para perspectiva (default 50)
  pan?: [number, number]; // [x, y]
  tilt?: [number, number]; // [rotX, rotY] em graus
  zoom?: number; // fator de escala
  rotation?: number; // rotação Z em graus
  pushIn?: {
    startFrame: number;
    endFrame: number;
    amount: number;
    easing?: EasingType;
  };
  pullOut?: {
    startFrame: number;
    endFrame: number;
    amount: number;
    easing?: EasingType;
  };
  depthOfField?: {
    enabled: boolean;
    focalDistance: number; // Z do ponto de foco
    focalRange: number; // espessura da zona nítida
    maxBlur: number; // desfoque máximo fora do foco (px)
  };
  subtleShake?: {
    enabled: boolean;
    intensity?: number;
    speed?: number;
  };
  children?: React.ReactNode;
}

/**
 * Iluminação e Ambientação Cel-Shaded
 */
export interface LightRigProps {
  warmSunlight?: boolean;
  sunlightAngle?: number; // ângulo em graus do feixe de sol (ex: 45)
  sunlightIntensity?: number;
  ambientColor?: string;
  lightBeamColor?: string;
  shadowSoftness?: number;
  dustParticles?: boolean;
  dustParticleCount?: number;
}

/**
 * Expressões e Rigging de Personagem 2D
 */
export type EyeExpression =
  | 'normal'
  | 'blink'
  | 'squint'
  | 'wide'
  | 'worried'
  | 'looking-left'
  | 'looking-right'
  | 'looking-down';

export type MouthExpression =
  | 'neutral'
  | 'smile'
  | 'open'
  | 'wavy'
  | 'worried'
  | 'gasp'
  | 'talking';

export interface CharacterExpressionProps {
  eyes?: EyeExpression;
  mouth?: MouthExpression;
  sweatDrop?: boolean;
  eyebrowsAngle?: number;
  blush?: boolean;
}

export interface CharacterPartProps {
  id?: string;
  name: string;
  x?: number;
  y?: number;
  z?: number;
  rotation?: number;
  scale?: number;
  anchor?: AnchorPoint;
  outlineColor?: string;
  outlineWidth?: number;
  fillColor?: string;
  shadowColor?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export interface Character2DProps {
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  opacity?: number;
  headTurn?: number; // -1 (esquerda), 0 (frente), 1 (direita)
  expression?: CharacterExpressionProps;
  bodyType?: 'casual' | 'office' | 'sitting' | 'signing' | 'holdingPhone' | 'walking';
  clothesColor?: string;
  hairColor?: string;
  skinColor?: string;
  outlineWidth?: number;
  outlineColor?: string;
  accessories?: {
    pen?: boolean;
    paper?: boolean;
    phone?: boolean;
    chair?: boolean;
  };
  children?: React.ReactNode;
}

/**
 * Objeto 3D estilizado
 */
export interface StylizedObject3DProps {
  type: 'desk' | 'chair' | 'paper' | 'phone' | 'plant' | 'door' | 'closet' | 'lamp' | 'custom';
  x?: number;
  y?: number;
  z?: number;
  rotationX?: number;
  rotationY?: number;
  rotationZ?: number;
  scale?: number | [number, number, number];
  celShading?: boolean;
  outlineColor?: string;
  outlineWidth?: number;
  warmLighting?: boolean;
  paperTexture?: boolean;
  children?: React.ReactNode;
}

/**
 * Legendas Animadas com Presets
 */
export interface AnimatedCaptionProps {
  text: string;
  preset?: 'textPop' | 'captionSlide' | 'lowerThird' | 'maskReveal' | 'subtleGlow';
  startFrame?: number;
  durationInFrames?: number;
  fontSize?: number;
  color?: string;
  outlineColor?: string;
  outlineWidth?: number;
  backgroundColor?: string;
  x?: number;
  y?: number;
  align?: 'left' | 'center' | 'right';
}

/**
 * Presets de Animação disponíveis
 */
export type MotionPresetType =
  | 'cinematicPushIn'
  | 'cinematicPullOut'
  | 'parallaxReveal'
  | 'storybookCamera'
  | 'textPop'
  | 'captionSlide'
  | 'maskReveal'
  | 'subtleShake'
  | 'blurTransition'
  | 'lowerThird'
  | 'characterBlink'
  | 'headTurn'
  | 'eyeMovement';

export interface SceneProps {
  id?: string;
  width?: number;
  height?: number;
  backgroundColor?: string;
  paperTexture?: boolean;
  paperTextureOpacity?: number;
  celShading?: boolean;
  camera?: CameraRigProps;
  light?: LightRigProps;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export interface AudioTrackProps {
  src: string;
  volume?: number;
  startFrom?: number;
  endAt?: number;
  loop?: boolean;
  fadeInFrames?: number;
  fadeOutFrames?: number;
}

export interface SoundEffectProps {
  src: string;
  frame?: number;
  volume?: number;
  playbackRate?: number;
}

export interface MotionPresetProps {
  preset: MotionPresetType;
  children: React.ReactNode;
  startFrame?: number;
  durationInFrames?: number;
  intensity?: number;
  easing?: EasingType;
  style?: React.CSSProperties;
}

export interface TimelineCue {
  id: string;
  startFrame: number;
  durationInFrames?: number;
  data?: Record<string, any>;
}

export interface TimelineControllerProps {
  cues: TimelineCue[];
  children: (activeCues: TimelineCue[], currentFrame: number) => React.ReactNode;
}
