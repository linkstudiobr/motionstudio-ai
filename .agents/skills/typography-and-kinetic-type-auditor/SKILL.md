---
name: typography-and-kinetic-type-auditor
description: Auditoria de tipografia cinética e textos animados. Avalia escolha tipográfica, hierarquia, legibilidade mobile 9:16 (piso mínimo 28px), contrastes e sincronização com a narração.
---

# Typography and Kinetic Type Auditor

## 1. Visão Geral
Esta skill governa a utilização de textos, legendas narrativas e elementos de *Kinetic Typography*. Ela impede textos ilegíveis, fontes microscópicas em telas de smartphones e animações rápidas demais que impossibilitem a leitura humana.

## 2. Regras Mandatórias
1. **Piso de Legibilidade Mobile (9:16)**:
   - Títulos: mínimo `4.5rem` (~72px).
   - Subtítulos e Proposições: mínimo `2.0rem` (~32px).
   - Rótulos e Badges: mínimo absoluto de `28px`.
   - **Proibição Estrita**: Nenhuma fonte inferior a `28px` em vídeos verticais.
2. **Tempo de Leitura**: O texto deve permanecer na tela por tempo suficiente para a velocidade média de leitura (mínimo de 1 segundo para cada 3 palavras).
3. **Contraste de Fundo**: Utilização de caixas com *backdrop-blur* ou sombras profundas para garantir leitura sobre fundos ilustrados dinâmicos.
4. **Zero Emojis**: Proibição de emojis de sistema operacional; utilização exclusiva de ícones vetoriais SVG da biblioteca `lucide-react`.

