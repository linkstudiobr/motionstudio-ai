---
name: pro-rendering
description: Processo profissional de renderização — comando render-video.js, validação ffprobe completa, padrões de entrega (60fps, Full HD, H.264+AAC), bitrate check e diagnóstico de falhas.
---

# Pro Rendering — Renderização Profissional

O vídeo final só existe quando o arquivo MP4 está validado. Esta skill define o processo completo desde o comando de render até a entrega do arquivo.

---

## 1. Comando de Renderização Padrão

```powershell
# Formato: node scripts/render-video.js <CompositionId> <filename.mp4>
node scripts/render-video.js TallyStudioReel tally_studio_v1.mp4

# O script realiza:
# 1. Renderização via npx remotion render
# 2. Validação automática via validate-video.js (ffprobe)
# 3. Relatório de especificações técnicas
```

---

## 2. Opções Avançadas de Renderização

```powershell
# Com controle manual de concorrência
npx remotion render TallyStudioReel renders/tally_studio_v1.mp4 --concurrency=4

# Preview rápido (1/4 da resolução, primeiros 60 frames = 1s)
npx remotion render TallyStudioReel renders/preview.mp4 --scale=0.25 --frames=0-60

# Render de trecho específico (para testar correção)
npx remotion render TallyStudioReel renders/test_fix.mp4 --frames=300-500

# 4K (se necessário)
npx remotion render MyComposition4K renders/video_4k.mp4
# (A composição deve ter width: 3840, height: 2160 no Root.tsx)
```

---

## 3. Validação Obrigatória com ffprobe

**Todo render final DEVE ser validado antes de ser entregue.**

```powershell
# Validação completa
ffprobe -v error -show_entries format=duration,size,bit_rate:stream=width,height,r_frame_rate,codec_name,codec_type,sample_rate,channels -of json "renders/arquivo.mp4"
```

### Checklist de Validação

```
RESOLUCAO:
  vertical 9:16  → width=1080,  height=1920  ✓
  horizontal 16:9 → width=1920, height=1080  ✓
  quadrado 1:1   → width=1080,  height=1080  ✓
  minimo absoluto → nenhuma dimensão < 1280  ✓

FPS:
  r_frame_rate = "60/1"  ✓
  (se aparecer "30/1" — problema, verificar fps na composição)

VIDEO CODEC:
  codec_name = "h264"  ✓

AUDIO (quando existir):
  codec_name = "aac"  ✓
  channels = 2 (stereo)  ✓
  sample_rate = "44100" ou "48000"  ✓

DURACAO:
  duration ≈ duração planejada ± 0.5s  ✓

TAMANHO:
  15s 9:16 60fps ≈ 2MB–8MB  (normal)
  30s 16:9 60fps ≈ 8MB–20MB (normal)
  > 100MB para < 60s = bitrate excessivo  ✗
```

---

## 4. Configuração da Composição (Root.tsx)

```tsx
// PADRÃO OBRIGATÓRIO — 60 FPS, Full HD
<Composition
  id="NomeDaComposicao"
  component={NomeDaComposicao}
  durationInFrames={900}  // 15s × 60fps
  fps={60}                // SEMPRE 60
  width={1080}            // 9:16 vertical
  height={1920}
  defaultProps={{
    // props padrão se necessário
  }}
/>

// Para 16:9
<Composition
  id="NomeDaComposicaoHD"
  component={NomeDaComposicaoHD}
  durationInFrames={1800}  // 30s × 60fps
  fps={60}
  width={1920}
  height={1080}
/>
```

---

## 5. Configuração remotion.config.ts

```ts
import { Config } from '@remotion/cli/config';

// Qualidade de frame intermediário
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(90);  // 90 = boa qualidade, menor tamanho que 100

// Escala (1 = resolução completa)
Config.setScale(1);

// Renderizador WebGL — ANGLE funciona melhor no Windows
Config.setChromiumOpenGlRenderer('angle');
```

---

## 6. Vídeos Renderizados e Validados — Histórico

| Arquivo | Composição | Resolução | FPS | Duração | Tamanho | Status |
|---|---|---|---|---|---|---|
| `school_security_upgraded.mp4` | SchoolSecurityReel | 1080×1920 | 30fps | 15.02s | 7.28MB | ✓ |
| `procedural_motion_upgraded.mp4` | ProceduralMotionReel | 1080×1920 | 30fps | 15.00s | 3.40MB | ✓ |
| `tally_studio_reel_60fps.mp4` | TallyStudioReel | 1080×1920 | 60fps | 15.02s | 3.19MB | ✓ |

---

## 7. Diagnóstico de Falhas Comuns

### Render travado / muito lento
```powershell
# Testar com concorrência 1
npx remotion render MinhaComp renders/test.mp4 --concurrency=1 --frames=0-30

# Se funcionar, aumentar gradualmente: --concurrency=2, então 4, então 7
```

### Erro "Cannot find module"
```
Verificar importações no arquivo TSX — caminhos relativos corretos?
Rodar: npm run typecheck
Corrigir todos os erros antes de renderizar
```

### Vídeo renderizado com FPS errado (30 em vez de 60)
```
Verificar fps: 60 na Composition em Root.tsx
Verificar se a composição foi atualizada corretamente
```

### Tamanho de arquivo muito grande (> 50MB para 15s)
```powershell
# Re-encode com bitrate controlado
ffmpeg -i "renders/video_grande.mp4" -c:v libx264 -crf 23 -preset medium -c:a aac -b:a 128k "renders/video_otimizado.mp4"
```

### Áudio ausente no arquivo final
```
Verificar se o arquivo de áudio está em public/audio/ (não em src/)
Verificar se staticFile() está importado corretamente
Verificar se a Sequence de áudio está dentro dos durationInFrames
```

---

## 8. Entrega Final

Ao entregar um vídeo, sempre inclua:

```markdown
## Video entregue: [Nome]

**Arquivo:** `renders/nome_do_arquivo.mp4`
**Composição:** NomeDaComposicao
**Resolucao:** 1080 × 1920 (9:16 vertical)
**FPS:** 60
**Duracao:** 15.02s
**Tamanho:** 3.19 MB
**Video codec:** H.264
**Audio codec:** AAC (quando aplicável)
**Renderizado em:** ~25s (7x concorrência)

Para assistir: abra o arquivo em qualquer player de mídia.
Para editar: ajuste as props em src/compositions/NomeDaComposicao.tsx e re-renderize.
```

