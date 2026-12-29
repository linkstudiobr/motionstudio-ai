---
name: argon-code-paintings-art
description: Criação de pinturas e arte pictórica procedural gerada 100% por código (estilo 534 Code Paintings de Surya @kickingkeys, óleo sobre tela, botânica, aquarela e luz atmosférica em Canvas e SVG) a 60 FPS determinístico.
---

# Skill: Argon Code Paintings Art

Inspirada no célebre projeto **"534 Code Paintings"** por Surya (@kickingkeys) gerado no Gemini 4 Argon, esta skill governa a **criação de obras de arte pictóricas vivas e dinâmicas geradas inteiramente em código JavaScript, Canvas 2D e SVG**.

A técnica permite que flores desabrochem, vilarejos à beira-mar se iluminem com lanternas tremeluzentes e paisagens urbanas adquiram a densidade de uma pintura a óleo em movimento.

---

## 1. Princípios da "Pintura em Código"

1. **Pinceladas Direcionais Paramétricas**:
   - As formas não são polígonos estáticos com preenchimento uniforme. Cada elemento é construído a partir de dezenas a centenas de pinceladas curvas sobrepostas.
   - Cada pincelada possui:
     - Curvatura Bézier cúbica ou quadrática.
     - Gradiente de opacidade ao longo do traço (`stroke-dashoffset` animado para simular o ato da pintura ao vivo).
     - Variação tonal sutil (ex: na folha de uma planta, o verde transita do verde-oliva profundo para o amarelo-ouro iluminado).
2. **Camadas de Profundidade Pictórica (Underpainting ao Verniz Final)**:
   - **Camada 1 (Imprimatura / Fundo Atmosférico)**: Lavagem de cor suave com gradiente radial e vinheta.
   - **Camada 2 (Massas de Sombra e Silhuetas)**: Formas amplas bloqueando o espaço composicional.
   - **Camada 3 (Detalhes Texturais & Pinceladas Finas)**: Pétalas, estames, folhas, telhas, ondas do mar ou reflexos de vidro.
   - **Camada 4 (Luz Especular / Impasto Highlights)**: Pinceladas brancas ou douradas puras de alto brilho no topo.
3. **Animação Orgânica da Têmpera e Luz**:
   - Variações sutis de iluminação baseadas em funções senoidais de frequências inarmônicas para criar o tremor natural de luz de velas ou raios de sol filtrados pelo vento.

---

## 2. Padrão de Pincelada Orgânica em Canvas 2D

```typescript
export interface BrushStroke {
  startX: number;
  startY: number;
  cp1X: number;
  cp1Y: number;
  cp2X: number;
  cp2Y: number;
  endX: number;
  endY: number;
  width: number;
  color: string;
  growStartFrame: number;
  durationFrames: number;
}

export function renderAnimatedStroke(
  ctx: CanvasRenderingContext2D,
  stroke: BrushStroke,
  frame: number
) {
  if (frame < stroke.growStartFrame) return;
  
  const progress = Math.min(1, Math.max(0, (frame - stroke.growStartFrame) / stroke.durationFrames));
  // Curva de crescimento com amortecimento suave
  const easeProgress = 1 - Math.pow(1 - progress, 3);
  
  ctx.save();
  ctx.strokeStyle = stroke.color;
  ctx.lineWidth = stroke.width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  
  // Calcular ponto intermediário na curva de Bézier
  const t = easeProgress;
  const invT = 1 - t;
  
  const currentEndX = Math.pow(invT, 3) * stroke.startX +
    3 * Math.pow(invT, 2) * t * stroke.cp1X +
    3 * invT * Math.pow(t, 2) * stroke.cp2X +
    Math.pow(t, 3) * stroke.endX;
    
  const currentEndY = Math.pow(invT, 3) * stroke.startY +
    3 * Math.pow(invT, 2) * t * stroke.cp1Y +
    3 * invT * Math.pow(t, 2) * stroke.cp2Y +
    Math.pow(t, 3) * stroke.endY;

  ctx.beginPath();
  ctx.moveTo(stroke.startX, stroke.startY);
  ctx.quadraticCurveTo(
    stroke.cp1X * t + stroke.startX * (1 - t),
    stroke.cp1Y * t + stroke.startY * (1 - t),
    currentEndX,
    currentEndY
  );
  ctx.stroke();
  ctx.restore();
}
```

---

## 3. Temas Clássicos do Argon Code Painting

- **Jardins Botânicos e Flores Exóticas**: Orquídeas, lótus d'água, dentes-de-leão e ciprestes balançando ao vento.
- **Pinturas de Vilarejos e Costas Marítimas**: Vilas costeiras mediterrâneas iluminadas ao entardecer, barcos a vela flutuando em água reflexiva.
- **Ilustrações de Luz e Papel Cortado**: Camadas de silhuetas de papel branco iluminadas por lâmpadas internas mornas com profundidade tridimensional em paralaxe.

