---
name: object-visibility-occlusion-auditor
description: Auditor automatizado de oclusão de objetos, visibilidade de mobília essencial (cadeiras de barbeiro, ferramentas, espelhos) e enquadramento desobstruído por paredes ou elementos decorativos.
---

# Object Visibility & Occlusion Auditor

Esta skill impede que objetos fundamentais da narrativa fiquem ocultos atrás de outros personagens, encobertos por paredes ou cortados pela borda. Um objeto não pode apenas "existir" no código; ele precisa ser visualmente reconhecível e identificável no quadro final.

---

## 1. Auditoria de Visibilidade de Mobília Crítica

Em cenas de barbearia ou estabelecimentos comerciais:
1. **Cadeiras de Barbeiro:**
   - O encosto de couro bordô, o assento acolchoado e o braço cromado frontal DEVEM permanecer visíveis mesmo com o cliente sentado.
   - A base circular pesada no piso e o pistão cromado vertical DEVEM estar visíveis para conferir estabilidade física.
2. **Ferramentas de Trabalho:**
   - A tesoura de corte cromada, pentes e máquinas não podem ficar atrás do corpo do barbeiro. Devem ser exibidos em primeiro plano, na altura do cabelo do cliente.
3. **Paredes e Pilares:**
   - Nenhum personagem ou cadeira pode estar atrás de paredes divisórias sem visibilidade direta para a câmera.

---

## 2. Hierarquia de Camadas e Bounding Boxes

- **Prioridade Crítica:** Cadeiras de barbeiro, clientes sentados, ferramentas de corte, logo oficial.
- **Prioridade Alta:** Barbeiros, pedestres, fachadas principais.
- **Prioridade Secundária:** Paredes, relógios, luminárias, carros ao fundo.

Se um elemento de Prioridade Secundária tiver `zIndex` ou sobreposição cobrindo mais de $15\%$ da área de um elemento de Prioridade Crítica, o quadro é reprovado sumariamente.

