---
name: walk-cycle-motion-physics
description: Especializada na biomecânica da locomoção, ciclos de caminhada realistas e física do movimento. Elimina na raiz o problema de personagens andando no lugar e pés deslizando (moonwalking) através do acoplamento determinístico entre velocidade linear e cinemática de passos.
---

# Skill: Walk Cycle & Motion Physics

Esta skill governa a física de locomoção, contato com o solo e dinâmica de passada no **MotionStudio AI**.

---

## 1. O Problema da Caminhada Irreal e Sua Solução Matemática

O defeito mais comum em animações programáticas é o **"Moonwalking"** ou **"Deslizamento de Pé"** (o pé patina no piso enquanto o corpo se desloca), além de personagens com pernas alternando enquanto o corpo permanece parado na mesma coordenada $X$.

### A Lei Fundamental da Locomoção:
> **Regra Mandatória**: O pé em contato com o solo (**Stance Phase**) possui velocidade horizontal ZERO no espaço do mundo:
> $$\frac{d X_{\text{foot, world}}}{dt} = 0 \implies X_{\text{foot, local}}(t) = X_{\text{foot, world}} - X_{\text{character, world}}(t)$$

Portanto, o deslocamento relativo do pé no rig deve ser exatamente igual e oposto ao avanço do personagem no cenário.

---

## 2. As 5 Fases da Passada Biomecânica

Para cada perna em um ciclo de passada completo ($t \in [0, 1]$):

| Fase | % do Ciclo | Ação da Perna | Pelve / Tronco |
|---|---|---|---|
| **1. Contact (Heel Strike)** | $0\%$ | Calcanhar atinge o solo; pernas abertas | Pelve no ponto mais baixo |
| **2. Down (Cushioning)** | $15\%$ | Pé assenta totalmente; joelho flexiona absorvendo peso | Centro de gravidade afunda $4\text{px}$ a $6\text{px}$ |
| **3. Passing (Mid-Stance)** | $30\%$ | Perna de apoio suporta todo o peso; perna oposta cruza no ar | Pelve no ponto mais alto (pivô sobre a perna de apoio) |
| **4. Up (Push-Off)** | $45\%$ | Calcanhar sobe, dedos empurram o chão (propulsão) | Tronco inclina para a frente impulsionado |
| **5. Swing Phase** | $55\% \to 100\%$ | Pé levanta do chão e viaja no ar em arco sinusoidal | Perna contrária entra em apoio |

---

## 3. Oscilações Secundárias Obrigatórias

1. **Bounce Vertical (Pelvic Drop)**:
   - Ocorre a **duas vezes a frequência do ciclo de passada** ($2 \times f_{\text{walk}}$).
   - O corpo sobe e desce duas vezes por ciclo completo (uma para cada passo).
2. **Roll Pélvico (Pelvic Tilt)**:
   - A pelve inclina ligeiramente no plano coronal para acompanhar a perna que está no ar.
3. **Inclinação Torácica (Torso Lean)**:
   - Inclinado $4^\circ$ a $8^\circ$ para a frente na direção do movimento quando em aceleração.
   - Retorna à verticalidade no momento em que o personagem atinge a velocidade de cruzeiro ou desacelera.

---

## 4. Integração no Remotion

Sempre utilize a biblioteca utilitária `src/utilities/walkCycleKinematics.ts`:

```tsx
import { computeGaitState } from '../utilities/walkCycleKinematics';

const gait = computeGaitState(currentWorldX, prevWorldX, groundY, 'right');
```
