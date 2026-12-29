---
name: drawing-frame-by-frame-2d
description: Governa a animação vetorial ilustrada, estética cartoon minimalista e técnicas quadro a quadro (frame-by-frame). Estabelece diretrizes para poses-chave, quebra de linearidade mecânica, antecipação corporal, arcos naturais de movimento e sobreposição de ações (overlapping action).
---

# Skill: 2D Drawing & Frame-by-Frame Animation

Esta skill define as normas artísticas e técnicas para que animações 2D no **MotionStudio AI** tenham alma, peso e dinamismo orgânico, eliminando elementos rígidos deslizando friamente pela tela.

---

## 1. Princípios de Animação Clássica Traduzidos para Código Vetorial

1. **Squash and Stretch Calibrado**:
   - Em momentos de impacto ou compressão (contato dos pés com o solo, salto, pouso ou snap de interação), aplique deformação elástica de volume constante:
     $$scaleX \times scaleY \approx 1.0$$
   - Exemplo no pouso de um passo rápido: $scaleY = 0.92, scaleX = 1.08$ por 2 frames, retornando com amortecimento.

2. **Antecipação Obrigatória (Anticipation)**:
   - Nenhuma ação veloz começa do repouso absoluto sem preparação.
   - Antes de dar o primeiro passo para frente: o corpo recua de $4\text{px}$ a $8\text{px}$ na direção oposta por 4 frames.
   - Antes de pular ou abrir uma porta: flexão de joelho de 3 frames armazenando energia cinética.

3. **Trajetórias em Arco (Arcs)**:
   - Partes articuladas (mãos, pés, cabeça) nunca se deslocam em linhas retas puras.
   - Pés no ar descrevem uma parábola elíptica suave.
   - A mão alcançando uma maçaneta sobe em arco antes de descer para engatar o contato.

4. **Sobreposição e Arrasto (Overlapping Action & Follow-Through)**:
   - Objetos e acessórios flexíveis (alças de sacolas, fios, roupas, toldos) continuam se movendo 3 a 6 frames após a parada do corpo principal.

---

## 2. Anatomia Vetorial e Linhas de Força

- **Espessura de Linha Hierárquica**:
  - Tronco e cabeça: $6.0\text{px}$ a $7.0\text{px}$ com cantos arredondados (`strokeLinecap="round"`).
  - Coxas e braços principais: $5.0\text{px}$ a $6.0\text{px}$.
  - Canelas e antebraços: $4.5\text{px}$ a $5.0\text{px}$.
  - Acessórios e detalhes faciais: $2.0\text{px}$ a $3.0\text{px}$.
- **Profundidade por Opacidade**:
  - Membros do plano anterior (mais próximos da câmera): $100\%$ opacidade e traço ligeiramente mais grosso ($+0.5\text{px}$).
  - Membros do plano posterior (distantes): $75\%$ a $85\%$ opacidade para criar hierarquia visual imediata de profundidade.
