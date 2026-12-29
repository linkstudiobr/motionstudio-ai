---
name: motion-design-quality-auditor
description: Auditor especializado em física de motion design, interpolação com curvas Bezier/Springs, follow-through, peso e inércia dos corpos e sincronismo áudio-visual milimétrico.
---

# Motion Design Quality Auditor

Esta skill avalia a qualidade cinematográfica do movimento nos vídeos. Ela elimina movimentos robóticos, acelerações lineares artificiais, travamentos temporais ou falta de peso físico nos personagens e cenários.

---

## 1. Princípios de Animação Auditados

1. **Interpolação Orgânica (Easing & Springs):**
   - Todo movimento de câmera ou deslocamento de personagem deve utilizar amortecimento suave (`damping: 14 a 18`, `stiffness: 70 a 90`) ou curvas cúbicas naturais (`ease-out`, `power2.out`).
   - Movimentos lineares são proibidos para corpos com massa.
2. **Follow-Through e Movimento Secundário:**
   - Cabelos, capas de corte, tecidos e aventais devem oscilar suavemente em reação ao movimento linear do tronco.
3. **Sincronismo Áudio-Visual Milimétrico:**
   - Sons de tesoura devem coincidir exatamente com os frames em que as lâminas se fecham.
   - O sino da porta deve soar no instante de abertura da porta.

