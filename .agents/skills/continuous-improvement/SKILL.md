---
name: continuous-improvement
description: Sistema de evolução contínua do MotionStudio AI — registro de componentes reutilizados, novas técnicas aprendidas, problemas e soluções, decisões visuais aprovadas e oportunidades de melhoria por projeto.
---

# Continuous Improvement — Evolução Contínua do Estúdio

O MotionStudio AI deve ficar mais poderoso a cada projeto. Esta skill define como registrar, aprender e evoluir o sistema após cada vídeo produzido.

---

## 1. Quando Registrar

Registre após **cada vídeo concluído e aprovado**. O registro é rápido (5–10 minutos) e economiza horas nos próximos projetos.

---

## 2. Template de Registro por Projeto

```markdown
## Projeto: [Nome do Vídeo] — [Data]

### Resumo
- Composição: `NomeDaComposicao`
- Formato: 9:16 / 16:9 / 1:1
- Duração: __s
- FPS: 60
- Arquivo: `renders/nome.mp4`

### Componentes Reutilizados
- `KineticText` (mode: elastic-punch) — funcionou perfeitamente para hook
- `SaaSWindow` — necessário ajustar largura para 9:16
- `DynamicGrid` — padrão padrão, sem mudanças

### Componentes Criados (novos)
- `NomeDoNovoComponente` — descrição, por que foi necessário criar

### Técnicas Novas Aprendidas
1. Mask reveal com `clip-path` é mais suave que `overflow:hidden + translateY`
2. Usar `perspective: '800px'` no container pai melhora 3D CSS

### Problemas Encontrados e Soluções
| Problema | Causa | Solução |
|---|---|---|
| Texto cortado em 9:16 | padding muito grande | Reduzir padding de 64px para 40px |
| Ícone piscando no render | Math.random() sem seed | Usar createPRNG(42) |

### Decisões de Arte Aprovadas pelo Usuário
- Paleta: cyberTech funciona bem para segurança de rede
- Timing: 3s por cena é rápido o suficiente para Reels
- Tipografia: Plus Jakarta Sans 7rem é o mínimo ideal para títulos 9:16

### Oportunidades de Melhoria Identificadas
- [ ] Criar template de "card de estatística" reutilizável
- [ ] Melhorar NetworkTopology para suportar animação de fluxo de dados
- [ ] Testar Theatre.js para animações de câmera mais complexas

### Métricas Finais
- Tempo de desenvolvimento: __h
- Tempo de renderização: __min
- Iterações de correção: __
- Aprovado na primeira visualização: Sim / Não
```

---

## 3. Histórico de Projetos e Aprendizados

### Projeto: TallyStudioReel — 2026-10-28
- **Primeiro vídeo a 60 FPS** no projeto — validado com ffprobe ✓
- **Aprendizado:** `@remotion/motion-blur` exports: `CameraMotionBlur`, `HtmlInCanvasMotionBlur`, `Trail`
- **Aprendizado:** KineticText modes válidos NÃO incluem `"fade-scale"` — usar `"fade-up"`
- **Aprendizado:** RadialBackdrop variants válidas: `"blue" | "orange" | "emerald" | "cyber"` (NÃO `"cyan"`)
- **Aprendizado:** CreditCard3D usa `bankName` e `cardholderName` (NÃO `brandName`/`cardholder`)
- **Decisão aprovada:** Zero emojis — usar Lucide SVG em todos os componentes

### Projeto: SchoolSecurityReel — 2026-10-28
- **Componentes criados:** NetworkTopology, SecurityShield (reescritos com Lucide)
- **Aprendizado:** Fontes mínimas para 9:16: 4.5rem títulos, 1.4rem labels
- **Aprendizado:** FFmpeg 9.0.2+: usar `-fps_mode vfr` (não `-vsync vfr` depreciado)
- **Decisão aprovada:** Componentes de rede com Lucide Wifi, Laptop, Database, Cctv

---

## 4. Biblioteca de Técnicas Aprovadas

Esta seção cresce com cada projeto:

### Claymorphism CSS (aprovado V5)
```css
background: radial-gradient(circle at 30% 30%, #color-light, #color-dark);
box-shadow: 0 30px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.1);
border-radius: 50%;
```

### Padrão Editorial Serif+Sans (aprovado V5)
```tsx
// Combinação: Plus Jakarta Sans Bold + Georgia Italic
<div style={{ fontFamily: "'Plus Jakarta Sans'", fontWeight: 900, fontSize: '6.5rem' }}>
  GEOMETRIC BOLD
</div>
<div style={{ fontFamily: "Georgia, serif", fontStyle: 'italic', fontSize: '2.8rem' }}>
  elegante e sofisticado
</div>
```

### Cascading Cards com Spring (aprovado V5)
```tsx
// Stagger de spring: delay de 6 frames por card
const cardProgress = spring({ frame: frame - i * 6, fps, config: { damping: 14 } });
```

### Notification Pill animado (aprovado V5)
```tsx
// Estado Pause → Paused com transição suave
const isPaused = frame > pauseFrame;
// width transition CSS para expandir o pill
```

---

## 5. Decisões Arquiteturais Permanentes

| Decisão | Motivo | Data |
|---|---|---|
| 60 FPS como padrão | Fluido em telas de alta taxa, competitive com vídeos profissionais | 2026-10-28 |
| Zero emojis | Inconsistência de sistema, aparência amadora | 2026-10-28 |
| Lucide React para todos ícones | Consistência, monochrome, tamanho configurável | 2026-10-28 |
| Plus Jakarta Sans como fonte principal | Geométrica moderna, excelente para motion | 2026-10-28 |
| Inter para dados/contadores | Tabular nums, melhor legibilidade em números | 2026-10-28 |
| ffprobe para validação obrigatória | Só a confirmação técnica prova que o render foi correto | 2026-10-28 |
| createPRNG(seed) para aleatoriedade | Determinismo perfeito entre frames paralelos | 2026-10-28 |

---

## 6. O Que NÃO Registrar

- Preferências específicas de um projeto que não se aplicam a outros
- Detalhes de conteúdo (textos específicos, cores de uma marca específica)
- Soluções temporárias que serão substituídas em breve

**Registre apenas:** técnicas reutilizáveis, erros com soluções genéricas, decisões arquiteturais que melhoram o sistema.

