---
name: character-integrity-auditor
description: Auditor automatizado e metodológico de integridade anatômica, biomecânica, proporções e consistência de personagens (2D/3D/Cartoon) para animações e motion design.
---

# Character Integrity & Proportion Auditor

Esta skill é responsável por auditar a construção física, anatômica, biomecânica e a consistência visual de qualquer personagem em projetos de animação, impedindo membros flutuando, cabeças desconectadas, sapatos distantes dos pés, cabelos descolados do couro cabeludo e deformações articulares.

---

## 1. Escopo de Auditoria Anatômica

Para cada personagem na cena, o auditor inspeciona a árvore hierárquica esquelética completa:

| Região Anatômica | Ponto de Verificação | Critério de Reprovação Sumária |
|---|---|---|
| **Cabeça & Face** | Conexão ao pescoço, proporção craniofacial, olhos, sobrancelhas e boca | Cabeça flutuando sem pescoço, olhos fora do rosto, deformação no piscar |
| **Cabelo** | Conexão contínua com a calota craniana | Cabelo flutuando no ar, separado do couro cabeludo, mudando de cor entre cenas |
| **Pescoço & Tronco** | Conexão cabeça-pescoço-ombros e alinhamento da coluna | Ombros desconectados do peito, pescoço invisível ou quebrado |
| **Braços & Mãos** | Conexão ombro-cotovelo-pulso e mãos com dedos articulados | Mão flutuando longe do antebraço, cotovelo dobrando ao contrário |
| **Quadril & Pernas** | Conexão pélvis-fêmur-joelho-tíbia e alternância de passada | Pernas separadas do quadril, joelhos dobrando para trás |
| **Tornozelos & Pés** | Encaixe exato do tornozelo no calçado e ângulo com o solo | Sapato flutuando longe da calça, pé atravessando o chão |
| **Roupas & Tecidos** | Acompanhamento elástico e volumétrico do corpo | Roupas vazando membros nus, dobras desconexas da pose |
| **Acessórios** | Relógios, aventais, óculos, bonés e gravatas | Acessórios flutuando no espaço ou atravessando a anatomia |

---

## 2. Auditoria Biomecânica de Poses e Interações Físicas

A skill não aceita personagens apenas "próximos" de objetos. Deve haver contato tangível:

1. **Pose Sentada (Cadeira de Barbeiro, Sofás, Poltronas):**
   - O quadril do personagem deve repousar com compressão gravitacional sobre o assento.
   - As costas devem alinhar-se com o encosto.
   - Os joelhos devem flexionar a ~90° com os pés apoiados sobre o suporte de pés ou solo.
   - **Proibição Absoluta:** Personagem sentado no vazio ou com o corpo atravessando o encosto.

2. **Pose de Caminhada (Walk Cycle):**
   - Pés devem alternar entre Stance Phase (pé apoiado sem deslizar) e Swing Phase (pé no ar em arco natural).
   - O solado do calçado deve fazer contato tangencial com o solo (`diff <= 5px`).

3. **Pose de Ação e Ferramentas (Tesouras, Máquinas, Celulares, Maçanetas):**
   - As mãos devem envolver o cabo da ferramenta ou o corpo do aparelho com os dedos flexionados.
   - Ao abrir uma porta, a mão deve tocar a maçaneta antes da rotação da porta.

---

## 3. Matriz de Consistência entre Cenas

A skill mantém uma folha de referência de design para cada personagem:
- **Barbeiro:** Penteado pompadour com fade lateral castanho escuro, avental de couro artesanal com fivelas douradas, calça escura, relógio de pulso metálico.
- **Cliente Jovem:** Cabelo castanho claro, jaqueta mostarda com zíper, calça chino marinho, tênis urbano.
- **Variações Proibidas:** Mudança não intencional de cor de cabelo, sumiço do avental ou alteração das proporções corpóreas entre cenas.

---

## 4. Execução Automatizada via CLI

Execute a auditoria a qualquer momento via terminal:
```bash
node scripts/audit-character-integrity.js
```
O script verifica o código-fonte dos rigs e layouts das cenas, reportando desvios e sugerindo correções automáticas imediatas.

