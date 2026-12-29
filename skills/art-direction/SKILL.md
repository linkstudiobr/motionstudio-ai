---
name: art-direction
description: Direção de arte profissional para Motion Graphics — paletas de cores, hierarquia visual, consistência estética entre cenas e adaptação ao público-alvo.
---

# Art Direction — Direção de Arte para Motion Graphics

Esta skill define as decisões estéticas fundamentais antes da produção de qualquer vídeo. A direção de arte é o DNA visual do projeto — uma vez definida, todas as cenas devem seguir rigorosamente os padrões escolhidos.

---

## 1. Processo de Direção de Arte

### 1.1 Análise do Público e Contexto

Antes de escolher qualquer cor ou fonte, responda:

| Pergunta | Impacto na arte |
|---|---|
| Qual é o tom emocional desejado? | Frio/tech vs. quente/humano |
| Qual é o público-alvo? | Corporativo, jovem, luxo, técnico |
| Onde o vídeo será exibido? | Feed social, apresentação, TV, outdoor |
| Qual concorrente eu não quero parecer? | Differentiação visual |
| Qual referência visual mais se aproxima? | Ponto de partida consistente |

### 1.2 Seleção de Paleta de Cores

Use as paletas pré-definidas em `src/utilities/colorPalettes.ts`:

| Paleta | Uso ideal |
|---|---|
| `cyberTech` | SaaS, tecnologia, cibersegurança, startups |
| `neonVelocity` | Games, entretenimento, energia, esportes |
| `obsidianGold` | Luxo, premium, financeiro, corporativo |
| `deepCorporate` | Institucional, B2B, healthcare, educação |

**Regras de uso de cor:**
- Máximo 3 cores principais + 1 cor de destaque/acento
- Cor de destaque: reservada para CTA, números-chave e momentos de impacto
- Contraste mínimo: 4.5:1 entre texto e fundo (WCAG AA)
- Nunca usar gradientes com mais de 3 paradas sem motivo estético claro

### 1.3 Sistema Tipográfico

Estabeleça a hierarquia antes de criar qualquer cena:

```
Nível 1 (Título/Hero): Plus Jakarta Sans Bold, 6rem–8.8rem, tracking -0.02em
Nível 2 (Subtitle/Tagline): Plus Jakarta Sans Medium, 2.4rem–3.2rem, tracking 0.08em UPPERCASE
Nível 3 (Body/Labels): Inter Regular, 1.4rem–1.8rem, tracking 0.02em
Nível 4 (Dados/Contadores): Inter Mono/Bold, 5rem–7rem, tabular numbers
```

**Padrão editorial avançado (referência Tally/V5):**
- Combine geométrica bold (Plus Jakarta Sans) + serif italic (Georgia/Playfair) para contraste visual
- O serif italic cria elegância e diferenciação sem perder legibilidade

---

## 2. Linguagem de Movimento

### 2.1 Princípios de Movimento

| Princípio | Implementação |
|---|---|
| Easing intencional | Nunca linear. Sempre `easeOutExpo`, `easeInOutCubic` ou spring físico |
| Coordenação com áudio | Entradas no beat, saídas no off-beat |
| Profundidade espacial | Elementos de fundo se movem mais devagar (parallax) |
| Hierarquia de atenção | O elemento mais importante entra primeiro e permanece mais tempo |

### 2.2 Estilos Visuais e Quando Usar

**Dark Mode Tech (Referência V1/V4):**
- Fundo: `#0A0A0F` a `#111120`
- Grids em perspectiva com opacidade 0.15–0.3
- Tipografia branca com acentos em ciano/verde
- Glow effects via `box-shadow` ou `filter: drop-shadow`

**Claymorphism (Referência V5):**
- Esferas 3D via CSS radial-gradient: `radial-gradient(circle at 30% 30%, #color-light, #color-dark)`
- Box-shadow profunda: `0 30px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.1)`
- Superfícies com specular highlight no canto superior esquerdo

**Swiss Minimalism (Referência V3):**
- Espaço negativo generoso (60–70% vazio)
- Uma única tipografia em pesos contrastantes
- Paleta monocromática com um único acento

**Editorial/Magazine (Referência V5 — cena final):**
- Mixagem de sans bold + serif italic
- Fontes em tamanhos extremos (muito grande vs. muito pequeno)
- Alinhamento assimétrico intencional

---

## 3. Consistência Entre Cenas

Checklist para manter consistência visual ao longo do vídeo:

- [ ] Todas as cenas usam a mesma paleta definida
- [ ] O estilo de entrada/saída de texto é consistente
- [ ] Ícones são todos do mesmo conjunto (lucide-react ou SVG custom — nunca misturar)
- [ ] Corners/border-radius são consistentes entre elementos similares
- [ ] Motion style (duração, easing) é idêntico para elementos do mesmo tipo

---

## 4. Anti-padrões a Evitar

- Gradientes coloridos aleatórios sem relação com a paleta
- Mistura de estilos (claymorphism + flat + neumorfismo na mesma cena)
- Texto sobre fundo sem contraste suficiente
- Animações de entrada diferentes para o mesmo tipo de elemento em cenas distintas
- Emojis Unicode em qualquer circunstancia (usar Lucide SVG)
- Fontes menores que 1.4rem em composições 9:16

