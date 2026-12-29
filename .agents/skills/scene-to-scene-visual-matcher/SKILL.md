---
name: scene-to-scene-visual-matcher
description: Comparador visual e matriz de continuidade entre cenas consecutivas, analisando cortes, transições contextuais, consistência de iluminação e evolução dramática da produção audiovisual.
---

# Scene to Scene Visual Matcher

## 1. Visão Geral
Esta skill gera a matriz de continuidade e conferência visual entre cada par de cenas consecutivas de uma produção. Ela verifica se os cortes cinematográficos respeitam a lógica espacial, se a iluminação preserva o tom dramático e se os protagonistas transitam com naturalidade ao longo da narrativa.

## 2. Tipos de Transição Analisados
1. **Temporal Progression**: Cenas que compartilham o mesmo cenário físico (ex: Barbearia vazia ➔ Barbearia com cliente ➔ Barbearia cheia). Exige 100% de coincidência arquitetônica.
2. **Scene Shift**: Mudança de ambiente com corte cinematográfico justificável pelo roteiro (ex: calçada da rua ➔ tela do smartphone).
3. **Brand Finale**: Transição para o fechamento de marca institucional, aplicando a identidade visual nobre (preto/dourado e logo oficial da LinkStudio).

## 3. Como Executar a Auditoria
```bash
node scripts/scene-to-scene-visual-matcher.js
```

