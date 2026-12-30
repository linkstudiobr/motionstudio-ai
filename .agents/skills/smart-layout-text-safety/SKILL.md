---
name: smart-layout-text-safety
description: Cálculo geométrico preventivo de bounding boxes, quebras de linha e proteção estrita contra overflow e colisão entre elementos em cards, molduras e contêineres do MotionStudio AI. PRIORIDADE MÁXIMA para eliminar palavras cortadas, textos vazando e textos sobrepondo outros elementos visuais.
---

# Skill: Smart Layout, Text Safety & Anti-Collision Engine (PRIORIDADE MÁXIMA)

Esta skill é mandatória e governa a integridade geométrica de textos, títulos, cards, molduras e contêineres em todas as produções do estúdio.

---

## 1. Os Dois Problemas Críticos Eliminados

1. **Overflow Interno**: Textos ultrapassando os limites de caixas, colidindo com bordas ou sendo ocultados acidentalmente por máscaras mal dimensionadas.
2. **Colisão Inter-Elementos (Texto em Cima de Outra Coisa)**: Títulos ou parágrafos invadindo o espaço de cards, botões ou outros elementos visuais vizinhos devido a coordenadas absolutas estáticas (`top: 110` e `top: 360`) descoordenadas.

> **Regra de Ouro Inegociável #1**: Nenhum texto pode ultrapassar os limites internos de um card, janela ou contêiner visual.
> **Regra de Ouro Inegociável #2**: NUNCA deve haver texto sobrepondo ou encostando em outro elemento visual. A distância mínima de segurança entre blocos é de **24px a 32px**.

---

## 2. Prevenção de Colisão Vertical entre Seções (No Layer Clashing)

### A. Princípio do Fluxo Vertical Unificado (Unified Flexbox Flow)
Sempre que uma cena contiver título, subtítulo e cards sequenciais, eles **devem pertencer ao mesmo contêiner Flexbox vertical com `gap` explícito**, em vez de múltiplos contêineres com `position: absolute` independentes:

```tsx
<AbsoluteFill
  style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '110px 50px 140px', // Respeita as Safe Zones de topo e rodapé
    gap: 28, // Garante distância física absoluta entre o título e os cards: IMPOSSÍVEL COLIDIR
    boxSizing: 'border-box',
  }}
>
  {/* 1. Header Dinâmico (expande naturalmente sem invadir o card) */}
  <div style={{ textAlign: 'center', width: '100%' }}>
    <Badge />
    <h2 style={{ fontSize: '3.8rem', lineHeight: 1.15 }}>
      Zero Textos Cortados.<br />
      <span style={{ color: '#34D399' }}>Cálculo em Tempo Real.</span>
    </h2>
  </div>

  {/* 2. Container de Cards: Automaticamente empurrado para baixo pelo Header */}
  <div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: '100%', alignItems: 'center' }}>
    <SmartSafeCard ... />
    <SmartSafeCard ... />
  </div>
</AbsoluteFill>
```

### B. Fórmula de Clearance Vertical (Quando `position: absolute` for indispensável)
Se o elemento precisar de `position: absolute` para animações ou transformações 3D independentes, a coordenada `top` do elemento inferior **deve ser calculada matematicamente**:

$$\text{top}_{\text{blocoB}} \ge \text{top}_{\text{blocoA}} + \text{height}_{\text{blocoA}} + \text{safeGap}$$
$$\text{onde } \text{safeGap} \ge 32\text{px}$$

Use o motor `preventVerticalCollision` de `src/utilities/layoutSafety.ts`.

---

## 3. Processo de Cálculo Geométrico Preventivo

Antes de renderizar qualquer texto em um contêiner:

1. **Obtenha a largura e altura úteis do contêiner**:
   $$\text{larguraDisponivel} = \text{larguraTotal} - (\text{paddingLateral} \times 2)$$
   $$\text{alturaDisponivel} = \text{alturaTotal} - (\text{paddingVertical} \times 2)$$
2. **Execute o cálculo de métricas** usando o motor [`src/utilities/layoutSafety.ts`](file:///c:/Users/kevin_loka7ve/OneDrive/Desktop/LinkStudio/Motion%20desing/src/utilities/layoutSafety.ts):
   ```ts
   import { calculateTextBounds, getAutoFitStyles, preventVerticalCollision } from '../utilities/layoutSafety';

   const bounds = calculateTextBounds(texto, {
     fontSize: 32,
     containerWidth: 600,
     containerHeight: 300,
     paddingX: 32,
     paddingY: 32,
     fontFamily: 'Plus Jakarta Sans',
   });

   if (!bounds.fitsInContainer) {
     const safeSize = bounds.recommendedFontSize;
   }
   ```

---

## 4. Uso do Componente Reutilizável `SmartSafeCard`

Sempre que precisar exibir cards com dados ou textos informativos, utilize o componente nativo [**`SmartSafeCard`**](file:///c:/Users/kevin_loka7ve/OneDrive/Desktop/LinkStudio/Motion%20desing/src/components/ui/SmartSafeCard.tsx), que implementa o auto-fit determinístico por baixo do capô.

---

## 5. Regras Proibitivas Absolutas

- ❌ **PROIBIDO**: Texto em cima de card, badge, botão ou de outro texto.
- ❌ **PROIBIDO**: Usar `top` arbitrário (ex: `top: 360`) sem calcular a altura real ocupada pelo header anterior.
- ❌ **PROIBIDO**: Usar `overflow: hidden` para esconder texto excedente e simular que está correto.
- ❌ **PROIBIDO**: Colar textos nas bordas dos cards (respeitar padding mínimo de 24px em cards pequenos e 36px em cards grandes).

---

## 6. Teste de Validação Automatizado

Execute antes de aprovar qualquer composição:
```bash
node scripts/audit-motion-quality.js
```
