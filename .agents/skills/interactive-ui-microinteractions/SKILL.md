---
name: interactive-ui-microinteractions
description: Microinterações de UI realistas de padrão Apple/Figma/Supernova — macOS/iOS Dock com magnificação fluida, cursor de mouse realista com aceleração bezier e clique, Figma Bounding Boxes com âncoras de resize, Voice Waveforms pulsantes e Search Pills inteligentes.
---

# Interactive UI Microinteractions — Microinterações Realistas

Vídeos modernos de alto padrão (como as referências da Supernova Studio e Apple) não mostram telas estáticas: eles simulam interfaces vivas, onde cursores, cliques, docks e seleções comportam-se como software real com feedback tátil e orgânico.

---

## 1. O Cursor de Mouse Realista

Cursores não devem se mover em linha reta. O movimento humano segue a Lei de Fitts: aceleração rápida inicial, desaceleração suave antes do alvo e micro-overshoot com spring.

### Padrão de Movimento Humanizado:
```tsx
import { spring, interpolate } from 'remotion';

// Trajetória com curva Bézier e overshoot suave
const cursorProgress = spring({
  frame: frame - startFrame,
  fps,
  config: { damping: 14, stiffness: 140, mass: 0.8 },
});

// Posição com leve curva espacial (não diagonal seca)
const cursorX = interpolate(cursorProgress, [0, 1], [startX, targetX]);
const arcOffset = Math.sin(cursorProgress * Math.PI) * 25; // curva orgânica
const cursorY = interpolate(cursorProgress, [0, 1], [startY, targetY]) + arcOffset;

// Efeito de clique (scale 0.85 no momento do clique + onda de choque)
const isClicking = frame >= clickFrame && frame <= clickFrame + 8;
const clickScale = isClicking ? 0.85 : 1;
```

---

## 2. Figma / After Effects Bounding Box Interativo

Como visto na referência (`referencia00.mp4`), a caixa de seleção com âncoras azuis traz uma estética de "criação em tempo real" altamente desejada em motion design.

```tsx
interface BoundingBoxProps {
  width: number;
  height: number;
  color?: string;
  isFocused?: boolean;
}

export const FigmaBoundingBox: React.FC<BoundingBoxProps> = ({
  width,
  height,
  color = '#007BE5',
  isFocused = true,
}) => {
  const handles = [
    { top: -4, left: -4 },
    { top: -4, left: width / 2 - 4 },
    { top: -4, left: width - 4 },
    { top: height / 2 - 4, left: width - 4 },
    { top: height - 4, left: width - 4 },
    { top: height - 4, left: width / 2 - 4 },
    { top: height - 4, left: -4 },
    { top: height / 2 - 4, left: -4 },
  ];

  return (
    <div style={{
      position: 'absolute',
      width,
      height,
      border: `1.5px solid ${color}`,
      pointerEvents: 'none',
      boxShadow: isFocused ? `0 0 0 1px rgba(0, 123, 229, 0.2)` : 'none',
    }}>
      {handles.map((h, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: 8,
          height: 8,
          backgroundColor: '#FFFFFF',
          border: `1.5px solid ${color}`,
          borderRadius: 1,
          top: h.top,
          left: h.left,
        }} />
      ))}
    </div>
  );
};
```

---

## 3. macOS / iOS Dock com Magnificação Magnética

Ao passar o cursor perto de um ícone da dock, a escala do ícone cresce e os vizinhos se afastam suavemente:

```tsx
// Cálculo de magnificação por distância euclidiana do cursor
const getIconScale = (iconCenterX: number, cursorX: number): number => {
  const distance = Math.abs(iconCenterX - cursorX);
  const maxDistance = 140; // raio de influência
  if (distance > maxDistance) return 1;
  const factor = (1 - distance / maxDistance);
  return 1 + factor * 0.45; // escala até 1.45x
};
```

---

## 4. Voice Waveform Visualizer (IA / Audio Waves)

Barras verticais animadas com alturas variadas que simulam reconhecimento de voz em tempo real:

```tsx
const WAVE_BARS = 5;
const COLORS = ['#7B5CFF', '#FF5370', '#FFA63D', '#22C55E', '#00D2FF'];

export const VoiceWaveform: React.FC<{ frame: number; active: boolean }> = ({ frame, active }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, height: 24 }}>
      {Array.from({ length: WAVE_BARS }).map((_, i) => {
        const height = active 
          ? 6 + Math.abs(Math.sin((frame * 0.15) + (i * 0.9))) * 18
          : 4;
        return (
          <div key={i} style={{
            width: 3.5,
            height,
            borderRadius: 2,
            backgroundColor: COLORS[i % COLORS.length],
            transition: 'height 0.1s ease',
          }} />
        );
      })}
    </div>
  );
};
```

---

## 5. Regras de Ouro
1. **Nunca use bordas retas secas para UI mobile**: sempre use squircle ou border-radius de 16px a 40px com `backdrop-filter: blur(24px)`.
2. **Sombra multicamada**: UIs flutuantes exigem duas sombras — uma de oclusão de contato próxima (`0 4px 12px rgba(0,0,0,0.08)`) e uma de dispersão suave (`0 20px 40px rgba(0,0,0,0.12)`).
3. **Cursor sempre com drop-shadow sutil**: o cursor precisa se destacar de qualquer fundo claro ou escuro.

