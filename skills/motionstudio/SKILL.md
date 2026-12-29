---
name: motionstudio
description: Especialista em criação de Motion Graphics profissionais por código utilizando Remotion, GSAP, Three.js e FFmpeg. Transforma briefings, roteiros e materiais em vídeos publicitários, institucionais e cinematográficos.
---

# MotionStudio AI — Skill de Criação de Motion Graphics por Código

Esta skill define o processo profissional de ponta a ponta para planejar, dirigir, animar, sincronizar e renderizar vídeos no MotionStudio AI.

---

## Processo Profissional em 6 Etapas

### Etapa 1 — Entender a Solicitação (Briefing Técnico)
Identifique e registre com precisão:
- **Objetivo**: Publicidade, lançamento de produto, vinheta, institucional, reel para redes sociais.
- **Público-alvo**: Perfil técnico, corporativo, jovem, luxo, etc.
- **Formato**:
  - `16:9` (1920×1080 ou 3840×2160 4K) — YouTube, TV, apresentações corporativas.
  - `9:16` (1080×1920) — Instagram Reels, TikTok, YouTube Shorts.
  - `1:1` (1080×1080) — Feeds do Instagram e LinkedIn.
- **Duração**: Duração exata planejada em segundos e em frames (ex: 15s = 450 frames a 30fps).
- **Identidade e Referências**: Cores, logotipos, tom de movimento, trilha sonora.

---

### Etapa 2 — Direção de Arte e Linguagem Visual
Defina as escolhas estéticas antes de programar:
- **Paleta de Cores**: Escolha em `src/utilities/colorPalettes.ts` (ex: `cyberTech`, `neonVelocity`, `obsidianGold`, `deepCorporate`).
- **Tipografia**: Hierarquia clara entre Título (KineticText display), Subtítulo (tracking largo e uppercase) e Corpo de texto legível.
- **Linguagem de Movimento**:
  - Aceleração e desaceleração intencional (`EASINGS.easeOutExpo` ou spring físico).
  - Nunca movimentos lineares sem intenção.
  - Ritmo coordenado com o beat do áudio.
- **Profundidade**: Iluminação contrastante, sombras suaves, grids de perspectiva e partículas 2D/3D.

---

### Etapa 3 — Roteiro Visual Modular (Scene Breakdown)
Divida o vídeo em blocos modulares de 3 a 5 segundos:
- **Cena 1 (Abertura)**: Gancho visual forte, entrada do tema central, movimento de câmera.
- **Cena 2 (Desenvolvimento/Diferencial)**: Tipografia cinética, dados animados com `AnimatedCounter` ou comparações.
- **Cena 3 (Pilar Técnico/Recursos)**: Elemento 3D (`TechCore3D`), grid em perspectiva e partículas.
- **Cena 4 (Fechamento/CTA)**: `LogoReveal` com sweep de luz, slogan e chamada para ação clara.
- **Transições**: Escolha entre `GeometricWipe`, `CinematicFlash` ou cortes no beat.

---

### Etapa 4 — Planejamento Técnico e Reutilização
- **Componentes Reutilizáveis**:
  - Tipografia: `<KineticText mode="word" | "char" | "elastic-punch">`, `<AnimatedCounter>`, `<GlitchText>`
  - Transições: `<GeometricWipe>`, `<CinematicFlash>`
  - Ambientes: `<DynamicGrid>`, `<ParticleField2D>`
  - 3D: `<TechCore3D>`
  - Marca: `<LogoReveal>`
  - Áudio: `<AudioController>`
- **Determinismo**:
  - Garanta que GSAP utilize `useGsapTimeline` e `timeline.seek(frame / fps)`.
  - Garanta que valores aleatórios usem `createPRNG(seed)`.

---

### Etapa 5 — Implementação Modular
- Crie ou edite as cenas em `src/scenes/NomeDaCena.tsx`.
- Monte a composição em `src/compositions/NomeDaComposicao.tsx`.
- Registre a composição em `src/Root.tsx`.
- Rode a verificação de tipos:
  ```bash
  npm run typecheck
  ```

---

### Etapa 6 — Renderização e Validação Técnica
1. Renderize o arquivo de vídeo:
   ```bash
   node scripts/render-video.js NomeDaComposicao nome_do_video.mp4
   ```
2. O validador do FFprobe verifica automaticamente:
   - Duração e frame count.
   - Codec de vídeo (H.264) e áudio (AAC).
   - Ausência de frames pretos ou drops de áudio.
   - Integridade do arquivo final.
3. Entregue o resultado detalhando resolução, taxa de quadros, tamanho do arquivo e tempo de renderização.

