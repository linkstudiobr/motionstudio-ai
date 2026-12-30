---
name: scene-transition-choreographer
description: Coreografia e biblioteca de transições de cena inteligentes por intenção dramática para o MotionStudio AI. Elimina cortes secos desajeitados e repetição de transições genéricas.
---

# Skill: Scene Transition Choreographer

Esta skill governa a continuidade dramática, a conexão entre momentos narrativos e a variedade de transições no **MotionStudio AI**.

---

## 1. Classificação das Transições por Intenção

Nunca use a mesma transição de fade ou zoom em todas as cenas. Escolha a transição com base na função dramática da virada:

| Intenção Narrativa | Técnica de Transição | Implementação Remotion / CSS | Duração Recomendada |
|---|---|---|---|
| **Impacto & Choque** | Clarão de Luz (Impact Flash) | Divisão de luz branca/dourada com `mixBlendMode: 'screen'` | 6 a 10 frames |
| **Aceleração / Urgência** | Chicote Lateral (Whip Pan) | Translação horizontal veloz ($X: -100\% \to 0\%$) com motion blur | 8 a 14 frames |
| **Avanço Dimensional** | Zoom-Through | O objeto da cena atual se expande até ultrapassar a câmera ($3.5\text{x}$) | 12 a 18 frames |
| **Revelação Tecnológica** | Geometric Wipe / Laser Line | Varredura geométrica diagonal com linha de luz de contorno | 10 a 16 frames |
| **Passagem Temporal / Calma** | Cross-Disperse Suave | Desaceleração suave de partículas e fusão luminosa | 20 a 30 frames |
| **Comparação / Dualidade** | Split Laser Expansion | Abertura de cortina vertical dividida por feixe de luz | 14 a 20 frames |
| **Encerramento de Marca** | Convergência Cósmica | Feixes e partículas das quatro bordas convergem para o centro | 25 a 40 frames |

---

## 2. A Regra da Continuidade de Movimento (Match Cut)

Se a Cena 1 termina com a câmera avançando para frente (`push-in`), a Cena 2 deve começar com um objeto já nascendo do centro e expandindo, aproveitando o momento cinético gerado. Nunca reverta abruptamente a direção do movimento sem uma justificativa narrativa.

---

## 3. Exemplo de Código: Impact Flash com Choque de Luz

```tsx
export const ImpactFlash: React.FC<{
  frame: number;
  triggerFrame: number;
  duration?: number;
  color?: string;
}> = ({ frame, triggerFrame, duration = 8, color = 'rgba(245, 215, 127, 0.9)' }) => {
  const rel = frame - triggerFrame;
  if (rel < 0 || rel > duration) return null;
  const opacity = interpolate(rel, [0, 2, duration], [0, 0.95, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: color,
        opacity,
        pointerEvents: 'none',
        zIndex: 999,
        mixBlendMode: 'screen',
      }}
    />
  );
};
```

---

## 4. Checklist de Transição

- [ ] A transição coincide com uma batida musical ou virada de locução?
- [ ] O estilo da transição é diferente da cena anterior?
- [ ] Não há quadros pretos acidentais ou piscamento de layout durante a troca?

