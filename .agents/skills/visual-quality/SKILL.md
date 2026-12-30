---
name: visual-quality
description: Inspeção de qualidade visual — extração de frames com ffmpeg, checklist de legibilidade, detecção de frames pretos/congelados, sincronização áudio-imagem, validação com ffprobe e processo de re-render após correções.
---

# Visual Quality — Controle de Qualidade Visual

Um vídeo só está concluído após passar pela inspeção de qualidade. Esta skill define o processo completo de extração de frames, análise visual e validação técnica.

---

## 1. Extração de Frames com FFmpeg

### Extrair todos os frames (um por segundo)
```powershell
ffmpeg -i "renders/video.mp4" -vf "fps=1" "renders/frames/frame_%04d.jpg"
```

### Extrair frames em pontos específicos (transições, início, fim)
```powershell
# Frame de abertura (0.5s)
ffmpeg -ss 0.5 -i "renders/video.mp4" -frames:v 1 "renders/frames/opening.jpg"

# Transição entre cenas (ex: 3.0s)
ffmpeg -ss 3.0 -i "renders/video.mp4" -frames:v 1 "renders/frames/transition_1.jpg"

# Clímax/ponto de maior impacto
ffmpeg -ss 8.5 -i "renders/video.mp4" -frames:v 1 "renders/frames/climax.jpg"

# Frame final (0.5s antes do fim)
ffmpeg -sseof -0.5 -i "renders/video.mp4" -frames:v 1 "renders/frames/ending.jpg"
```

### Extrair todos os frames para análise completa
```powershell
# A 60fps = 1 frame por segundo = 900 frames totais em 15s
# Extrair a 2fps para análise rápida:
ffmpeg -i "renders/video.mp4" -vf "fps=2" -q:v 2 "renders/frames/f_%04d.jpg"
```

---

## 2. Validação Técnica com ffprobe

```powershell
# Validação completa
ffprobe -v error -show_entries format=duration,size,bit_rate:stream=width,height,r_frame_rate,codec_name,codec_type -of json "renders/video.mp4"
```

### Interpretando os resultados

```json
{
  "streams": [
    {
      "codec_name": "h264",      // CORRETO (H.264)
      "codec_type": "video",
      "width": 1080,             // CORRETO (1080x1920 para 9:16)
      "height": 1920,
      "r_frame_rate": "60/1"    // CORRETO (60 FPS real)
    },
    {
      "codec_name": "aac",       // CORRETO (AAC para áudio)
      "codec_type": "audio"
    }
  ],
  "format": {
    "duration": "15.016667",    // CORRETO (~15 segundos)
    "size": "3186241",          // tamanho em bytes (~3MB para 15s)
    "bit_rate": "1698730"       // bitrate em bps
  }
}
```

### Flags de Erro

| Campo | Valor esperado | Flag de problema |
|---|---|---|
| `codec_name` (video) | `h264` | qualquer outro codec |
| `width` x `height` | 1080×1920 ou 1920×1080 | < 1280 em qualquer dimensão |
| `r_frame_rate` | `60/1` | `30/1` ou outro |
| `duration` | dentro de ±0.5s do planejado | diferença > 1s |
| stream de áudio | presente | ausente quando deveria ter áudio |

---

## 3. Checklist de Inspeção Visual

### Abertura (primeiros 2 segundos)
- [ ] Não começa com frame preto vazio por mais de 0.5s
- [ ] Background aparece antes do texto
- [ ] Primeira animação é fluida (sem salto)
- [ ] Legível em 9:16: títulos >= 4.5rem

### Transições
- [ ] Sem frames pretos não intencionais entre cenas
- [ ] Duração da transição condizente com o ritmo do áudio
- [ ] Nenhuma cena "pisca" brevemente no lugar errado

### Clímax / Ponto de maior impacto
- [ ] Elemento principal está centralizado e legível
- [ ] Animação está no estado correto neste frame
- [ ] Contraste texto/fundo >= 4.5:1

### Cena Final / CTA
- [ ] CTA visível por pelo menos 2s completos (120 frames a 60fps)
- [ ] Fade out suave (não corte abrupto)
- [ ] Áudio com fade out (não corte)

### Geral
- [ ] Nenhum emoji visível no vídeo
- [ ] Nenhum elemento cortado pela borda do frame
- [ ] Tipografia sem overflow ou quebra de linha não intencional
- [ ] Cores saturadas com consistência entre cenas
- [ ] Nenhuma vibração/jitter em elementos que deveriam estar estáticos

---

## 4. Detecção de Frames Problemáticos

```powershell
# Detectar frames muito escuros (potencialmente pretos)
ffmpeg -i "renders/video.mp4" -vf "blackdetect=d=0.1:pic_th=0.10" -f null - 2>&1

# Detectar frames congelados
ffmpeg -i "renders/video.mp4" -vf "freezedetect=n=0.001:d=0.5" -f null - 2>&1
```

---

## 5. Processo de Correção e Re-render

Ao encontrar um problema:

1. **Identifique o frame** com problema (anote o timestamp exato)
2. **Calcule o frame index**: `frame = timestamp_segundos * fps`
3. **Localize a cena** correspondente em `src/compositions/` ou `src/scenes/`
4. **Corrija o código** (tipografia, animação, layout)
5. **Rode `npm run typecheck`** — zero erros antes de renderizar
6. **Renderize preview** do trecho corrigido:
   ```powershell
   npx remotion render MinhaComp renders/preview_fix.mp4 --frames=frameInicio-frameFim
   ```
7. **Valide o trecho** com ffprobe e frame extraction
8. **Renderize completo** se o trecho estiver correto

---

## 6. Métricas de Qualidade Aceitáveis

| Métrica | Mínimo aceitável | Ideal |
|---|---|---|
| Resolução | 1280×720 | 1920×1080 ou 1080×1920 |
| FPS real | 60/1 | 60/1 |
| Bitrate vídeo | > 1.5 Mbps | 3–8 Mbps |
| Codec vídeo | H.264 | H.264 |
| Codec áudio | AAC | AAC 128kbps+ |
| Duração | ±0.5s do planejado | exata |
| Frames pretos | 0 não intencionais | 0 |
| Emojis visíveis | 0 | 0 |

