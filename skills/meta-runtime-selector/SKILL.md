---
name: meta-runtime-selector
description: Seleciona automaticamente o motor de renderização ideal (Remotion vs HyperFrames) com base na natureza da solicitação do usuário, sem exigir que o usuário especifique a ferramenta manualmente.
---

# Meta Runtime Selector — Seleção Inteligente de Motor de Render

Esta skill governa a decisão arquitetural sobre qual motor de renderização utilizar para cada tipo de vídeo produzido no **MotionStudio AI**.

---

## 1. Matriz de Decisão Arquitetural

| Critério de Decisão | Remotion Engine | HyperFrames Engine |
|---|---|---|
| **Ambiente Tecnológico** | React 19 + TypeScript | HTML5 + CSS3 + GSAP |
| **Animação de Personagens** | **PRIMÁRIO:** `ProStickFigureRig`, Cinemática Inversa (IK), `walkCycleKinematics` | Secundário (via SVG/Canvas seekable) |
| **Ambientes 3D & Volumetria** | **PRIMÁRIO:** Three.js, iluminação volumétrica, materiais PBR | Secundário (via WebGL hosted) |
| **Cenários Ilustrados** | **PRIMÁRIO:** Perspectiva contínua (`CommercialStreetEnvironment`) | Possível em SVG/CSS |
| **Tipografia Cinética Web** | Excelente (KineticText, layoutSafety) | **EXCELENTE:** GSAP seekable, Google Fonts injection |
| **Captura de Websites** | Requer script externo | **NATIVO:** `npx hyperframes capture <url>` |
| **Apresentações / Decks** | Remotion Slides | **NATIVO:** `npx hyperframes present` |
| **Velocidade de Render** | Alta (Chromium ANGLE 60 FPS) | Ultrarrápida (Headless Chrome parallel workers) |
| **Portão de Qualidade** | `scripts/audit-motion-quality.js` | `npx hyperframes check` |

---

## 2. Regras de Ativação Automática

### Caso A: Selecione **Remotion Engine**
Quando o prompt do usuário contiver qualquer um dos seguintes padrões:
- Criação de animações com personagens, bonecos de palito ou pessoas.
- Menção a caminhada, gestos, braços, pernas, expressões faciais ou interação física com objetos (abrir portas, pegar celular).
- Cenários ilustrados em perspectiva (lojas, ruas, escritórios).
- Efeitos 3D volumétricos, Three.js, órbitas de espaçonaves, buracos negros ou simulação física (Rube Goldberg).
- Sinfonias musicais em código com visualizador 1:1 de notas e frequências (`fable-audiovisual-symphony`).
- Explainers científicos e químicos em SVG animado ou projeções de provas matemáticas 3D (`fable-scientific-explainer`).
- Recreações arcade 1:1 (Dig Dug) ou simulações interativas em Canvas (`fable-interactive-games`).
- Sincronização avançada de áudio e múltiplos efeitos sonoros de ação.
- **Comando de Render:** `node scripts/render-video.js <Composicao> <saida.mp4>`

### Caso B: Selecione **HyperFrames Engine**
Quando o prompt do usuário contiver qualquer um dos seguintes padrões:
- Animações leves baseadas em HTML, CSS e GSAP puro.
- Banners promocionais, reels de tipografia cinética acelerada.
- Trailers de lançamento de produtos SaaS com cards isométricos e dark mode neon (`fable-launch-films`).
- Vídeos baseados em gravação ou captura de tela de sites.
- Apresentações interativas de slides (decks).
- Composições que utilizem blocos do registro HeyGen/HyperFrames (`hyperframes catalog`).
- **Comando de Render:** `npx hyperframes render -o <saida.mp4> --fps 60`

### Caso C: Selecione **Workflow Híbrido**
- Remotion renderiza a cena complexa ou o personagem ilustrado em MP4 com fundo transparente ou integrado.
- HyperFrames orquestra a composição final, inserindo cartelas cinéticas e legendas sincronizadas.
