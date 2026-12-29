---
name: argon-fourier-epicycles-morphing
description: Animação e desenho contínuo por epiciclos de Fourier e deformação harmônica (traçado de silhuetas complexas, retratos, logotipos e pelicanos via círculos rotativos acoplados) a 60 FPS determinístico no padrão Gemini 4 Argon.
---

# Skill: Argon Fourier Epicycles Morphing

Inspirada no repertório viral do Gemini 4 Argon demonstrado por @fofrAI (*"Pelican riding a bike using Fourier epicycles"*, *"Einstein portrait drawing"*, *"Mona Lisa drawn with epicycles"*), esta skill governa a **decomposição matemática de qualquer curva ou contorno vetorial em coeficientes de Fourier discretos (DFT) e sua renderização através de uma cadeia mecânica de epiciclos rotativos**.

---

## 1. Fundamentos Matemáticos da Transformada Discreta de Fourier 2D

Qualquer curva fechada no plano complexo $z(t) = x(t) + i y(t)$ pode ser decomposta em uma soma de vetores rotativos:

$$z(t) = \sum_{k=-N}^{N} C_k e^{i 2\pi k t}$$

Onde cada coeficiente complexo $C_k$ fornece:
- **Raio do epiciclo**: $R_k = |C_k|$
- **Fase inicial de rotação**: $\phi_k = \text{arg}(C_k)$
- **Velocidade angular**: $\omega_k = 2\pi k$ radianos por ciclo completo.

---

## 2. Padrão de Cálculo da DFT (Discrete Fourier Transform)

```typescript
export interface Epicycle {
  radius: number;
  freq: number;
  phase: number;
}

export function computeDFT(points: {x: number, y: number}[]): Epicycle[] {
  const N = points.length;
  const epicycles: Epicycle[] = [];

  for (let k = 0; k < N; k++) {
    let re = 0;
    let im = 0;

    for (let n = 0; n < N; n++) {
      const phi = (2 * Math.PI * k * n) / N;
      re += points[n].x * Math.cos(phi) + points[n].y * Math.sin(phi);
      im += -points[n].x * Math.sin(phi) + points[n].y * Math.cos(phi);
    }

    re = re / N;
    im = im / N;

    const freq = k;
    const radius = Math.sqrt(re * re + im * im);
    const phase = Math.atan2(im, re);

    epicycles.push({ radius, freq, phase });
  }

  // Ordenar epiciclos do maior raio para o menor (efeito visual mais estético)
  return epicycles.sort((a, b) => b.radius - a.radius);
}
```

---

## 3. Renderização Mecânica dos Círculos e Rastro

No loop de renderização do Remotion ou Canvas a 60 FPS:
- Cada epiciclo desenha uma circunferência sutil translúcida (`rgba(255, 255, 255, 0.15)`).
- Um raio une o centro da circunferência ao ponto de fixação do próximo círculo.
- O último círculo possui a "ponta da caneta" (um ponto luminoso ou partícula incandescente) que deposita o rastro da curva final.
- O tempo normalizado varia de $0$ a $1$ ao longo do ciclo desejado:
  $$t_{\text{norm}} = \left(\frac{\text{frame}}{\text{cycleDurationFrames}}\right) \pmod 1$$

---

## 4. Casos de Uso Clássicos

1. **Aberturas de Logotipos e Assinaturas de Marca**: O logotipo da empresa é gerado a partir de uma constelação harmônica de engrenagens celestiais.
2. **Retratos Históricos e Fórmulas Físicas**: Desenho da silhueta de Einstein, equações quânticas ou monumentos arquitetônicos.
3. **Morphing Topológico**: Transição suave entre duas formas ao interpolar os vetores de coeficientes $C_k^{(A)} \to C_k^{(B)}$.

