---
name: scene-continuity-storytelling
description: Garante a integridade narrativa, continuidade física e lógica espacial entre quadros e cenas consecutivas. Assegura que toda ação tenha início, desenvolvimento e desfecho completo (como caminhar, alcançar a maçaneta, abrir a porta em 3D, cruzar a soleira e surgir no interior).
---

# Skill: Scene Continuity & Storytelling

Esta skill é a guardiã da **lógica cênica, preservação espacial e encadeamento contínuo de ações** no MotionStudio AI.

---

## 1. Princípio da Ação Completa e Ininterrupta

> **Regra Mandatória**: Nunca substitua uma ação física por um teletransporte instantâneo ou corte seco preguiçoso. Se um personagem precisa interagir com um espaço ou objeto, todos os elos da cadeia devem ser fisicamente representados.

### O Ciclo Completo de Entrada em Estabelecimento:
1. **Aproximação**: O personagem caminha pela calçada em direção à porta ($X \to X_{\text{porta}}$).
2. **Desaceleração e Parada**: Os passos diminuem o ritmo, o corpo assenta os dois pés no solo.
3. **Engajamento com Maçaneta**: O braço se estende via Cinemática Inversa até as coordenadas exatas da maçaneta ($T_{\text{reach}}$).
4. **Acionamento Físico**: A mão gira a maçaneta; a porta inicia sua rotação no eixo de articulação (dobradiça) com perspectiva 3D (`rotateY(0deg -> 85deg)`).
5. **Travessia da Soleira**: O personagem dá um passo à frente, adentrando o vão da porta. Sua camada de renderização ($Z$) transita do primeiro plano externo para o interior da loja.
6. **Recepção e Assentamento**: O atendente/dono reage visualmente (olhar e gesto de boas-vindas), e o cliente se posiciona diante do balcão.

---

## 2. Continuidade de Posições, Vetores e Objetos

- **Regra dos 180 Graus (Eixo de Ação)**: Se um personagem caminha da esquerda para a direita na Cena A, ele deve continuar se deslocando para a direita na Cena B, a menos que uma mudança explícita de direção seja mostrada em tela.
- **Persistência de Objetos**: Se um personagem sacou um celular no Ato 2 e guardou no bolso, o celular não deve sumir instantaneamente; deve haver o movimento do braço descendo até a cintura.
- **Coerência de Escala e Iluminação**: Personagens mantêm a mesma proporção anatômica relativa à altura da porta ($1.8\text{m}$ a $2.1\text{m}$) e à calçada. Cores e luzes adaptam-se naturalmente ao entrar no ambiente iluminado.

---

## 3. Coordenação via Utilitário Central

Utilize o utilitário `src/utilities/sceneContinuity.ts` para coordenar automaticamente o cálculo de posições, rotação de dobradiças e profundidade em camadas.
