---
name: hyper-dynamic-motion
description: Diretrizes obrigatórias de animação dinâmica, câmeras virtuais contínuas, tipografia cinética com aceleração elástica, parallax e transições publicitárias de alta energia. Use para eliminar qualquer sensação de "slides parados" e garantir que todos os elementos visuais tenham movimento intencional, ritmo e acabamento de agência de publicidade.
---

# Skill: Motor de Animação Hiper-Dinâmica (Hyper-Dynamic Motion Engine)

Esta skill estabelece a proibição absoluta de cenas estáticas no **MotionStudio AI**. Toda peça publicitária deve transmitir vitalidade, ritmo e polimento cinematográfico de estúdio internacional.

---

## 1. A Regra de Ouro da Vitalidade Contínua (Zero Cenas Paradas)

Em vídeos de redes sociais (Reels/TikTok), o cérebro humano perde a atenção em 0,8 segundo se nada se movimentar na tela.
* **PROIBIDO**: Deixar textos, fundos ou mockups parados sem movimento enquanto são lidos.
* **MANDATÓRIO**: Mesmo durante a leitura de um título de 3 segundos, deve haver:
  1. **Drift de Câmera Virtual**: Zoom-in sutil e contínuo de `1.0` a `1.06` ou movimento de tracking;
  2. **Movimento de Fundo em Parallax**: Partículas de luz, gradientes radiais ou malhas se deslocando em velocidade diferente do primeiro plano;
  3. **Brilho Especular / Shimmer**: Linha de luz percorrendo chanfros de texto e molduras metálicas.

---

## 2. Tipografia Cinética de Alta Energia

A tipografia deve entrar com impacto e personalidade, nunca apenas como um bloco que surge:

### A. Entrada Palavra por Palavra (Word-by-Word Stagger)
Divida as frases em palavras ou blocos de palavras e aplique delay escalonado com mola elástica (`spring`):
```tsx
const words = title.split(' ');
return (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
    {words.map((word, i) => {
      const wordProgress = spring({
        frame: frame - (startFrame + i * 4),
        fps,
        config: { damping: 11, stiffness: 160, mass: 0.6 },
      });
      return (
        <span
          key={i}
          style={{
            transform: `scale(${wordProgress}) translateY(${(1 - wordProgress) * 40}px)`,
            opacity: Math.min(wordProgress, 1),
            display: 'inline-block',
          }}
        >
          {word}
        </span>
      );
    })}
  </div>
);
```

### B. Efeito Overshoot & Elastic Punch
Use valores de `damping: 10` a `12` para criar o efeito elástico onde a palavra passa ligeiramente do tamanho final e assenta com energia.

---

## 3. Câmera Virtual & Parallax Multicamadas

Toda cena deve ser composta em no mínimo 3 camadas com velocidades de interpolação distintas:
1. **Camada de Profundidade (Fundo)**: Partículas, grade 3D ou névoa se movendo a 20% da velocidade da câmera (`speed = 0.2`);
2. **Camada Intermediária (Objetos Principais / Mockup)**: Celular, cards ou ilustrações a 100% da velocidade (`speed = 1.0`);
3. **Camada Frontal (Foreground / Overlay)**: Reflexos de lente, vinheta e tipografia flutuante.

```tsx
// Câmera Virtual Suave
const cameraZoom = interpolate(frame, [sceneStart, sceneEnd], [1.0, 1.08], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
const cameraPanY = interpolate(frame, [sceneStart, sceneEnd], [0, -25], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
```

---

## 4. Transições de Impacto Cinematográfico

Substitua fades simples por transições físicas:
1. **Whip Pan (Chicote Lateral)**: Deslocamento horizontal ultrarrápido com aceleração `EASINGS.easeInOutExpo`;
2. **Impact Flash (Clarão de Luz)**: Flash branco/dourado de 4 a 6 frames com `opacity: interpolate(relFrame, [0, 2, 6], [0, 0.85, 0])`;
3. **Zoom Through (Avanço Dimensional)**: O objeto da cena anterior se expande até ultrapassar a câmera (`scale: 1 → 3.5`, `opacity: 1 → 0`), revelando a próxima cena por dentro.

---

## 5. Animação de Encerramento de Marca (Logo Reveal de Luxo)

O logo de uma marca premium não pode simplesmente aparecer ou esmaecer:
1. **Convergência**: Feixes de luz ou partículas convergem das bordas da tela para o ponto central;
2. **Traçado de Contorno**: Anéis concêntricos ou bordas douradas se desenham com `strokeDashoffset`;
3. **Impacto 3D**: O logo surge com `scale(0.4) rotateY(-40deg)` para `scale(1) rotateY(0deg)` com snap elástico;
4. **Onda de Pulso Luminosa**: Após o logo assentar, um anel luminoso expande ao redor (`scale: 1 → 1.8`, `opacity: 0.8 → 0`);
5. **Estabilidade Final**: A marca permanece estável, nítida e centralizada nos últimos 2 a 3 segundos para leitura e fixação na memória.

---

## 6. Checklist de Hiper-Dinamismo

- [ ] Há pelo menos um elemento se movimentando intencionalmente a cada frame?
- [ ] As frases principais entram com animação palavra por palavra ou em blocos escalonados?
- [ ] Há câmera virtual com push-in ou drift em todas as cenas?
- [ ] As transições possuem antecipação e impacto visual (flash, zoom rápido ou whip)?
- [ ] O logo no final tem entrada cinematográfica com convergência de luz e onda expansiva?
- [ ] O vídeo corre a 60 FPS reais sem engasgos ou quebras de continuidade?

