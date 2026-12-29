---
name: argon-procedural-creature-locomotion
description: Cinemática vetorial avançada para locomoção de criaturas estilizadas, pássaros, animais e veículos acoplados em SVG (o lendário desafio do pelicano andando de bicicleta, asas batendo, peixes koi com física de cauda e rodas acopladas a pedais) a 60 FPS determinístico no padrão Gemini 4 Argon.
---

# Skill: Argon Procedural Creature Locomotion

Governa a **animação mecânica e orgânica acoplada de criaturas não-humanas e veículos em SVG/Canvas**. Inspirada no fenômeno que definiu o lançamento do Gemini 4 Argon — o teste do *"Pelican Riding a Bicycle"* (mais de 30 variações virais no catálogo) e animações de criaturas (peixes koi, gatos, pássaros e insetos).

---

## 1. O Problema Fundamental da Locomoção Mecânica-Animal Acoplada

Em animações amadoras, o animal pedala no ar sem tocar o pedal, ou a bicicleta avança enquanto os pedais estão parados. No MotionStudio AI, impomos o **acoplamento determinístico fechado (Closed-Loop Kinematics)**:

1. **Rotação das Rodas da Bicicleta**:
   $$\theta_{\text{wheel}}(f) = \frac{\text{dist}(f)}{R_{\text{wheel}}}$$
2. **Rotação da Coroa e Pedivela (Crankset)**:
   $$\theta_{\text{pedal}}(f) = \theta_{\text{wheel}}(f) \times \text{gearRatio}$$
3. **Posições dos Pedais Direito e Esquerdo**:
   $$P_{\text{right}}(f) = P_{\text{bottomBracket}} + L_{\text{crank}} \cdot (\cos\theta, \sin\theta)$$
   $$P_{\text{left}}(f) = P_{\text{bottomBracket}} + L_{\text{crank}} \cdot (\cos(\theta + \pi), \sin(\theta + \pi))$$
4. **Cinemática Inversa da Perna do Animal (Pelicano / Pato / Criatura)**:
   - A pata fica rigidamente presa ao pedal $P(f)$.
   - O quadril fica apoiado no selim.
   - O joelho/articulação calcula o ângulo de flexão analiticamente via Lei dos Cossenos, sem esticar ou quebrar a perna.

---

## 2. Anatomia de Criaturas Estilizadas em SVG

### 2.1 O Pelicano de Alta Performance
- **Bico com Bolsa Gular Flexível**:
  - Curva de Bézier cúbica com deformação inercial dependente da aceleração da cabeça:
    $$Y_{\text{gular}} = Y_{\text{rest}} + k_{\text{bounce}} \cdot \sin(\theta_{\text{pedal}} \cdot 2)$$
- **Pescoço S-Curve Dinâmico**:
  - Três nós interligados que absorvem o impacto das irregularidades do asfalto com mola física.
- **Asas Semi-Abertas com Balanço Inercial**:
  - Pontas das penas com atraso de fase angular (overlapping secondary action) de $\Delta \phi = 0.25\text{ rad}$.

### 2.2 Peixes Koi & Répteis com Física de Cauda Ondulatória
- Série de nós interligados por propagação senoidal:
  $$y_i(t) = A_i \cdot \sin(\omega t - i \cdot \delta) \cdot \left(\frac{i}{N}\right)$$
  O fator $\frac{i}{N}$ garante que a cabeça permaneça estável enquanto a ponta da cauda chicoteia com grande amplitude.

---

## 3. Padrão de Cinemática Inversa 2D para Patas de Animais

```typescript
export function solveAnimalIK(
  hip: { x: number; y: number },
  foot: { x: number; y: number },
  thighLen: number,
  shinLen: number,
  bendDirection: 1 | -1 = 1 // 1 dobra para trás (pássaros), -1 dobra para frente
) {
  const dx = foot.x - hip.x;
  const dy = foot.y - hip.y;
  const dist = Math.min(thighLen + shinLen - 0.001, Math.sqrt(dx * dx + dy * dy));

  const alpha = Math.atan2(dy, dx);
  // Lei dos Cossenos para o ângulo da coxa
  const cosAngle = (thighLen * thighLen + dist * dist - shinLen * shinLen) / (2 * thighLen * dist);
  const clampedCos = Math.max(-1, Math.min(1, cosAngle));
  const beta = Math.acos(clampedCos);

  const kneeAngle = alpha + bendDirection * beta;
  const knee = {
    x: hip.x + Math.cos(kneeAngle) * thighLen,
    y: hip.y + Math.sin(kneeAngle) * thighLen,
  };

  return { hip, knee, foot };
}
```

---

## 4. Auditoria de Qualidade de Locomoção de Criaturas

- **Zero Deslizamento do Pedal**: A pata da criatura deve permanecer travada no ponto de fixação do pedal em 100% dos frames.
- **Continuidade das Curvas de Bézier**: O bico, tronco e asas devem manter tangentes $C^1$ contínuas para evitar quebras visuais poligonais.
- **Efeito Vento & Poeira no Chão**: O movimento da criatura ejeta partículas de poeira e linhas de vento (*speedlines*) para conferir dinamismo e sensação de velocidade real.

