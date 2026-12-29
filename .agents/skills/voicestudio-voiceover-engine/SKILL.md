---
name: voicestudio-voiceover-engine
description: Governa a síntese de voz local, clonagem de vozes (voice cloning), voice design e decupagem fonética para narração de vídeos e comerciais no MotionStudio AI utilizando o VoiceStudio (debpalash/VoiceStudio). Mapeia automaticamente locuções para a taxa de 60 FPS e sincroniza legendas e batidas visuais.
---

# Skill: VoiceStudio Voiceover Engine

Esta skill estabelece o **VoiceStudio** (`debpalash/VoiceStudio`) como o motor nativo e local de síntese de áudio, clonagem vocal, voice design e transcrição fonética (WhisperX) do **MotionStudio AI**.

---

## 1. Visão Geral e Capacidades

O **VoiceStudio** é uma suíte completa de áudio por inteligência artificial executada localmente no computador, sem custos de API ou limites de caracteres na nuvem:

1. **Text-to-Speech (TTS) com Vozes Profissionais**:
   - Geração de falas naturais e expressivas em centenas de idiomas, com ênfase em português do Brasil (`pt-BR`).
2. **Clonagem Vocal Local (Voice Cloning)**:
   - Clona a voz de clientes, fundadores ou apresentadores a partir de uma amostra de áudio (10 a 30 segundos de WAV).
   - Reutilização através de perfis persistentes (`--profile-id`).
3. **Voice Design via Prompt**:
   - Desenho de novos timbres a partir de instruções em linguagem natural (ex: *"locutor de comercial de TV enérgico, tom grave e sofisticado"*).
4. **Transcrição & Decupagem Fonética (WhisperX)**:
   - Extrai transcrições com timestamps exatos no nível da palavra para alimentar o `audio-motion-sync` e as legendas animadas do Remotion (`remotion-captions`).
5. **Cálculo Determinístico de Duração a 60 FPS**:
   - Toda locução gerada tem sua duração em segundos medida via `ffprobe` e convertida para o número exato de quadros:
     $$\text{durationInFrames} = \text{round}(\text{durationSec} \times 60)$$

---

## 2. Comandos do Bridge (`scripts/voicestudio-bridge.js`)

A ponte de integração do estúdio abstrai a comunicação com a API local (`127.0.0.1:58391`) e com a CLI oficial `voicestudio-cli`:

### Verificar Status do Backend
```bash
node scripts/voicestudio-bridge.js status
```

### Listar Vozes e Perfis Disponíveis
```bash
node scripts/voicestudio-bridge.js voices
```

### Geração via Código / Script Node.js
```javascript
const { generateVoiceover } = require('../scripts/voicestudio-bridge');

const audioInfo = generateVoiceover({
  text: 'Com o LinkStudio, você economiza tempo e fecha mais clientes.',
  outputPath: 'public/audio/locucao_linkstudio.wav',
  voice: 'Narrator',
  // Ou perfil clonado: profileId: 1,
  // Ou voice design: designPrompt: 'locutor jovem, enérgico e publicitário',
  fps: 60
});

console.log(`Duração: ${audioInfo.durationSec}s | Frames: ${audioInfo.durationFrames}`);
```

---

## 3. Workflow de Produção com Locução

```mermaid
flowchart TD
    A["1. Roteiro & Decupagem Textual<br/>Texto dividido por atos/cenas"] --> B["2. Síntese via VoiceStudio<br/>voicestudio-cli say / clone / design"]
    B --> C["3. Medição & Mapeamento 60 FPS<br/>ffprobe calcula frames exatos"]
    C --> D["4. Transcrição WhisperX<br/>Timestamps de palavras"]
    D --> E["5. Composição Remotion<br/>Sincronismo milimétrico áudio-visual"]
    E --> F["6. Renderização Determinística<br/>60 FPS Full HD"]
```

---

## 4. Como Executar o VoiceStudio no Computador

Para síntese local com modelos neurais acelerados por GPU:
1. Baixe o instalador do **VoiceStudio** em [voicestudio.sh](https://voicestudio.sh) ou compile a partir do repositório oficial [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio).
2. Abra o aplicativo Voice Studio no Windows/macOS. O backend local iniciará automaticamente na porta local.
3. Se o aplicativo não estiver aberto, o estúdio utiliza automaticamente o **fallback inteligente de alta fidelidade** (`edge-tts`), garantindo que o pipeline de animação nunca seja interrompido.

