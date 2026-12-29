---
name: organic-motion-physics
description: Física de movimento orgânico, curvas de interpolação não lineares, molas amortecidas, antecipação e peso perceptual para o MotionStudio AI. Elimina movimentos robóticos, mecânicos e secos.
---

# Skill: Organic Motion & Physics

Esta skill governa o comportamento físico, aceleração, inércia e continuidade de todos os movimentos produzidos no **MotionStudio AI**.

---

## 1. O Fim das Animações Mecânicas

> **Regra de Ouro**: Movimentos no mundo real possuem massa, inércia, resistência do ar e desaceleração. É estritamente proibido utilizar interpolação linear (`Easing.linear`) para elementos gráficos visíveis, salvo em rotações infinitas de engrenagens decorativas.

Elementos diferentes devem se mover de acordo com sua massa percebida:
- Um título tem peso visual e assenta com firmeza.
- Um card informativo desacelera com suavidade elegante.
- Uma partícula é leve e segue correntes de ar.

---

## 2. A Biblioteca de Molas Pré-Calibradas (`SPRING_CONFIGS`)

Utilize as configurações do motor [**`src/utilities/organicMotion.ts`**](file:///c:/Users/kevin_loka7ve/OneDrive/Desktop/LinkStudio/Motion%20desing/src/utilities/organicMotion.ts):

| Perfil de Mola | Damping | Stiffness | Mass | Uso Típico |
|---|---|---|---|---|
| `PREMIUM_SMOOTH` | `20` | `120` | `1.0` | Cards de luxo, telas de software, revelação de interfaces |
| `SNAPPY_CLEAN` | `14` | `180` | `0.7` | Títulos modernos, transições de cena, pills de métrica |
| `ENERGETIC_PUNCH` | `11` | `220` | `0.5` | Chamadas de gancho (Hook), palavras de impacto, badges promocionais |
| `HEAVY_OBJECT` | `24` | `90` | `2.2` | Molduras pesadas, caixas 3D, monumentos gráficos |
| `MICRO_ACTION` | `12` | `260` | `0.35` | Ícones SVG, setas, cursores e botões clicados |

```tsx
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_CONFIGS } from '../utilities/organicMotion';

const frame = useCurrentFrame();
const { fps } = useVideoConfig();

const enterProgress = spring({
  frame,
  fps,
  config: SPRING_CONFIGS.SNAPPY_CLEAN,
});
```

---

## 3. Técnicas Avançadas de Física

### A. Antecipação Orgânica (The Wind-up)
Antes de um elemento disparar velozmente em uma direção, ele recua sutilmente na direção oposta por 4 a 6 frames:
```tsx
import { calculateAnticipation } from '../utilities/organicMotion';

const anticipationDip = calculateAnticipation(relFrame, 6, -0.06);
const totalScale = scaleProgress + anticipationDip;
```

### B. Movimento Secundário e Inércia Acoplada
Elementos dependentes (ex: sombra sob um card, ícone dentro de uma pill) não devem parar no mesmo instante do elemento pai; eles possuem um pequeno atraso elástico harmônico (3 a 5 frames de stagger).

---

## 4. O que NUNCA Fazer

- ❌ Não use bounces intermináveis que parecem bolas de borracha infantis em vídeos corporativos/premium.
- ❌ Não use durações excessivamente longas (> 1s) para animações de entrada de títulos, pois cansam o espectador.
- ❌ Não anime escala de 0 a 1 em linha reta sem desaceleração cúbica.

