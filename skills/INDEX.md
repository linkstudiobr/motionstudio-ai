# MotionStudio AI — Skills Index & Capability Map

**Versão:** 5.0.0 Universal Master  
**Data:** 07 de Novembro de 2026

Este índice mapeia cada tipo de projeto às skills relevantes e define a governança de seleção adaptativa do **Master Motion Design System**.

---

## 1. Tabela Mestra de Governança e Seleção de Skills

O estúdio opera com 131 capacidades registradas no registry central `pipeline_defs/skill-registry.json`. Cada projeto ativa exclusivamente as skills necessárias de acordo com o `brief` e o contrato de produção `production-manifest.json`.

| Domínio de Produção | Skills Primárias Canônicas (`.agents/skills/`) | Finalidade |
|---|---|---|
| **Supervisor Mestre** | `universal-master-quality-controller` | Governança unificada, controle dos Gates A-F, JSON padronizado e bloqueio pós-auditoria. |
| **Direção de Arte Universal** | `universal-motion-art-direction`, `motion-art-director` | Identidade visual, paleta cromática, iluminação volumétrica, linguagem de textura e tom emocional. |
| **Princípios de Animação** | `professional-motion-principles-auditor`, `motion-fluidity-and-temporal-quality-auditor` | 12 princípios clássicos, curvas Bezier/Springs, aceleração orgânica e eliminação de jitter. |
| **Câmera & Enquadramento** | `cinematic-camera-direction-auditor`, `transition-and-scene-flow-auditor`, `camera-safe-guard` | Planos cinematográficos (geral/médio/close), tracking, paralaxe e cortes invisíveis. |
| **Composição & Profundidade**| `advanced-visual-composition-auditor`, `depth-and-parallax-auditor`, `color-and-lighting-auditor` | Proporção áurea, regra dos terços, multiplanos (foreground, midground, background) e contraste WCAG. |
| **Tipografia Cinética** | `typography-and-kinetic-type-auditor`, `kinetic-typography`, `smart-layout-text-safety` | Animação palavra por palavra, kerning, safe area e piso de legibilidade (28px em 9:16). |
| **Anatomia & Integridade** | `character-body-integrity-auditor`, `character-consistency-master-auditor`, `character-animation-pro` | Integridade completa de braços, mangas e mãos sólidas, IK analítica e consistência facial. |
| **Escala & Continuidade** | `object-scale-and-dimension-master-auditor`, `cross-scene-scale-consistency-auditor`, `environment-continuity-master-auditor` | Proporções antropométricas, deduplicação de mobília e consistência de arquitetura/cenários. |
| **Lógica & Ergonomia** | `physical-interaction-and-spatial-logic-auditor`, `walk-cycle-motion-physics` | Contatos físicos realistas, ferramentas na mão, pés apoiados no solo (`groundY`) e zero moonwalk. |
| **Storytelling & Marca** | `storytelling-and-visual-communication-auditor`, `attention-and-visual-hierarchy-auditor`, `brand-and-product-presentation-auditor` | Arco dramático, condução focal, valorização do produto e uso da logo oficial LinkStudio. |
| **Áudio & Sincronismo** | `audio-design-and-synchronization-auditor`, `sound-design-and-motion-sync-auditor`, `voicestudio-voiceover-engine` | Narração contínua cobrindo 90%+ do vídeo, ducking dinâmico e SFX foley frame-accurate a 60 FPS. |
| **Qualidade Técnica** | `technical-render-quality-auditor`, `performance-and-render-optimization-auditor`, `final-video-quality-control` | Validação de 60.00 FPS, codecs H.264/AAC, aceleração GPU D3D11/ANGLE e zero glitches. |

---

## 2. Mapa de Skills por Tipo de Projeto

### Vídeo de Animação Ilustrada / Personagens 2D / Cartoon (Estilo Curta-Metragem) (15s–60s)
```
Skills obrigatórias:
  1. character-body-integrity-auditor   — Validação anatômica de ambos os braços, antebraços sólidos e mãos conectadas
  2. character-animation-pro            — Rigging 2D, cinemática inversa (IK) analítica, articulações e expressividade
  3. walk-cycle-motion-physics          — Passada biomecânica, zero foot-sliding (anti-moonwalk), oscilação pélvica 2x
  4. drawing-frame-by-frame-2d          — Desenho vetorial cartoon, squash & stretch, antecipação e arcos
  5. professional-motion-design         — Cenários completos em perspectiva, zero cards/slides, câmera 3D
  6. scene-continuity-storytelling      — Ações contínuas, abertura física de portas, soleiras e Z-sorting
  7. animation-quality-assurance        — Auditoria automatizada de cinemática e qualidade de animação
  8. audio-motion-sync                  — Foley e efeitos sonoros sincronizados quadro a quadro
  9. universal-master-quality-controller — Supervisor mestre de governança e portões de aprovação
```

### Vídeo Publicitário Comercial (15s–60s)
```
Skills obrigatórias:
  1. universal-motion-art-direction     — Paleta, tipografia, linguagem visual de alto padrão
  2. storyboard-visual-planner          — Roteiro Hook → Problema → Solução → Transformação → CTA
  3. kinetic-typography                 — Textos de impacto com tamanho correto (mínimo 28px)
  4. sound-design-and-motion-sync-auditor — Trilha + SFX foley sincronizados
  5. brand-and-product-presentation-auditor — Apresentação nobre da marca e logo oficial
  6. technical-render-quality-auditor   — 60fps, Full HD 9:16 ou 16:9, validação ffprobe
  7. universal-master-quality-controller — Supervisor mestre e portões de qualidade
```

### Animação Tecnológica / SaaS Demo & Lançamentos
```
Skills obrigatórias:
  1. universal-motion-art-direction     — Dark mode editorial, bordas neon, paleta tech
  2. fable-launch-films                 — Mockups 3D isométricos, hardware snapping mecânico
  3. 3d-motion-graphics                 — TechCore3D, Three.js com aceleração ANGLE
  4. kinetic-typography                 — Dados animados, contadores, digitação de alta velocidade
  5. performance-and-render-optimization-auditor — GPU D3D11, descarte de malhas Three.js
  6. technical-render-quality-auditor   — 60fps Full HD com codecs H.264/AAC
```

### Reels / TikTok / Shorts para Redes Sociais (7s–30s, 9:16 Vertical)
```
Skills obrigatórias:
  1. universal-motion-art-direction     — Visual impactante adaptado para smartphones
  2. storyboard-visual-planner          — Hook visual e auditivo nos primeiros 1.5s
  3. advanced-visual-composition-auditor — Safe area vertical (respiro superior e inferior)
  4. typography-and-kinetic-type-auditor — Piso mínimo de 28px em legendas e títulos
  5. audio-design-and-synchronization-auditor — Narração contínua e trilha energética
  6. universal-master-quality-controller — Parada no Gate F para aprovação visual de prancha
```
