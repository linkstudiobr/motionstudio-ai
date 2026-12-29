---
name: openmontage-production-orchestrator
description: Orquestrador mestre de produção audiovisual baseado na arquitetura OpenMontage. Carrega e executa blueprints declarativos YAML em pipeline_defs/, gerencia o ciclo de produção em 10 estágios, coordena a seleção de runtime (Remotion vs HyperFrames), e impõe portões de qualidade automatizados.
---

# OpenMontage — Orquestrador de Produção Audiovisual

Esta skill governa a orquestração de vídeos de ponta a ponta no **MotionStudio AI**, integrando a filosofia do **OpenMontage** ao fluxo existente do estúdio.

---

## 1. Filosofia OpenMontage no Estúdio

O OpenMontage transforma o agente em um diretor de cinema programático autônomo.
Em vez de renderizar vídeos sem planejamento ou depender de caixas-pretas de pixels, cada produção segue um **blueprint declarativo em YAML** localizado em `pipeline_defs/`.

### Componentes Chave:
1. **Blueprints Declarativos (`pipeline_defs/*.yaml`)**:
   - `character_story_pipeline.yaml`: Personagens 2D, cinemática inversa, cenários em perspectiva, acoplamento de passada.
   - `commercial_promo_pipeline.yaml`: Reels verticais 9:16, gancho inicial em 3s, tipografia cinética e CTA.
   - `explainer_video_pipeline.yaml`: Vídeos educativos 16:9, três atos dramáticos, diagramas modulares.
   - `hyperframes_motion_pipeline.yaml`: Motion graphics em HTML/CSS/GSAP com renderização headless seekable.

2. **Ferramenta Executora**:
   - `node scripts/openmontage-pipeline-runner.js --list`
   - `node scripts/openmontage-pipeline-runner.js --validate <pipeline.yaml>`
   - `node scripts/openmontage-pipeline-runner.js --engines`

---

## 2. O Ciclo de Produção em 10 Estágios

Quando o usuário solicita a criação ou edição de um vídeo, o agente deve seguir o fluxo estruturado:

```
SOLICITAÇÃO DO USUÁRIO
  │
  ▼
[Estágio 1] Briefing Interativo & Direção de Arte (motion-art-director)
  │
  ▼
[Estágio 2] Roteiro & Matriz de Batidas a 60 FPS (audio-motion-sync)
  │
  ▼
[Estágio 3] Storyboard & Planejamento Visual (storyboard-visual-planner)
  │
  ▼
[Estágio 4] Seleção de Engine de Render (meta-runtime-selector)
  │          ├──> Remotion (React 19, Three.js 3D, IK Rigs, Audio SFX)
  │          └──> HyperFrames (HTML/CSS/GSAP, Web Capture, Light motion)
  │
  ▼
[Estágio 5] Construção de Cenários e Camadas de Parallax
  │
  ▼
[Estágio 6] Física de Movimento & Clamping de Câmera (camera-safe-guard)
  │
  ▼
[Estágio 7] Portão de Qualidade Pré-Render
  │          ├── Remotion: node scripts/audit-motion-quality.js
  │          └── HyperFrames: npx hyperframes check
  │
  ▼
[Estágio 8] Renderização Determinística Frame a Frame (60 FPS)
  │
  ▼
[Estágio 9] Validação Técnica FFprobe (node scripts/validate-video.js)
  │
  ▼
[Estágio 10] Extração de Evidências e Entrega Final
```

---

## 3. Comandos Úteis do Orquestrador

```bash
# Listar todos os pipelines declarativos disponíveis
node scripts/openmontage-pipeline-runner.js --list

# Verificar a integridade dos motores (Remotion, HyperFrames, FFmpeg)
node scripts/openmontage-pipeline-runner.js --engines

# Validar um pipeline específico antes da execução
node scripts/openmontage-pipeline-runner.js --validate pipeline_defs/character_story_pipeline.yaml
```

---

## 4. Regras Obrigatórias OpenMontage no Estúdio
- **Zero Emojis:** Nunca use emojis de sistema operacional; utilize exclusivamente ícones vetoriais SVG `lucide-react`.
- **60.00 FPS Mandatório:** Configure sempre `fps: 60` em todas as composições e valide via FFprobe.
- **Zero Overlap:** Textos e elementos devem ter clearance explícito ou contêiner flexbox unificado com `gap`.
- **Validação Antes da Entrega:** Nunca finalize uma tarefa sem executar o portão de qualidade (`audit-motion-quality.js` ou `hyperframes check`).
