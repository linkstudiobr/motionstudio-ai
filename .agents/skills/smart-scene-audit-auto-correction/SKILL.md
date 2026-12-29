---
name: smart-scene-audit-auto-correction
description: Skill universal para auditoria, validação e correção automática de imagens de referência e cenas de vídeos, com foco em composição, proporção, posicionamento, visibilidade, continuidade, anatomia, interação entre personagens e objetos e fidelidade ao roteiro.
---

# Smart Scene Audit & Auto-Correction (Supervisor Mestre de Qualidade)

Esta skill opera como diretor de arte, supervisor de animação e inspetor de continuidade visual de nível estúdio. Ela coordena todos os auditores especializados, calcula uma pontuação quantitativa de 0 a 100 para cada cena e executa correções automáticas antes de qualquer apresentação ao usuário.

---

## 1. O Ciclo de Auditoria Inteligente e Auto-Correção

```
ROTEIRO
   │
   ▼
[1. INVENTÁRIO VISUAL] (Personagens, Móveis, Ferramentas, Relações Físicas)
   │
   ▼
[2. GERAÇÃO DA CENA / FRAME]
   │
   ▼
[3. BATERIA DE AUDITORIAS INTEGRADA]
   ├─ spatial-relationship-auditor (Proporções, distâncias de contato)
   ├─ object-visibility-occlusion-auditor (Cadeiras e ferramentas visíveis)
   ├─ character-construction-auditor (Anatomia, cabelos, sapatos, roupas)
   ├─ camera-composition-auditor (Enquadramento 9:16, plano médio/fechado)
   └─ motion-design-quality-auditor (Movimento, inércia, fluidez)
   │
   ▼
[4. CÁLCULO DA PONTUAÇÃO (0 a 100)]
   │
   ├── Se NOTA < 90 ou ERRO CRÍTICO detectado ──► [AUTO-CORREÇÃO AUTOMÁTICA] ──► Retorna ao passo 2
   │
   ▼ (Somente se NOTA >= 95 e ZERO erros críticos)
[5. APRESENTAÇÃO PARA APROVAÇÃO DO USUÁRIO] ◄── [PORTÃO OBRIGATÓRIO: PARADA DO AGENTE]
```

---

## 2. Sistema de Pontuação Ponderada (0 a 100)

| Critério de Auditoria | Peso | Limiar Mínimo |
|---|---:|:---:|
| **Elementos Obrigatórios Presentes** | 20 | 20/20 (Zero ausências) |
| **Visibilidade e Ausência de Oclusão** | 15 | $\ge 14/15$ |
| **Proporção e Escala Antropométrica** | 15 | $\ge 14/15$ |
| **Posicionamento e Distância de Contato** | 15 | $\ge 14/15$ (Barbeiro colado ao cliente) |
| **Anatomia e Construção dos Personagens** | 10 | 10/10 |
| **Enquadramento e Composição 9:16** | 10 | $\ge 9/10$ |
| **Fidelidade ao Roteiro e Ações** | 10 | 10/10 |
| **Consistência Visual Inter-Cenas** | 5 | 5/5 |

### Vetos Sumários (Erros Críticos que Anulam a Aprovação):
- Cadeira de barbeiro invisível, cortada ou encoberta.
- Cliente sentado fora do assento ou flutuando no ar.
- Barbeiro distante do cliente durante o atendimento ($> 120\text{px}$).
- Personagens microscópicos ou mal enquadrados na tela vertical.
- Ausência de ferramentas nas mãos durante a ação de corte.
- Ausência de logo oficial no encerramento.

---

## 3. Execução Automatizada via CLI

Para executar a auditoria completa com auto-correção:
```bash
node scripts/smart-scene-audit.js
```
O script audita código, poses e renders, corrige parâmetros geométricos automaticamente e gera o relatório oficial por cena.

