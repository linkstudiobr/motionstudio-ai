---
name: fable-interactive-games
description: Recreação de jogos arcade retrô (Dig Dug, platformers), simulações de física em tempo real (fluidos, lava lamps) e ilusões de ótica programáticas em Canvas 2D/3D e JavaScript puro para renderização em vídeo determinístico a 60 FPS.
---

# Skill: Fable Interactive Games & Simulators

Inspirada nas produções interativas do repertório Fable 5.5 (*"Dig Dug, rebuilt in one HTML file"*, *"A playable 15-second animation in pure JS"*, *"A lava lamp test"*, *"Ten visual illusions"*, *"Marvel and DC heroes in pure JS"*), esta skill habilita o estúdio a **gerar jogos completos, simulações de física de fluidos e ilusões de ótica em Canvas puro**, gravando a execução de forma 100% determinística a 60 FPS.

---

## 1. Princípios do Motor de Jogos & Simulação para Vídeo

1. **Loop Determinístico (Delta-Time Fixo)**:
   - Em vídeo pré-renderizado, nunca utilize `performance.now()` ou `Date.now()`.
   - O estado do jogo deve evoluir com passo de integração fixo:
     $$x_{f+1} = x_f + v_f \cdot \Delta t$$
     $$v_{f+1} = (v_f + a \cdot \Delta t) \cdot \mu_{\text{atrito}}$$
     onde $\Delta t = \frac{1}{60}$.
   - Toda entrada de controle ("player input") é roteada através de um script de inputs pré-agendado por frame (`ScriptedController`), garantindo que a jogabilidade gravada seja perfeita, virtuosa e sem erros.

2. **Renderização em Canvas 2D Otimizada**:
   - `CanvasRenderingContext2D` desenhado a cada frame com limpeza total ou persistência de trilha com opacidade (`ctx.fillStyle = 'rgba(10, 11, 16, 0.15)'` para rastro de luz).
   - Pixel art preservada através de `ctx.imageSmoothingEnabled = false` para estética retrô de fliperama 8-bit/16-bit.

3. **Efeitos de Partículas & Metaballs (Lava Lamp)**:
   - Simulação de fluidos viscosos através de metaballs (campos de potencial isotrópico):
     $$I(x, y) = \sum_{i=1}^N \frac{R_i^2}{(x - x_i)^2 + (y - y_i)^2}$$
   - Renderização com thresholding (`ctx.filter` com blur + contrast) ou marching squares para criar bolhas orgânicas que se fundem e se separam com tensão superficial realista.

---

## 2. Tipos de Projetos Suportados

### A. Recreação de Arcade Clássico (ex: Dig Dug 1:1)
- Grid de terra subterrânea dividida em camadas de cor estratificadas (laranja, marrom, amarelo, vermelho).
- Personagem cavando túneis em tempo real (atualização de matriz booleana de colisões).
- Inimigos com inteligência artificial determinística (Pookas e Fygars perseguindo pelo caminho mais curto via BFS/A*).
- Bomba de ar inflando monstros até estourarem com animação de sprites vetoriais.
- Placar clássico no topo (`HIGH SCORE`, `1UP`) piscando e som 8-bit sintetizado via Web Audio chiptune.

### B. Ilusões de Ótica e Psicofísica Visual
- **Moiré Patterns**: Sobreposição de grelhas concêntricas girando em velocidades contra-rotativas gerando ondas de choque perceptivas.
- **Efeito Shepard-Risset Visual**: Escada de Penrose ou túnel infinito que parece estar sempre caindo ou subindo sem sair do lugar.
- **Cores Ilusórias de Benham**: Disco preto e branco girando em frequência estroboscópica ($5\text{Hz} - 15\text{Hz}$) que ativa a percepção cerebral de cores inexistentes na tela.

### C. Simulação de Tecido e Cordas (Verlet Integration)
- Malha de partículas interconectadas por restrições de distância fixa (distance constraints):
  $$\Delta \vec{x} = \frac{|\vec{p}_1 - \vec{p}_2| - d_{\text{repouso}}}{2} \cdot \frac{\vec{p}_1 - \vec{p}_2}{|\vec{p}_1 - \vec{p}_2|}$$
- Tecidos ondulando com vento turbulento procedural gerado por ruído Perlin.

