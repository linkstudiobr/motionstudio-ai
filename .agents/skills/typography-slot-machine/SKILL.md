---
name: typography-slot-machine
description: Animação tipográfica estilo Roleta / Slot Machine Vertical — lista de palavras rolando em alta velocidade com motion blur direcional, snap elástico determinístico na palavra alvo, integração com bounding box de seleção e transição para títulos de impacto 3D.
---

# Typography Slot Machine — Roleta Tipográfica com Snap

A técnica de slot machine tipográfica (como a vista em `referencia00.mp4` nas palavras "Explore", "Imagine", "Visualize", "Inspire", "Colecione", "Crie", "Guarde", "Salve") comunica dinamismo criativo, infinitas possibilidades e converte a atenção do espectador diretamente para a ação principal.

---

## 1. Princípio de Funcionamento da Roleta

A roleta tipográfica é dividida em 3 fases temporais precisas:
1. **Fase 1 — Aceleração e Velocidade Máxima**: As palavras passam muito rápido, aplicando `filter: blur(0px, Ypx)` proporcional à velocidade.
2. **Fase 2 — Desaceleração com Inércia**: A velocidade cai e as palavras começam a ficar nítidas.
3. **Fase 3 — Snap Elástico (Spring)**: A palavra-alvo atraca no centro da caixa delimitadora com um suave overshoot e amortecimento.

---

## 2. Implementação Determinística (Baseada em Frame)

```tsx
import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

const WORDS = [
  'Explore', 'Imagine', 'Visualize', 'Inspire', 
  'Colecione', 'Crie', 'Guarde', 'Exponha', 
  'Repita', 'Reinvente', 'Organize', 'Descubra', 'Salve'
];

const ITEM_HEIGHT = 64; // Altura de cada linha de texto em px

export const TypographySlotMachine: React.FC<{
  targetIndex?: number;
  startFrame?: number;
  durationFrames?: number;
}> = ({
  targetIndex = WORDS.length - 1, // 'Salve' é o alvo
  startFrame = 0,
  durationFrames = 60,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Mola de chegada na palavra-alvo
  const progress = spring({
    frame: frame - startFrame,
    fps,
    config: {
      damping: 18,
      stiffness: 90,
      mass: 1.2,
    },
  });

  // Posição vertical calculada
  const targetY = -targetIndex * ITEM_HEIGHT;
  const currentY = interpolate(progress, [0, 1], [0, targetY]);

  // Velocidade derivada para blur dinâmico
  const prevProgress = spring({
    frame: frame - 1 - startFrame,
    fps,
    config: { damping: 18, stiffness: 90, mass: 1.2 },
  });
  const velocity = Math.abs(progress - prevProgress) * 60; // taxa por segundo
  const blurY = Math.min(velocity * 8, 12); // clamp no blur máximo

  return (
    <div style={{
      height: ITEM_HEIGHT,
      overflow: 'hidden',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{
        transform: `translateY(${currentY}px)`,
        filter: blurY > 0.5 ? `blur(${blurY}px)` : 'none',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {WORDS.map((word, idx) => {
          const isTarget = idx === targetIndex;
          const distance = Math.abs(idx - (-currentY / ITEM_HEIGHT));
          const opacity = Math.max(0.15, 1 - distance * 0.4);

          return (
            <div
              key={idx}
              style={{
                height: ITEM_HEIGHT,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '3.6rem',
                fontWeight: isTarget ? 800 : 600,
                color: isTarget ? '#111111' : '#A0A0B0',
                opacity,
              }}
            >
              {word}
            </div>
          );
        })}
      </div>
    </div>
  );
};
```

---

## 3. Transição: Da Palavra Selecionada ao Título 3D Explodido

Após a parada do slot machine:
1. O cursor clica na palavra.
2. A caixa de seleção expande sua largura horizontal com `spring()`.
3. Uma segunda palavra é digitada ao lado caractere por caractere (ex: " a_").
4. A composição sofre um choque de impacto (flash ou zoom explosivo) e transiciona para o título 3D gigante ("Salve a Vibe!").

---

## 4. Melhores Práticas
- **Nunca use lista infinita não controlada**: Defina de 10 a 20 palavras no array. A última palavra do array ou um índice fixo deve ser sempre a palavra pretendida.
- **Blur bidirecional nunca, apenas vertical**: Use `blur(0, Ypx)` para que a nitidez horizontal seja preservada, mantendo o texto parcialmente decifrável pelo cérebro do espectador mesmo em alta velocidade.
- **Áudio de roleta (Clicker/Tick SFX)**: Sincronize um tick de clique mecânico suave a cada passagem de linha enquanto a velocidade estiver diminuindo.

