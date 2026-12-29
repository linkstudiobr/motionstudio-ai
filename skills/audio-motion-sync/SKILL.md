---
name: audio-motion-sync
description: Sincronização áudio-visual milimétrica, mapeamento de batidas da trilha sonora, detecção de cortes por locução via FFmpeg e matriz temporal global a 60 FPS para o MotionStudio AI.
---

# Skill: Audio & Motion Synchronization

Esta skill governa a sincronização temporal, o ritmo musical e a harmonia entre trilha sonora, locução e animação no **MotionStudio AI**.

---

## 1. Princípio Fundamental: Musicalidade e Intencionalidade

> **Regra de Ouro**: A animação não deve tentar coincidir mecanicamente com cada micro-batida aleatória da música (o que gera poluição e cansaço visual). O movimento deve marcar os **pontos de inflexão dramática**: mudanças de cena, impactos de palavras-chave, revelações de mockups e clímax de CTA.

---

## 2. A Matriz Temporal a 60 FPS

Todos os eventos visuais devem ser registrados em uma matriz de frames absolutos antes de codificar as cenas:

```ts
const TIMELINE = {
  CENA_1_HOOK:        { start: 0,    end: 360  }, // 0s a 6s
  CENA_2_PROBLEMA:    { start: 360,  end: 900  }, // 6s a 15s
  CENA_3_VIRADA:      { start: 900,  end: 1500 }, // 15s a 25s
  CENA_4_BENEFICIOS:  { start: 1500, end: 2400 }, // 25s a 40s
  CENA_5_COMPARACAO:  { start: 2400, end: 2940 }, // 40s a 49s
  CENA_6_CLIMAX_CTA:  { start: 2940, end: 3600 }, // 49s a 60s
};
```

---

## 3. Extração e Análise com FFmpeg

Quando o projeto utilizar um áudio pré-existente ou locução, use o FFmpeg para detectar silêncios e picos de volume:

```powershell
# Detecção de silêncios (inícios e fins de fala do locutor)
ffmpeg -i public/audio/locucao.mp3 -af silencedetect=noise=-30dB:d=0.3 -f null -
```

Os timestamps identificados são convertidos diretamente para frames a 60 FPS:
$$\text{frame} = \text{segundos} \times 60$$

---

## 4. Tempo Mínimo de Permanência na Tela (Legibilidade)

- **Frases de Impacto (1 a 4 palavras)**: Mínimo de `1.2 segundos` (72 frames).
- **Parágrafos / Explicações (5 a 12 palavras)**: Mínimo de `2.5 segundos` (150 frames).
- **Cards com Dados ou Métricas**: Mínimo de `3.0 segundos` (180 frames).

Nunca corte ou faça transição antes que o espectador médio consiga ler o texto completo.

---

## 5. Checklist de Sincronia Áudio-Visual

- [ ] Os clarões de impacto coincidem exatamente com o frame da batida ou início da frase?
- [ ] O áudio possui fade-in inicial suave (10 frames) e fade-out elegante nos últimos 2 segundos?
- [ ] A música de fundo não encobre a voz do locutor (volume balanceado entre 0.15 e 0.25 para música de fundo quando houver locução)?

