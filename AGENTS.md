# AGENTS.md — Instruções Permanentes para Agentes Antigravity

Este arquivo serve como manual operacional, constituição técnica e memória permanente para qualquer agente ou engenheiro de IA que atue no **MotionStudio AI**.

**Versão:** 4.7 Master — Atualizado com:
1. **Suíte Claude Opus 5.5 (`awesome-opus5-5-videos`)**: Suíte de 4 skills de alta precisão técnica e física (`opus-motion-prompts-engine`, `opus-math-physics-simulations`, `opus-glsl-shader-art`, `opus-narrative-stylized-animation`), indexando os 703 prompts mais virais de simulações físicas, raymarching GLSL e animações estilizadas (crayon/hand-drawn) em código.
2. **Suíte Gemini 4 Argon (`awesome-gemini4-argon-videos`)**: Suíte de 5 skills de criação por primeiros princípios (`argon-motion-prompts-engine`, `argon-code-paintings-art`, `argon-fourier-epicycles-morphing`, `argon-procedural-creature-locomotion`, `argon-powers-of-ten-zooms`), abrangendo as célebres "534 Code Paintings", epiciclos harmônicos de Fourier, locomoção mecânica acoplada animal-veículo ("Pelican on a Bicycle") e zooms de escala infinita ("Room to Quark").
3. **Biblioteca Universal de Prompts (`knowledge/prompts-library/`)**: Mais de 1.000 prompts pesquisáveis instantaneamente via CLI nativo: `node scripts/search-prompts.js "<termo>" [--opus | --argon] [--category ...]`.
4. **Suíte Fable 5.5 (`awesome-fable5-5-videos`)**: Suíte de 6 skills especializadas (`fable-motion-prompts-engine`, `fable-audiovisual-symphony`, `fable-procedural-3d-scenes`, `fable-scientific-explainer`, `fable-launch-films`, `fable-interactive-games`) e motores de código (`proceduralAudioSynth`, `svgExplainerEngine`, `procedural3DWorld`, `fableLaunchTrailer`) para recriar o repertório viral do Claude Fable 5.5 a 60 FPS determinístico.
5. **Integração OpenMontage**: Blueprints declarativos de produção em YAML (`pipeline_defs/`), orquestrador de estágios (`scripts/openmontage-pipeline-runner.js`), skills de orquestração (`openmontage-production-orchestrator`) e planejamento visual (`storyboard-visual-planner`).
6. **Integração HyperFrames**: Motor de renderização seekable frame a frame em HTML/CSS/GSAP (`hyperframes@0.8.214`), renderização acelerada por GPU hardware, portão de qualidade (`npx hyperframes check`), e suíte de skills (`hyperframes`, `hyperframes-cli`, `remotion-to-hyperframes`, `media-use`, `slideshow`, `figma`).
7. **Meta Runtime Selector (`meta-runtime-selector`)**: Seleção contextual automática do motor de renderização (Remotion vs HyperFrames vs Híbrido) sem exigir comandos manuais do usuário.
8. **Arquitetura das Skills Especializadas**: 132 skills unificadas na fonte canônica `.agents/skills/`.
9. **Motores Nativos de Segurança e Física**: `layoutSafety.ts`, `cameraGuard.ts`, `organicMotion.ts`, `characterIK.ts`, `walkCycleKinematics.ts`, `sceneContinuity.ts`, `proceduralAudioSynth.ts`, `svgExplainerEngine.ts`, `procedural3DWorld.ts`, e `fableLaunchTrailer.ts`.
10. **Pipeline Obrigatório de Produção em 10 Etapas**: Do briefing à entrega com testes de qualidade antes de aprovar.
11. **Motor de Voz Local VoiceStudio (`debpalash/VoiceStudio`)**: Síntese vocal local (TTS), clonagem de voz (*voice cloning*), *voice design* personalizado e decupagem fonética WhisperX integrado via `voicestudio-cli` e [`scripts/voicestudio-bridge.js`](file:///c:/Users/kevin_loka7ve/OneDrive/Desktop/LinkStudio/Motion%20desing/scripts/voicestudio-bridge.js).
12. **Elenco Canônico Oficial Pack_Animacao_Cartoon (Pixal V3)**: A partir de hoje, todas as animações 2D, 3D e 2.5D do estúdio utilizam canonicamente os 5 personagens do `Pack_Animacao_Cartoon`: **Rafa** (1,85m, viajante, jaqueta de camurça #9e4c2b, bigode e cabelo cacheado), **Lua** (1,76m, artista, capa amarela), **Beto** (1,48m, baixinho redondo), **Cida** (1,58m, avó com óculos), e **Kai** (1,98m, adolescente alto com gorro). O estúdio integra os modelos 3D Pixal originais (`assets/Modelos refeitos no Pixal/*.glb`), os rigs universais V3 (`assets/v3_pixal/`), atlas facial 4x4, as 18 animações universais, e os 61 assets modulares de cenário de `assets/cenarios/`.
13. **Arquitetura Declarativa JSON & Studio Web (v6.0)**: Todo vídeo novo é um documento JSON (`projects/video.schema.json`) interpretado pela composição genérica `StoryReel.tsx` sem TSX por cena, referenciando personagens (`characters/` — 5 Pixal V3 + 12 elenco 2D em 3 famílias), Brand Kits (`brands/`), estilos (`styles/`) e formatos com zonas seguras versionadas (`src/formats/safeZones.ts`). A interface local `studio/` (`npm run studio` + `npm run studio:api`) oferece editor, Remotion Player, pedido em texto com Diff validado, variações de campanha, presets por plataforma e Painel de Atividade ao Vivo. Documentação completa de licenças em `docs/DEPENDENCIAS-EXTERNAS.md`.

---

## 1. Visão Geral e Filosofia do Estúdio
O **MotionStudio AI** é um estúdio de Motion Graphics programático de alto padrão.
Não dependemos de IAs "black-box" que geram pixels estáticos e não editáveis. Construímos vídeos com **código inspecionável**, **física determinística por frame**, **tipografia cinética editorial**, **composição tridimensional com iluminação volumétrica** e **renderização a 60 FPS**.

### Arquitetura de Motores Duplos (Dual-Engine Runtimes)
O estúdio opera com dois motores complementares de renderização determinística:

1. **Remotion Engine (React 19 + TypeScript + Three.js + GSAP)**:
   - **Indicado para:** Animações com personagens 2D/3D, rig de palito com Cinemática Inversa (`ProStickFigureRig`), biomecânica de caminhada (`walkCycleKinematics`), cenários ilustrados em perspectiva (`CommercialStreetEnvironment`), volumetria Three.js, e mixagem avançada de SFX.
   - **Renderizador:** `node scripts/render-video.js <Composicao> <saida.mp4>` (Chromium ANGLE D3D11).

2. **HyperFrames Engine (HTML5 + CSS3 + GSAP + Headless Chrome)**:
   - **Indicado para:** Motion graphics leves, tipografia cinética web, banners publicitários de alta velocidade, captura de websites (`hyperframes capture`), e apresentações interativas (`hyperframes present`).
   - **Renderizador:** `npx hyperframes render -o <saida.mp4> --fps 60` (Parallel Workers + Hardware GPU).

3. **Orquestrador OpenMontage (YAML Blueprints + Stage Gates)**:
   - **Indicado para:** Automação do ciclo de vida audiovisual, decupagem de roteiros em batidas, storyboards narrativos e governança de qualidade.
   - **Runner:** `node scripts/openmontage-pipeline-runner.js --validate <pipeline.yaml>`

---

## 2. Padrões Globais Obrigatórios

### 2.1 Resolução e Aspect Ratio
- **Vertical 9:16 (Instagram Reels, TikTok, Shorts):** 1080×1920 Full HD (Padrão)
- **Horizontal 16:9 (YouTube, Comercial TV):** 1920×1080 Full HD (Mínimo absoluto: 1280×720)
- **Quadrado 1:1 (Feed Instagram/LinkedIn):** 1080×1080
- **4K Ultra HD:** 3840×2160 (apenas sob demanda expressa)

### 2.2 Taxa de Quadros — 60.00 FPS OBRIGATÓRIO
**Todos os novos vídeos devem ser renderizados e validados a 60 FPS.**
- Configure `fps: 60` em todas as composições no Remotion (`src/Root.tsx`) e HyperFrames (`--fps 60`).
- Frames calculados deterministicamente: $\text{frames} = \text{segundos} \times 60$.
- Validação pós-render mandatória via `ffprobe` confirmando `r_frame_rate: "60/1"`.

### 2.3 Regra Zero Emojis — MANDATÓRIA
**NUNCA use emojis Unicode ou de sistema operacional em nenhum elemento visual.**
- Emojis dependem de sistema operacional, variam entre plataformas e degradam a qualidade profissional.
- Use exclusivamente ícones vetoriais SVG da biblioteca **lucide-react**: `import { IconName } from 'lucide-react'`.
- O auditor automatizado reprova sumariamente composições com emojis.

### 2.4 Hierarquia Tipográfica Mínima (9:16 Vertical)
- **Títulos de Impacto:** Mínimo `4.5rem` (ideal `5.4rem` a `6.4rem` / ~72px a 84px)
- **Subtítulos e Proposições:** Mínimo `2.0rem` a `2.6rem` (~32px a 38px)
- **Rótulos e Badges:** Mínimo `1.3rem` a `1.6rem` (mínimo absoluto: `28px`)
- **Proibição:** Nenhuma fonte inferior a `28px` em composições verticais (piso de legibilidade mobile).

### 2.5 Regra Anti-Colisão Inter-Elementos — MANDATÓRIA (Zero Overlap)
**NUNCA permita que um texto fique em cima de outro card, badge, botão ou texto.**
- Cenas com títulos e cards verticais devem utilizar um contêiner Flexbox vertical único com `gap` explícito (`24px a 48px`).
- Se `position: absolute` for indispensável, calcule clearance seguro ou utilize `SmartSafeCard`.

### 2.6 Regra de Grounding e Anti-Flutuação — MANDATÓRIA (Zero Floating Characters)
**NUNCA permita que personagens caminhem flutuando no ar ou afundados no solo.**
- A coordenada Y do personagem deve estar matematicamente ancorada ao solo da calçada ou piso (`groundY`).
- A base do calçado deve tocar exatamente a superfície física com elipse de sombra de contato no solo.
- Validação automática obrigatória via `scripts/verify-scene-layout-physics.js` antes do render.

### 2.7 Regra de Proporção e Deduplicação de Mobília — MANDATÓRIA
**NUNCA crie cadeiras ou mobília pequenas demais ou soltas fora de suas estações.**
- Cadeiras de barbeiro, mesas e balcões devem ter escala humana antropométrica (cadeiras com 55% a 90% da altura do personagem).
- No interior da barbearia, utilize exclusivamente o componente unificado `BarberChair` nas estações fixas.
- Zero duplicação de assentos: se o cliente estiver sentado, ele ocupa a cadeira da estação (`occupied={true}`).

### 2.8 Regra de Narração Contínua Integral — MANDATÓRIA
**NUNCA gere vídeos com pausas longas ou sem narração.**
- A locução de voz deve cobrir $\ge 90\%$ da duração total do vídeo de ponta a ponta sem lacunas silenciosas vazias.
- Utilize a faixa master de narração contínua combinada com a trilha de SFX físicos de fundo.

### 2.9 Regra da Logo Oficial LinkStudio — MANDATÓRIA
**SEMPRE utilize a logo oficial da LinkStudio (`referencias/logo.jpg` / `public/images/logo.jpg`) no encerramento de todos os vídeos.**
- Nunca substitua por ícones genéricos ou texto simples no fechamento da marca.
- Aplique moldura nobre dourada com iluminação volumétrica e animação suave de entrada.

### 2.10 Padrão Mandatório de Personagens 3D e 2.5D: Cel Shading Determinístico em 2 Faixas + Tonalização de Sombras
**SEMPRE aplique o shader Visual Cartoon Cel (`src/style/cartoon.ts` / `CartoonStyle`) em qualquer personagem 3D e 2.5D de forma automática e padrão sem necessidade de nova solicitação pelo usuário.**
- **Proibição Absoluta:** NUNCA renderize personagens com material PBR direto/cru ou iluminação fotorrealista sem o filtro Cartoon Cel.
- **Parâmetros Mandatórios:**
  - `uCartoon: 1.0` (Modo Cel Shading ativo)
  - `uDots: 0.0` (Zero retículas nas sombras; 2 faixas limpas de cor)
  - `uShadowTint: [0.53, 0.46, 0.62]` (Sombra fria estilizada púrpura)
  - `uDeepTint: [0.32, 0.30, 0.43]` (Sombra profunda de oclusão)
  - `uThreshold: 0.16` (Transição suave da faixa de luz para sombra)
  - **Casco Invertido de Contorno em Nanquim (Ink Outline):** Obrigatório em todos os personagens, com normais soldadas (`inkNormals`), espessura fixa de `3.0px` (`uInkWidth: 3.0`) e tinta `#201923`.
  - **Decals Faciais:** Olhos e boca não recebem o casco de contorno e devem alternar células com piscar natural a cada 3,5s e fonemas labiais (`A`, `E`, `o`, `M`, `smile`) durante falas.

### 2.11 Padrão Mandatório do Rig Universal de 23 Ossos (2D, 2.5D e 3D)
**SEMPRE utilize o esqueleto universal padronizado de 23 ossos Pixal V3 em TODAS as animações com personagens (3D, 2.5D e 2D vetorial).**
- **Hierarquia Universal de 23 Ossos:**
  1. `Root` (Raiz no solo)
  2. `Hips` (Quadril / Centro de massa)
  3. `Spine` (Coluna lombar)
  4. `Chest` (Tórax)
  5. `Neck` (Pescoço)
  6. `Head` (Cabeça)
  7. `HeadTop` (Topo da cabeça)
  8. `Shoulder_L` / `Shoulder_R` (Clavículas)
  9. `UpperArm_L` / `UpperArm_R` (Braços)
  10. `LowerArm_L` / `LowerArm_R` (Antebraços)
  11. `Hand_L` / `Hand_R` (Mãos e punhos)
  12. `UpperLeg_L` / `UpperLeg_R` (Coxas)
  13. `LowerLeg_L` / `LowerLeg_R` (Canelas e joelhos)
  14. `Foot_L` / `Foot_R` (Pés e tornozelos)
  15. `Toe_L` / `Toe_R` (Pontas dos pés)
- **Compatibilidade Intercambiável 1:1:** O esqueleto de 23 ossos permite que o catálogo das **18 ações canônicas universais** (`idle`, `walk`, `run`, `wave`, `talk`, `jump`, `cheer`, `sad`, `think`, `point`, `dance`, `nod_yes`, `shake_no`, `sit`, `look_around`, `surprised`, `angry`, `shrug`) funcione de forma idêntica em personagens 3D (`Universal3DCharacter`), 2.5D e 2D (`Universal2DCharacter23Bones`).
- **Criação de Novas Animações:** Qualquer novo movimento, pose ou clipe criado para o estúdio deve ser codificado na especificação de 23 ossos, permitindo reutilização imediata em qualquer mídia.
- **Regra de Fluidez em 2D:** Mesmo em animações 2D ilustradas, os membros não devem se mover como placas rígidas; devem ser acoplados aos 23 ossos com rotações anatômicas naturais (ombros, cotovelos, punhos, quadris, joelhos e tornozelos).

---

## 3. Matriz de Decisão do Meta Runtime Selector

O agente seleciona o motor automaticamente com base na intenção do usuário:

| Intenção do Usuário | Motor Selecionado | Justificativa Técnica |
|---|---|---|
| Personagem cartoon/palito, caminhada, gestos, abrir porta | **Remotion Engine** | `ProStickFigureRig`, Cinemática Inversa 2D, acoplamento de passos |
| Loja ilustrada, perspectiva de rua, cenário tridimensional | **Remotion Engine** | `CommercialStreetEnvironment`, Three.js, iluminação volumétrica |
| Sinfonia audiovisual em código, cada nota visualizada | **Remotion Engine** | `fable-audiovisual-symphony`, `proceduralAudioSynth`, Canvas 60 FPS |
| Espaçonave em órbita, buraco negro, Rube Goldberg 3D | **Remotion Engine** | `fable-procedural-3d-scenes`, Three.js, shaders GLSL de lente gravitacional |
| Explainer científico em SVG, glicólise, Starship staging | **Remotion Engine** | `fable-scientific-explainer`, `svgExplainerEngine`, morphing vetorial |
| Trailer de lançamento SaaS, snaps de dispositivos, neon | **HyperFrames / Remotion**| `fable-launch-films`, `fableLaunchTrailer`, isometric UI 3D |
| Recreação arcade clássico (Dig Dug), simulação de fluidos | **Remotion Engine** | `fable-interactive-games`, Canvas determinístico frame a frame |
| Motion graphics leve, banner tipográfico, texto cinético | **HyperFrames Engine** | Renderização ultrarrápida, timeline GSAP seekable, 0 overhead |
| Captura de website ao vivo para vídeo promocional | **HyperFrames Engine** | Ferramenta nativa `hyperframes capture <url>` |
| Apresentação de slides comerciais / pitch deck | **HyperFrames Engine** | Modo nativo `hyperframes present` |
| Explainer complexo com dados e personagem | **Workflow Híbrido** | Remotion renderiza personagem/3D e HyperFrames compõe motion overlays |

---

## 4. O Pipeline Obrigatório de Produção (10 Etapas)

Todo projeto novo ou atualização deve seguir rigorosamente as 10 etapas:

1. **Etapa 1 — Briefing Interativo & Direção de Arte**: Ative `motion-art-director`. Defina paleta, tom emocional e perguntas de refinamento.
2. **Etapa 2 — Roteiro & Matriz Temporal a 60 FPS**: Mapeie os timestamps exatos em frames absolutos com `audio-motion-sync`.
3. **Etapa 3 — Storyboard & Planejamento Visual**: Estruture a decupagem de cenas com `storyboard-visual-planner`.
4. **Etapa 4 — Seleção de Runtime**: O `meta-runtime-selector` escolhe Remotion ou HyperFrames.
5. **Etapa 5 — Animação e Composição em Camadas**: Monte a cena em 3 camadas de parallax com tipografia cinética.
6. **Etapa 6 — Camera Guard Check**: Aplique `verifyAndClampCamera` em todos os zooms para garantir enquadramento seguro.
7. **Etapa 7 — Transições por Intenção**: Conecte as cenas com `scene-transition-choreographer`.
8. **Etapa 8 — Portão de Qualidade Pré-Render**:
   ```bash
   # Para projetos Remotion:
   npm run typecheck
   node scripts/test-animation-quality.js
   node scripts/audit-motion-quality.js

   # Para projetos HyperFrames:
   npx hyperframes check
   ```
9. **Etapa 9 — Renderização Determinística em Pasta Dedicada**:
   ```bash
   # Remotion:
   node scripts/render-video.js NomeDaComposicao nome_arquivo.mp4

   # HyperFrames:
   npx hyperframes render -o renders/NomeDoProjeto/nome_arquivo.mp4 --fps 60
   ```
10. **Etapa 10 — Auditoria Técnica & Extração de Amostras**:
    - O validador confirma 60.00 FPS, duração e codecs com `node scripts/validate-video.js <arquivo.mp4>`.
    - Extraia miniaturas de evidência com `node scripts/generate-previews.js <arquivo.mp4>`.

---

## 5. Tabela Mestra de Skills do Estúdio

| # | Skill | Diretório | Função Primária |
|---|---|---|---|
| **1** | `openmontage-production-orchestrator` | `.agents/skills/openmontage-production-orchestrator/` | Orquestração de pipelines YAML e estágios de produção |
| **2** | `meta-runtime-selector` | `.agents/skills/meta-runtime-selector/` | Seleção automática entre Remotion e HyperFrames |
| **3** | `storyboard-visual-planner` | `.agents/skills/storyboard-visual-planner/` | Roteiro visual, decupagem de cenas e enquadramento |
| **4** | `fable-motion-prompts-engine` | `.agents/skills/fable-motion-prompts-engine/` | Expansão autônoma de prompts de alta abstração Fable 5.5 |
| **5** | `fable-audiovisual-symphony` | `.agents/skills/fable-audiovisual-symphony/` | Síntese de sinfonias em código e visualizador 1:1 de notas |
| **6** | `fable-procedural-3d-scenes` | `.agents/skills/fable-procedural-3d-scenes/` | Tridimensionalidade Three.js, órbitas, buraco negro e física |
| **7** | `fable-scientific-explainer` | `.agents/skills/fable-scientific-explainer/` | Explainers científicos SVG, reações moleculares, speedruns |
| **8** | `fable-launch-films` | `.agents/skills/fable-launch-films/` | Trailers de produtos SaaS, hardware snapping e dark mode neon |
| **9** | `fable-interactive-games` | `.agents/skills/fable-interactive-games/` | Recreações arcade (Dig Dug), simulação de fluidos e ilusões |
| **10**| `hyperframes` | `.agents/skills/hyperframes/` | Motor de vídeo HTML/CSS/GSAP da HeyGen |
| **11**| `hyperframes-cli` | `.agents/skills/hyperframes-cli/` | Comandos do CLI: render, check, inspect, snapshot |
| **12**| `remotion-to-hyperframes` | `.agents/skills/remotion-to-hyperframes/` | Migração e interoperabilidade Remotion-HyperFrames |
| **13**| `character-animation-pro` | `.agents/skills/character-animation-pro/` | Cinemática Inversa (IK), articulações, expressividade |
| **14**| `walk-cycle-motion-physics` | `.agents/skills/walk-cycle-motion-physics/` | Passadas acopladas à velocidade, zero moonwalking |
| **15**| `professional-motion-design` | `.agents/skills/professional-motion-design/` | Cenários em perspectiva, zero cards/slides, câmera 3D |
| **16**| `scene-continuity-storytelling`| `.agents/skills/scene-continuity-storytelling/`| Continuidade de ação, abertura 3D de portas, travessia |
| **17**| `animation-quality-assurance` | `.agents/skills/animation-quality-assurance/` | Auditoria automatizada biomecânica pré-render |
| **18**| `smart-layout-text-safety` | `.agents/skills/smart-layout-text-safety/` | Bounding boxes, auto-fit e zero texto cortado |
| **19**| `camera-safe-guard` | `.agents/skills/camera-safe-guard/` | Proteção contra cortes em zooms e enquadramentos |
| **20**| `organic-motion-physics` | `.agents/skills/organic-motion-physics/` | Molas físicas calibradas, antecipação, inércia |
| **21**| `motion-art-director` | `.agents/skills/motion-art-director/` | Conceito visual, paletas cromáticas, iluminação |
| **22**| `audio-motion-sync` | `.agents/skills/audio-motion-sync/` | Sincronia áudio-visual milimétrica a 60 FPS |
| **23**| `motion-quality-auditor` | `.agents/skills/motion-quality-auditor/` | Auditoria estática e visual via script automatizado |
| **24**| `render-performance-engineer` | `.agents/skills/render-performance-engineer/` | ANGLE flags, FFmpeg, exportação H.264 acelerada |
| **25**| `voicestudio-voiceover-engine` | `.agents/skills/voicestudio-voiceover-engine/` | Síntese de voz local, clonagem vocal, voice design e decupagem WhisperX |
| **26**| `opus-motion-prompts-engine` | `.agents/skills/opus-motion-prompts-engine/` | Expansão de prompts de alta abstração do Claude Opus 5.5 |
| **27**| `opus-math-physics-simulations` | `.agents/skills/opus-math-physics-simulations/` | Atratores estranhos (Lorenz/Aizawa), N-corpos e campos de fluxo |
| **28**| `opus-glsl-shader-art` | `.agents/skills/opus-glsl-shader-art/` | Raymarching SDF, aberração cromática e shaders GLSL a 60 FPS |
| **29**| `opus-narrative-stylized-animation` | `.agents/skills/opus-narrative-stylized-animation/` | Animação hand-drawn, crayon, paper tooth e partituras originais |
| **30**| `argon-motion-prompts-engine` | `.agents/skills/argon-motion-prompts-engine/` | Expansão de prompts do Gemini 4 Argon por primeiros princípios |
| **31**| `argon-code-paintings-art` | `.agents/skills/argon-code-paintings-art/` | 534 Code Paintings, óleo sobre tela, botânica e aquarela procedural |
| **32**| `argon-fourier-epicycles-morphing` | `.agents/skills/argon-fourier-epicycles-morphing/` | Epiciclos harmônicos de Fourier para silhuetas e retratos vetoriais |
| **33**| `argon-procedural-creature-locomotion` | `.agents/skills/argon-procedural-creature-locomotion/` | Cinemática fechada: Pelican on a Bicycle, caudas e asas |
| **34**| `argon-powers-of-ten-zooms` | `.agents/skills/argon-powers-of-ten-zooms/` | Zooms infinitos (Room to Quark) e speedruns temporais históricos |
| **35**| `master-reference-and-dimension-registry` | `.agents/skills/master-reference-and-dimension-registry/` | Registro mestre de dimensões, proporções e tolerâncias (SSOT) |
| **36**| `character-body-integrity-auditor` | `.agents/skills/character-body-integrity-auditor/` | Auditoria anatômica completa de braços, ombros, mãos e pernas |
| **37**| `cross-scene-scale-consistency-auditor` | `.agents/skills/cross-scene-scale-consistency-auditor/` | Consistência de escala entre cenas consecutivas e recorrentes |
| **38**| `environment-and-set-continuity-auditor` | `.agents/skills/environment-and-set-continuity-auditor/` | Continuidade de sets, layout, espelhos, bancadas e iluminação |
| **39**| `character-and-object-proportion-auditor` | `.agents/skills/character-and-object-proportion-auditor/` | Proporção antropométrica entre personagens e objetos |
| **40**| `animation-deformation-and-frame-integrity-auditor` | `.agents/skills/animation-deformation-and-frame-integrity-auditor/` | Prevenção de estiramento (rubber-banding) e jitter de matrizes |
| **41**| `scene-to-scene-visual-matcher` | `.agents/skills/scene-to-scene-visual-matcher/` | Matriz de comparação e continuidade narrativa cena a cena |
| **42**| `universal-master-quality-controller` | `.agents/skills/universal-master-quality-controller/` | Supervisor Mestre de Governança, Gates A-F e Auditorias Padronizadas |
| **43**| `hybrid-2d3d-motion` | `.agents/skills/hybrid-2d3d-motion/` | Animação 2.5D: personagens 2D em sets 3D estilizados com cel shading e luz quente |

---

## 6. Padrões de Código e Preservação
- **Nunca exclua composições existentes** em `src/compositions/` ou projetos em `projects/`.
- Sempre utilize números pseudo-aleatórios determinísticos via seed (`createPRNG(seed)`). NUNCA `Math.random()`.
- Faça cleanup de geometrias Three.js no unmount (`geometry.dispose()`, `material.dispose()`).
- FFmpeg: utilize `-fps_mode vfr` (versão 9.0.2+).
- **Animações Ilustradas:** NUNCA utilize cards ou slides soltos quando o briefing exigir mundos ilustrados com personagens e cenários. Utilize sempre o rig `ProStickFigureRig`, `CommercialStreetEnvironment` e o motor `walkCycleKinematics`.
- **Regra de Ouro de Integridade e Escala:** Personagens devem manter os dois braços conectados e completos com camada sólida sob gradientes SVG, ferramentas acopladas nas mãos, e mobiliário/personagens recorrentes devem manter escala contínua entre cenas ($\Delta \le 5\%$). Zero aprovação sem portão pré-render aprovado com nota $\ge 95/100$.
- **Portão de Confirmação Visual Humana Obrigatória (MANDATÓRIO PARA SEMPRE EM TODOS OS VÍDEOS):**
  1. Antes de qualquer renderização em MP4, o agente **DEVE OBRIGATORIAMENTE** executar o `preproduction-visual-gate.js` e a suíte completa de auditorias visuais (inclusive inspeção real de pixels `audit-rendered-images.js`).
  2. Gerar as imagens de referência de cada cena comprovando que os personagens estão na tela, as mobílias e ferramentas estão nos locais corretos, e as ações profissionais estão sendo executadas com ergonomia perfeita.
  3. Apresentar a prancha de imagens de evidência ao usuário e **PARAR OBRIGATORIAMENTE**, aguardando o comando de confirmação formal do usuário (`APROVADO`).
  4. **NUNCA** renderizar o vídeo final nem considerar a tarefa concluída sem a prévia apresentação e aprovação visual humana das cenas.
- **Governança por Gates (Gate A a F):** A renderização definitiva em MP4 é estritamente bloqueada no Gate F até aprovação humana formal do usuário. Políticas de FPS, áudio e logomarca são resolvidas a partir do `pipeline_defs/production-manifest.json`.
