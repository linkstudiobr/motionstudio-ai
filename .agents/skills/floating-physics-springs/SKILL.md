---
name: floating-physics-springs
description: Física de levitação orgânica e molas amortecidas (Spring & Bobbing Physics) — simulação de gravidade zero suave para ícones de apps, speech bubbles flutuantes, cards em levitação e dispersão radial harmônica determinística.
---

# Floating Physics & Springs — Física Orgânica de Levitação

Elementos estáticos parecem engessados. Em Motion Graphics de padrão global, os elementos que estão em tela nunca estão 100% parados: eles "respiram" através de micro-oscilações harmônicas com física senoidal combinada e molas de segunda ordem.

---

## 1. O Modelo Harmônico de Respiração (Idle Bobbing)

Para evitar que a oscilação pareça um metrônomo repetitivo ou artificial, combinamos duas funções senoidais com frequências primas:

```tsx
import { useCurrentFrame } from 'remotion';

export const useHarmonicFloat = (seed: number = 0, speed: number = 1, amplitude: number = 8) => {
  const frame = useCurrentFrame();
  const time = (frame / 60) * speed;

  // Combinação de frequências incalculáveis a olho nu (parece física de flutuação de líquido)
  const y = Math.sin(time * 1.5 + seed) * amplitude + Math.cos(time * 0.9 + seed * 1.7) * (amplitude * 0.35);
  const x = Math.cos(time * 1.1 + seed * 2.3) * (amplitude * 0.4);
  const rotate = Math.sin(time * 1.2 + seed) * 2.5; // graus

  return { x, y, rotate };
};
```

---

## 2. Speech Bubbles / Ideias Flutuantes (Inspirado no Pinterest/Supernova)

Na cena em que um celular é rodeado de balões com dúvidas ("Como faço pizza caseira do zero?", "Ideias de decoração..."):

```tsx
interface FloatingIdeaBubbleProps {
  text: string;
  icon: React.ReactNode;
  initialX: number;
  initialY: number;
  seed: number;
  enterDelay: number;
}

export const FloatingIdeaBubble: React.FC<FloatingIdeaBubbleProps> = ({
  text,
  icon,
  initialX,
  initialY,
  seed,
  enterDelay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrada com spring elástico
  const enterProgress = spring({
    frame: frame - enterDelay,
    fps,
    config: { damping: 12, stiffness: 160, mass: 0.6 },
  });

  // Flutuação orgânica contínua pós-entrada
  const { x: floatX, y: floatY, rotate } = useHarmonicFloat(seed, 1.2, 6);

  return (
    <div
      style={{
        position: 'absolute',
        left: initialX,
        top: initialY,
        transform: `translate(${floatX}px, ${floatY}px) rotate(${rotate}deg) scale(${enterProgress})`,
        opacity: Math.min(enterProgress, 1),
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 20px',
        background: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: 24,
        boxShadow: '0 12px 28px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04)',
        border: '1px solid rgba(255, 255, 255, 0.8)',
      }}
    >
      <div style={{ flexShrink: 0 }}>{icon}</div>
      <span style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: '1.25rem',
        fontWeight: 600,
        color: '#1F2937',
        whiteSpace: 'nowrap',
      }}>
        {text}
      </span>
    </div>
  );
};
```

---

## 3. Dispersão Radial Explosiva com Mola (Radial Blast)

Ao introduzir um objeto central ou explodir um ícone em múltiplos elementos:

```tsx
// Cálculo de coordenada polar para cartesiana
const angle = (index / totalItems) * Math.PI * 2;
const maxRadius = 320; // distância final em pixels

const burstSpring = spring({
  frame: frame - blastStartFrame,
  fps,
  config: { damping: 10, stiffness: 220, mass: 0.5 },
});

const currentRadius = burstSpring * maxRadius;
const posX = Math.cos(angle) * currentRadius;
const posY = Math.sin(angle) * currentRadius;
```

---

## 4. Checklist de Qualidade de Física
- [ ] Elementos flutuantes nunca se movem sincronizados na mesma direção (use `seed` individual).
- [ ] Rotação sutil (máximo de ±3 graus) para manter legibilidade do texto.
- [ ] O `spring` de entrada possui amortecimento suficiente (`damping >= 10`) para evitar oscilações infinitas.
- [ ] Sombras projetadas acompanham a distância do elemento ao "chão" ou fundo.

