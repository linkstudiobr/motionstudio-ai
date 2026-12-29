---
name: technical-render-quality-auditor
description: Auditoria técnica de integridade de renderização, validação de taxa exata de 60.00 FPS, conformidade de codecs H.264/AAC e ausência de glitches ou artefatos.
---

# TECHNICAL RENDER QUALITY AUDITOR

Auditor técnico de especificações de render, containers, codecs e integridade de arquivo de vídeo no **Master Motion Design System**.

## 1. Escopo e Diretrizes de Auditoria

Esta skill realiza a inspeção técnica de pós-processamento e arquivo de saída:
- **Taxa de Quadros Mandatória (60.00 FPS)**:
  - Inspeção via `ffprobe` confirmando `r_frame_rate: "60/1"`.
  - Zero tolerância para 24, 25 ou 30 FPS nos novos masters do estúdio.
- **Resolução e Pixel Aspect Ratio**:
  - Vertical 9:16: $1080 \times 1920$ pixels reais com proporção 1:1 (quadrado).
  - Horizontal 16:9: $1920 \times 1080$ pixels reais.
- **Padrão de Codecs e Compatibilidade Mobile**:
  - Vídeo: H.264 (AVC High Profile @ Level 4.2 ou superior), pixel format `yuv420p` para compatibilidade universal em navegadores e smartphones.
  - Áudio: AAC-LC estéreo a 48000 Hz, bitrate mínimo de 192 kbps.
- **Ausência de Corrupção e Glitches**:
  - Duração de áudio e vídeo rigorosamente idênticas ($\Delta \le 0.05s$), evitando telas pretas ao final ou corte súbito de áudio.
  - Zero quadros congelados (stutter) ou artefatos de macroblocos decorrentes de compressão excessiva.

## 2. Regras e Critérios de Reprovação
- Arquivo com taxa de quadros diferente de 60 FPS.
- Pixel format incompatível (`yuv444p` que não reproduz em iPhones).
- Dessincronia de duração entre os streams de vídeo e áudio do container MP4.

