# Relatório Técnico: Rota de Arte 2D de Alto Nível vs. Rig Determinístico (Fase 5)

**Data:** 29/12/2026  
**Objetivo:** Documentar com transparência o que cada rota entrega hoje no repositório, custos/hardware da rota de IA (ComfyUI + Flux + IP-Adapter/LoRA + Wan2.2 + SAM2) e onde a rota determinística ainda difere da referência pintada à mão.

---

## 1. Comparação Lado a Lado das Rotas

| Critério | Rota A: Arte IA Consistente (ComfyUI + Wan2.2) | Rota B: Rig Determinístico (Remotion + 23 Ossos + Rhubarb) | Rota Híbrida Recomendada |
|---|---|---|---|
| **Qualidade pictórica / traço** | Nível máximo (ilustração pintada, iluminação rica, textura orgânica) | Vetorial/3D estilizado limpo, menos orgânico que pintura frame a frame | Cenário e keyframe pintados via IA + câmera/parallax/legenda determinísticos |
| **Consistência de personagem** | Média-alta (exige folha aprovada + IP-Adapter + LoRA treinada) | **100% determinística** (mesmo modelo/rig em todas as cenas) | Folha aprovada na Bíblia 2D + LoRA para planos fechados + rig para atuação rápida |
| **Controle de lip-sync & edição** | Requer re-geração ou pós-processamento (MuseTalk MIT) | **Frame exato (0 frame drift)** via `visemes.ts` / Rhubarb | Áudio + legenda + visemas determinísticos |
| **Tempo por cena (10s @ 60fps)** | ~2 a 6 min/cena em GPU 24GB (geração + i2v + upscale) | **~5 a 15 segundos/cena** em CPU/GPU comum | 10–15s no preview; geração IA só nas cenas-chave aprovadas |
| **Hardware / Custo** | Local: RTX 3090/4090 (24GB VRAM). Nuvem: ~US$ 0,05–0,25 por cena | Local: qualquer PC com Chromium/Node (custo zero por cena) | Preview gratuito; custo de GPU só no render de arte final |

---

## 2. Onde a Rota Determinística Ainda Perde para a Referência (Honestidade Técnica)

1. **Riqueza pictórica de fundo e dobras de roupa:** Um rig vetorial ou 3D low-poly não reproduz sozinho pinceladas de pintura digital, dobras dinâmicas de tecido e iluminação atmosférica complexa sem shaders pesados ou arte pré-pintada.
2. **Atuação facial sutil:** Sem um workflow ComfyUI + LoRA/Wan2.2 ativo (ou DragonBones/OpenToonz com desenho quadro a quadro), a atuação de preview no Remotion usa poses/expressões discretas e troca de visemas.
3. **O que falta para igualar 100%:** Conectar uma instância local ou em nuvem do **ComfyUI** (GPU 24GB VRAM) usando os prompts mestres de `characters/biblia-2d/prompts-mestres.json`, treinar a LoRA dos protagonistas aprovados com `ostris/ai-toolkit` (MIT) após sua aprovação da Bíblia Visual, e compor as camadas segmentadas via `sam2` dentro do mesmo `StoryReel` (sem alterar o JSON do vídeo).

