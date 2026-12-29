---
name: spatial-relationship-auditor
description: Auditor automatizado de relações espaciais, proporções relativas, distâncias de interação funcional entre personagens e perspectiva arquitetônica.
---

# Spatial Relationship & Scale Auditor

Esta skill avalia as relações espaciais, físicas e geométricas entre personagens e objetos em cena. Ela impede que personagens fiquem distantes demais para interagir, que móveis fiquem fora de proporção antropométrica ou que a perspectiva cênica seja rompida.

---

## 1. Distâncias de Interação Funcional

Quando o roteiro demanda atendimento, toque ou diálogo próximo:

| Ação Dramática | Distância Máxima Aceitável | Ponto de Falha |
|---|:---:|---|
| **Corte de Cabelo / Barbearia** | $\le 90\text{px}$ entre ombro do barbeiro e cabeça do cliente | Barbeiro distante cortando o ar |
| **Uso de Smartphone** | $0\text{px}$ (mãos tocando o aparelho) | Celular flutuando à frente |
| **Abertura de Porta** | $0\text{px}$ (dedos na maçaneta) | Porta abrindo sem contato |
| **Atendimento de Recepção / Restaurante** | $\le 160\text{px}$ com entrega de cardápio/prancheta | Profissional isolado do cliente |

---

## 2. Proporção e Escala Antropométrica

1. **Cadeira de Barbeiro vs Humano:**
   - Altura total da cadeira: $65\% \text{ a } 85\%$ da altura do humano ereto.
   - Largura do assento: deve comportar confortavelmente a pélvis do personagem ($\ge 120\%$ da largura do quadril).
2. **Piso e Ancoragem:**
   - A base da mobília e os sapatos dos personagens devem convergir para o mesmo plano Z/Y de piso com tolerância $\le 10\text{px}$.

---

## 3. Execução Automatizada

```bash
node scripts/audit-spatial-relationships.js
```

