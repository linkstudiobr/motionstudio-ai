---
name: particle-dispersion-morph
description: Efeitos de dispersão de logotipos e formas em partículas (Logo Disintegration & Particle Scatter) — explosão balística determinística de centenas de fragmentos vetoriais, atração magnética, e morphing para novo símbolo ou logotipo final.
---

# Particle Dispersion & Morphing — Desintegração e Reagrupamento

O clímax visual de um encerramento profissional frequentemente utiliza a técnica de dispersão de partículas: o símbolo principal dissolve-se em centenas de fragmentos dinâmicos com física balística e se reorganiza no logo ou call to action final.

---

## 1. Princípio da Dispersão Balística

Cada partícula possui:
- Posição inicial $(x_0, y_0)$ retirada da silhueta do logo
- Vetor de dispersão radial com velocidade angular e magnitude
- Fator de turbulência determinístico (via `createPRNG`)
- Arrasto e desaceleração aerodinâmica

---

## 2. Sistema de Dispersão Determinístico em Canvas/SVG

```tsx
import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { createPRNG } from '../utilities/deterministicRandom';

interface Particle {
  id: number;
  originX: number;
  originY: number;
  angle: number;
  speed: number;
  size: number;
  color: string;
}

export const ParticleScatterLogo: React.FC<{
  startFrame: number;
  durationFrames?: number;
  particleCount?: number;
  color?: string;
}> = ({
  startFrame,
  durationFrames = 45,
  particleCount = 350,
  color = '#E60023', // Vermelho Pinterest
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Partículas geradas uma única vez com seed fixa (100% determinístico)
  const particles = useMemo(() => {
    const prng = createPRNG(1337);
    const list: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      // Distribuição aproximada da silhueta do logo
      const r = Math.sqrt(prng()) * 90;
      const theta = prng() * Math.PI * 2;
      const originX = Math.cos(theta) * r;
      const originY = Math.sin(theta) * r;

      const angle = theta + (prng() - 0.5) * 0.8;
      const speed = 120 + prng() * 320;
      const size = 2 + prng() * 4.5;

      list.push({ id: i, originX, originY, angle, speed, size, color });
    }
    return list;
  }, [particleCount, color]);

  // Progresso do scatter (0 a 1)
  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  if (frame < startFrame) return null;

  return (
    <svg
      width={1080}
      height={1080}
      style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', overflow: 'visible' }}
    >
      {particles.map((p) => {
        // Trajetória balística com resistência do ar
        const distance = p.speed * Math.pow(progress, 0.7);
        const currentX = 540 + p.originX + Math.cos(p.angle) * distance;
        const currentY = 540 + p.originY + Math.sin(p.angle) * distance;
        
        // As partículas diminuem de tamanho e opacidade ao se afastarem
        const opacity = interpolate(progress, [0, 0.7, 1], [1, 0.8, 0]);
        const scale = interpolate(progress, [0, 1], [1, 0.3]);

        return (
          <circle
            key={p.id}
            cx={currentX}
            cy={currentY}
            r={p.size * scale}
            fill={p.color}
            opacity={opacity}
          />
        );
      })}
    </svg>
  );
};
```

---

## 3. Morphing e Reagrupamento (Reverse Attraction)

Para fazer as partículas se reunirem em um novo formato (ex: Estrela de IA):
1. Cada partícula calcula sua posição final no formato de destino.
2. Interpolação ponderada de $t \in [0.5, 1.0]$ atrai cada fragmento da sua posição dispersa para as coordenadas da estrela.
3. No momento de colapso, emite um flash de luz branca suave (`CinematicFlash`) revelando o ícone sólido limpo.

---

## 4. Checklist de Qualidade de Partículas
- [ ] O gerador utiliza `createPRNG(seed)` — NUNCA `Math.random()`.
- [ ] Partículas possuem variação de escala e velocidade para simular fragmentação natural.
- [ ] Desaceleração suave (`Math.pow(progress, 0.7)` ou curva easing).
- [ ] Sincronizado com efeito sonoro de dispersão de impacto / whoosh cintilante.

