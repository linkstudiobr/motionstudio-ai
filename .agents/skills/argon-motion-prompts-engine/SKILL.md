---
name: argon-motion-prompts-engine
description: Motor de interpretação e expansão de prompts de Gemini 4 Argon (do catálogo de 304 criações virais). Focado no raciocínio multimodal de primeiros princípios, zero dependência de assets externos, pinturas em código e cinemática vetorial a 60 FPS determinístico.
---

# Skill: Argon Motion Prompts Engine

Inspirada no acervo de criações virais do **Gemini 4 Argon** (catalogadas em `awesome-gemini4-argon-videos`), esta skill governa a **construção autônoma de animações vetoriais, pinturas em código e cenas interativas a partir de princípios fundamentais (First Principles)**.

O Gemini 4 Argon é notável pela sua capacidade de sintetizar simultaneamente raciocínio visual, física espacial e código executável sem utilizar qualquer asset externo ou imagem estática prévia.

---

## 1. As 4 Famílias de Prompts do Gemini 4 Argon

1. **Pinturas em Código ("Code Paintings" - Surya @kickingkeys)**:
   - Ilustrações botânicas, marinhas, retratos e paisagens urbanas construídas exclusivamente via comandos programáticos de Canvas e SVG com estética pictórica de óleo sobre tela e aquarela.
2. **Harmônicos e Epiciclos de Fourier (`argon-fourier-epicycles-morphing`)**:
   - Traçado contínuo de contornos complexos através de círculos rotativos acoplados por coeficientes de Fourier.
3. **Locomoção Procedural de Criaturas e Veículos (`argon-procedural-creature-locomotion`)**:
   - O célebre desafio "Pelican Riding a Bicycle" e variações (peixes, insetos, gatos, dinossauros montados em veículos mecânicos com rotação acoplada de pedais, rodas e patas).
4. **Zooms de Escala Cósmica & Speedruns Históricos (`argon-powers-of-ten-zooms`)**:
   - Cenas de zoom ininterrupto de galáxias até partículas subatômicas ("Room to Quark Zoom") e linhas do tempo históricas sem cortes ("5000 Years in 30 Seconds").

---

## 2. Acesso à Biblioteca de Prompts do Argon

O estúdio disponibiliza o comando direto de busca:
```bash
# Buscar por termo, autor ou conceito entre os 304 prompts do Argon:
node scripts/search-prompts.js "pelican" --argon
node scripts/search-prompts.js "fourier" --argon
node scripts/search-prompts.js "paintings" --argon
```

Todos os prompts brutos estão disponíveis para consulta em:
`knowledge/prompts-library/gemini-4-argon/prompts/<id>.md`

---

## 3. Filosofia de Primeiros Princípios (First Principles Code)

Quando instruído a criar algo no padrão Gemini 4 Argon:
1. **Zero Assets Externos**: Nenhuma imagem bitmap importada da internet. Cada árvore, pena, flor, edifício ou estrela é construída matematicamente.
2. **Geometria Paramétrica Pura**: Todas as formas derivam de equações paramétricas, curvas cúbicas de Bézier ou funções trigonométricas suaves.
3. **Harmonia Cromática Vibrante**: Paletas com alto contraste e saturação controlada, valorizando gradientes em malha (*mesh gradients*), iluminação difusa e texturas em camadas.

