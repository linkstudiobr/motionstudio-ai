# Master Skill Registry & Capability Catalog

**Versão:** 5.0.0 Universal Master  
**Data:** 07 de Novembro de 2026  
**Status:** Consolidado e Auditado em Produção

---

## 1. Inventário Geral dos Diretórios de Skills

O ecossistema do **MotionStudio AI** organiza suas capacidades em três diretórios, com priorização hierárquica clara para garantir retrocompatibilidade e evitar execuções conflitantes:

- `.agents/skills/`: **Diretório Canônico do Agente Antigravity** (93 skills registradas). Contém a suíte mestra de auditorias, o controlador master v5.0, motores Remotion, HyperFrames e prompts Claude Opus 5.5 / Gemini 4 Argon.
- `skills/`: **Repositório Histórico de Capacidades e Blocos de Construção** (98 pastas). Mantido intacto para preservar compatibilidade com composições e referências de projetos anteriores.
- `agent/skills/`: **Configuração Especializada de Direção e Padrões** (`motion-design` com subpastas `director/`, `patterns/`, `reference/`).

### Estatísticas de Inventário
- **Pastas em `.agents/skills`:** 93
- **Pastas em `skills`:** 98
- **Pastas em `agent/skills`:** 1 (`motion-design`)
- **Nomes Únicos de Capacidades:** 131
- **Capacidades com Pastas Duplicadas Mapeadas:** 61 (priorização canônica resolvida para `.agents/skills` com zero deleção de arquivos históricos).

---

## 2. Agrupamento Funcional de Capacidades

O Master Motion Design System agrupa suas 131 capacidades em 14 domínios funcionais:

```mermaid
flowchart TD
    A[Briefing & Estratégia] --> B[Direção de Arte & Estilo]
    B --> C[Roteiro & Storyboard]
    C --> D[Runtime & Orquestração]
    D --> E[Animação & Motion Principles]
    E --> F[Câmera & Composição]
    F --> G[Tipografia Cinética]
    G --> H[Personagens & Anatomia]
    H --> I[Física & Dinâmica]
    I --> J[Áudio & Sincronismo]
    J --> K[Render & Pós-Produção]
    K --> L[Auditoria Estruturada & Portões]
    L --> M[Performance & GPU]
    M --> N[Aprendizado & Melhoria Contínua]
```

### Detalhamento por Domínio

| Domínio Funcional | Capacidades Primárias | Descrição e Propósito |
|---|---|---|
| **1. Briefing & Estratégia** | `interactive-briefing-planner`, `commercial-motion` | Decupagem de briefs brutos, identificação de público, plataforma e objetivos comerciais. |
| **2. Direção de Arte** | `universal-motion-art-direction`, `motion-art-director`, `art-direction`, `color-and-lighting-auditor` | Definição de paleta cromática, iluminação volumétrica, linguagem de textura e tom emocional. |
| **3. Roteiro & Storyboard** | `storyboard-visual-planner`, `storyboarding`, `reference-analysis` | Decupagem dramática de shots, in/out em frames e segundos, bloqueio de cenas e enquadramento. |
| **4. Runtime & Orquestração** | `openmontage-production-orchestrator`, `meta-runtime-selector`, `hyperframes`, `remotion-best-practices` | Escolha automática entre Remotion (React/Three.js), HyperFrames (HTML/GSAP) ou Híbrido. |
| **5. Animação & Motion** | `professional-motion-principles-auditor`, `motion-fluidity-and-temporal-quality-auditor`, `drawing-frame-by-frame-2d`, `gsap-core`, `gsap-timeline`, `gsap-react` | Aplicação dos 12 princípios de animação, curvas de aceleração Bezier/Springs e eliminação de jitter. |
| **6. Câmera & Composição** | `cinematic-camera-direction-auditor`, `advanced-visual-composition-auditor`, `depth-and-parallax-auditor`, `transition-and-scene-flow-auditor`, `camera-safe-guard` | Planos cinematográficos, enquadramentos 9:16/16:9, safe areas, profundidade de 3 planos e match cuts. |
| **7. Tipografia Cinética** | `typography-and-kinetic-type-auditor`, `kinetic-typography`, `advanced-kinetic-typography`, `smart-layout-text-safety` | Animações palavra por palavra, kerning, contrastes WCAG e piso mínimo de legibilidade (28px em 9:16). |
| **8. Personagens & Anatomia** | `character-body-integrity-auditor`, `character-consistency-master-auditor`, `character-animation-pro`, `character-integrity-auditor` | Conectividade topológica de membros, antebraços sólidos, proporções crânio-faciais e figurino contínuo. |
| **9. Física & Dinâmica** | `walk-cycle-motion-physics`, `physical-interaction-and-spatial-logic-auditor`, `object-scale-and-dimension-master-auditor`, `organic-motion-physics`, `opus-math-physics-simulations` | Acoplamento de passada (zero moonwalk), ancoragem no solo (`groundY`), ergonomia e empunhaduras de ferramentas. |
| **10. Áudio & Sincronismo** | `audio-design-and-synchronization-auditor`, `sound-design-and-motion-sync-auditor`, `voicestudio-voiceover-engine`, `audio-motion-sync` | Narração contínua cobrindo 90%+ do vídeo, ducking automático, SFX foley frame-accurate e síntese de voz local. |
| **11. Render & Pós-Produção** | `technical-render-quality-auditor`, `pro-rendering`, `remotion-render`, `final-video-quality-control` | Validação técnica de 60.00 FPS, container MP4, codecs H.264/AAC, paridade de duração de streams. |
| **12. Auditoria & Governança** | `universal-master-quality-controller`, `smart-scene-audit-auto-correction`, `preproduction-visual-gate`, `brand-and-product-presentation-auditor` | Controle dos 6 Portões de Produção (Gates A a F), auditorias padronizadas JSON e prova de pixels reais RGB24. |
| **13. Performance & Otimização**| `performance-and-render-optimization-auditor`, `render-performance-engineer`, `gsap-performance` | Aceleração Chromium D3D11/ANGLE, otimização de SVGs, descarte de contextos Three.js e typecheck. |
| **14. Aprendizado & Prompts** | `opus-motion-prompts-engine`, `argon-motion-prompts-engine`, `fable-motion-prompts-engine`, `continuous-improvement` | Catálogo de mais de 1.000 prompts virais de alto padrão indexados em `knowledge/prompts-library/`. |

---

## 3. Matriz de Resolução de Duplicações

Para cumprir rigorosamente a **Regra de Segurança 1**, nenhuma pasta pré-existente foi apagada. A camada de governança central segue a regra de priorização determinística:

1. Se a capacidade existe em `.agents/skills/<id>`, este caminho é o executor canônico.
2. Se a capacidade existe apenas em `skills/<id>` ou `agent/skills/<id>`, ela é executada a partir de sua localização de origem sem alterações.
3. Se houver divergência de nomes de arquivos ou casing (ex: `Referencias` vs `referencias`), o resolvedor multiplataforma (`scripts/asset-resolver.js`) localiza a entrada real em disco passo a passo.

---

## 4. Contrato e CLI de Inspeção de Pipeline

Qualquer plano de vídeo pode ser inspecionado antes da renderização via:

```bash
node scripts/inspect-pipeline.js [pipeline_defs/production-manifest.json]
```

O comando exibe:
- Brief normalizado e runtime selecionado (com justificativa técnica).
- Lista completa de skills ativadas em ordem estrita de execução.
- Direção de arte, tokens tipográficos e paleta.
- Shot list decupado com timing em segundos e frames.
- Assets aprovados com hash SHA256 e status de modificação.
- Plano de amostragem temporal multi-frame e auditorias escaladas.
- Matriz de riscos e estado dos Portões de Produção.
