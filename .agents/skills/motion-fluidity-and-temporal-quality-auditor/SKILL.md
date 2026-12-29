---
name: motion-fluidity-and-temporal-quality-auditor
description: Auditoria de fluidez temporal, suavidade de curvas de animação, eliminação de jitter de matrizes, movimentos bruscos involuntários e acelerações artificiais a 60 FPS.
---

# Motion Fluidity and Temporal Quality Auditor

## 1. Visão Geral
Esta skill monitora a cadência e suavidade da timeline de ponta a ponta. Ela detecta paradas abruptas, oscilações acidentais (*jitter*), interpolações lineares robóticas e teletransportes de posição entre frames consecutivos.

## 2. Critérios de Auditoria
- **Ausência de Deslocamentos Bruscos**: Delta de translação espacial limitado a valores cinemáticos suaves (< 45px/frame a 60 FPS).
- **Consistência de Aceleração**: Utilização de curvas calibradas (`spring`, `cubic-bezier`), evitando acelerações que começam em velocidade máxima sem rampa de entrada.
- **Continuidade de Personagens**: Garantia de que personagens não deslizem pelo solo sem movimentar os membros inferiores (eliminação de *moonwalk*).
- **Sincronismo Multicamada**: Elementos agrupados devem iniciar e concluir suas ações com defasagem rítmica (*stagger*) planejada.

