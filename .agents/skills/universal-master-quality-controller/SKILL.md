---
name: universal-master-quality-controller
description: Supervisor mestre do Master Motion Design System. Coordena a seleção adaptativa de skills, orquestra os 6 portões de aprovação (Gate A a Gate F), executa auditorias estruturadas padronizadas e governa a correção automática com proteção contra regressões.
---

# Universal Master Quality Controller

## 1. Visão Geral
Esta skill atua como o **Diretor Técnico e Supervisor Geral de Qualidade** do MotionStudio AI. Ela analisa o contrato de produção (`pipeline_defs/production-manifest.json`), seleciona estritamente as capacidades aplicáveis a cada brief, executa auditorias padronizadas e bloqueia qualquer produção no **Gate F** até que o usuário aprove expressamente as imagens de referência.

## 2. Estrutura dos 6 Portões de Governança (Gates)

```mermaid
graph LR
    GA[Gate A: Brief & Arte] --> GB[Gate B: Storyboard]
    GB --> GC[Gate C: Referências]
    GC --> GD[Gate D: Rough Cut]
    GD --> GE[Gate E: Pré-Render]
    GE --> GF[Gate F: Aprovação Humana]
    GF --> REND[Render Final MP4]
```

1. **Gate A — Briefing & Direção de Arte**: Alinhamento de identidade visual, paleta cromática, tipografia e tom de comunicação.
2. **Gate B — Storyboard & Shot List**: Decupagem temporal em segundos e frames de cada batida narrativa.
3. **Gate C — Primeira Cena & Referências Estáticas**: Extração de frames em alta resolução e inspeção visual de anatomia e composição.
4. **Gate D — Rough Cut & Dinâmica Temporal**: Verificação de keyframes, fluidez, acelerações e ausência de deformação (*rubber-banding*).
5. **Gate E — Pré-Render Técnico**: Execução da suíte completa de auditorias automatizadas (nota mínima 95/100, zero erros críticos).
6. **Gate F — Aprovação Humana Formal**: Parada mandatória do agente para decisão do usuário antes de qualquer exportação definitiva.

## 3. Modelo de Retorno Padronizado
Todas as auditorias coordenadas emitem JSON unificado:
```json
{
  "skill": "character-body-integrity-auditor",
  "status": "pass",
  "severity": "critical",
  "score": 100,
  "rule": "Ambos os braços completos com manga e antebraço sólido",
  "evidence": [{"metric": "execution_clean", "value": "Exit code 0"}],
  "impact": "Nenhum impacto adverso detectado.",
  "fix": {"safe": true, "parameters": [], "requires_approval": false},
  "revalidation": ["character-body-integrity-auditor", "preproduction-visual-gate"]
}
```

## 4. Como Executar o Supervisor
```bash
node scripts/universal-master-quality-controller.js
```
O relatório consolidado é gravado em `pipeline_defs/last-audit-report.json`.

