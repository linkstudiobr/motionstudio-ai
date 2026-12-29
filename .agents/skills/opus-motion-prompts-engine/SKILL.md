---
name: opus-motion-prompts-engine
description: Motor de interpretação e expansão de prompts avançados do Claude Opus 5.5 (do catálogo de 703 vídeos virais). Converte briefs densos em animações completas com matemática física, GLSL shaders, arte estilizada em código e música procedural a 60 FPS determinístico.
---

# Skill: Opus Motion Prompts Engine

Inspirada no repertório viral do **Claude Opus 5.5** (mais de 703 criações catalogadas em `awesome-opus5-5-videos`), esta skill governa a **decupagem, expansão e implementação de prompts de alta sofisticação técnica e narrativa**.

O Claude Opus 5.5 é consagrado por sua capacidade de raciocínio profundo de código, executando física rigorosa, shaders GLSL elegantes, simulações matemáticas estelares e narrativas artísticas de longa duração sem atalhos ou alucinações.

---

## 1. As 4 Famílias de Prompts do Opus 5.5

1. **Simulações Matemáticas & Físicas (`opus-math-physics-simulations`)**:
   - Atratores estranhos (Lorenz, Aizawa, Thomas), mecânica de fluidos determinística, campos de vetores de fluxo, gravidade de N-corpos e sistemas colisionais.
2. **Arte com Shaders GLSL & Raymarching (`opus-glsl-shader-art`)**:
   - Shaders de fragmento renderizados em tempo real via Three.js ou Canvas WebGL, raymarching com SDFs, distorções de lente, aberração cromática e reflexos volumétricos.
3. **Animação Narrativa & Estética Ilustrada (`opus-narrative-stylized-animation`)**:
   - Cenas desenhadas à mão (crayon, grafite, aquarela em código), animações com traço orgânico oscilante (*wobbly outlines*), texturas de grão de papel e partituras musicais originais.
4. **Trailers de Produtos & UI Morphing Dinâmico**:
   - Transições de estados de interface (botão para loader, toggle para modal, card para dashboard 3D), cinética tipográfica e apresentação de produtos tecnológicos.

---

## 2. Acesso à Biblioteca de Prompts

O estúdio conta com o utilitário nativo de busca:
```bash
# Buscar por termo, autor ou tecnologia entre os 703 prompts do Opus:
node scripts/search-prompts.js "shader" --opus
node scripts/search-prompts.js "attractor" --opus
node scripts/search-prompts.js "crayon" --opus
```

Todos os prompts brutos estão disponíveis para consulta detalhada em:
`knowledge/prompts-library/opus-5-5/prompts/<slug>.md`

---

## 3. Matriz de Expansão Opus (Prompt-to-Code Pipeline)

Quando o usuário fornecer um prompt no estilo Opus 5.5 (ou solicitar um vídeo inspirado no Opus), aplique a seguinte fórmula de expansão:

```text
[BRIEF ORIGINAL]
       │
       ▼
1. Fundação Matemática (Fórmulas analíticas explícitas, sem Math.random)
       │
       ▼
2. Shader & Camada Visual (GLSL / Canvas 2D / Three.js / SVG geométrico)
       │
       ▼
3. Camada Tátil / Estilística (Ruído orgânico, granulação, paleta cinematográfica)
       │
       ▼
4. Sincronia Rítmica & Áudio Procedural (Trilha em Web Audio / batidas marcadas)
       │
       ▼
5. Renderização Determinística a 60 FPS (Remotion ou HyperFrames)
```

---

## 4. Diretrizes Técnicas Mandatórias

1. **60 FPS Determinístico Obrigatório**:
   - Todas as fórmulas de física e animação devem depender exclusivamente do parâmetro `frame` absoluto:
     $$t = \frac{\text{frame}}{60}$$
2. **Zero `Math.random()` em Tempo de Execução**:
   - Use geradores pseudo-aleatórios determinísticos baseados em seed (`createPRNG(seed)` ou hash functions) para garantir reprodutibilidade idêntica quadro a quadro.
3. **Composição em Camadas de Alta Profundidade**:
   - Fundo com atmosfera (glow, grid de coordenadas, partículas ambientais).
   - Elemento focal central de alta complexidade matemática.
   - Sobreposições de dados, legendas cinéticas ou UI overlays.

