---
name: animated-icons-graphics
description: Ícones SVG profissionais com Lucide, animações strokeDashoffset, D3 para visualização de dados, contadores animados, gráficos de área/barra, e padrões de consistência visual.
---

# Animated Icons & Graphics — Ícones e Infográficos Animados

Esta skill define o padrão de uso de ícones SVG, animações de paths, gráficos de dados e elementos infográficos no MotionStudio AI.

---

## 1. Regra Fundamental: Zero Emojis

**NUNCA use emojis Unicode/OS em componentes de Motion Design.**

Use SEMPRE ícones SVG profissionais:

```tsx
// CORRETO — ícone SVG profissional
import { Shield, Wifi, Lock, Globe, Zap, AlertTriangle } from 'lucide-react';

<Shield size={54} strokeWidth={1.5} color="#00f0ff" />

// ERRADO — emoji poluí o design
<span>🛡️</span>
```

---

## 2. Lucide React — Guia de Uso

### Importação e Tamanhos Recomendados

```tsx
import { 
  Shield, Wifi, Lock, Globe, Zap, Database,
  Laptop, Cctv, AlertTriangle, CheckCircle2,
  MessageSquare, Bot, Send, Moon, Sparkles,
  MessageCircle, BarChart2, TrendingUp, Users
} from 'lucide-react';

// Tamanhos recomendados por contexto
// Card/badge: 20–28px
// Feature icon: 36–48px
// Hero icon: 54–80px
// Background decorator: 80–120px com opacity 0.1–0.2
```

### Animação de Ícones por Frame

```tsx
const iconScale = spring({
  frame: frame - delayFrames,
  fps,
  config: { damping: 10, stiffness: 180, mass: 0.8 },
});

<div style={{ transform: `scale(${iconScale})`, opacity: Math.min(iconScale, 1) }}>
  <Shield size={54} strokeWidth={1.5} color="#00f0ff" />
</div>
```

---

## 3. Animação strokeDashoffset (Draw-On Effect)

O `strokeDashoffset` cria o efeito de "linha sendo desenhada" — ideal para ícones, logos e diagramas de conexão.

```tsx
// SVG path com draw-on animado
const pathLength = 283; // comprimento total do path (meça com path.getTotalLength())
const drawProgress = interpolate(frame, [0, 45], [0, 1], { extrapolateRight: 'clamp' });

<svg width="100" height="100" viewBox="0 0 100 100">
  <path
    d="M 50 10 A 40 40 0 1 1 49.9 10" // exemplo: círculo
    fill="none"
    stroke="#00f0ff"
    strokeWidth="3"
    strokeLinecap="round"
    strokeDasharray={pathLength}
    strokeDashoffset={pathLength * (1 - drawProgress)}
  />
</svg>
```

### Connector Lines Animadas (Rede/Fluxo)

```tsx
// Linha de conexão entre nós (usando SVG line ou path)
const lineProgress = interpolate(frame, [start, start + 30], [0, 1], { extrapolateRight: 'clamp' });
const lineLength = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));

<svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'visible' }}>
  <line
    x1={x1} y1={y1} x2={x2} y2={y2}
    stroke="#00f0ff"
    strokeWidth="2"
    strokeDasharray={lineLength}
    strokeDashoffset={lineLength * (1 - lineProgress)}
    opacity={0.6}
  />
</svg>
```

---

## 4. AnimatedCounter — Contadores Profissionais

```tsx
import { AnimatedCounter } from '../components/typography/AnimatedCounter';

// Contador de 0 a 10.000 em 2 segundos
<AnimatedCounter
  from={0}
  to={10000}
  startFrame={60}
  durationFrames={120}
  prefix="+"
  suffix=" usuários"
  formatOptions={{ minimumFractionDigits: 0, maximumFractionDigits: 0 }}
  style={{ fontSize: '6rem', fontWeight: 900, fontVariantNumeric: 'tabular-nums' }}
/>

// Contador de porcentagem
<AnimatedCounter
  from={0}
  to={98.7}
  startFrame={0}
  durationFrames={90}
  suffix="%"
  formatOptions={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
/>
```

---

## 5. Gráficos de Dados Animados (inline SVG)

### Gráfico de Área com Animação de Reveal

```tsx
// Área simples com reveal por strokeDashoffset
const data = [20, 45, 30, 80, 60, 95, 75]; // valores normalizados
const width = 300;
const height = 100;

// Converter dados em pontos SVG
const points = data.map((val, i) => ({
  x: (i / (data.length - 1)) * width,
  y: height - (val / 100) * height,
}));

const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
const totalLength = 400; // aproximação; meça com getTotalLength() em dev

const drawProgress = interpolate(frame, [start, start + 60], [0, 1], { extrapolateRight: 'clamp' });

<svg width={width} height={height}>
  {/* Área preenchida */}
  <path
    d={`${pathD} L ${width} ${height} L 0 ${height} Z`}
    fill="rgba(0, 240, 255, 0.15)"
  />
  {/* Linha animada */}
  <path
    d={pathD}
    fill="none"
    stroke="#00f0ff"
    strokeWidth="2.5"
    strokeDasharray={totalLength}
    strokeDashoffset={totalLength * (1 - drawProgress)}
  />
</svg>
```

---

## 6. Consistência de Estilo Visual

**Nunca misture estilos de ícone na mesma composição:**

| Correto | Errado |
|---|---|
| Todos os ícones são Lucide (strokeWidth 1.5) | Parte Lucide, parte outro conjunto |
| Todos os ícones monocromáticos | Parte monocromático, parte colorido |
| Border-radius consistente nos containers | Container A: 12px, Container B: 4px |

---

## 7. Checklist de Qualidade

- [ ] Nenhum emoji Unicode — todos os ícones são Lucide SVG ou SVG inline
- [ ] `strokeWidth` consistente em todos os ícones da composição (1.5 ou 2.0)
- [ ] Contadores com `fontVariantNumeric: 'tabular-nums'` para evitar jitter
- [ ] Animações de ícones com `spring()` ou `interpolate()` — nunca lineares
- [ ] Gráficos de área com área preenchida + linha animada (não apenas linha)
- [ ] Connector lines com `strokeDashoffset` reveal

