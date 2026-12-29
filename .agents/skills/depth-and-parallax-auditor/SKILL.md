---
name: depth-and-parallax-auditor
description: Auditoria de profundidade espacial tridimensional, camadas em planos distintos (foreground, midground, background) e taxas diferenciais de movimento por efeito parallax.
---

# DEPTH AND PARALLAX AUDITOR

Skill especializada em profundidade tridimensional, multiplanos e relações cinemáticas de parallax no **Master Motion Design System**.

## 1. Escopo e Diretrizes de Auditoria

Esta skill avalia:
- **Estratificação em Camadas**: Garantia de que a composição cênica esteja distribuída em pelo menos 3 planos visuais distintos:
  1. *Foreground* (Primeiro Plano): Elementos arquitetônicos, vinhetas, partículas ou bordas desfocadas que emolduram a cena e se movem em maior velocidade angular.
  2. *Midground* (Plano Médio): Palco de ação principal onde operam os personagens, mobília focal e ferramentas de trabalho.
  3. *Background* (Plano de Fundo): Paredes, paisagem externa, vitrines e luzes ambientais que se movem a frações lentas da velocidade da câmera.
- **Taxas Diferenciais de Parallax**: Aplicação da física óptica onde objetos próximos à lente transitam mais rápido que elementos distantes ($v_{fg} > v_{mid} > v_{bg}$).
- **Oclusão Natural**: Elementos em primeiro plano devem ocultar coerentemente elementos em planos posteriores durante o tráfego de câmera.
- **Profundidade de Campo (DoF)**: Uso calibrado de desfoque sutil (Gaussian/Box blur) em camadas fora do ponto focal sem embaçar elementos narrativos vitais.

## 2. Regras e Critérios de Reprovação
- Planos estáticos chapados sem diferenciação de velocidade durante movimentos de câmera.
- Inversão errônea de profundidade (fundo se movendo mais rápido que o primeiro plano).
- Ausência de volume e sensação tridimensional em cenas panorâmicas ou de travessia.

