---
name: fable-launch-films
description: Criação de trailers de lançamento de produtos, SaaS e marcas no padrão Fable 5.5. Foco em interfaces 3D flutuantes (isometric mockups), encaixe mecânico de dispositivos (snapping), estética dark mode editorial com bordas neon, digitação em terminal a alta velocidade e cortes rítmicos.
---

# Skill: Fable Launch Films & Product Ads

Inspirada nos trailers de lançamento e vídeos promocionais de maior repercussão no acervo Fable 5.5 (*"PostRush launch film"*, *"A 40-second brand launch ad"*, *"Paracortex Terminal update film"*, *"A Nintendo Switch SVG that snaps together"*, *"Clawdhouse update"*), esta skill governa a **direção de trailers comerciais de tecnologia e SaaS de nível Apple/Linear**.

---

## 1. Gramática Visual de Launch Films Fable 5.5

1. **Estética Dark-Mode Editorial & Cyber-Clean**:
   - Fundo em preto grafite profundo (`#0A0B10` ou `#050508`) com grids de coordenadas sutis (`opacity: 0.08`).
   - Cards com glassmorphism fosco (`backdrop-filter: blur(20px)`, fundo `rgba(255, 255, 255, 0.03)`).
   - Acentos de cor neon em gradientes energéticos: Violeta elétrico (`#8B5CF6`), Ciano espacial (`#06B6D4`), Verde matrix (`#10B981`) ou Âmbar dourado (`#F59E0B`).
   - Bordas de luz reativas que percorrem o perímetro dos cartões com `stroke-dasharray` animado.

2. **Snapping Mecânico de Hardware & Dispositivos**:
   - Dispositivos e módulos físicos (como controles se acoplando ao console, portas se fechando, notebooks abrindo em perspectiva 3D) executam movimento com física de impacto:
     - Aproximação acelerada com overshoot de mola: `stiffness = 320, damping = 22`.
     - Frame de impacto exato ($t_{\text{snap}}$) acompanhado de efeito sonoro metálico de clique ("click/snap") e micro-tremor de câmera ($2\text{px}$ decay em 4 frames).
     - Acendimento instantâneo da tela com emissão de luz volumétrica.

3. **Terminal de Código e Digitação Cinética**:
   - Terminais de desenvolvedor renderizando comandos de compilação ou deploy com efeito de digitação procedural ultra-rápida (2 a 3 caracteres por frame).
   - Linhas de sucesso com badges verdes brilhantes (`✓ DEPLOYED IN 140ms`, `✓ 100% PASS`).

4. **Movimentos de Câmera Angulados (Isometric & 3D Tilt)**:
   - A interface do software nunca fica parada como uma captura de tela plana 2D.
   - Aplica-se inclinação tridimensional contínua:
     ```css
     transform: perspective(1200px) rotateX(18deg) rotateY(-12deg) rotateZ(3deg) scale(1.05);
     ```
   - O zoom percorre os recursos principais, destacando dashboards de dados, gráficos analíticos e botões de ação.

---

## 2. Estrutura Temporal Típica de um Launch Film de 20 a 30 Segundos

```mermaid
timeline
    title Estrutura Rítmica de Launch Film (60 FPS)
    00:00 - 04:00 : O Gancho (Problema / O Vazio) : Câmera macro no escuro, pulso de luz, tipografia de pergunta
    04:00 - 10:00 : A Revelação (Hardware / Software) : Snap do dispositivo ou expansão isométrica do card 3D
    10:00 - 18:00 : Demonstração Rápida de Recursos : 3 batidas rápidas em corte rítmico (Terminal, Gráficos, Velocidade)
    18:00 - 24:00 : O Ecossistema em Harmonia : Zoom out épico mostrando toda a plataforma interconectada
    24:00 - 30:00 : CTA & Logotipo Glorioso : Letreiro neon pulsando com áudio drop final e URL da marca
```

---

## 3. Componentes-Chave Reutilizáveis

1. **`IsometricMockupWindow`**: Janela de aplicativo com botões de controle de janela (macOS dots), borda iluminada por feixe de luz que gira 360°, e sombra de oclusão de profundidade.
2. **`FeaturePillBadge`**: Tags e pílulas flutuantes que acompanham métricas de alta performance (`60 FPS`, `0ms Latency`, `AI-Powered`).
3. **`DynamicNeonGrid`**: Grid de chão infinito em perspectiva com linhas convergentes ao ponto de fuga.
4. **`KineticPunchTitle`**: Texto que surge com desfoque de movimento direcional, escala decrescente (`1.4 -> 1.0`) e espalhamento de letras.

