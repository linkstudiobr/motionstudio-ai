# Arquitetura do MotionStudio AI

O **MotionStudio AI** adota uma arquitetura em camadas orientada a componentes, determinismo frame a frame e modularidade para produção contínua de vídeos profissionais.

---

## 1. Visão Geral das Camadas

```mermaid
graph TD
    Prompt[Solicitação / Prompt do Usuário] --> Planner[Planejamento & Direção de Arte]
    Planner --> Compositions[Composições Remotion]
    Compositions --> Scenes[Cenas Modulares]
    
    subgraph Motores de Renderização
        Scenes --> RemotionCore[Remotion Core: Timeline & FPS]
        Scenes --> GSAPEngine[GSAP: Tipografia Cinética & Easing]
        Scenes --> ThreeEngine[Three.js: Cenas 3D & WebGL ANGLE]
        Scenes --> AudioEngine[Remotion Audio: Sincronização & Ducking]
    end
    
    RemotionCore --> HeadlessChrome[Headless Chromium Paralelo]
    ThreeEngine --> HeadlessChrome
    GSAPEngine --> HeadlessChrome
    
    HeadlessChrome --> FFmpegEncoder[FFmpeg: Encode H.264 + AAC MP4]
    FFmpegEncoder --> FFprobeValidator[FFprobe: Validação Técnica de Metadados]
    FFprobeValidator --> FinalVideo[Vídeo Pronto em renders/]
```

---

## 2. Motores Principais e Integrações

### 2.1 Remotion (Composição & Sincronização)
- Controla a timeline global, FPS (30 ou 60), resolução e renderização paralela multiprocesso.
- Utiliza Chromium Headless com backend gráfico ANGLE no Windows para máxima estabilidade WebGL.

### 2.2 GSAP (Tipografia Cinética Determinística)
- A integração com Remotion é feita através do hook `useGsapTimeline`.
- A timeline do GSAP opera em modo pausado e seu tempo é sincronizado em cada render via `timeline.seek(frame / fps)`.
- Elimina o risco de saltos ou perda de sincronia durante a renderização offline.

### 2.3 Three.js (Cenas e Iluminação 3D)
- Renderização WebGL isolada via `TechCore3D` e shaders.
- A posição, rotação e iluminação são calculadas estritamente a partir do frame atual (`(frame / fps) * speed`).
- Cleanup completo de geometrias, materiais e renderer na desmontagem para evitar vazamentos de memória.

### 2.4 FFmpeg & FFprobe (Mídia & Validação)
- Codificação de vídeo em H.264 (yuvj420p) e áudio AAC estéreo.
- `scripts/validate-video.js` inspeciona metadados, integridade de codecs, resolução, taxa de quadros e duração exata.

---

## 3. Estrutura de Diretórios e Módulos

- `src/types/`: Definições TypeScript rigorosas para cenas, composições e transições.
- `src/utilities/`:
  - `deterministicRandom.ts`: PRNG Mulberry32 com seed fixa para garantir consistência de partículas.
  - `easing.ts`: Curvas de interpolação bezier e funções de aceleração/desaceleração.
  - `colorPalettes.ts`: Paletas profissionais de alta harmonia visual.
- `src/animations/`: Presets de animação, interpolações e hook `useGsapTimeline`.
- `src/components/`: Biblioteca modular de componentes reutilizáveis (tipografia, 3D, fundos, transições, HUDs e áudio).
- `src/scenes/`: Cenas isoladas de 3 a 5 segundos montadas a partir dos componentes.
- `src/compositions/`: Composições finais que organizam as sequências e controlam o fluxo de áudio.
- `scripts/`: Ferramentas CLI para síntese de áudio, renderização e validação.

