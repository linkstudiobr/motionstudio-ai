---
name: opus-math-physics-simulations
description: Simulações físicas determinísticas e matemáticas de precisão a 60 FPS (atratores estranhos de Lorenz/Aizawa, gravidade de N-corpos, campos de fluxo vetorial, física de partículas reativas e fluidos simplificados) no padrão Claude Opus 5.5.
---

# Skill: Opus Math Physics Simulations

Especializada na **modelagem matemática e simulação física procedural em código puro** para motion graphics de alto nível. Elimina física genérica ou animações lineares desprovidas de massa, inércia ou rigor cinemático.

---

## 1. Famílias Matemáticas Suportadas

### 1.1 Atratores Caóticos Estranhos (Strange Attractors)
Ideais para visualizações de complexidade matemática, títulos conceituais e aberturas científicas.

1. **Atrator de Lorenz**:
   $$\frac{dx}{dt} = \sigma (y - x), \quad \frac{dy}{dt} = x(\rho - z) - y, \quad \frac{dz}{dt} = xy - \beta z$$
   - Parâmetros canônicos: $\sigma = 10, \rho = 28, \beta = \frac{8}{3}$.
   - Integração Runge-Kutta de 4ª ordem (RK4) ou Euler aperfeiçoado com sub-passos determinísticos.

2. **Atrator de Aizawa**:
   $$\frac{dx}{dt} = (z - b)x - d y$$
   $$\frac{dy}{dt} = d x + (z - b)y$$
   $$\frac{dz}{dt} = c + a z - \frac{z^3}{3} - (x^2 + y^2)(1 + e z) + f z x^3$$
   - Produz uma esfera tubular com filamentos que convergem em vórtices helicoidais espetaculares.

### 1.2 Campos de Fluxo Vetorial (Vector Flow Fields)
- Partículas guiadas por gradientes contínuos de ruído Perlin/Simplex 3D ou funções trigonométricas compostas:
  $$\theta(x, y, t) = \text{noise}(x \cdot s, y \cdot s, t \cdot f) \times 2\pi$$
  $$\vec{v} = (\cos\theta, \sin\theta) \times \text{speed}$$
- Cada partícula deixa um rastro de decaimento com fade exponencial no buffer do canvas.

### 1.3 Gravidade e Dinâmica de N-Corpos
- Simulação orbital com atração newtoniana inversa ao quadrado da distância com amortecimento de colisão (epsilon softening):
  $$\vec{F}_{ij} = G \frac{m_i m_j}{(r^2 + \epsilon^2)^{3/2}} \vec{r}_{ij}$$

---

## 2. Padrão de Implementação Determinística por Frame

Nunca use acumuladores baseados no relógio do sistema (`Date.now()` ou `performance.now()`). O frame absoluto da composição dita a evolução temporal exata:

```typescript
export function computeAttractorStep(
  x: number, y: number, z: number,
  sigma = 10, rho = 28, beta = 8/3,
  dt = 0.005
) {
  // RK4 Integration step
  const dx1 = sigma * (y - x);
  const dy1 = x * (rho - z) - y;
  const dz1 = x * y - beta * z;

  const x2 = x + dx1 * dt * 0.5;
  const y2 = y + dy1 * dt * 0.5;
  const z2 = z + dz1 * dt * 0.5;
  const dx2 = sigma * (y2 - x2);
  const dy2 = x2 * (rho - z2) - y2;
  const dz2 = x2 * y2 - beta * z2;

  const x3 = x + dx2 * dt * 0.5;
  const y3 = y + dy2 * dt * 0.5;
  const z3 = z + dz2 * dt * 0.5;
  const dx3 = sigma * (y3 - x3);
  const dy3 = x3 * (rho - z3) - y3;
  const dz3 = x3 * y3 - beta * z3;

  const x4 = x + dx3 * dt;
  const y4 = y + dy3 * dt;
  const z4 = z + dz3 * dt;
  const dx4 = sigma * (y4 - x4);
  const dy4 = x4 * (rho - z4) - y4;
  const dz4 = x4 * y4 - beta * z4;

  return {
    x: x + (dx1 + 2*dx2 + 2*dx3 + dx4) * (dt / 6),
    y: y + (dy1 + 2*dy2 + 2*dy3 + dy4) * (dt / 6),
    z: z + (dz1 + 2*dz2 + 2*dz3 + dz4) * (dt / 6)
  };
}
```

---

## 3. Integração com Remotion e Three.js

- Para sistemas com até 5.000 partículas: utilize **HTML5 Canvas 2D (`ctx.beginPath()`, `ctx.stroke()`)** com `globalCompositeOperation = 'lighter'`.
- Para sistemas de 10.000 a 500.000 partículas: utilize **Three.js `InstancedMesh`** ou **`BufferGeometry`** com shaders de vértices customizados (`gl_PointSize`, GPU computation de posições).
- Rotação suave da câmera com interpolação `interpolate(frame, [0, 300], [0, Math.PI * 2])` para revelar a tridimensionalidade intrínseca da geometria caótica.

