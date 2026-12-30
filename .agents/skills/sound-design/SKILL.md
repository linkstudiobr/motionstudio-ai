---
name: sound-design
description: AudioController para Remotion — fade in/out por frames, volume por cena, sincronização com beats visuais, validação de streams de áudio com ffprobe e boas práticas de sound design.
---

# Sound Design — Áudio Profissional com Remotion

O áudio é 50% da experiência de um vídeo. Esta skill define como integrar, sincronizar e validar áudio no MotionStudio AI.

---

## 1. AudioController — Componente Principal

```tsx
import { AudioController } from '../components/audio/AudioController';

// Áudio com fade in na entrada e fade out antes do fim
<AudioController
  src={staticFile('audio/background_track.mp3')}
  volume={0.7}
  fadeInFrames={30}       // 0.5s de fade in a 60fps
  fadeOutFrames={60}      // 1s de fade out a 60fps
  startFrom={0}           // frame de início do áudio
/>
```

---

## 2. Audio Nativo do Remotion

```tsx
import { Audio, staticFile } from 'remotion';

// Básico
<Audio src={staticFile('audio/narration.mp3')} />

// Com controle de volume e timing
<Audio
  src={staticFile('audio/beat.mp3')}
  volume={(f) => {
    // Fade in nos primeiros 30 frames
    if (f < 30) return f / 30 * 0.8;
    // Volume cheio
    if (f < 840) return 0.8;
    // Fade out nos últimos 60 frames (de 840 a 900)
    return ((900 - f) / 60) * 0.8;
  }}
  startFrom={0}
  endAt={900} // frame de corte
/>
```

---

## 3. Volume por Cena (automação de volume)

```tsx
import { useCurrentFrame } from 'remotion';

// Estrutura de automação de volume
const getVolumeAtFrame = (frame: number): number => {
  // Cena 1 (0–180): fade in
  if (frame < 30) return frame / 30 * 0.6;
  // Cena 1–3 (30–540): volume padrão
  if (frame < 540) return 0.6;
  // Cena 4 (540–600): acento no clímax
  if (frame < 600) return 0.85;
  // Cena final (600–840): baixar para narração
  if (frame < 840) return 0.4;
  // Fade out final
  return ((900 - frame) / 60) * 0.4;
};

<Audio
  src={staticFile('audio/background.mp3')}
  volume={(f) => getVolumeAtFrame(f)}
/>
```

---

## 4. Sincronização com Beats Visuais

### Calculando frames por beat
```ts
// Para uma música de 120 BPM a 60fps:
const BPM = 120;
const FPS = 60;
const framesPerBeat = (FPS * 60) / BPM; // = 30 frames por beat

// Beats em frames:
const beats = Array.from({ length: 30 }, (_, i) => Math.round(i * framesPerBeat));
// [0, 30, 60, 90, 120, ...]

// Use esses frames como pontos de entrada de animação
```

### Entradas sincronizadas com beat
```tsx
// Elemento entra exatamente no beat 3 (frame 90 a 120 BPM / 60 FPS)
const beatFrame = 90; // frame do beat
const entryProgress = spring({
  frame: frame - beatFrame,
  fps,
  config: { damping: 12, stiffness: 200, mass: 0.5 },
});
```

---

## 5. Narração e Trilha Simultâneas

```tsx
// Narração em volume alto, trilha mais baixa
<>
  {/* Trilha sonora de fundo */}
  <Audio
    src={staticFile('audio/background_music.mp3')}
    volume={(f) => {
      // Ducking: abaixa durante narração (frames 60–540)
      if (f > 60 && f < 540) return 0.2;
      return 0.6;
    }}
  />

  {/* Narração principal */}
  <Audio
    src={staticFile('audio/narration.mp3')}
    startFrom={60} // começa 1s depois da abertura
    volume={1.0}
  />
</>
```

---

## 6. Efeitos Sonoros por Cena

```tsx
// Efeito sonoro pontual: aparece apenas por 2s
<Sequence from={180} durationInFrames={120}>
  <Audio
    src={staticFile('audio/sfx_whoosh.mp3')}
    volume={0.7}
  />
</Sequence>

// Múltiplos efeitos com Sequence
<>
  <Sequence from={0} durationInFrames={30}>
    <Audio src={staticFile('audio/sfx_intro.mp3')} volume={0.8} />
  </Sequence>
  <Sequence from={180} durationInFrames={12}>
    <Audio src={staticFile('audio/sfx_impact.mp3')} volume={1.0} />
  </Sequence>
  <Sequence from={600} durationInFrames={30}>
    <Audio src={staticFile('audio/sfx_reveal.mp3')} volume={0.9} />
  </Sequence>
</>
```

---

## 7. Assets de Áudio Recomendados

Formatos aceitos pelo Remotion: `MP3`, `WAV`, `OGG`, `AAC`, `M4A`

Fontes gratuitas e legais:
- **Pixabay Music** (pixabay.com/music) — royalty-free, uso comercial permitido
- **Free Music Archive** (freemusicarchive.org) — verificar licença CC por faixa
- **Mixkit** (mixkit.co) — SFX e trilhas, licença comercial free
- **ZapSplat** (zapsplat.com) — SFX, requer conta gratuita

---

## 8. Validação de Áudio com ffprobe

```powershell
# Verificar streams de áudio do arquivo renderizado
ffprobe -v error -show_streams -select_streams a -of json "renders/video.mp4"

# Campos a verificar:
# codec_name: "aac"
# sample_rate: "44100" ou "48000"
# channels: 2 (stereo)
# duration: deve corresponder ao video
```

---

## 9. Checklist de Qualidade de Áudio

- [ ] Fade in no início (min. 20 frames) — sem click de áudio abrupto
- [ ] Fade out no final (min. 30 frames) — nunca cortar abruptamente
- [ ] Volume da trilha < volume da narração quando ambas coexistirem
- [ ] Nenhum frame de áudio além de `durationInFrames` da composição
- [ ] ffprobe confirma: codec AAC, 2 canais, duração correta
- [ ] Arquivo de áudio em `public/audio/` — nunca em `src/`
- [ ] Sincronização visual-auditiva testada no preview antes de renderizar

