/**
 * Universal2DCharacter23Bones.tsx — Personagem 2D Canônico Articulado por 23 Ossos
 * MotionStudio AI — Padrão Mandatório de 23 Ossos & Cel Shading em 2 Faixas
 *
 * Características Mandatórias:
 * - Esqueleto de 23 ossos Pixal V3 (Root, Hips, Spine, Chest, Neck, Head, 8 braços, 8 pernas)
 * - Compatibilidade 100% nativa com as 18 ações canônicas (wave, talk, point, cheer, walk, etc.)
 * - Estilo Visual Cartoon Cel: gradientes determinísticos em 2 tons + contorno nanquim #201923 (3px)
 * - Decals faciais com piscar automático e fonemas labiais para sincronia de fala
 * - Compatível com Rafa, Lua, Beto, Cida, Kai ou personagens personalizados
 */

import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import {
  evaluate23BoneSkeleton2D,
  CanonicalAction18,
  DEFAULT_RAFA_DIMS_2D,
  CharacterDimensions2D,
} from '../../physics/universal23BoneRig';

export type CharacterElencoId = 'rafa' | 'lua' | 'beto' | 'cida' | 'kai';

interface CharacterStylePalette {
  skin: string;
  skinShadow: string;
  hair: string;
  jacket: string;
  jacketShadow: string;
  pants: string;
  pantsShadow: string;
  shirt: string;
  boots: string;
  inkOutline: string;
}

const ELENCO_PALETTES: Record<CharacterElencoId, CharacterStylePalette> = {
  rafa: {
    skin: '#e7b395',
    skinShadow: '#b07f66',
    hair: '#251c20',
    jacket: '#9e4c2b',
    jacketShadow: '#6e311b',
    pants: '#555a30',
    pantsShadow: '#36391d',
    shirt: '#f4ede4',
    boots: '#2d1f22',
    inkOutline: '#201923',
  },
  lua: {
    skin: '#f2c5a8',
    skinShadow: '#ba8d72',
    hair: '#1b1b1f',
    jacket: '#eab308',
    jacketShadow: '#a17505',
    pants: '#b45309',
    pantsShadow: '#78350f',
    shirt: '#374151',
    boots: '#f3f4f6',
    inkOutline: '#201923',
  },
  beto: {
    skin: '#f5cba7',
    skinShadow: '#be9673',
    hair: '#18181b',
    jacket: '#2563eb',
    jacketShadow: '#1d4ed8',
    pants: '#475569',
    pantsShadow: '#334155',
    shirt: '#ffffff',
    boots: '#0f172a',
    inkOutline: '#201923',
  },
  cida: {
    skin: '#ebd2be',
    skinShadow: '#b89d87',
    hair: '#94a3b8',
    jacket: '#64748b',
    jacketShadow: '#475569',
    pants: '#334155',
    pantsShadow: '#1e293b',
    shirt: '#f8fafc',
    boots: '#451a03',
    inkOutline: '#201923',
  },
  kai: {
    skin: '#e5b99e',
    skinShadow: '#b0866b',
    hair: '#1e1e24',
    jacket: '#18181b',
    jacketShadow: '#09090b',
    pants: '#27272a',
    pantsShadow: '#18181b',
    shirt: '#991b1b',
    boots: '#f8fafc',
    inkOutline: '#201923',
  },
};

export interface Universal2DCharacter23BonesProps {
  character?: CharacterElencoId;
  action?: CanonicalAction18;
  actionOffsetSec?: number;
  x?: number;
  y?: number;
  scale?: number;
  facing?: 'left' | 'right' | 'front';
  isTalking?: boolean;
  eyes?: 'happy' | 'blink' | 'neutral' | 'surprised' | 'worried';
  mouth?: 'smile' | 'neutral' | 'o' | 'A' | 'E';
  style?: React.CSSProperties;
  customPalette?: Partial<CharacterStylePalette>;
}

export const Universal2DCharacter23Bones: React.FC<Universal2DCharacter23BonesProps> = ({
  character = 'rafa',
  action = 'talk',
  actionOffsetSec = 0,
  x = 0,
  y = 0,
  scale = 1.0,
  facing = 'front',
  isTalking = true,
  eyes = 'happy',
  mouth = 'smile',
  style,
  customPalette,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const palette: CharacterStylePalette = {
    ...ELENCO_PALETTES[character],
    ...customPalette,
  };

  const timeSec = frame / fps + actionOffsetSec;

  // Avaliação analítica das 23 articulações do esqueleto no espaço 2D
  const j = evaluate23BoneSkeleton2D(
    action,
    timeSec,
    DEFAULT_RAFA_DIMS_2D,
    { x: 220, y: 440 }
  );

  // Piscar de olhos automático natural
  const blinkCycle = frame % 210;
  const isBlinking = blinkCycle >= 180 && blinkCycle <= 186;
  const activeEye = isBlinking ? 'blink' : eyes;

  // Fonemas da boca sincronizados
  let activeMouth = mouth;
  if (isTalking) {
    const phonemes: ('A' | 'E' | 'o' | 'smile' | 'neutral')[] = ['A', 'E', 'o', 'smile', 'A', 'E', 'neutral'];
    activeMouth = phonemes[Math.floor(frame / 6) % phonemes.length];
  }

  const flipX = facing === 'left' ? -1 : 1;

  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}px`,
        top: `${y}px`,
        transform: `translate(-50%, -100%) scale(${scale * flipX}, ${scale})`,
        transformOrigin: '50% 100%',
        width: 440,
        height: 480,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <svg
        width="440"
        height="480"
        viewBox="0 0 440 480"
        style={{ overflow: 'visible', filter: 'drop-shadow(0 14px 28px rgba(0,0,0,0.40))' }}
      >
        <defs>
          {/* Shaders Cel Shading em 2 faixas com tonalização de sombras */}
          <linearGradient id={`skinCel_${character}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="55%" stopColor={palette.skin} />
            <stop offset="56%" stopColor={palette.skinShadow} />
            <stop offset="100%" stopColor={palette.skinShadow} />
          </linearGradient>

          <linearGradient id={`jacketCel_${character}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="60%" stopColor={palette.jacket} />
            <stop offset="61%" stopColor={palette.jacketShadow} />
            <stop offset="100%" stopColor={palette.jacketShadow} />
          </linearGradient>

          <linearGradient id={`pantsCel_${character}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="55%" stopColor={palette.pants} />
            <stop offset="56%" stopColor={palette.pantsShadow} />
            <stop offset="100%" stopColor={palette.pantsShadow} />
          </linearGradient>
        </defs>

        {/* 1. Sombra de Contato no Solo (Zero Floating) */}
        <ellipse
          cx={j.Root.x}
          cy={j.Root.y + 4}
          rx={85}
          ry={14}
          fill="rgba(0, 0, 0, 0.45)"
          filter="blur(4px)"
        />

        {/* 2. Perna Esquerda (UpperLeg_L -> LowerLeg_L -> Foot_L -> Toe_L) */}
        <g id="leg_L">
          <line
            x1={j.UpperLeg_L.x}
            y1={j.UpperLeg_L.y}
            x2={j.LowerLeg_L.x}
            y2={j.LowerLeg_L.y}
            stroke={`url(#pantsCel_${character})`}
            strokeWidth={34}
            strokeLinecap="round"
          />
          <line
            x1={j.UpperLeg_L.x}
            y1={j.UpperLeg_L.y}
            x2={j.LowerLeg_L.x}
            y2={j.LowerLeg_L.y}
            stroke={palette.inkOutline}
            strokeWidth={3}
          />
          <line
            x1={j.LowerLeg_L.x}
            y1={j.LowerLeg_L.y}
            x2={j.Foot_L.x}
            y2={j.Foot_L.y}
            stroke={`url(#pantsCel_${character})`}
            strokeWidth={28}
            strokeLinecap="round"
          />
          {/* Bota / Calçado L */}
          <path
            d={`M ${j.Foot_L.x - 14} ${j.Foot_L.y - 12} L ${j.Toe_L.x} ${j.Toe_L.y} L ${j.Foot_L.x + 14} ${j.Foot_L.y + 4} Z`}
            fill={palette.boots}
            stroke={palette.inkOutline}
            strokeWidth={3}
            strokeLinejoin="round"
          />
        </g>

        {/* 3. Perna Direita (UpperLeg_R -> LowerLeg_R -> Foot_R -> Toe_R) */}
        <g id="leg_R">
          <line
            x1={j.UpperLeg_R.x}
            y1={j.UpperLeg_R.y}
            x2={j.LowerLeg_R.x}
            y2={j.LowerLeg_R.y}
            stroke={`url(#pantsCel_${character})`}
            strokeWidth={34}
            strokeLinecap="round"
          />
          <line
            x1={j.UpperLeg_R.x}
            y1={j.UpperLeg_R.y}
            x2={j.LowerLeg_R.x}
            y2={j.LowerLeg_R.y}
            stroke={palette.inkOutline}
            strokeWidth={3}
          />
          <line
            x1={j.LowerLeg_R.x}
            y1={j.LowerLeg_R.y}
            x2={j.Foot_R.x}
            y2={j.Foot_R.y}
            stroke={`url(#pantsCel_${character})`}
            strokeWidth={28}
            strokeLinecap="round"
          />
          {/* Bota / Calçado R */}
          <path
            d={`M ${j.Foot_R.x - 14} ${j.Foot_R.y - 12} L ${j.Toe_R.x} ${j.Toe_R.y} L ${j.Foot_R.x + 14} ${j.Foot_R.y + 4} Z`}
            fill={palette.boots}
            stroke={palette.inkOutline}
            strokeWidth={3}
            strokeLinejoin="round"
          />
        </g>

        {/* 4. Tronco & Quadril (Hips -> Spine -> Chest) */}
        <g id="torso">
          {/* Camiseta base */}
          <path
            d={`M ${j.Shoulder_L.x} ${j.Shoulder_L.y} L ${j.Shoulder_R.x} ${j.Shoulder_R.y} L ${j.Hips.x + 36} ${j.Hips.y} L ${j.Hips.x - 36} ${j.Hips.y} Z`}
            fill={palette.shirt}
            stroke={palette.inkOutline}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          {/* Jaqueta com Cel Shading */}
          <path
            d={`M ${j.Shoulder_L.x - 8} ${j.Shoulder_L.y - 4} L ${j.Chest.x - 14} ${j.Chest.y + 10} L ${j.Hips.x - 42} ${j.Hips.y - 2} L ${j.Hips.x - 18} ${j.Hips.y - 2} L ${j.Chest.x - 8} ${j.Chest.y + 35} Z`}
            fill={`url(#jacketCel_${character})`}
            stroke={palette.inkOutline}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <path
            d={`M ${j.Shoulder_R.x + 8} ${j.Shoulder_R.y - 4} L ${j.Chest.x + 14} ${j.Chest.y + 10} L ${j.Hips.x + 42} ${j.Hips.y - 2} L ${j.Hips.x + 18} ${j.Hips.y - 2} L ${j.Chest.x + 8} ${j.Chest.y + 35} Z`}
            fill={`url(#jacketCel_${character})`}
            stroke={palette.inkOutline}
            strokeWidth={3}
            strokeLinejoin="round"
          />
        </g>

        {/* 5. Braço Esquerdo (Shoulder_L -> UpperArm_L -> LowerArm_L -> Hand_L) */}
        <g id="arm_L">
          <line
            x1={j.Shoulder_L.x}
            y1={j.Shoulder_L.y}
            x2={j.UpperArm_L.x}
            y2={j.UpperArm_L.y}
            stroke={`url(#jacketCel_${character})`}
            strokeWidth={26}
            strokeLinecap="round"
          />
          <line
            x1={j.UpperArm_L.x}
            y1={j.UpperArm_L.y}
            x2={j.LowerArm_L.x}
            y2={j.LowerArm_L.y}
            stroke={`url(#jacketCel_${character})`}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <line
            x1={j.Shoulder_L.x}
            y1={j.Shoulder_L.y}
            x2={j.UpperArm_L.x}
            y2={j.UpperArm_L.y}
            stroke={palette.inkOutline}
            strokeWidth={3}
          />
          {/* Mão Esquerda */}
          <circle
            cx={j.Hand_L.x}
            cy={j.Hand_L.y}
            r={13}
            fill={`url(#skinCel_${character})`}
            stroke={palette.inkOutline}
            strokeWidth={3}
          />
        </g>

        {/* 6. Braço Direito (Shoulder_R -> UpperArm_R -> LowerArm_R -> Hand_R) */}
        <g id="arm_R">
          <line
            x1={j.Shoulder_R.x}
            y1={j.Shoulder_R.y}
            x2={j.UpperArm_R.x}
            y2={j.UpperArm_R.y}
            stroke={`url(#jacketCel_${character})`}
            strokeWidth={26}
            strokeLinecap="round"
          />
          <line
            x1={j.UpperArm_R.x}
            y1={j.UpperArm_R.y}
            x2={j.LowerArm_R.x}
            y2={j.LowerArm_R.y}
            stroke={`url(#jacketCel_${character})`}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <line
            x1={j.Shoulder_R.x}
            y1={j.Shoulder_R.y}
            x2={j.UpperArm_R.x}
            y2={j.UpperArm_R.y}
            stroke={palette.inkOutline}
            strokeWidth={3}
          />
          {/* Mão Direita */}
          <circle
            cx={j.Hand_R.x}
            cy={j.Hand_R.y}
            r={13}
            fill={`url(#skinCel_${character})`}
            stroke={palette.inkOutline}
            strokeWidth={3}
          />
        </g>

        {/* 7. Pescoço, Cabeça & Rosto (Neck -> Head -> HeadTop) */}
        <g id="head">
          {/* Pescoço */}
          <line
            x1={j.Neck.x}
            y1={j.Neck.y + 6}
            x2={j.Head.x}
            y2={j.Head.y}
            stroke={`url(#skinCel_${character})`}
            strokeWidth={20}
            strokeLinecap="round"
          />

          {/* Rosto / Cabeça Base */}
          <circle
            cx={j.Head.x}
            cy={j.Head.y}
            r={34}
            fill={`url(#skinCel_${character})`}
            stroke={palette.inkOutline}
            strokeWidth={3}
          />

          {/* Cabelo Cacheado / Penteado */}
          <circle cx={j.Head.x - 24} cy={j.Head.y - 20} r={18} fill={palette.hair} />
          <circle cx={j.Head.x} cy={j.Head.y - 30} r={22} fill={palette.hair} />
          <circle cx={j.Head.x + 24} cy={j.Head.y - 20} r={18} fill={palette.hair} />
          <circle cx={j.Head.x - 30} cy={j.Head.y} r={16} fill={palette.hair} />
          <circle cx={j.Head.x + 30} cy={j.Head.y} r={16} fill={palette.hair} />

          {/* Olhos Decal */}
          {activeEye === 'blink' ? (
            <g stroke={palette.inkOutline} strokeWidth={3} strokeLinecap="round">
              <line x1={j.Head.x - 18} y1={j.Head.y - 4} x2={j.Head.x - 8} y2={j.Head.y - 4} />
              <line x1={j.Head.x + 8} y1={j.Head.y - 4} x2={j.Head.x + 18} y2={j.Head.y - 4} />
            </g>
          ) : activeEye === 'happy' ? (
            <g stroke={palette.inkOutline} strokeWidth={3} strokeLinecap="round" fill="none">
              <path d={`M ${j.Head.x - 18} ${j.Head.y - 2} Q ${j.Head.x - 13} ${j.Head.y - 10} ${j.Head.x - 8} ${j.Head.y - 2}`} />
              <path d={`M ${j.Head.x + 8} ${j.Head.y - 2} Q ${j.Head.x + 13} ${j.Head.y - 10} ${j.Head.x + 18} ${j.Head.y - 2}`} />
            </g>
          ) : (
            <g fill={palette.inkOutline}>
              <circle cx={j.Head.x - 13} cy={j.Head.y - 5} r={3.5} />
              <circle cx={j.Head.x + 13} cy={j.Head.y - 5} r={3.5} />
            </g>
          )}

          {/* Sobrancelhas */}
          <line x1={j.Head.x - 20} y1={j.Head.y - 12} x2={j.Head.x - 7} y2={j.Head.y - 13} stroke={palette.hair} strokeWidth={3} strokeLinecap="round" />
          <line x1={j.Head.x + 7} y1={j.Head.y - 13} x2={j.Head.x + 20} y2={j.Head.y - 12} stroke={palette.hair} strokeWidth={3} strokeLinecap="round" />

          {/* Nariz Arredondado */}
          <circle cx={j.Head.x} cy={j.Head.y + 4} r={5.5} fill={palette.skinShadow} />

          {/* Bigode (Exclusivo do Rafa) */}
          {character === 'rafa' && (
            <path
              d={`M ${j.Head.x - 16} ${j.Head.y + 11} Q ${j.Head.x} ${j.Head.y + 5} ${j.Head.x + 16} ${j.Head.y + 11} Q ${j.Head.x} ${j.Head.y + 16} ${j.Head.x - 16} ${j.Head.y + 11} Z`}
              fill={palette.hair}
            />
          )}

          {/* Boca Decal */}
          {activeMouth === 'smile' ? (
            <path
              d={`M ${j.Head.x - 11} ${j.Head.y + 18} Q ${j.Head.x} ${j.Head.y + 26} ${j.Head.x + 11} ${j.Head.y + 18}`}
              fill="none"
              stroke={palette.inkOutline}
              strokeWidth={3}
              strokeLinecap="round"
            />
          ) : activeMouth === 'o' ? (
            <ellipse
              cx={j.Head.x}
              cy={j.Head.y + 20}
              rx={5.5}
              ry={7.5}
              fill="#7f1d1d"
              stroke={palette.inkOutline}
              strokeWidth={2.5}
            />
          ) : activeMouth === 'A' ? (
            <ellipse
              cx={j.Head.x}
              cy={j.Head.y + 20}
              rx={8}
              ry={10}
              fill="#7f1d1d"
              stroke={palette.inkOutline}
              strokeWidth={2.5}
            />
          ) : (
            <line
              x1={j.Head.x - 9}
              y1={j.Head.y + 20}
              x2={j.Head.x + 9}
              y2={j.Head.y + 20}
              stroke={palette.inkOutline}
              strokeWidth={3}
              strokeLinecap="round"
            />
          )}
        </g>
      </svg>
    </div>
  );
};

