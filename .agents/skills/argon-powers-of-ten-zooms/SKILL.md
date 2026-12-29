---
name: argon-powers-of-ten-zooms
description: Zooms contínuos de escala cósmica ("Powers of Ten" - do macrocosmos ao átomo/quarks) e speedruns temporais históricos sem cortes em câmera one-shot a 60 FPS determinístico no padrão Gemini 4 Argon.
---

# Skill: Argon Powers of Ten Zooms

Inspirada no clássico do Gemini 4 Argon *"Room to quark zoom"* e *"Five thousand years of Chinese history in 30 seconds"*, esta skill governa a **construção de sequências ininterruptas em câmera contínua (*one-shot camera*) que atravessam dezenas de ordens de magnitude espaciais ou milhares de anos temporais**.

---

## 1. Princípios de Zoom Contínuo de Escala Infinita (Infinite Scale Transitions)

Transições de escala linear ($s = at$) falham quando abrangem ordens de grandeza diferentes ($10^0\text{ m} \to 10^{-18}\text{ m}$). A única abordagem visualmente suave é a **escala logarítmica e acoplamento por níveis de detalhe (LOD)**:

1. **Curva de Escala Exponencial**:
   $$s(t) = s_0 \cdot b^{\,k(t)}$$
   Onde $k(t)$ cresce linearmente ou suavemente (smoothstep), fazendo com que cada segundo dobre ou decuplique a escala aparente.
2. **Crossfade Paramétrico entre Níveis de Detalhe (LOD Blending)**:
   - Cada camada espacial $L_i$ possui uma faixa visível de escala $[s_{\min}^{(i)}, s_{\max}^{(i)}]$:
     $$\alpha_i(s) = \text{clamp}\left(1 - \frac{|\log_{10}(s) - \mu_i|}{\sigma_i}, 0, 1\right)$$
   - À medida que o objeto $L_i$ cresce e ocupa a tela inteira, ele se desvanece suavemente enquanto a estrutura interna $L_{i+1}$ emerge do seu centro óptico.

---

## 2. A Hierarquia "Room to Quark" (40 Ordens de Magnitude)

1. **Nível 1 ($10^1\text{ m}$ - Macro Humano)**: O quarto aconchegante com mesa de madeira, computador e xícara de café.
2. **Nível 2 ($10^{-2}\text{ m}$ - Objeto Focal)**: A superfície da gota de café ou pele humana.
3. **Nível 3 ($10^{-5}\text{ m}$ - Nível Celular)**: Células eucarióticas, membranas lipídicas e organelas com iluminação microscópica.
4. **Nível 4 ($10^{-8}\text{ m}$ - Nível Macromolecular)**: A dupla hélice do DNA ou filamentos de proteínas em rotação volumétrica.
5. **Nível 5 ($10^{-10}\text{ m}$ - Nível Atômico)**: A nuvem de elétrons probabilística com brilho volumétrico azul neon.
6. **Nível 6 ($10^{-15}\text{ m}$ - Nível Nuclear)**: Prótons e nêutrons unidos pela força forte.
7. **Nível 7 ($10^{-18}\text{ m}$ - Nível Subatômico)**: Três quarks interconectados por tubos de fluxo de glúons coloridos.

---

## 3. Speedruns Temporais Históricos

Para narrativas que resumem eras em segundos ("5000 anos em 30 segundos"):
- **Linha do Tempo Central com Marcador de Anos em Alta Rotação**:
  Um contador numérico tipográfico dinâmico rodando a 60 FPS com aceleração controlada.
- **Morphing Vetorial de Monumentos e Eras**:
  - Era Antiga $\to$ Era Medieval $\to$ Revolução Industrial $\to$ Era Digital $\to$ Futuro Hipertecnológico.
- **Profundidade de Paralaxe Temporal**:
  O fundo desliza com gravuras, tapeçarias e arquitetura da época correspondente enquanto os personagens históricos cruzam a tela em passadas sincronizadas com o tempo que avança.

---

## 4. Implementação em Remotion

```typescript
export function useContinuousScale(frame: number, startScale = 1, zoomSpeed = 0.05) {
  // Cada 60 frames (1s) multiplica por um fator exponencial
  const currentScale = startScale * Math.exp(frame * zoomSpeed);
  return currentScale;
}
```

- Aplique `transform: scale(...)` no contêiner com `transform-origin` cravado exatamente no ponto de ancoragem do próximo nível para evitar deslocamentos indesejados (*drift*).

