---
name: mockup-layout-safety
description: Diretrizes de layout, cálculo de zonas seguras e verificação de não-obstrução de mockups. Garante que nenhum badge, card, texto ou elemento flutuante cubra a área de leitura do celular, software ou tela gravada.
---

# Skill: Segurança de Layout e Não-Obstrução de Mockups (Mockup Layout Safety)

Esta skill estabelece a regra de ouro do **MotionStudio AI**: **a informação do produto em demonstração NUNCA pode ser tampada ou obstruída por elementos decorativos ou informativos.**

---

## 1. O Princípio da Visibilidade Absoluta

Quando um vídeo demonstra um aplicativo, website ou sistema real:
* O espectador está tentando ler botões, preços, nomes de serviços e horários.
* Se um badge flutuante ("Tempo Perdido", "Faturamento", "Automação") ficar por cima da tela do celular, ele frustra o espectador e transmite sensação de amadorismo.
* **Regra Fundamental**: A tela do mockup é uma **Zona de Exibição Sagrada**. Nenhum elemento secundário pode sobrepor sua área útil de toque e leitura.

---

## 2. Grid de Zonas Seguras para Vídeos Verticais (1080 × 1920)

Em composições 9:16 Full HD (1080×1920), divida a tela em 3 zonas estritamente delimitadas:

```
+---------------------------------------------+  Y = 0px
| ZONA SUPERIOR (Header & Tipografia Cinética) |
| Título da Cena, Selo de Categoria, Subtítulo|  Altura: ~330px
+---------------------------------------------+  Y = 340px
|                                             |
| ZONA CENTRAL (Mockup 3D / Tela Viva)        |
| - Celular centralizado (X: 260px a 820px)   |
| - Largura: 560px | Altura: 1160px           |  Altura: ~1160px
| - 100% Livre de qualquer card sobreposto    |
|                                             |
+---------------------------------------------+  Y = 1520px
| ZONA INFERIOR (Safe Footer & Badges)        |
| - Badges de Métricas, Contadores, Tags      |  Altura: ~400px
| - Centralizados ou em grade de 2 colunas    |  (Dentro da Safe Area)
+---------------------------------------------+  Y = 1920px
```

### Zonas Proibidas:
* **PROIBIDO**: Posicionar badges nas coordenadas X: 260px a 820px entre Y: 360px e 1520px com `zIndex` superior ao celular cobrindo a interface.
* **PROIBIDO**: Badges que ultrapassam as bordas da tela (menor que X: 45px ou maior que X: 1035px), pois são cortados pela interface do Instagram/TikTok.

---

## 3. Padrões de Posicionamento para Badges e Métricas

### Padrão A — Footer Dinâmico Centralizado (Recomendado)
Posicione os badges na **Zona Inferior** (`top: 1540px` a `1820px`), logo abaixo do aparelho:
```tsx
<div
  style={{
    position: 'absolute',
    bottom: 80, // Y ~ 1580px a 1840px
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 40,
    display: 'flex',
    justifyContent: 'center',
    gap: 16,
    width: '100%',
    padding: '0 45px',
    boxSizing: 'border-box',
  }}
>
  <GoldMetricBadge ... />
</div>
```

### Padrão B — Split Lateral Limpo (Apenas com Mockup Reduzido)
Se o mockup for mantido em escala menor (largura ≤ 440px), os badges podem ficar nas margens externas (`left: 45px` e `right: 45px`), sem invadir o espaço do celular.

---

## 4. Checklist de Verificação de Não-Obstrução

Antes de aprovar qualquer renderização:
- [ ] A tela do smartphone/software está 100% legível em todos os segundos do vídeo?
- [ ] Nenhum badge ou texto sobrepõe o centro da tela onde o usuário clica ou lê?
- [ ] O contador de faturamento ou números métricos estão posicionados na Zona Inferior ou no topo limpo?
- [ ] Os badges respeitam a margem de segurança de 45px das bordas da tela?
- [ ] As transições de entrada e saída dos badges não colidem com o mockup?

