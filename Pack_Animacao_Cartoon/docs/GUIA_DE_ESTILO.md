# Guia de estilo — "Animação Estilosa"

Referências: ilustração de road-trip anos 70 (pôr do sol rosa/laranja), cenários em guache com
pinceladas visíveis, e personagens cartunescos de traço grosso e textura de lápis.

## 1. Luz e sombra (o coração do estilo)
- **2 tons, corte quase duro**: luz e sombra com transição curta (`uSoft ≈ 0.035`).
- **Sombra nunca é cinza**: é a cor base multiplicada por um tom da cena
  (pôr do sol = lilás `#a77fc0`, tempestade = azul `#5b6e9e`, noite = índigo `#3e3f7a`).
- **Luz de borda quente** vinda de trás (laranja no pôr do sol) — é o que dá o "brilho de cinema".
- **Pele recebe "luz de rosto"** (bias +0.3): o rosto fica limpo, sombra só no lado oposto.
- Trocar a luz = trocar o `MOOD` (um preset muda todos os personagens): `applyMood('Tempestade')`.

## 2. Contorno
- Traço de tinta por "inverted hull", espessura quase constante na tela (engrossa um pouco no close).
- A cor do traço é **escura mas puxa a cor da peça** (35% da cor base escurecida) — nada de preto puro.
- Peças pequenas (dedos, óculos, fones) usam traço mais fino (0.45–0.8).

## 3. Formas e proporções
- Formas simples e redondas, silhueta legível de longe; cabeça grande (4 a 6 cabeças de altura).
- Mãos e pés um pouco maiores que o real.
- Cada personagem tem uma **forma-assinatura**: cachos (Rafa), chanel (Lua), bola (Beto), coque (Cida), gorro (Kai).

## 4. Cor
- Cada personagem tem 1 cor dominante + 1 de apoio + 1 de acento (ver `palette` em cada definição).
- Elenco junto não repete cor dominante: marrom, amarelo, azul, lilás, preto.
- Textura de roupa: chapada + **linhas de costura/dobra pintadas** + grão sutil de papel.

## 5. Rosto
- Olhos, sobrancelhas e boca são **2D** (atlas 4×4), por cima de uma cabeça 3D com nariz 3D.
- Traço do rosto na mesma família de cor do contorno do personagem.
- Expressões exageradas e legíveis (lágrimas, gota de suor, veia de raiva, corações, espirais).

## 6. Composição de cena (2D + 3D)
- Cenário = pintura 2D (ComfyUI); personagens 3D por cima com **sombra de chão em elipse lilás**.
- Escolha o preset de luz que combina com o cenário (já automático no estúdio).
- Grão de papel por cima de tudo unifica 2D e 3D.

## 7. Regras para criar assets novos
- Personagem novo: copie um arquivo de `src/characters/`, mude `dims`, `palette`, `face` e o `build`.
  Não mexa no rig — só nas proporções. Ou gere no Trellis (V2) com imagem em T-pose, frente, rosto liso.
- Props: use `toonMaterial` + `outlineMaterial` (mesmo visual automaticamente).
- Animação nova: escreva poses em graus em `src/anim/clips.js` usando `sym()`/`mirror()`.
