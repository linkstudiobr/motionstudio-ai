---
name: storyboarding
description: Transforme qualquer briefing em um roteiro visual modular estruturado. Apresente o storyboard ANTES de programar qualquer cena. Define duração, narrativa, elementos visuais, textos, transições e áudio de cada cena.
---

# Storyboarding — Roteiro Visual Modular

Esta skill define o processo de criar um storyboard profissional antes de qualquer linha de código. Apresentar o storyboard ao usuário e obter aprovação é OBRIGATÓRIO para projetos com mais de 10 segundos.

---

## 1. Quando Apresentar o Storyboard

| Duração do vídeo | Ação |
|---|---|
| Até 10s | Descrever brevemente as cenas e iniciar produção |
| 10s–30s | Storyboard simplificado (sem tempo de espera) |
| 30s+ | Storyboard completo com aprovação do usuário |
| Qualquer projeto com referências visuais fornecidas | Sempre apresentar storyboard |

---

## 2. Formato do Storyboard

Use este template para cada cena:

```markdown
## Cena N — [Nome da Cena]

| Campo | Detalhe |
|---|---|
| Duração | Xs (frames F–F a 60fps) |
| Objetivo narrativo | O que o espectador deve sentir/entender |
| Texto na tela | Exatamente o que aparece escrito |
| Voiceover/Legenda | (se aplicável) |
| Elementos visuais | Background, formas, ícones, cards, gráficos |
| Animação principal | Movimento dominante da cena |
| Animações secundárias | Elementos de apoio em movimento |
| Transição de entrada | Como esta cena começa |
| Transição de saída | Como esta cena termina |
| Áudio | Beat, tom, efeito sonoro sugerido |
| CTA | (apenas para cena final) |
```

---

## 3. Exemplo de Storyboard Completo (15s, 9:16)

### Briefing recebido: "Vídeo de segurança de rede para escola, 15s, Reels"

---

## Cena 1 — Hook Inicial (0s–3s | Frames 0–180)

| Campo | Detalhe |
|---|---|
| Duração | 3s |
| Objetivo narrativo | Capturar atenção com problema visível |
| Texto na tela | "ESCOLA SEM PROTEÇÃO?" em 7rem, vermelho neon |
| Elementos visuais | Fundo escuro, partículas caindo, ícone Shield com X |
| Animação principal | KineticText elastic-punch, caractere por caractere |
| Animações secundárias | Partículas vermelhas caindo em loop |
| Transição entrada | Fade in do fundo + entrada do texto |
| Transição saída | CinematicFlash branco |
| Áudio | Glitch sonoro + beat de impacto |

## Cena 2 — Problema (3s–6s | Frames 180–360)

| Campo | Detalhe |
|---|---|
| Duração | 3s |
| Objetivo narrativo | Mostrar o risco real de uma rede vulnerável |
| Texto na tela | "87% das escolas não têm firewall ativo" |
| Elementos visuais | AnimatedCounter 0→87%, mapa de rede vulnerável |
| Animação principal | Contador animado + ícones vermelhos piscando |
| Animações secundárias | Linhas de conexão cortadas |
| Transição entrada | GeometricWipe da esquerda |
| Transição saída | Zoom out para próxima cena |
| Áudio | Alerta sonoro |

## Cena 3 — Solução (6s–10s | Frames 360–600)

| Campo | Detalhe |
|---|---|
| Duração | 4s |
| Objetivo narrativo | Apresentar a solução com credibilidade técnica |
| Texto na tela | "INFRAESTRUTURA PROTEGIDA" |
| Elementos visuais | NetworkTopology com ícones Lucide (Wifi, Shield, Lock) |
| Animação principal | Nós da rede aparecendo em sequência com spring |
| Animações secundárias | Linhas de conexão com shimmer animado |
| Transição entrada | Slide de baixo |
| Transição saída | Fade |
| Áudio | Acorde positivo |

## Cena 4 — CTA Final (10s–15s | Frames 600–900)

| Campo | Detalhe |
|---|---|
| Duração | 5s |
| Objetivo narrativo | Ação clara e memorável |
| Texto na tela | "PROTEJA SUA ESCOLA AGORA" + URL/Contato |
| Elementos visuais | SecurityShield com 3 pilares, glow verde |
| Animação principal | LogoReveal com sweep de luz |
| Animações secundárias | Partículas verdes emergindo do shield |
| Transição entrada | GeometricWipe |
| Transição saída | Fade out lento |
| Áudio | Música inspiradora + fade out |

---

## 4. Estrutura de Cenas por Tipo de Vídeo

### Vídeo Publicitário (15–30s)
```
Hook (0–25%) → Problema/Dor (25–50%) → Solução/Produto (50–75%) → CTA (75–100%)
```

### Vídeo Institucional (30–60s)
```
Abertura/Marca (0–15%) → Propósito (15–35%) → Diferenciais/Prova (35–65%) → Equipe/Cultura (65–85%) → CTA (85–100%)
```

### Vinheta de Abertura (5–10s)
```
Impacto visual (0–40%) → Reveal do logo (40–80%) → Tagline + Hold (80–100%)
```

### Reel para Redes Sociais (15s)
```
Hook forte no 1° segundo → Desenvolvimento rápido (1–12s) → CTA no último frame
```

---

## 5. Aprovação do Storyboard

Após apresentar o storyboard, pergunte:

> "Storyboard pronto. Deseja ajustar alguma cena antes de eu iniciar a produção? Ou posso começar a programar?"

Se o usuário disser "pode começar" ou "escolha para mim" — prossiga imediatamente com a implementação.

Nunca inicie código sem apresentar o storyboard para projetos acima de 10 segundos.

