---
name: opus-narrative-stylized-animation
description: Animação estilizada e narrativa em código puro (estética hand-drawn, giz de cera/crayon, paper tooth texture, contornos oscilantes orgânicos) com coerência dramática e partitura original em Web Audio a 60 FPS.
---

# Skill: Opus Narrative Stylized Animation

Inspirada no clássico do Claude Opus 5.5 *"Animated piano performance in a hand-drawn crayon style with a small black cat playing an upright piano"* (e animações com estética de livro infantil e traço orgânico), esta skill governa a **criação de vídeos com estética analógica calorosa gerada 100% programaticamente**.

---

## 1. Princípios da Estética "Hand-Drawn" em Código Puro

Para eliminar a sensação "fria e matemática" de vetores rígidos, aplicamos quatro camadas visuais:

1. **Contorno Oscilante Orgânico (Wobbly Lines)**:
   - Em vez de linhas perfeitas de Bézier retilíneas, cada traço é perturbado por ruído Perlin de baixa frequência e alta persistência:
     $$x_{\text{wobble}}(s) = x(s) + A \cdot \sin(2\pi f s + \phi(\text{frame}))$$
   - A oscilação é sincronizada a cada 3 a 5 frames para simular a taxa clássica de animação tradicional ("on twos" ou "on threes").
2. **Textura Crayon / Giz de Cera Granulada**:
   - As superfícies recebem um mapa de ruído de alta densidade no Canvas ou shader com gradiente de pressão:
   - Traços com espessura variável sensível à velocidade aparente do movimento.
3. **Textura de Grão de Papel (Paper Tooth / Texture)**:
   - Um filtro SVG ou camada de Canvas com `feTurbulence` e `feColorMatrix` ou ruído procedural gerando micro-fibras de papel artesanal.
4. **Iluminação Quente e Atmosfera Volumétrica**:
   - Paletas em tons âmbar, azul noite, sépia e ocres suaves com vinheta óptica suave nas bordas.

---

## 2. Padrão de Traço Oscilante em Canvas 2D

```typescript
export function drawOrganicLine(
  ctx: CanvasRenderingContext2D,
  points: {x: number, y: number}[],
  frame: number,
  wobbleAmount = 2.5
) {
  if (points.length < 2) return;
  // A cada 4 frames o traço muda ligeiramente de pose para dar o charme do traço à mão
  const seedFrame = Math.floor(frame / 4);
  
  ctx.beginPath();
  points.forEach((pt, i) => {
    // Offset pseudo-aleatório baseado no índice e no seedFrame
    const phase = i * 1.7 + seedFrame * 0.9;
    const ox = Math.sin(phase) * wobbleAmount;
    const oy = Math.cos(phase * 1.3) * wobbleAmount;
    
    if (i === 0) {
      ctx.moveTo(pt.x + ox, pt.y + oy);
    } else {
      const prev = points[i - 1];
      const cx = (prev.x + pt.x) / 2 + ox;
      const cy = (prev.y + pt.y) / 2 + oy;
      ctx.quadraticCurveTo(prev.x + ox, prev.y + oy, cx, cy);
    }
  });
  ctx.stroke();
}
```

---

## 3. Coerência Narrativa de Longa Duração

Ao criar vídeos narrativos no estilo Opus 5.5:
- **Estrutura Dramática em 3 Atos**:
  - **Ato 1 (0% a 25%)**: Estabelecimento do ambiente e atmosfera íntima.
  - **Ato 2 (25% a 75%)**: Desenvolvimento da ação (ex: início do recital de piano, progressão rítmica, crescendo emocional).
  - **Ato 3 (75% a 100%)**: Resolução poética e transição para o quadro final com silhueta e fade elegante.
- **Acoplamento com Trilha Sonora Original**:
  - A música (composta proceduralmente em Web Audio ou gerada via `voicestudio-voiceover-engine` / sintetizador sonoro) orienta os movimentos dos personagens e das câmeras.

