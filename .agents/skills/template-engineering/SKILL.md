---
name: template-engineering
description: Estrutura profissional de templates reutilizáveis — props tipadas com TypeScript, JSDoc, valores padrão, exemplo de uso, critérios de qualidade e processo de publicação na biblioteca de componentes.
---

# Template Engineering — Engenharia de Templates Reutilizáveis

Templates bem estruturados são o coração do MotionStudio AI. Um template bem feito economiza horas em projetos futuros.

---

## 1. Estrutura de um Template Profissional

Todo componente reutilizável deve seguir esta estrutura:

```tsx
/**
 * @component NomeDoTemplate
 * @description Descrição clara e objetiva do que este componente faz.
 * Quando usar: para que tipo de cena ou vídeo este template é indicado.
 * 
 * @example
 * ```tsx
 * <NomeDoTemplate
 *   title="Título Principal"
 *   accent="#00f0ff"
 *   startFrame={0}
 * />
 * ```
 */

import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { Shield } from 'lucide-react'; // NUNCA emojis

// 1. Interface TypeScript com JSDoc em cada prop
interface NomeDoTemplateProps {
  /** Texto principal exibido em destaque. Máx. 40 caracteres. */
  title: string;
  
  /** Texto de apoio ou subtítulo. Opcional. */
  subtitle?: string;
  
  /** Cor de destaque (hex). Padrão: '#00f0ff' */
  accent?: string;
  
  /** Frame em que a animação de entrada começa. Padrão: 0 */
  startFrame?: number;
  
  /** Duração da animação de entrada em frames. Padrão: 30 */
  enterDuration?: number;
}

// 2. Valores padrão explícitos
const DEFAULT_ACCENT = '#00f0ff';
const DEFAULT_START_FRAME = 0;
const DEFAULT_ENTER_DURATION = 30;

export const NomeDoTemplate: React.FC<NomeDoTemplateProps> = ({
  title,
  subtitle,
  accent = DEFAULT_ACCENT,
  startFrame = DEFAULT_START_FRAME,
  enterDuration = DEFAULT_ENTER_DURATION,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3. Animações determinísticas
  const entryProgress = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.7 },
  });

  const titleY = interpolate(entryProgress, [0, 1], [60, 0]);
  const opacity = Math.min(entryProgress, 1);

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '48px',
    }}>
      {/* Ícone SVG — nunca emoji */}
      <div style={{
        transform: `scale(${entryProgress})`,
        opacity,
        marginBottom: '32px',
      }}>
        <Shield size={64} color={accent} strokeWidth={1.5} />
      </div>

      {/* Título principal */}
      <h1 style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: '7rem',
        fontWeight: 900,
        color: '#ffffff',
        textAlign: 'center',
        lineHeight: 0.95,
        letterSpacing: '-0.03em',
        transform: `translateY(${titleY}px)`,
        opacity,
        margin: 0,
      }}>
        {title}
      </h1>

      {/* Subtítulo (opcional) */}
      {subtitle && (
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '2.4rem',
          fontWeight: 500,
          color: accent,
          textAlign: 'center',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          transform: `translateY(${titleY * 0.7}px)`,
          opacity: Math.max(0, opacity - 0.1),
          marginTop: '24px',
        }}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
```

---

## 2. Localização dos Templates

```
src/
├── components/          # Componentes reutilizáveis genéricos
│   ├── ui/              # Cards, pills, windows, notifications
│   ├── typography/      # KineticText, AnimatedCounter, GlitchText
│   ├── transitions/     # GeometricWipe, CinematicFlash
│   ├── backgrounds/     # DynamicGrid, ParticleField2D
│   ├── infographics/    # NetworkTopology, SecurityShield
│   ├── three/           # TechCore3D, ThreeView
│   └── logos/           # LogoReveal
│
├── scenes/              # Cenas compostas (usam múltiplos componentes)
│   └── NomeDaCena.tsx
│
├── templates/           # Templates completos de composição (blueprints)
│   └── TemplateVertical9x16.tsx
│
└── compositions/        # Composições finais registradas no Root.tsx
    └── NomeDoVideo.tsx
```

---

## 3. Processo de Criação de Novo Template

**1. Verificar se já existe algo similar:**
```powershell
Get-ChildItem -Recurse "src/components" | Where-Object { $_.Name -like "*.tsx" }
```

**2. Criar o arquivo com naming convention:**
- Componentes: PascalCase (`TechHeroCard.tsx`)
- Cenas: PascalCase + sufixo Scene (`IntroScene.tsx`)
- Composições: PascalCase + sufixo Reel/Video (`ProductLaunchReel.tsx`)

**3. Implementar seguindo o padrão da seção 1**

**4. Renderizar test:**
```tsx
// Em Root.tsx, registrar temporariamente:
<Composition
  id="TemplateTest"
  component={NomeDoTemplate}
  durationInFrames={120}  // 2s para teste rápido
  fps={60}
  width={1080}
  height={1920}
  defaultProps={{ title: "Teste", accent: "#00f0ff" }}
/>
```

**5. Render de validação:**
```powershell
node scripts/render-video.js TemplateTest template_test.mp4
```

**6. Documentar no índice de componentes** (atualizar AGENTS.md, seção 4)

---

## 4. Critérios de Qualidade para Templates

Um template só entra na biblioteca quando passa **todos** os critérios:

- [ ] Interface TypeScript completa com JSDoc em cada prop
- [ ] Valores padrão explícitos para todas as props opcionais
- [ ] Exemplo de uso no JSDoc
- [ ] Zero emojis — apenas Lucide SVG ou SVG inline
- [ ] Tipografia mínima: 4.5rem para títulos em 9:16
- [ ] `npm run typecheck` passa sem erros
- [ ] Render de teste bem-sucedido (arquivo MP4 válido)
- [ ] Cleanup de recursos (Three.js: dispose; GSAP: tl.kill())
- [ ] Funciona em composições 9:16, 16:9 e 1:1 (ou documenta limitações)

---

## 5. Templates Disponíveis Atualmente

| Template | Arquivo | Formato ideal | Descrição |
|---|---|---|---|
| `SaaSWindow` | `ui/SaaSWindow.tsx` | 9:16 / 16:9 | Dashboard macOS com stats e gráfico |
| `TallyMetricCard` | `ui/TallyMetricCard.tsx` | 9:16 | Card fintech com valor e sparkline |
| `CascadingCards` | `ui/CascadingCards.tsx` | 9:16 | 4 cards em cascata com spring |
| `MacNotificationBubble` | `ui/MacNotificationBubble.tsx` | 9:16 | Pill de notificação macOS |
| `EditorialHeroTypography` | `ui/EditorialHeroTypography.tsx` | 9:16 | Bloco editorial serif+sans |
| `PromptTerminalCTA` | `ui/PromptTerminalCTA.tsx` | 9:16 | Terminal typewriter + CTA |
| `NetworkTopology` | `infographics/NetworkTopology.tsx` | 9:16 / 16:9 | Diagrama de rede com Lucide |
| `SecurityShield` | `infographics/SecurityShield.tsx` | 9:16 | Shield com 3 pilares de segurança |
| `TechCore3D` | `three/TechCore3D.tsx` | Qualquer | Core 3D giratório com Three.js |
| `KineticText` | `typography/KineticText.tsx` | Qualquer | Tipografia cinética multi-modo |
| `AnimatedCounter` | `typography/AnimatedCounter.tsx` | Qualquer | Contador numérico animado |
| `GeometricWipe` | `transitions/GeometricWipe.tsx` | Qualquer | Wipe geométrico entre cenas |
| `DynamicGrid` | `backgrounds/DynamicGrid.tsx` | Qualquer | Grid animado em perspectiva |

