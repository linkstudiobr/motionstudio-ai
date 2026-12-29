---
name: character-consistency-master-auditor
description: Auditoria mestre de integridade anatômica e consistência morfológica de personagens através de todas as cenas da produção.
---

# CHARACTER CONSISTENCY MASTER AUDITOR

Auditor mestre de integridade, proporções antropométricas, vestuário e continuidade anatômica de personagens para o **Master Motion Design System**.

## 1. Escopo e Diretrizes de Auditoria

Esta skill atua na verificação profunda dos personagens:
- **Integridade Anatômica Completa**: Ambos os braços, ombros, cotovelos, antebraços, punhos, mãos, pernas, joelhos e pés devem estar inteiros e conectados durante 100% do seu tempo de tela visível.
- **Prevenção de Membros Invisíveis ou Flutuantes**: Verificação de bugs de renderização SVG/Canvas (como gradientes lineares em linhas verticais `dx=0` que causam desaparecimento de traços no Chromium).
- **Consistência de Identidade**: Manutenção exata das características fenotípicas do personagem entre tomadas:
  - Formato e cor de cabelo, barba e sobrancelhas.
  - Tonalidade da pele sob condições de iluminação coerentes.
  - Proporções crânio-faciais e posicionamento dos olhos.
- **Continuidade de Figurino**: Uniformes, aventais, calças, calçados e acessórios (ex. tesouras no bolso, relógio no pulso) devem manter as mesmas cores, texturas e detalhes ao longo de todas as cenas.
- **Biometria e IK**: Articulações corporais respeitando limites fisiológicos angulares sem quebras de cotovelo ou inversão de joelhos.

## 2. Regras e Critérios de Reprovação
- Braço ou antebraço ausente, translúcido ou cortado sem justificativa geométrica de oclusão.
- Mãos soltas flutuando desconectadas do tronco/antebraço.
- Variação de estatura do mesmo personagem entre cenas consecutivas superior à tolerância de $\pm 5\%$.

