import React from 'react';
import { CharacterPartProps, AnchorPoint } from './types';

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

export const CharacterPart: React.FC<CharacterPartProps> = ({
  id,
  name,
  x = 0,
  y = 0,
  z = 0,
  rotation = 0,
  scale = 1,
  anchor = 'center',
  outlineColor = '#1c1514',
  outlineWidth = 5,
  fillColor,
  shadowColor = 'rgba(0,0,0,0.18)',
  children,
  style,
}) => {
  return (
    <g
      id={id || `part-${name}`}
      data-part-name={name}
      style={{
        transformOrigin: anchorToOrigin(anchor),
        transform: `translate(${x}px, ${y}px) rotate(${rotation}deg) scale(${scale})`,
        ...style,
      }}
    >
      {children}
    </g>
  );
};

