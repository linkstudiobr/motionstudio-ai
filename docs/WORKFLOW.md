# Fluxo de Trabalho (Workflow) — Master Motion Design System

**Versão:** 5.0.0 Universal Master  
**Data:** 07 de Novembro de 2026

Como criar, modificar, auditar e aprovar vídeos no **MotionStudio AI** seguindo o pipeline de 10 etapas e os 6 portões de governança.

---

## 1. O Pipeline Universal de 10 Etapas

```mermaid
flowchart TD
    E1["1. Briefing & Manifesto Declarativo"] --> E2["2. Direção de Arte & Tokens"]
    E2 --> E3["3. Storyboard & Shot List"]
    E3 --> E4["4. Seleção de Runtime (Remotion / HyperFrames)"]
    E4 --> E5["5. Composição em Camadas & Parallax"]
    E5 --> E6["6. Inspeção de Pipeline Pré-Render"]
    E6 --> E7["7. Amostragem Adaptativa Temporal"]
    E7 --> E8["8. Auditorias Padronizadas & Correção Protegida"]
    E8 --> E9["9. Portão de Aprovação Humana (Gate F)"]
    E9 --> E10["10. Renderização Determinística & Validação FFprobe"]
```

### Etapa 1: Briefing & Contrato de Produção Declarativo
Crie ou configure o arquivo `pipeline_defs/production-manifest.json` com os requisitos essenciais do projeto:
- `brief`: objetivo, público-alvo, plataforma (Reels/TikTok/YouTube), proporção (9:16, 16:9, 1:1), FPS alvo, políticas de áudio e CTA.
- `assets`: caminhos multiplataforma e hashes SHA256 com permissões explícitas de modificação.

### Etapa 2: Direção de Arte & Tokens Cromáticos
Defina a paleta (`palette`), tipografia e linguagem visual com a skill `universal-motion-art-direction`.
- **Aprovação do Gate A**: Validação da harmonia cromática e tom emocional.

### Etapa 3: Storyboard & Decupagem de Shots
Mapeie os cortes temporais com `storyboard-visual-planner`:
- Timestamps exatos de entrada e saída em segundos e frames.
- Ações dos personagens, posições de câmera e fala da narração.
- **Aprovação do Gate B**: Shot list completo sem lacunas de timing.

### Etapa 4: Seleção do Runtime Ideal
O `meta-runtime-selector` determina automaticamente o motor ideal:
- **Remotion**: rigs anatômicos 2D/3D com IK, cenários em perspectiva, volumetria Three.js e mixagem SFX avançada.
- **HyperFrames**: tipografia cinética web ultrarrápida, captura de páginas web ao vivo e apresentações.
- **Híbrido**: base 3D em Remotion com overlays cinéticos em HyperFrames.

### Etapa 5: Composição Visual e Animação
Desenvolva a cena com as skills especializadas de movimento:
- 3 camadas visuais de profundidade (`foreground`, `midground`, `background`).
- Personagens com rigs anatômicos íntegros (`character-body-integrity-auditor`).
- Ancoragem física estrita no solo (`groundY`) e sombras de contato.

### Etapa 6: Inspeção de Pipeline Pré-Render
Antes de qualquer tentativa de renderização, execute o comando CLI de inspeção:
```bash
node scripts/inspect-pipeline.js pipeline_defs/production-manifest.json
```
O CLI exibe todo o plano de ação, skills ativadas, hashes e matriz de riscos sem alterar arquivos.

### Etapa 7: Amostragem Adaptativa Temporal Multi-Frame
Gere os pontos de inspeção com `scripts/adaptive-temporal-sampler.js`:
- Amostras de entrada, meio (ação/contato físico), texto revelado e pré-transição.
- Pontos inter-cenas para aferição de continuidade de escala e iluminação.
- **Aprovação do Gate D**: Dinâmica temporal suave e sem jitter.

### Etapa 8: Auditoria Estruturada & Correção Protegida
Execute o supervisor mestre:
```bash
node scripts/universal-master-quality-controller.js
```
- Cada auditoria retorna um JSON estruturado (`skill`, `status`, `severity`, `score`, `rule`, `evidence`, `impact`, `fix`, `revalidation`).
- Correções automáticas são executadas através de `scripts/protected-auto-fix.js` com snapshot e rollback automático se a nota cair.
- **Aprovação do Gate E**: Suíte completa aprovada com nota $\ge 95/100$ e ZERO erros críticos.

### Etapa 9: Portão de Aprovação Humana (Gate F)
O Gate F é **estritamente bloqueado**. O agente apresenta a prancha de imagens e aguarda o comando explícito:
> **"APROVADO"**

Nenhum arquivo de vídeo final MP4 é renderizado sem essa confirmação.

### Etapa 10: Renderização Determinística e Validação Pós-Render
Após aprovação formal:
```bash
# Remotion
node scripts/render-video.js NomeDaComposicao nome_arquivo.mp4

# HyperFrames
npx hyperframes render -o renders/nome_arquivo.mp4 --fps 60

# Validação Técnica Pós-Render
node scripts/validate-video.js renders/nome_arquivo.mp4
```
A validação confirma conformidade técnica de taxa de quadros, duração idêntica de streams de áudio/vídeo e ausência de macroblocos.
