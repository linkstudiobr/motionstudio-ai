# Dependências Externas, Licenças e Avaliação Técnica — MotionStudio AI

**Atualizado em:** 29/12/2026  
**Regra de Governança:** Nenhuma ferramenta externa vira dona do projeto. O documento declarativo JSON (`projects/video.schema.json`) permanece como fonte única da verdade. Ferramentas incompatíveis com uso comercial são **bloqueadas** na produção.

---

## 1. Motores de Vídeo e Motion (Determinístico)

| Repositório | Papel | Licença | Uso Comercial | Hardware | Integração | Plano B |
|---|---|---|---|---|---|---|
| `remotion-dev/remotion` | Motor principal + Player no Studio | Remotion License | Gratuito até 3 devs; acima exige licença paga | CPU/GPU padrão (Chromium ANGLE) | Embutido (`@remotion/cli`, `@remotion/player`) | Migrar cenas para `revideo` ou `hyperframes` |
| `motion-canvas/motion-canvas` | Animação vetorial TS sincronizada à voz | MIT | Sim | Leve (Browser/Canvas) | Adaptador futuro para explainers | `StoryReel` + GSAP |
| `midrender/revideo` | Fork headless do Motion Canvas | MIT | Sim | Node + Chromium | CLI/worker opcional | `remotion` / `hyperframes` |
| `greensock/GSAP` | Timelines e easing determinístico | GSAP Standard ("No Charge" + Club) | Sim (core gratuito) | Leve | Embutido (`gsap`) | `interpolate` / `spring` do Remotion |
| `theatre-js/theatre` | Editor visual de keyframes/curvas | Core Apache-2.0 / Studio AGPL | Core sim; Studio só dev | Leve | Referência / dev-only | Inspetor de keyframes próprio no Studio |
| `pixijs/pixijs` | Render 2D WebGL acelerado (partículas/sprites) | MIT | Sim | GPU WebGL | Embutido sob demanda | Canvas 2D / SVG |
| `mrdoob/three.js` | Cenas 3D, produto, câmera, cel shading | MIT | Sim | GPU WebGL | Embutido (`three`) | Camadas 2.5D CSS/SVG |
| `airbnb/lottie-web` | Importar animações vetoriais prontas | MIT | Sim | Leve | Player leve em cena | SVG animado por frame |
| `rive-app/rive-react` | Runtime vetorial interativo | MIT (editor proprietário) | Sim (runtime MIT) | Leve | Opcional para ícones/rigs | Lottie / SVG |

---

## 2. Personagem e Animação 2D / 3D

| Repositório | Papel | Licença | Uso Comercial | Hardware | Integração | Plano B |
|---|---|---|---|---|---|---|
| `opentoonz/opentoonz` | Animação 2D quadro a quadro / cut-out | BSD-3-Clause | Sim | CPU padrão | Ferramenta externa (export PNG/MP4) | Rig 2D / ComfyUI |
| `synfig/synfig` | Cut-out vetorial com bones | GPL-3.0 | Sim (não embutir código) | CPU padrão | Ferramenta externa CLI | DragonBones / Rig próprio |
| `dragonbones/DragonBonesJS` | Rig 2D articulado (malha deformável + IK) | MIT | Sim | Leve (WebGL/Canvas) | Adaptador JS opcional | Rig 23 ossos próprio |
| Spine / Live2D Cubism | Rig 2D comercial avançado | Proprietária | Exige licença paga | Leve | Avaliado — não adotado por custo/lock-in | DragonBonesJS (MIT) |
| `blender/blender` | 3D completo (cenário, câmera, render) | GPL-3.0 | Sim (saída livre) | GPU 8GB+ | Etapa externa via CLI Python | Three.js + `.glb` cel-shaded |
| `Tencent-Hunyuan/Hunyuan3D-2` | Imagem → 3D para novos assets | Tencent Community License | Restrições por faturamento | GPU 12–24GB VRAM | Serviço externo opcional | Blender / Pixal |

---

## 3. Arte de Cena com Consistência & Image-to-Video (Rota IA)

| Repositório | Papel | Licença | Uso Comercial | Hardware | Integração | Plano B |
|---|---|---|---|---|---|---|
| `Comfy-Org/ComfyUI` (`v0.50.0` + PyTorch ROCm `2.12.0a0+rocm7.13`) | Orquestrador local de workflows IA | GPL-3.0 | Sim (serviço separado em `C:\ComfyUI`) | RX 7600 8GB VRAM + 16GB RAM (`--lowvram`) | Serviço HTTP `127.0.0.1:8188` via `scripts/comfyui-client.js` | Rig determinístico / assets estáticos |
| `city96/ComfyUI-GGUF` | Carregamento de modelos quantizados Q4/Q5 | Apache-2.0 | Sim | 8GB VRAM + 16GB RAM | Custom node em `C:\ComfyUI\custom_nodes\` | Checkpoints fp16 (SDXL) |
| `ltdrdata/ComfyUI-Manager` | Gerenciador de nós do ComfyUI | GPL-3.0 | Sim (ferramenta externa) | Leve | Custom node em `C:\ComfyUI\custom_nodes\` | Instalação manual via `git` |
| `cubiq/ComfyUI_IPAdapter_plus` | Consistência de identidade por referência | GPL-3.0 | Sim (nó externo ComfyUI) | 8GB VRAM (com SDXL) | Custom node em `C:\ComfyUI\custom_nodes\` | LoRA treinada (`ostris/ai-toolkit`) |
| `Wan-Video/Wan2.2` | Image-to-Video aberto de alta qualidade | Apache-2.0 | Sim | GPU 24GB+ VRAM (ou nuvem) | Node no ComfyUI via API | Parallax 2.5D + rig 2D |
| `tencent-ailab/IP-Adapter` | Consistência de identidade por folha | Apache-2.0 | Sim | GPU 12GB+ VRAM | Node no ComfyUI | LoRA do personagem |
| `instantX-research/InstantID` | Preservação facial por referência | Apache-2.0 | Sim | GPU 12GB+ VRAM | Node no ComfyUI | IP-Adapter + LoRA |
| `ostris/ai-toolkit` | Treino de LoRA do personagem | MIT | Sim | GPU 24GB VRAM (treino) | CLI offline por personagem | IP-Adapter com folha aprovada |
| `facebookresearch/sam2` | Segmentação/recorte personagem/fundo | Apache-2.0 | Sim | GPU 8GB+ VRAM | Serviço/CLI para camadas parallax | Recorte manual / alpha |
| **PuLID** | Consistência facial | InsightFace (Não-comercial) | **BLOQUEADO** | — | **Não usar em produção** | IP-Adapter + InstantID + LoRA |

---

## 4. Voz, Lip-Sync e Legenda

| Repositório | Papel | Licença | Uso Comercial | Hardware | Integração | Plano B |
|---|---|---|---|---|---|---|
| **VoiceStudio** | Voz principal local (clone/design) | Projeto local | Sim (conforme voz) | CPU/GPU local | `scripts/voicestudio-bridge.js` | `edge-tts` / `kokoro` / SAPI |
| `hexgrad/kokoro` | TTS local leve e rápido | Apache-2.0 | Sim | CPU ou GPU leve | Fallback local futuro | VoiceStudio / `piper` |
| `SWivid/F5-TTS` | Clonagem zero-shot local | MIT | Sim | GPU 6GB+ VRAM | Opcional via bridge | VoiceStudio |
| `rhasspy/piper` | TTS offline ultraleve | MIT | Sim | CPU | Fallback offline | Windows SAPI |
| `DanielSWolf/rhubarb-lip-sync` | Áudio → formas de boca A–H, X em JSON | MIT | Sim | CPU | CLI adaptador para 2D | Alinhador fonético `visemes.ts` |
| `m-bain/whisperX` | Timestamps por palavra/fonema | BSD-4-Clause | Sim | GPU/CPU | Bridge Python / CLI | `buildWordTimestamps` |
| `TMElyralab/MuseTalk` (v1.5) | Lip-sync sobre vídeo animado (boca/mandíbula) | Código: **MIT**; Pesos `musetalkV15/unet.pth`: uso comercial permitido (nota: treino inclui HDTF); `DWPose`: **Apache-2.0**; `sd-vae-ft-mse`: **MIT**; `Whisper`: **MIT** | Sim (verificar direitos de voz/imagem) | 8–15 GB VRAM (25 fps CFR + WAV 16 kHz mono) | Serviço Colab T4 / CLI Python | Rhubarb Lip Sync (para rig 2D em camadas) |
| `lightx2v/Wan2.2-Lightning` | LoRAs de destilação 4 passos (high/low) para Wan2.2 | **Apache-2.0** | Sim | Incluso no Wan2.2 GGUF | Folder `models/loras/` no ComfyUI | Wan2.2 sem LoRA (20+ passos) |
| `MeiGen-AI/InfiniteTalk` | Personagem falante longo | Apache-2.0 | Sim | GPU 24GB+ VRAM | Serviço nuvem/local | MuseTalk / Rhubarb |
| **Wav2Lip** | Lip-sync em vídeo | Não-comercial | **BLOQUEADO** | — | **Proibido em produção** | MuseTalk (MIT) / Rhubarb (MIT) |

---

## 5. Edição, Montagem e Bases Visuais de Apoio

| Ferramenta / Base | Papel | Licença | Uso Comercial | Observações |
|---|---|---|---|---|
| **FFmpeg / FFprobe** | Corte, mixagem, ducking, `ebur128` LUFS | LGPL/GPL | Sim | Base obrigatória de mídia |
| `mifi/editly` | Montagem declarativa | MIT | Sim | Referência para cortes rápidos |
| `WyattBlue/auto-editor` | Corte automático de silêncios | Unlicense | Sim | Utilitário opcional para brutos |
| `ManimCommunity/manim` | Cenas matemáticas/explicativas | MIT | Sim | Render externo MP4 para cenas `explainer` |
| Open Peeps / Humaaans / Kenney | Protótipos rápidos | CC0 | Sim | Só apoio/protótipo, nunca elenco final |
| unDraw | Ilustrações de apoio | Própria | Sim (sem treinar IA) | Proibido usar para treino de IA |
| Storyset | Ilustrações | Gratuita c/ crédito | Exige atribuição no gratuito | Evitar sem licença paga |

