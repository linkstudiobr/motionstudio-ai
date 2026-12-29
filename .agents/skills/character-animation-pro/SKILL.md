---
name: character-animation-pro
description: Governa a animação anatômica e coordenação motora de personagens 2D e bonecos de palito de padrão profissional. Abrange cinemática inversa (IK) analítica, rotações de articulações (quadril, joelhos, tornozelos, ombros, cotovelos e punhos), equilíbrio corporal, transferência de peso e expressividade facial.
---

# Skill: Character Animation Pro

Esta skill é a autoridade máxima em **coordenação biomecânica, rigging e expressividade de personagens 2D** no MotionStudio AI.

---

## 1. Princípios Centrais de Animação de Personagens

1. **Cinemática Inversa (IK) Analítica de 2 Segmentos**:
   - Membros nunca utilizam rotações rígidas ad-hoc ou desconectadas.
   - Posições de cotovelos e joelhos são calculadas pela Lei dos Cossenos via `solveTwoBoneIK(root, target, L1, L2, bendPositive)`.
   - Limite de extensão com amortecimento suave (*soft-clamping*) para evitar que as juntas estalem ("snap") ao atingir alcance máximo.

2. **Equilíbrio e Transferência de Peso**:
   - O centro de massa corporal (pelve/tronco) deve estar alinhado com os pontos de apoio no solo.
   - Na postura unipodal (um pé apoiado e o outro no ar), o quadril desloca-se ligeiramente na direção do pé de apoio.
   - Inclinação da coluna (*spine tilt*) antecipa a aceleração e amortece a parada.

3. **Coordenação Motora em Contra-Fase**:
   - O braço esquerdo avança quando a perna direita avança ($\pi$ radianos de defasagem).
   - O cotovelo flexiona mais no balanço para a frente e estica suavemente no retorno.

---

## 2. Poses Fundamentais e Rigging Articulado

O componente `ProStickFigureRig` em `src/components/character/ProStickFigureRig.tsx` implementa a hierarquia completa:

```tsx
import { ProStickFigureRig } from '../components/character/ProStickFigureRig';

// Exemplo: Personagem caminhando em direção à porta e olhando para o letreiro
<ProStickFigureRig
  x={characterWorldX}
  previousX={previousCharacterWorldX} // Essencial para deduzir velocidade instantânea
  y={1220}
  scale={1.4}
  facing="right"
  poseMode="procedural_walk"
  mood="curious"
  lookAtTarget={{ x: 300, y: 700 }} // Olhos e cabeça rastreiam o alvo
  reachTarget={isReachingDoor ? { x: 35, y: -5 } : undefined}
/>
```

---

## 3. Estados de Expressão e Comunicação Corporal

- **Surpresa / Ideia ("!")**: Elevação dos olhos, sobrancelhas arqueadas, flexão rápida das pernas (compressão elástica de 3 frames) seguida de extensão triunfal.
- **Interação com Celular**: Cabeça inclinada para baixo a $15^\circ$, olhar direcionado para a tela ($dx=3, dy=3$), braço direito erguido próximo ao peito sustentando o aparelho.
- **Alcançar Objeto (Maçaneta)**: Extensão do braço com IK resolvido diretamente para as coordenadas globais da maçaneta, com antecipação do ombro de 2 frames.
