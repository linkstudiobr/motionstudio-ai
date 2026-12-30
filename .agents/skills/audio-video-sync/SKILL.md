---
name: audio-video-sync
description: Metodologia e processo automatizado para sincronização milimétrica de motion graphics com locuções reais e gravações de tela em vídeo (captura de software/app). Use sempre que precisar animar textos, títulos, cards, contadores e mockups sincronizados com um áudio ou vídeo existente.
---

# Skill: Sincronização Áudio-Visual Milimétrica (Audio-Video Sync)

Esta skill estabelece o protocolo técnico definitivo do **MotionStudio AI** para criar animações de Motion Graphics sincronizadas com áudio falado (locução/narração) e gravações reais de tela de aplicativos, websites ou softwares.

---

## 1. O Problema Comum de Dessincronização

Quando criamos motion design baseado em gravações reais de tela e locuções:
1. **Erro de Estimativa Humana**: Presumir durações em blocos redondos (ex: "cada cena tem 15s") faz com que os títulos e badges fiquem atrasados ou adiantados em relação à tela real do celular.
2. **Armadilha do Frame Relativo do Remotion**: Dentro de `<Sequence from={X}>`, o hook `useCurrentFrame()` é resetado para `0`. Passar frames absolutos (ex: `startFrame={4440}`) para componentes dentro de uma Sequence faz a animação travar ou nunca disparar.
3. **Imagens Estáticas vs. Telas Vivas**: Usar imagens estáticas para representar software faz o vídeo parecer congelado. É obrigatório usar `<OffthreadVideo>` dentro do mockup.

---

## 2. Protocolo de 4 Etapas para Sincronia Milimétrica

### Etapa 1 — Detecção Automatizada de Cortes de Tela (Scene Detection)
Execute o filtro de análise de cena do FFmpeg sobre o vídeo de gravação de tela:
```powershell
ffmpeg -i "public/video/gravacao.mp4" -vf "select='gt(scene,0.12)',metadata=print:file=renders/scene_cuts.txt" -f null -
```
O script gera os timestamps exatos (em segundos e milissegundos) de cada clique, troca de tela e abertura de aba.

### Etapa 2 — Detecção de Silêncios e Limites de Fala (Speech Boundaries)
Execute o analisador de silêncio para mapear onde cada frase começa e termina:
```powershell
ffmpeg -i "public/audio/locucao.mp3" -af silencedetect=noise=-28dB:d=0.35 -f null -
```
Cruze os momentos de silêncio com as mudanças de tela para obter a **Matriz de Sincronia Temporal**.

### Etapa 3 — Construção da Matriz de Sincronia (Sync Matrix)
Defina a tabela de correspondência frame a frame (considerando a taxa obrigatória de 60 FPS):

```ts
// Exemplo de Matriz Temporal a 60 FPS
const SCENE_TIMINGS = {
  CENA_1_DOR:        { startSec: 0.0,   endSec: 15.4,  startFrame: 0,    endFrame: 924 },
  CENA_2_SOLUCAO:    { startSec: 15.4,  endSec: 37.0,  startFrame: 924,  endFrame: 2220 },
  CENA_3_DEMO_PASSO: { startSec: 37.0,  endSec: 49.3,  startFrame: 2220, endFrame: 2958 },
  CENA_4_AUTOMACAO:  { startSec: 49.3,  endSec: 64.5,  startFrame: 2958, endFrame: 3870 },
  CENA_5_FINANCEIRO: { startSec: 64.5,  endSec: 87.5,  startFrame: 3870, endFrame: 5250 },
  CENA_6_MARKETING:  { startSec: 87.5,  endSec: 104.5, startFrame: 5250, endFrame: 6270 },
  CENA_7_CTA_FINAL:  { startSec: 104.5, endSec: 124.6, startFrame: 6270, endFrame: 7477 },
};
```

### Etapa 4 — Arquitetura de Componentes por Frame Global Absoluto
Para evitar o bug de Sequence do Remotion:
1. Obtenha o `frame` global no topo da composição: `const frame = useCurrentFrame();`.
2. Controle a visibilidade de títulos e badges diretamente por intervalos do frame global:
   ```tsx
   {frame >= 2958 && frame < 3870 && (
     <TituloCena />
   )}
   ```
3. Passe `startFrame` e `endFrame` absolutos para badges flutuantes. O componente de badge deve calcular sua interpolação a partir de `frame - startFrame` e sair com `endFrame`.
4. Contadores numéricos (`AnimatedCounter`): calcule o progresso diretamente no intervalo da fala do locutor:
   ```tsx
   const progress = interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
     extrapolateLeft: 'clamp',
     extrapolateRight: 'clamp',
     easing: EASINGS.easeOutExpo,
   });
   const valorAtual = Math.round(interpolate(progress, [0, 1], [0, valorFinal]));
   ```

---

## 3. Regras para Telas e Mockups de Celular/Desktop

1. **Vídeo Contínuo**:
   - Utilize `<OffthreadVideo src={...} muted />` dentro do mockup para que o Chromium renderize determinística e paralelamente cada frame sem gaguejar.
   - O vídeo deve correr sincronizado com o áudio original.
2. **Foco e Estabilidade**:
   - Na fase de apresentação do produto e explicação de telas complexas, o celular **deve dar zoom de aproximação** e **ficar 100% estático** (`rotationY: 0`, `rotationX: 0`, `bobbing: false`).
   - Balanços 3D só devem ser usados em aberturas dramáticas ou transições de impacto, nunca durante a leitura de interfaces ricas.
3. **Safe Area & Badges Flutuantes**:
   - Posicione os badges externos respeitando as margens laterais de 45px para nunca serem cortados em visualizações móveis do Instagram/TikTok.

---

## 4. Checklist de Verificação Obrigatória

- [ ] Os cortes de cena do vídeo original foram extraídos numericamente com FFmpeg.
- [ ] Os limites de fala da narração foram cruzados com os cortes de cena.
- [ ] Nenhum badge ou título permanece na tela depois que a gravação do celular mudou de assunto.
- [ ] O contador numérico sobe animado de zero até o valor alvo no exato momento da fala.
- [ ] O celular fica estável e sem trepidação durante o foco na interface do sistema.
- [ ] Renderizado a 60 FPS e validado com extração de frames de amostragem via FFmpeg.

