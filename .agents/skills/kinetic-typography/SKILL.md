---
name: kinetic-typography
description: Animações profissionais de tipografia cinética — entrada por char/word/line, máscaras reveal, 3D perspective, scale/depth, gradientes, sincronização com áudio e regras de legibilidade.
---

# Kinetic Typography — Tipografia Cinética Profissional

A tipografia cinética é a espinha dorsal do Motion Design moderno. Esta skill define técnicas, padrões e anti-padrões para criar animações de texto que impactam sem sacrificar legibilidade.

---

## 1. Componente Principal: KineticText

```tsx
import { KineticText } from '../components/typography/KineticText';

// Modos válidos:
type KineticTextMode = 
  | 'word'          // Palavras entram uma a uma
  | 'char'          // Caracteres entram um a um
  | 'line'          // Linhas entram uma a uma
  | 'fade-up'       // Bloco sobe com fade
  | 'elastic-punch' // Entrada com spring elástico (impacto)
  | 'glitch-reveal' // Reveal com glitch digital
```

### Configurações Recomendadas por Tipo de Conteúdo

| Tipo de texto | Mode | Delay sugerido | Easing |
|---|---|---|---|
| Título hero de impacto | `elastic-punch` | 0 | spring |
| Subtítulo elegante | `fade-up` | 4–6 frames | easeOutExpo |
| Lista de benefícios | `word` | 2–3 frames por palavra | easeOutCubic |
| Dados técnicos | `char` | 1–2 frames por char | easeOutQuart |
| Revelar informação gradual | `line` | 8–12 frames por linha | easeInOutCubic |
| Efeito cyber/glitch | `glitch-reveal` | 0 | linear |

---

## 2. Tamanhos Mínimos por Formato

### Composições 9:16 (1080×1920 — Reels, Shorts)
```css
/* Nível 1 — Hero/Título */
font-size: 7rem;        /* 112px — nunca abaixo de 4.5rem */
font-weight: 900;
letter-spacing: -0.03em;
line-height: 0.95;

/* Nível 2 — Tagline/Subtítulo */
font-size: 2.8rem;      /* mínimo 2.4rem */
font-weight: 700;
letter-spacing: 0.08em;
text-transform: uppercase;

/* Nível 3 — Label/Apoio */
font-size: 1.6rem;      /* mínimo 1.4rem */
font-weight: 500;
letter-spacing: 0.04em;

/* Nível 4 — Contadores/Dados */
font-size: 6.5rem;      /* mínimo 5rem */
font-weight: 800;
font-variant-numeric: tabular-nums;
```

### Composições 16:9 (1920×1080 — YouTube, TV)
```css
/* Nível 1 */
font-size: 5rem;        /* mínimo 3.5rem */
/* Nível 2 */
font-size: 2.2rem;      /* mínimo 1.8rem */
/* Nível 3 */
font-size: 1.4rem;      /* mínimo 1.1rem */
```

---

## 3. Técnicas Avançadas

### 3.1 Mask Reveal (Revela texto por máscara deslizante)
```tsx
// Texto revela de baixo para cima com overflow:hidden
const clipProgress = interpolate(frame, [start, start + 20], [0, 1], {
  extrapolateRight: 'clamp',
});

<div style={{ overflow: 'hidden', height: `${fontSize}px` }}>
  <div style={{
    transform: `translateY(${(1 - clipProgress) * 100}%)`,
    opacity: clipProgress,
  }}>
    {text}
  </div>
</div>
```

### 3.2 Gradiente Animado no Texto
```tsx
// Texto com shimmer sweep animado
const shimmerX = interpolate(frame, [0, 60], [-200, 200]);

<span style={{
  background: `linear-gradient(90deg, 
    #fff 0%, #fff ${shimmerX - 50}px, 
    #a0f0ff ${shimmerX}px, 
    #fff ${shimmerX + 50}px, #fff 100%)`,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
}}>
  {text}
</span>
```

### 3.3 Perspectiva 3D no Texto
```tsx
// Título entrando com rotação 3D (perspectiva cinematográfica)
const rotateX = interpolate(frame, [0, 20], [45, 0], { extrapolateRight: 'clamp' });
const translateZ = interpolate(frame, [0, 20], [-200, 0], { extrapolateRight: 'clamp' });

<div style={{
  perspective: '800px',
  perspectiveOrigin: '50% 50%',
}}>
  <div style={{
    transform: `rotateX(${rotateX}deg) translateZ(${translateZ}px)`,
    transformOrigin: '50% 100%',
  }}>
    {text}
  </div>
</div>
```

### 3.4 Stagger por Palavra com spring()
```tsx
import { spring } from 'remotion';

const words = text.split(' ');

{words.map((word, i) => {
  const wordProgress = spring({
    frame: frame - i * 4, // stagger de 4 frames por palavra
    fps,
    config: { damping: 12, stiffness: 200, mass: 0.6 },
  });
  return (
    <span key={i} style={{
      display: 'inline-block',
      transform: `translateY(${(1 - wordProgress) * 40}px)`,
      opacity: wordProgress,
    }}>
      {word}&nbsp;
    </span>
  );
})}
```

---

## 4. Padrão Editorial (Serif + Sans Geométrica)

```tsx
// Título geométrico bold
<div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 900, fontSize: '6.5rem' }}>
  TEXTO IMPACTANTE
</div>

// Subtítulo serif italic (contraste elegante)
<div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontStyle: 'italic', fontSize: '2.8rem', fontWeight: 400 }}>
  o complemento elegante que transforma
</div>
```

---

## 5. Sincronização com Áudio

- **Palavras-chave** devem coincidir com batidas fortes (downbeat)
- **Stagger lento** (6–10 frames) para textos calmos/corporativos
- **Stagger rápido** (1–3 frames) para sequências de impacto/aceleração
- Calcule o BPM do áudio e use `framesPerBeat = (fps * 60) / bpm` como unidade de ritmo

---

## 6. Checklist de Qualidade

- [ ] Nenhum texto abaixo dos tamanhos mínimos por formato
- [ ] Contraste texto/fundo >= 4.5:1
- [ ] Nenhum emoji — apenas Lucide SVG ou texto puro
- [ ] Easing suave (nunca linear) em todas as animações de texto
- [ ] Stagger consistente entre textos do mesmo tipo em cenas diferentes
- [ ] Texto legível no primeiro e no último frame da cena

