---
name: cross-scene-scale-consistency-auditor
description: Auditoria de consistência de escala entre cenas consecutivas e recorrentes, impedindo que personagens, móveis, ferramentas e cenários variem de tamanho sem justificativa óptica de enquadramento de câmera.
---

# Cross Scene Scale Consistency Auditor

## 1. Visão Geral
Esta skill monitora as dimensões relativas e absolutas de entidades recorrentes em toda a timeline. Se um personagem ou mobília aparece na Cena 01, Cena 03 e Cena 05 sob o mesmo plano de fundo, suas escalas devem ser matematicamente consistentes (variação $\le 5\%$).

## 2. Regras de Consistência
1. **Mobiliário Recorrente**:
   - Cadeiras de barbeiro, mesas e bancadas devem manter a mesma escala em todas as aparições no mesmo cenário.
2. **Personagens Protagonistas**:
   - O protagonista não pode encolher ou agigantar-se entre cenas a menos que a câmera realize um plano fechado (close-up) devidamente documentado.
3. **Compensação de Câmera**:
   - Variações de escala só são admitidas quando acompanhadas de zoom de câmera explícito (`cameraPanX`, `zoom`, `viewBox`).

## 3. Como Executar a Auditoria
```bash
node scripts/audit-cross-scene-scale-consistency.js
```

