---
name: frame-animation-engine
description: Motor de animação determinística baseada em frames e timelines matemáticas para Remotion. Aplica os 12 princípios clássicos de animação adaptados para UI e Motion Graphics publicitário, com curvas de interpolação estritas e controle milimétrico por frame.
---

# Skill: Frame-by-Frame Animation Engine

Esta skill governa o cálculo matemático e a execução determinística de animações no **MotionStudio AI**.

---

## 1. Princípio Fundamental: Determinismo Temporal

> **Regra Mandatória**: Remotion renderiza offline frame a frame em instâncias paralelas do Chromium headless. É estritamente proibido utilizar `CSS transition`, `@keyframes`, `requestAnimationFrame`, `setTimeout` ou `setInterval`.

Todas as propriedades visuais (`position`, `scale`, `rotate`, `opacity`) devem ser funções puras de:
$$estado = f(\text{frame}, \text{fps})$$

```tsx
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';

const frame = useCurrentFrame();
const { fps } = useVideoConfig();

// CORRETO: Interpolação determinística por frame
const scale = interpolate(frame, [0, 30], [0.8, 1.0], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
  easing: Easing.bezier(0.16, 1, 0.3, 1),
});
```

---

## 2. Os 12 Princípios de Animação Adaptados para UI/Motion

| Princípio | Aplicação Prática no MotionStudio AI | Implementação Remotion |
|---|---|---|
| **1. Squash and Stretch** | Deformação elástica de botões e cards no impacto | Ajustar `scaleX` e `scaleY` em oposição ($1.1 \times 0.9$) no momento de snap |
| **2. Anticipation** | Pequeno recuo de 4 a 6 frames na direção oposta antes do avanço | Curva `ANTICIPATION` ou recuo de $3\text{px}$ a $6\text{px}$ antes do disparo |
| **3. Staging** | Condução do foco para o elemento herói | Desfoque sutil ou redução de opacidade nos elementos secundários |
| **4. Straight Ahead vs Pose to Pose** | Timelines com keyframes de entrada, clímax e repouso | Matriz temporal de frames absolutos |
| **5. Follow Through & Overlapping** | Partes acopladas continuam se movendo após a parada | Stagger de 3 a 5 frames entre título, subtítulo e badge |
| **6. Slow In and Slow Out** | Aceleração e desaceleração orgânica | Curvas cúbicas Bézier (`Easing.bezier`) ou `spring` amortecido |
| **7. Arcs** | Trajetórias em curva em vez de linhas retas mecânicas | Combinação não linear de $X$ e $Y$ |
| **8. Secondary Action** | Brilho especular, partículas e sombras reagindo ao objeto | Variação de `boxShadow` e feixes luminosos sincronizados |
| **9. Timing** | Duração calibrada para percepção humana | 150ms a 300ms para ações rápidas; 400ms a 600ms para movimentos majestosos |
| **10. Exaggeration** | Overshoot controlado sem deformar o design | Passar 5% a 15% do ponto de repouso e assentar com firmeza |
| **11. Solid Drawing** | Volume 3D, perspectiva e iluminação física consistente | `transformStyle: 'preserve-3d'`, sombras projetadas realistas |
| **12. Appeal** | Acabamento de estúdio de luxo, materiais refinados | Gradientes metálicos e reflexos chanfrados |

---

## 3. Estrutura Temporal de uma Ação Completa

Toda animação com peso narrativo deve possuir 4 fases:

1. **Setup / Antecipação (Frames $0 \to 6$)**: Preparação de energia.
2. **Disparo / Aceleração (Frames $6 \to 18$)**: Deslocamento veloz com rastro ou blur.
3. **Ponto de Impacto & Overshoot (Frames $18 \to 24$)**: Compressão física e passagem leve do ponto final.
4. **Assentamento / Repouso (Frames $24 \to 36$)**: Acomodação estável para leitura cristalina.

---

## 4. Testes e Validação de Determinismo

Execute após qualquer alteração:
```bash
npm run typecheck
```
Se a animação depender de valores aleatórios, utilize estritamente `createPRNG(seed)` de `src/utilities/deterministicRandom.ts`. NUNCA use `Math.random()`.

