---
name: circular-radial-carousel
description: Galerias em Anel Orbital e Carrossel Radial 3D — anéis circulares de cards e imagens com rotação contínua em torno de um ponto focal, perspectiva de câmera, zoom em vórtice e contração/absorção concêntrica.
---

# Circular Radial Carousel — Anel Orbital de Conteúdo

O anel radial de imagens (circular moodboard ring) é uma das linguagens visuais mais marcantes para representar coleções, inspiração e infinitas escolhas (como a cena "mas por onde?" do Pinterest).

---

## 1. Geometria do Anel Orbital no Plano 3D

Para posicionar $N$ cards ao redor de uma circunferência em 3D:

```tsx
import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

interface CircularRingProps {
  items: Array<{ id: string; image?: string; color?: string; label?: string }>;
  radius?: number;
  rotationSpeed?: number;
  tiltAngle?: number; // inclinação da elipse
}

export const CircularRingGallery: React.FC<CircularRingProps> = ({
  items,
  radius = 380,
  rotationSpeed = 0.4,
  tiltAngle = 18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Ângulo base de rotação em radianos
  const baseAngle = (frame / fps) * rotationSpeed * Math.PI;

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      perspective: '1200px',
    }}>
      {items.map((item, idx) => {
        const itemAngle = baseAngle + (idx / items.length) * Math.PI * 2;
        
        // Coordenadas na elipse
        const x = Math.cos(itemAngle) * radius;
        // z dá profundidade espacial
        const z = Math.sin(itemAngle) * radius;
        // y levemente ondulado para criar sensação de fita móvel
        const y = Math.sin(itemAngle * 2) * 20;

        // Escala e opacidade baseadas no Z (frente maior e nítido, fundo menor e sutil)
        const depthFactor = interpolate(z, [-radius, radius], [0.65, 1.05]);
        const opacity = interpolate(z, [-radius, radius], [0.45, 1]);

        return (
          <div
            key={item.id}
            style={{
              position: 'absolute',
              width: 130,
              height: 180,
              borderRadius: 18,
              overflow: 'hidden',
              transform: `translate3d(${x}px, ${y}px, ${z}px) scale(${depthFactor}) rotateY(${-itemAngle * (180 / Math.PI) + 90}deg)`,
              opacity,
              boxShadow: '0 16px 32px rgba(0,0,0,0.25)',
              backgroundColor: item.color || '#F3F4F6',
              border: '2px solid rgba(255,255,255,0.7)',
            }}
          >
            {item.image ? (
              <img src={item.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#333' }}>{item.label}</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
```

---

## 2. Transição de Absorção (Vortex Ripple Effect)

Para transicionar do carrossel para um logo central:
1. O raio do anel colapsa rapidamente com `spring()` para $0$.
2. Os cards diminuem de tamanho (`scale: 0`).
3. Uma onda de choque concêntrica (ripple circles) expande a partir do centro com bordas transparentes e escala progressiva.

```tsx
// Ripple circles
const rippleProgress = interpolate(frame, [rippleStart, rippleStart + 35], [0, 1], {
  extrapolateRight: 'clamp',
});

<div style={{
  position: 'absolute',
  width: 400 * rippleProgress,
  height: 400 * rippleProgress,
  borderRadius: '50%',
  border: '3px solid #E60023',
  opacity: 1 - rippleProgress,
}} />
```

---

## 3. Melhores Práticas
- **Número ideal de cards**: entre 12 e 18 cards para cobrir a circunferência sem poluição visual.
- **Otimização Z-Index**: Na renderização 3D CSS, garanta `transformStyle: 'preserve-3d'` no container para ordenação natural de profundidade.
- **Foco Central**: O interior do anel deve conter o texto narrativo central ("mas por onde?"), que permanece estático enquanto os cards orbitam ao seu redor.

