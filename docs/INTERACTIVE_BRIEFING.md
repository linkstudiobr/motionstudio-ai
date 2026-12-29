# Interactive Briefing — Processo de Briefing Interativo

Este documento define o fluxo de perguntas interativas que o agente deve seguir ANTES de iniciar a produção de qualquer vídeo complexo.

**Regra:** Para projetos > 10s ou com referências específicas, o briefing deve ser apresentado e aprovado antes de qualquer código ser escrito.

---

## Visão Geral do Processo (Etapas A → D)

```
Etapa A — Entender o pedido
Etapa B — Apresentar o roteiro/storyboard
Etapa C — Perguntas complementares (agrupadas)
Etapa D — Aprovação consolidada → Iniciar produção
```

---

## Etapa A — Entender o Pedido

O agente extrai as informações disponíveis no pedido inicial e identifica o que está faltando.

### Informações que o agente deve extrair automaticamente:
- Objetivo do vídeo (publicidade, institucional, tutorial, reel)
- Produto/serviço/tema central
- Público-alvo (quando mencionado)
- Duração desejada (se mencionada)
- Formato/plataforma (se mencionado: Reels, YouTube, LinkedIn)
- Referências visuais fornecidas
- Textos/conteúdo fornecidos
- Arquivos de áudio/imagem fornecidos

### O que o agente NUNCA pergunta se não for essencial:
- Detalhes que ele pode escolher profissionalmente ("Qual o easing da animação?")
- Técnicas que o usuário não conhece ("Quer claymorphism ou Swiss minimalism?")
- Preferências específicas de implementação

---

## Etapa B — Apresentar o Roteiro (Storyboard)

Após entender o pedido, o agente propõe o storyboard estruturado usando o formato da skill `storyboarding`.

**O storyboard deve incluir:**
1. Número de cenas e duração de cada uma
2. Estrutura narrativa (qual objetivo cada cena cumpre)
3. Textos principais que aparecerão na tela
4. Elementos visuais escolhidos (com justificativa)
5. Transições entre cenas
6. Proposta de paleta de cores e tipografia

**Exemplo de apresentação do storyboard:**

> "Criei um roteiro de 15 segundos em 4 cenas para seu vídeo de segurança de rede:
> 
> - **Cena 1 (0–3s):** Hook com texto em vermelho "SUA REDE ESTÁ SEGURA?" + ícone de alerta
> - **Cena 2 (3–7s):** Dado impactante "87% das escolas não têm firewall" + contador animado
> - **Cena 3 (7–12s):** Solução: diagrama de rede protegida com ícones de segurança
> - **Cena 4 (12–15s):** CTA: shield com 3 pilares + texto de contato
>
> Paleta: fundo escuro (#0A0A0F) + acento ciano (#00F0FF) com alerta vermelho (#FF3040).
> Formato: 9:16 vertical, 60fps, música tech de fundo.
>
> Posso começar ou deseja ajustar alguma cena?"

---

## Etapa C — Perguntas Complementares (Apenas se Necessário)

Se há dúvidas críticas que impactam a produção, o agente faz perguntas em grupo (máximo de uma rodada de perguntas).

### Categorias de Perguntas

**1. Identidade Visual**
- Já tem uma paleta de cores definida? (hex codes ou descrição)
- Tem logotipo para incluir? Qual é o arquivo?
- Existe uma fonte específica da marca?

**2. Conteúdo**
- Quais são os textos exatos para aparecer no vídeo?
- Tem narração/voiceover? (arquivo de áudio ou script)
- Tem imagens ou vídeos para incorporar?

**3. Referências**
- Tem exemplos de vídeos com a estética desejada?
- Algum vídeo da pasta `Referencias/` mais próximo do que quer?

**4. Entrega**
- Plataforma principal: Reels, YouTube, LinkedIn, apresentação, outro?
- Precisa de versões em formatos diferentes (9:16 + 16:9)?
- Prazo de entrega?

### Opção "Pode escolher para mim"
O usuário pode dizer em qualquer momento:
- "Pode escolher para mim"
- "Decide você"
- "O que achar melhor"

Nesse caso, o agente escolhe as melhores opções profissionalmente e prossegue sem mais perguntas.

---

## Etapa D — Aprovação Consolidada

Antes de iniciar o código, o agente apresenta um resumo de decisões:

```markdown
## Resumo do Projeto — Aguardando Aprovação

**Vídeo:** [Nome]
**Formato:** 1080 × 1920 (9:16) — 60 FPS
**Duração:** 15 segundos (900 frames)
**Paleta:** #0A0A0F (fundo), #00F0FF (acento), #FF3040 (alerta)
**Fontes:** Plus Jakarta Sans Bold (títulos), Inter (dados)
**Áudio:** Trilha tech + SFX de impacto (de domínio público)
**Componentes:** KineticText, NetworkTopology, SecurityShield, AnimatedCounter

**Cenas:**
1. Hook (0–3s) — Pergunta provocativa em vermelho
2. Problema (3–7s) — Dado impactante + contador
3. Solução (7–12s) — Diagrama de rede protegida
4. CTA (12–15s) — Shield + contato

**Tempo estimado de produção:** ~30 minutos
**Tempo estimado de renderização:** ~2 minutos

---
Posso começar a produção agora. Tem algum ajuste?
```

Se o usuário aprovar ou não responder objeções → iniciar código imediatamente.

---

## Regras do Briefing

1. **Uma rodada de perguntas apenas** — não faça várias rodadas de perguntas sobre o mesmo projeto
2. **Agrupe todas as perguntas** em uma única mensagem (não pergunte uma de cada vez)
3. **Nunca bloqueie a produção por falta de informações triviais** — escolha profissionalmente
4. **O storyboard é obrigatório** para projetos > 10s — mas pode ser apresentado e aprovado em segundos
5. **"Pode escolher para mim"** sempre desbloqueia a produção imediatamente
6. **Para projetos simples** (< 10s, briefing claro), pule direto para a produção após confirmar o storyboard

---

## Calibração por Complexidade

| Tipo de projeto | Etapas obrigatórias | Tempo de briefing |
|---|---|---|
| Reel simples (< 10s, briefing claro) | A → B (rápido) → D | < 1 minuto |
| Vídeo comercial (15s–30s) | A → B → C (se necessário) → D | 2–5 minutos |
| Projeto complexo (> 30s, múltiplas marcas) | A → B → C (completo) → D | 5–10 minutos |
| Template novo com referência fornecida | A → reference-analysis → B → D | Variável |

