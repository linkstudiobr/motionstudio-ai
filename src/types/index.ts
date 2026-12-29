export interface CompositionConfig {
  id: string;
  name: string;
  width: number;
  height: number;
  fps: number;
  durationInFrames: number;
  aspectRatio: '16:9' | '9:16' | '1:1' | '21:9';
}

export interface SceneMeta {
  id: string;
  title: string;
  durationInFrames: number;
  startFrame: number;
}

export interface KineticTextProps {
  text: string;
  startFrame?: number;
  durationInFrames?: number;
  fontSize?: number | string;
  fontWeight?: number | string;
  color?: string;
  accentColor?: string;
  fontFamily?: string;
  mode?: 'word' | 'char' | 'line' | 'fade-up' | 'elastic-punch' | 'glitch-reveal';
  staggerDelay?: number;
  textAlign?: 'left' | 'center' | 'right';
  letterSpacing?: string;
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  gradient?: string;
  glow?: boolean;
  glowColor?: string;
}

export interface TransitionProps {
  type: 'wipe' | 'cinematic-flash' | 'geometric-slice' | 'zoom-blur' | 'glitch';
  direction?: 'left' | 'right' | 'up' | 'down' | 'diagonal';
  color?: string;
  durationInFrames: number;
  progress: number; // 0 to 1
}

export interface ThreeObjectProps {
  frame: number;
  fps: number;
  width: number;
  height: number;
  color?: string;
  wireframe?: boolean;
  intensity?: number;
}

export interface AudioTrackConfig {
  src: string;
  volume?: number;
  startAt?: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
}

