---
name: reference-analysis
description: Processo de análise frame a frame de vídeos de referência com ffmpeg — extração de frames, identificação de paleta, tipografia, estilo de transições, ritmo e aplicação no projeto atual.
---

# Reference Analysis — Análise de Vídeos de Referência

Analisar referências profissionais é o ponto de partida para criar Motion Design de qualidade. Esta skill define o processo técnico para extrair insights aplicáveis de qualquer vídeo de referência.

---

## 1. Processo de Análise

### Passo 1: Extração de Frames
```powershell
# Criar diretório de frames para a referência
New-Item -ItemType Directory -Force "Referencias/ref_nome"

# Extrair 1 frame por segundo (análise de ritmo)
ffmpeg -i "Referencias/video_referencia.mp4" -vf "fps=1" -q:v 2 "Referencias/ref_nome/frame_%04d.jpg"

# Extrair frames em alta taxa para analisar transições específicas
# (exemplo: frame a frame dos segundos 3–5)
ffmpeg -i "Referencias/video_referencia.mp4" -vf "fps=60" -ss 3 -to 5 -q:v 2 "Referencias/ref_nome/transition_%04d.jpg"
```

### Passo 2: Metadados Técnicos
```powershell
# Obter todas as especificações do vídeo de referência
ffprobe -v error -show_entries format=duration,size:stream=width,height,r_frame_rate,codec_name -of json "Referencias/video.mp4"
```

---

## 2. Template de Análise de Referência

Após extrair os frames, registre a análise neste formato:

```markdown
## Análise: [Nome do Vídeo] — [Data]

### Especificações Técnicas
- Resolução: __ × __
- FPS: __
- Duração: __s
- Codec: __

### Estrutura Narrativa
| Timestamp | Cena | Elemento principal |
|---|---|---|
| 0–3s | Hook | ... |
| 3–8s | Desenvolvimento | ... |
| 8–13s | Clímax | ... |
| 13–15s | CTA | ... |

### Paleta de Cores Identificada
- Cor de fundo principal: #______
- Cor de destaque/acento: #______
- Cor de texto: #______
- Cor secundária: #______

### Tipografia Identificada
- Estilo da fonte principal: Geométrica sans / Serif / Monospace
- Peso: Bold (900) / Regular / Mixed
- Tamanho estimado título: __ rem
- Uppercase/Lowercase: __
- Letter spacing: apertado / normal / espaçado

### Estilo de Movimento
- Easing dominante: spring / expo.out / linear / outro
- Velocidade geral: rápido / médio / lento
- Tipo de entrada de texto: word / char / line / mask / outro
- Stagger entre elementos: __ frames estimados

### Transições Identificadas
- Tipo 1: ____ (timestamp: __s)
- Tipo 2: ____ (timestamp: __s)
- Duração média das transições: __ frames estimados

### Elementos Visuais Únicos
- [ ] Partículas
- [ ] Grid/grade em perspectiva
- [ ] Claymorphism (esferas 3D CSS)
- [ ] Gráficos de dados animados
- [ ] Cards em cascata
- [ ] Efeito terminal/código
- [ ] Ilustração SVG animada
- [ ] Elemento 3D (Three.js)
- Outros: ______

### Ícones e Gráficos
- Estilo: Outline monocromático / Filled / Ilustrativo / Emoji
- Tamanho estimado: __ px
- Animação: stroke-dashoffset / scale / fade / outro

### Ritmo e Sincronização com Áudio
- BPM estimado da música: __
- Entradas de elementos coincidindo com beats: Sim / Não
- Duração média por cena: __s

### O Que Posso Replicar no Projeto
1. ______
2. ______
3. ______

### O Que Seria Muito Complexo/Desnecessário
1. ______
```

---

## 3. Análises Já Realizadas — Referências do Projeto

### V0 (referencia00.mp4 — Supernova Studio / Pinterest AI Campaign)
- **Resolução:** 480×864 (proporção 9:16 vertical), 30fps, 36.12s
- **Estilo:** Campanha de Produto Premium / Lifestyle Tech (Supernova Studio)
- **Análise Frame a Frame:**
  - `0s–3s (Hook)`: Smartphone centralizado com Dynamic Island, rodeado por ícones translúcidos em glassmorphism flutuando com levitação orgânica. Dolly-in rápido com dispersão radial.
  - `3s–7s (Dilema & Grid)`: Fundo minimalista com névoa pastel ("Você só quer começar, né?"). Grid infinito de milhares de micro-glyphs vetoriais se expande em ondas a partir do centro.
  - `7s–11s (Carrossel Orbital)`: Galeria de fotos em anel 3D elíptico girando em torno da pergunta "mas por onde?". Contração concêntrica em ondas de choque para o logo central.
  - `11s–13s (macOS Dock & Cursor)`: Dock translúcida com ícones de aplicativos e cursor humanizado com física de Fitts' Law e clique realista.
  - `13s–17s (AI Search Pill & Waveform)`: Barra de pesquisa tipo iOS com visualizador de voz em barras de áudio coloridas pulsantes + transição com loader de esferas.
  - `17s–22s (3D Hands & Mockup)`: Celular em 3D em perspectiva segurado por mãos humanas navegando assistente interativo em grid com iluminação quente.
  - `22s–26s (Floating Idea Pills)`: Balões de ideias e dúvidas flutuando ao redor do celular com física de molas independentes (bobbing harmônico).
  - `26s–31s (Figma Bounding Box & Typography Slot Machine)`: Roleta de palavras com motion blur direcional atracando em "Salve", cursor posiciona caixa de seleção azul com 8 âncoras, digita " a_" e explode em "Salve a Vibe!" com tipografia extrudada 3D e elementos puffy 3D (flor e estrela infladas).
  - `31s–36s (Clímax & Particle Scatter)`: Logo do Pinterest se desintegra em centenas de fragmentos vetoriais balísticos e se reorganiza no logo final + estrela de IA.
- **Componentes criados no estúdio a partir desta referência:**
  - `FigmaBoundingBox`, `TypographySlotMachine`, `InteractiveDock`, `CircularGalleryRing`, `VoiceWaveformBar`, `ParticleDispersion`, `PuffyShapes3D`.

### V5 (WhatsApp Video 2026-10-28 at 10.02.02)
- **Resolução:** 1080×1920, 24fps, 53s
- **Estilo:** Tally fintech showreel — cenas rápidas de produto
- **Técnicas-chave:**
  1. Clay bubbles (esferas 3D via CSS radial-gradient com box-shadow profunda)
  2. Mascot bounce com spring physics
  3. "14 TABS" — texto em escala enorme com fundo colorido
  4. Cascading cards com spring staggered
  5. Notificação macOS com pill animado (Pause → Paused)
  6. Editorial serif italic + geometric sans bold (cena final)
  7. Terminal de código com typewriter + feed de comentários
- **Paleta:** Brancos, laranjas (#FF6D2A), roxos (#7B5CFF), verdes (#22C55E)
- **Componentes criados:** SaaSWindow, TallyMetricCard, CascadingCards, MacNotificationBubble, EditorialHeroTypography, PromptTerminalCTA

### V3 (10.00.48)
- **Resolução:** 576×1024, estilo: PicPay fintech 3D card
- **Técnicas:** Card 3D com perspectiva, Swiss minimalism, uma fonte, espaço negativo

### V4 (10.00.50)
- **Resolução:** 576×1024, estilo: Vantage SaaS dark mode
- **Técnicas:** Strikethrough text animado, Linear-style dark UI, cenas tipo "before/after"

### V1 (09.55.36)
- **Resolução:** 720×1280, 65s — Centrato Procedural OS
- **Técnicas:** Zero imagens, 100% código/texto, janelas de sistema operacional animadas

### V2 (09.55.54)
- **Resolução:** 720×1280, 160s — Prompt-to-code workflow
- **Técnicas:** Screencast + code animation, Remotion preview integrado ao vídeo

---

## 4. Regras de Análise Honesta

- **NUNCA afirme ter analisado completamente um vídeo sem extração de frames**
- Se você apenas viu alguns frames, diga "análise parcial"
- Não invente técnicas que não são visíveis no vídeo
- Se a técnica for ambígua (ex: "parece claymorphism mas pode ser 3D real"), registre a ambiguidade
- Priorize técnicas que podem ser replicadas no stack atual (Remotion + CSS + Three.js)

---

## 5. Aplicando a Análise no Projeto

Após analisar, documente a correlação:

```markdown
## Aplicações no MotionStudio AI

| Técnica da referência | Implementação no projeto | Status |
|---|---|---|
| Clay bubbles | CSS radial-gradient + box-shadow em esferas | Implementado |
| Cascading cards | CascadingCards.tsx com spring physics | Implementado |
| Editorial serif+sans | EditorialHeroTypography.tsx | Implementado |
| Particle field | ParticleField2D.tsx | Existente |
| Glitch transition | CinematicFlash.tsx + glitch CSS | Parcial |
```

