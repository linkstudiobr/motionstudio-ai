---
name: storyboard-visual-planner
description: Governa o planejamento de roteiros visuais, storyboards modulares, mapeamento de poses narrativas, bloqueio de câmera e enquadramento dramático. Assegura clareza visual antes da codificação de cenas em Remotion ou HyperFrames.
---

# Storyboard & Visual Planning — Direção Visual Narrativa

Esta skill orienta o planejamento estético e a decupagem de cenas de qualquer vídeo antes de escrever código de animação.

---

## 1. Princípios do Storyboard Cinematográfico

1. **Ação Contínua e Causa-Efeito:**
   - Toda cena deve responder a uma pergunta ou resolver uma tensão colocada pela anterior.
   - Personagens não devem surgir do nada: devem caminhar até o local, alcançar a maçaneta, abrir a porta em 3D, cruzar a soleira e surgir no interior.

2. **Hierarquia Visual e Anchor Points:**
   - Em qualquer instante, deve haver apenas **um** ponto focal primário.
   - Se o personagem está andando, o olhar do espectador deve acompanhá-lo.
   - Se um texto entra na tela, a ação secundária deve desacelerar para permitir leitura.

3. **Enquadramento e Bounding Boxes:**
   - Respeite a Action-Safe Box (90% central) e Title-Safe Box (80% central).
   - Em vídeos verticais 9:16 (1080x1920), mantenha todo texto importante dentro dos 980px centrais e com margem superior/inferior mínima de 120px.

---

## 2. Template de Decupagem de Cena (Matriz a 60 FPS)

```markdown
## Cena N — [Nome da Cena]
- **Duração:** Xs (Frames F_inicio a F_fim a 60 FPS)
- **Objetivo Dramático:** O que o espectador sente/compreende nesta cena.
- **Enquadramento de Câmera:** Close-up, plano médio, perspectiva isométrica ou visão de rua.
- **Cenário:** Descrição dos elementos de fundo (fachada, vitrine, interior, calçada).
- **Atores/Elementos:** Personagens ou gráficos vetoriais em cena.
- **Movimento Principal:** Cinemática do personagem ou elemento dominante.
- **Tipografia:** Texto, tamanho (rem/px), peso e animação cinética.
- **Efeitos de Áudio (SFX):** Passos, sino de porta, swoosh, glitch ou batida.
- **Transição de Saída:** Corte seco, whip pan, flash ou push de câmera.
```

---

## 3. Integração com Remotion e HyperFrames
- **Remotion:** Adequado para cenários com perspectiva tridimensional, Three.js, rigs de palito com Cinemática Inversa (`ProStickFigureRig`), e timelines de áudio com múltiplos canais.
- **HyperFrames:** Adequado para composição em HTML/CSS/GSAP com seek frame a frame, banners cinéticos, capturas web (`hyperframes capture`) e decks dinâmicos.
