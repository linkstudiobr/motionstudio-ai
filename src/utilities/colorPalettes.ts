export interface Palette {
  name: string;
  background: string;
  surface: string;
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  muted: string;
  glow: string;
}

export const PALETTES: Record<string, Palette> = {
  cyberTech: {
    name: 'Cyber Tech',
    background: '#070913',
    surface: '#0f172a',
    primary: '#00f2fe',
    secondary: '#4facfe',
    accent: '#38bdf8',
    text: '#ffffff',
    muted: '#64748b',
    glow: 'rgba(0, 242, 254, 0.45)',
  },
  neonVelocity: {
    name: 'Neon Velocity',
    background: '#0a0518',
    surface: '#170b3b',
    primary: '#ff007f',
    secondary: '#7928ca',
    accent: '#00f0ff',
    text: '#ffffff',
    muted: '#94a3b8',
    glow: 'rgba(255, 0, 127, 0.5)',
  },
  obsidianGold: {
    name: 'Obsidian Gold',
    background: '#0c0a09',
    surface: '#1c1917',
    primary: '#fbbf24',
    secondary: '#f59e0b',
    accent: '#fef08a',
    text: '#fafaf9',
    muted: '#78716c',
    glow: 'rgba(245, 158, 11, 0.4)',
  },
  deepCorporate: {
    name: 'Deep Corporate Blue',
    background: '#020617',
    surface: '#0b132b',
    primary: '#3b82f6',
    secondary: '#60a5fa',
    accent: '#93c5fd',
    text: '#f8fafc',
    muted: '#475569',
    glow: 'rgba(59, 130, 246, 0.35)',
  },
  emeraldMatrix: {
    name: 'Emerald Matrix',
    background: '#03140c',
    surface: '#082f1d',
    primary: '#10b981',
    secondary: '#34d399',
    accent: '#6ee7b7',
    text: '#f0fdf4',
    muted: '#065f46',
    glow: 'rgba(16, 185, 129, 0.45)',
  },
};

