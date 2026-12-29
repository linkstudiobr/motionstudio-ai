---
name: professional-motion-design
description: Especializada em direção cinematográfica de motion design, enquadramento dinâmico, movimentos de câmera contínuos, profundidade em camadas (parallax 3D) e integração entre cenários ilustrados, personagens e tipografia. Impede que o vídeo degenere em slides ou cards soltos.
---

# Skill: Professional Motion Design

Esta skill estabelece o padrão de **direção de arte cinemática, composição e linguagem de câmera** do MotionStudio AI.

---

## 1. Regra Mandatória: Mundo Ilustrado vs Cards/Slides

> **Proibição Absoluta**: É estritamente proibido criar vídeos baseados em cards flutuantes, apresentações de slides, infográficos estáticos ou ícones isolados quando a diretiva exigir animação ilustrada de personagens e cenários.

O vídeo deve ser concebido como um **curta-metragem animado contínuo**:
- A câmera está inserida em um espaço tridimensional ilustrado (rua, edifícios, calçada, interior).
- Os elementos tipográficos integram-se ao cenário (como letreiros luminosos neon, placas de rua ou sobreposições cinematográficas de rodapé e topo).
- Transições ocorrem através do movimento físico da câmera (panorâmicas laterais que revelam o próximo estabelecimento, aproximações de zoom em celulares ou passagens por trás de pilares urbanos).

---

## 2. Composição em 5 Camadas de Parallax

Todo cenário ilustrado de rua deve conter no mínimo 5 camadas com velocidades diferenciais de câmera:

1. **Camada 1 — Céu e Silhueta Urbana Distante ($Z = 0$, $v = 0.15 \times v_{\text{cam}}$)**: Prédios ao longe com opacidade atmosférica ($30\%$).
2. **Camada 2 — Fachada do Segundo Andar ($Z = 100$, $v = 0.6 \times v_{\text{cam}}$)**: Janelas iluminadas, tijolos aparentes e letreiros neon.
3. **Camada 3 — Térreo e Interior da Loja ($Z = 200$, $v = 1.0 \times v_{\text{cam}}$)**: Vitrine de vidro, prateleiras, balcão de atendimento e proprietário.
4. **Camada 4 — Calçada e Personagens Principais ($Z = 300$, $v = 1.0 \times v_{\text{cam}}$)**: Lajotas em perspectiva, postes com cones de luz volumétrica e pedestres.
5. **Camada 5 — Primeiro Plano Urbano / Pista de Asfalto ($Z = 450$, $v = 1.4 \times v_{\text{cam}}$)**: Faixas amarelas da rua, meio-fio e sombras dinâmicas.

---

## 3. Movimentos de Câmera com Intenção Dramática

- **Tracking Shot (Acompanhamento)**: A câmera segue o personagem com um atraso suave de mola (`PREMIUM_SMOOTH`), mantendo-o no terço vertical seguro.
- **Push-In de Descoberta**: Ao notar o anúncio no celular, a câmera avança com `scale: 1.0 -> 1.35` e `translateY: 0 -> -120`, focando na tela e na expressão facial do personagem.
- **Whip Pan Conectivo**: Transição veloz com desfoque direcional lateral entre comércios contíguos na mesma avenida, preservando a coerência espacial.
