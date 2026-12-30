---
name: transitions-vfx
description: Transições profissionais entre cenas — GeometricWipe, CinematicFlash, zoom, slide, whip pan, glitch, partículas, blur, depth. Parâmetros ajustáveis e critérios de uso por tipo de vídeo.
---

# Transitions & VFX — Transições e Efeitos Visuais

Transições são momentos críticos de um vídeo. Mal executadas, destroem o ritmo. Bem executadas, são invisíveis — o espectador apenas sente que a narrativa flui.

---

## 1. Biblioteca de Transições Disponíveis

### GeometricWipe
```tsx
import { GeometricWipe } from '../components/transitions/GeometricWipe';

// Wipe geométrico com forma configurável
<GeometricWipe
  direction="left"    // "left" | "right" | "top" | "bottom" | "diagonal"
  color="#000000"
  durationFrames={20}
  startFrame={280}
/>
```
**Uso ideal:** Cortes entre cenas com mudança de tema, separação entre problema e solução.

### CinematicFlash
```tsx
import { CinematicFlash } from '../components/transitions/CinematicFlash';

<CinematicFlash
  color="white"       // "white" | "black" | hex
  peakFrame={300}     // frame do pico de brilho
  durationFrames={12} // flash rápido: 8–15 frames a 60fps
/>
```
**Uso ideal:** Impacto entre hook e desenvolvimento, revelar produto, momento de clímax.

---

## 2. Transições por Frame Manual

### Fade Suave
```tsx
const opacity = interpolate(
  frame,
  [outStart, outStart + 20, inStart, inStart + 20],
  [1, 0, 0, 1],
  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
);
```

### Zoom Out para Zoom In (Breathe Transition)
```tsx
// Cena A sai com zoom out, Cena B entra com zoom in
const sceneAScale = interpolate(frame, [exitStart, exitStart + 18], [1, 0.85], { extrapolateRight: 'clamp' });
const sceneAOpacity = interpolate(frame, [exitStart, exitStart + 18], [1, 0], { extrapolateRight: 'clamp' });

const sceneBScale = interpolate(frame, [enterStart, enterStart + 20], [1.15, 1], { extrapolateLeft: 'clamp' });
const sceneBOpacity = interpolate(frame, [enterStart, enterStart + 20], [0, 1], { extrapolateLeft: 'clamp' });
```

### Slide Horizontal (Carrossel)
```tsx
// Cena A sai para esquerda, Cena B entra da direita
const progress = spring({ frame: frame - transitionStart, fps, config: { damping: 20, stiffness: 120 } });

const sceneAX = interpolate(progress, [0, 1], [0, -1080]); // 1080 = largura
const sceneBX = interpolate(progress, [0, 1], [1080, 0]);
```

### Whip Pan (Rotação horizontal rápida)
```tsx
// Blur extremo + translação horizontal rápida
const whipProgress = interpolate(frame, [whipStart, whipStart + 8], [0, 1], { extrapolateRight: 'clamp' });
const blurAmount = interpolate(whipProgress, [0, 0.5, 1], [0, 40, 0]);
const translateX = interpolate(whipProgress, [0, 1], [0, -1080]);

<AbsoluteFill style={{
  transform: `translateX(${translateX}px)`,
  filter: `blur(${blurAmount}px)`,
}}>
  {/* conteúdo da cena */}
</AbsoluteFill>
```

### Glitch Transition
```tsx
// Offset de cor + ruído digital
const glitchIntensity = interpolate(frame, [g, g + 5, g + 10], [0, 1, 0]);
const offsetR = glitchIntensity * 8;
const offsetB = -glitchIntensity * 6;

<div style={{ position: 'relative' }}>
  {/* Canal R deslocado */}
  <div style={{ position: 'absolute', transform: `translateX(${offsetR}px)`, mixBlendMode: 'multiply', opacity: 0.6, color: 'red' }}>
    {content}
  </div>
  {/* Canal B deslocado */}
  <div style={{ position: 'absolute', transform: `translateX(${offsetB}px)`, mixBlendMode: 'multiply', opacity: 0.6, color: 'blue' }}>
    {content}
  </div>
  {/* Canal normal */}
  <div>{content}</div>
</div>
```

---

## 3. Efeitos Visuais por Cena

### Motion Blur Cinemático
```tsx
import { CameraMotionBlur } from '@remotion/motion-blur';

// Envolva elementos em movimento rápido
<CameraMotionBlur
  shutterAngle={180} // 180° = blur natural de cinema
  samples={10}       // qualidade (5–15)
>
  <div style={{ transform: `translateX(${fastMovement}px)` }}>
    {content}
  </div>
</CameraMotionBlur>
```

### Vignette (Escurecimento das bordas)
```tsx
<AbsoluteFill style={{
  background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.7) 100%)',
  pointerEvents: 'none',
}} />
```

### Scan Lines (Efeito TV/CRT)
```tsx
const scanLine = Math.floor(frame / 2) % 4; // linha de scan a cada 2 frames
<AbsoluteFill style={{
  backgroundImage: `repeating-linear-gradient(
    0deg, transparent, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px
  )`,
  pointerEvents: 'none',
}} />
```

---

## 4. Critérios de Seleção de Transição

| Tipo de vídeo | Transição recomendada | Evitar |
|---|---|---|
| Corporativo/Institucional | Fade suave, Slide | Flash, Glitch |
| Tech/SaaS | GeometricWipe, Zoom, Slide | Bounce, Glitch excessivo |
| Publicitário de impacto | CinematicFlash, Whip Pan | Fade lento |
| Reels/Shorts | Corte direto, Flash rápido | Wipes lentos |
| Luxo/Premium | Fade longo (20–30 frames), Dissolve | Flash, Glitch |
| Entretenimento/Games | Glitch, Flash, Whip Pan | Fade |

---

## 5. Timing de Transições a 60 FPS

| Tipo | Duração em frames | Duração em segundos |
|---|---|---|
| Flash de impacto | 6–12 frames | 0.1–0.2s |
| Corte hard | 1 frame | instantâneo |
| Wipe geométrico | 18–24 frames | 0.3–0.4s |
| Slide/Zoom | 20–30 frames | 0.33–0.5s |
| Fade suave | 24–36 frames | 0.4–0.6s |
| Dissolve lento | 36–60 frames | 0.6–1.0s |

---

## 6. Checklist de Qualidade

- [ ] Transição de entrada e saída definidas para cada cena no storyboard
- [ ] Duração da transição proporcional ao ritmo do vídeo
- [ ] Nenhuma transição corta áudio bruscamente
- [ ] Flash nunca ultrapassa 15 frames (risco de fotossensibilidade)
- [ ] Glitch apenas em vídeos tech/cyber — nunca em conteúdo corporativo conservador
- [ ] Testado: nenhuma transição cria frames pretos não intencionais

