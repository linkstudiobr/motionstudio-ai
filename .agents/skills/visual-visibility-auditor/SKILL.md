---
name: visual-visibility-auditor
description: Auditor automatizado de visibilidade, prevenção de oclusão acidental, safe area 9:16 vertical e prioridade de enquadramento da ação principal.
---

# Visual Occlusion & Frame Visibility Auditor

Esta skill é responsável por garantir que as ações dramáticas e elementos centrais da narrativa nunca fiquem escondidos atrás de outros objetos, cortados pelas bordas do enquadramento (especialmente na proporção vertical 9:16) ou obstruídos por elementos secundários ou caixas de texto.

---

## 1. Hierarquia de Prioridade Visual

Em qualquer cena, a visibilidade deve respeitar a pirâmide de prioridades:

1. **Prioridade Nível 1 (Ação Principal):**
   - O personagem executando a ação central (ex: cliente sentado cortando cabelo, pessoa tocando na tela do celular, barbeiro com tesoura).
   - O rosto e as expressões emocionais dos personagens envolvidos.
   - Os pontos de contato físico (mãos segurando ferramentas, mãos na maçaneta).
2. **Prioridade Nível 2 (Elementos de Contexto Imediato):**
   - A cadeira de barbeiro, a bancada, o espelho onde o reflexo aparece.
   - O letreiro da loja ou interface do anúncio patrocinado.
3. **Prioridade Nível 3 (Elementos Secundários & Atmosfera):**
   - Garrafas de tônico, relógio na parede, carros passando ao fundo, pedestres distantes.

**Regra de Ouro:** NUNCA sacrifique a visibilidade de um elemento de Nível 1 para encaixar um elemento de Nível 3.

---

## 2. Auditoria da Safe Area 9:16 Vertical (1080×1920)

Em vídeos para redes sociais e Reels/TikTok/Shorts:
- **Margem Superior Segura:** Mínimo de $120\text{px}$ livre de textos críticos (área de interface do aplicativo).
- **Margem Inferior Segura:** Mínimo de $240\text{px}$ livre de textos ou ações principais (área de legendas nativas, áudio e botões de compartilhamento).
- **Margens Laterais:** Mínimo de $60\text{px}$ em cada borda.
- **Prevenção de Decapitação:** O topo da cabeça dos personagens deve ter pelo menos $80\text{px}$ de folga até a borda superior quando enquadrados de corpo inteiro ou plano americano.

---

## 3. Prevenção de Oclusão (Zero Unintended Occlusion)

A skill inspeciona as camadas Z (ordem de empilhamento visual):
- O barbeiro não pode ficar atrás do encosto da cadeira cobrindo sua tesoura.
- O card de anúncio não pode cobrir o rosto do cliente.
- Personagens secundários não podem transitar em primeiro plano bloqueando o ponto focal da narrativa.

---

## 4. Execução Automatizada via CLI

Execute a auditoria a qualquer momento via terminal:
```bash
node scripts/audit-visual-visibility.js
```
Analisa bounding boxes, zonas de oclusão e enquadramentos de safe area.

