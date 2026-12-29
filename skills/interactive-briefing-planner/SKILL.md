---
name: interactive-briefing-planner
description: Protocolo obrigatório de planejamento prévio e entrevista interativa com o usuário antes de iniciar qualquer vídeo. Mesmo quando o prompt inicial for detalhado, o agente deve apresentar a proposta de planejamento, listar as skills necessárias e fazer perguntas de refinamento antes da edição final.
---

# Skill: Planejamento Prévio e Briefing Interativo (Interactive Briefing Planner)

Esta skill estabelece o processo obrigatório de alinhamento com o usuário antes da produção de qualquer vídeo no **MotionStudio AI**.

---

## 1. Regra Fundamental: Planejar Antes de Codificar

Mesmo quando o usuário fornecer um prompt longo e detalhado:
* **NUNCA comece a programar ou renderizar de forma precipitada sem antes apresentar a estrutura do planejamento.**
* O cliente precisa visualizar a narrativa, o estilo, os elementos de tela e a paleta antes de aguardar minutos de renderização de código.
* Este processo economiza tempo de computação e garante alinhamento de expectativas em 100% dos projetos.

---

## 2. A Estrutura Obrigatória do Planejamento Prévio

Antes de criar novas composições, o agente deve apresentar ao usuário uma proposta clara contendo:

### A. Diagnóstico do Projeto & Matriz de Skills Ativadas
Liste explicitamente quais skills especializadas serão acionadas para executar o trabalho:
```markdown
### Skills Especializadas Selecionadas:
- `art-direction`: Definição de paleta de cores e hierarquia visual de marca
- `audio-video-sync`: Sincronização milimétrica com áudio e gravação de tela
- `mockup-layout-safety`: Zonas seguras sem obstrução da tela de produto
- `kinetic-typography`: Tipografia de alto impacto para mobile 9:16
- `pro-rendering`: Renderização a 60 FPS e validação técnica
```

### B. Especificações Técnicas Planejadas
* Formato e Orientação: (Ex: Vertical 9:16 | 1080×1920)
* Taxa de Quadros: **60 FPS Obrigatório**
* Duração Estimada: (Ex: 15s, 30s ou sincronizado com áudio de 124.6s)
* Paleta de Cores de Referência: (Cores hexadecimais principais e de destaque)

### C. Roteiro e Storyboard Cena a Cena
Apresente uma tabela simples com o cronograma planejado:
* Cena 1: Objetivo, texto na tela, locução/áudio, elementos visuais e transição;
* Cena 2: ...
* Cena N: Clímax, marca e Chamada para Ação (CTA).

---

## 3. Perguntas de Refinamento (Mesmo com Prompt Detalhado)

Sempre faça de 2 a 3 perguntas estratégicas para resolver decisões que elevam o nível do vídeo:
1. **Chamada para Ação Principal (CTA)**: *"O objetivo principal final é toque no link da bio, envio de mensagem no WhatsApp ou download de aplicativo?"*
2. **Estilo dos Elementos de Apoio**: *"Prefere badges flutuantes escuros de vidro com borda dourada ou cards em estilo dashboard de alta densidade de dados?"*
3. **Ritmo Visual e Foco**: *"Há algum recurso ou tela específica do vídeo que você quer dar mais destaque ou tempo em tela?"*

---

## 4. Fluxo de Trabalho

```mermaid
flowchart TD
    A[Prompt do Usuário] --> B[Análise Técnica de Assets e Áudio]
    B --> C[Etapa 0: Seleção de Skills Necessárias]
    C --> D[Apresentação do Planejamento & Storyboard]
    D --> E[Perguntas de Refinamento para o Usuário]
    E --> F[Confirmação / Feedback do Usuário]
    F --> G[Codificação Determinística & Remotion 60 FPS]
    G --> H[Renderização em Pasta Dedicada & Validação com FFprobe]
```

