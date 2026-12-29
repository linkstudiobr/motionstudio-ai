---
name: camera-safe-guard
description: Guarda de câmera e zonas seguras para Remotion. Calcula o enquadramento transformado (escala, translação e rotação) para impedir que zooms e movimentos de câmera cortem textos, títulos e elementos principais nas margens de redes sociais (Instagram Reels, TikTok, Shorts).
---

# Skill: Camera & Safe-Frame Guard

Esta skill governa o enquadramento seguro e o controle de transformações da câmera virtual no **MotionStudio AI**.

---

## 1. Princípio Fundamental: Zooms Expressivos sem Cortes

> **Regra de Ouro**: Movimentos de câmera (push-in, drift, tracking) devem amplificar a energia visual sem nunca expulsar palavras, botões ou dados essenciais para fora da área visível ou sob a interface nativa dos aplicativos (Reels/TikTok).

Não resolvemos o problema desativando os zooms; nós **calculamos os limites transformados** e delimitamos os movimentos.

---

## 2. Zonas de Segurança Globais (Mobile 9:16 — 1080×1920)

Para composições verticais, as seguintes margens são mandatórias:

```
┌───────────────────────────────────────────┐  y = 0
│   ZONA DE STATUS / PERFIL (Evitar títulos) │  Margem Top: 120px
├───────────────────────────────────────────┤  y = 120
│                                           │
│                                           │
│              ÁREA SEGURA                  │  Margens Laterais: 50px
│          PARA TEXTOS E CARDS              │  (Largura útil: 980px)
│                                           │
│                                           │
├───────────────────────────────────────────┤  y = 1680
│   ZONA DE INTERFACE NATIVA DO INSTAGRAM   │  Margem Bottom: 240px
│   (Legendas, botão de áudio, likes/share) │
└───────────────────────────────────────────┘  y = 1920
```

---

## 3. Verificação Geométrica com `cameraGuard.ts`

Utilize o motor [**`src/utilities/cameraGuard.ts`**](file:///c:/Users/kevin_loka7ve/OneDrive/Desktop/LinkStudio/Motion%20desing/src/utilities/cameraGuard.ts) para validar qualquer movimento de câmera que atue sobre textos ou títulos:

```ts
import { verifyAndClampCamera, DEFAULT_916_SAFE_MARGINS } from '../utilities/cameraGuard';

const elementBounds = { x: 50, y: 150, width: 980, height: 200 };
const cameraTransform = { scale: 1.15, translateX: 0, translateY: -25 };
const viewport = { width: 1080, height: 1920, ...DEFAULT_916_SAFE_MARGINS };

const result = verifyAndClampCamera(elementBounds, cameraTransform, viewport);

if (!result.isSafe) {
  // result.adjustedCamera contém o zoom e pan auto-corrigidos para evitar cortes
  const safeCamera = result.adjustedCamera;
}
```

---

## 4. Diretrizes de Comportamento para Câmeras Virtuais

1. **Ponto de Ancoragem (`transformOrigin`)**: Sempre defina explicitamente `'center center'` ou o ponto focal desejado. O padrão sem definição pode causar deslocamentos assimétricos imprevisíveis.
2. **Escala Máxima Recomendada**:
   - Para cenas com textos grandes preenchendo a tela: máximo `1.08x` a `1.12x`.
   - Para cenas com objetos centrais pequenos (ex: mockup de celular ou logo): até `1.25x` a `1.35x`.
3. **Motion Blur Consciente**: Ao utilizar `@remotion/motion-blur` ou `CameraMotionBlur`, garanta que a velocidade angular da câmera não torne o texto ilegível durante os frames de leitura.

---

## 5. Checklist de Enquadramento

- [ ] Todos os títulos permanecem dentro dos 980px centrais da tela durante o pico do zoom?
- [ ] O rodapé de chamada para ação (CTA) respeita a distância mínima de 240px da borda inferior?
- [ ] O movimento da câmera possui desaceleração orgânica suave em vez de paradas secas?

