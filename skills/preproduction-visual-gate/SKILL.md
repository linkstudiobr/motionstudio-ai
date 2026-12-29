---
name: preproduction-visual-gate
description: Portão preventivo mestre de pré-produção audiovisual. Coordena a geração de imagens de referência completas com personagens, auditorias automatizadas e bloqueio de renderização até aprovação visual do usuário cena a cena.
---

# Pre-Production Visual Gate (Portão Visual Preventivo)

Esta skill governa o fluxo de trabalho obrigatório de aprovação preventiva. **Nenhum vídeo pode ser renderizado antes de passar por uma auditoria visual de todas as suas cenas e receber a autorização expressa do usuário com base nas imagens de referência geradas.**

---

## 1. O Fluxo de Produção Obrigatório em 5 Etapas

```
ROTEIRO
   │
   ▼
[ETAPA 1: PLANEJAMENTO] (Decupagem de cenas, personagens e objetos)
   │
   ▼
[ETAPA 2: GERAÇÃO DE IMAGENS] (Imagens completas de cada cena com personagens)
   │
   ▼
[ETAPA 3: AUDITORIA AUTOMATIZADA]
   ├─ character-integrity-auditor
   ├─ scene-composition-auditor
   └─ visual-visibility-auditor
   │
   ▼
[ETAPA 4: APRESENTAÇÃO E APROVAÇÃO DO USUÁRIO] ◄── [PORTÃO OBRIGATÓRIO: PARADA DO AGENTE]
   │
   ▼ (Somente após "APROVADO" pelo usuário)
[ETAPA 5: ANIMAÇÃO, AUDITORIA FINAL E RENDERIZAÇÃO]
```

---

## 2. Regras Rígidas para as Imagens de Referência

1. **Personagens Obrigatórios:** Se o roteiro prevê personagens na cena, a imagem de referência DEVE renderizá-los em suas poses e trajes definitivos. NUNCA apresente cenários vazios como referência de cenas povoadas.
2. **Interações Físicas Tangíveis:** Clientes devem estar sentados no assento das cadeiras, mãos devem estar segurando ferramentas ou celulares, pés devem estar em contato com o solo.
3. **Cenário Funcional:** Espelhos, bancadas, ferramentas, mobília e portas devem estar desenhados na escala real da produção.

---

## 3. Matriz de Estados de Produção

Cada cena é rastreada pelos seguintes estados formais:
- `PLANEJAMENTO`: Decomposição do roteiro e listas de elementos.
- `IMAGEM GERADA`: Quadro de referência em alta resolução gerado no disco.
- `EM AUDITORIA`: Análise executada pelas 3 skills de qualidade.
- `REPROVADA`: Inconsistências anatômicas, espaciais ou de oclusão detectadas.
- `CORREÇÃO`: Correção automática de parâmetros e re-render do quadro.
- `AGUARDANDO APROVAÇÃO`: Quadro em conformidade técnica, aguardando parecer do usuário.
- `APROVADA`: Usuário aprovou expressamente a composição visual.
- `PRONTA PARA ANIMAÇÃO`: Todas as cenas aprovadas, timeline liberada.
- `EM RENDERIZAÇÃO`: Compilação de vídeo autorizada.
- `AUDITORIA FINAL`: Validação do MP4 pós-render.
- `CONCLUÍDA`: Entrega oficial do comercial.

---

## 4. Execução Automatizada via CLI

Para gerar as imagens de referência de todas as cenas, rodar as auditorias e preparar a prancha de aprovação:
```bash
node scripts/preproduction-visual-gate.js
```
As imagens são exportadas para a pasta `renders/<Projeto>/approval_previews/` com relatório técnico individual por cena.

