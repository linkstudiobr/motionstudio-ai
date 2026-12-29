---
name: scene-composition-auditor
description: Auditor automatizado de composição cênica, presença de elementos obrigatórios, proporções de mobília, perspectiva espacial e continuidade entre cenas.
---

# Scene Composition & Object Placement Auditor

Esta skill é responsável por auditar se todos os elementos materiais, arquitetônicos e decorativos exigidos pelo roteiro estão presentes, corretamente posicionados no espaço tridimensional/bidimensional, com proporções realistas e continuidade rigorosa entre as cenas.

---

## 1. Auditoria de Elementos Obrigatórios (Checklist por Roteiro)

Antes de aprovar uma cena, a skill decompõe o briefing narrativo em uma matriz de presença obrigatória:

Exemplo — Ambiente de Barbearia Profissional (Cenas 1, 3 e 5):
- [x] Pelo menos 2 Cadeiras Profissionais de Barbeiro com pistão hidráulico e base no solo.
- [x] Espelhos grandes verticais ou ovais com iluminação frontal/arandelas.
- [x] Bancada de atendimento em madeira maciça com gaveteiros.
- [x] Ferramentas profissionais de corte (máquinas, tesouras, pentes, toalhas, loções, borrifador).
- [x] Prateleiras organizadas de produtos, pomadas e tônicos.
- [x] Balcão de recepção e área de espera com assentos confortáveis.
- [x] Porta de entrada funcional com sino metálico e vitrine exterior.
- [x] Iluminação volumétrica coerente com o ambiente e piso xadrez em perspectiva.

**Regra de Reprovação:** Se o roteiro demandar dois clientes atendidos e apenas um ou nenhum aparecer, a cena é sumariamente reprovada.

---

## 2. Auditoria de Proporções e Escala Antropométrica

A skill audita as proporções relativas entre mobília e personagens:

1. **Cadeiras de Atendimento vs Personagem:**
   - A altura da cadeira de barbeiro deve corresponder a $60\% \text{ a } 85\%$ da altura total do personagem em pé.
   - O assento deve ter largura suficiente para acomodar a largura do quadril do cliente ($\ge 120\%$ da largura do quadril).
2. **Bancada e Espelhos vs Personagem:**
   - A superfície superior da bancada deve coincidir com a altura da cintura do barbeiro em pé ($900\text{px a } 1050\text{px}$ na escala de referência).
   - O espelho deve cobrir do peito até além da cabeça do cliente sentado.
3. **Portas e Passagens:**
   - A altura da porta deve ser superior à altura máxima do personagem ereto com clearance de pelo menos $15\%$.

---

## 3. Auditoria de Continuidade Espacial entre Cenas

A disposição arquitetônica e a mobília não podem sofrer teletransporte ou mutação entre cenas:
- Se uma cadeira está alinhada ao espelho 1 na Cena 1, ela deve permanecer exatamente nessa coordenada na Cena 3 e na Cena 5.
- A porta de entrada e a vitrine devem manter sua posição relativa inalterada.
- As paletas cromáticas do estabelecimento devem permanecer idênticas em toda a linha temporal.

---

## 4. Execução Automatizada via CLI

Execute a auditoria a qualquer momento via terminal:
```bash
node scripts/audit-scene-composition.js
```
Reporta elementos ausentes, proporções anômalas e inconsistências de continuidade arquitetônica.

