---
name: character-body-integrity-auditor
description: Auditoria especializada em integridade anatômica completa dos personagens, garantindo a presença e conexão de ambos os braços, ombros, cotovelos, antebraços, punhos, mãos, dedos, pernas, joelhos, pés no solo e ancoragem correta de ferramentas.
---

# Character Body Integrity Auditor

## 1. Visão Geral
Esta skill realiza inspeção estrita de integridade anatômica e física em todos os personagens da animação. Ela impede que personagens sofram amputações involuntárias, percam braços ou pernas, apresentem articulações rompidas ou segurem ferramentas que flutuam no ar.

## 2. Verificações Mandatórias

### 2.1 Braços e Mãos
- **Dois Braços Visíveis**: Ambos os braços devem estar modelados e conectados aos ombros correspondentes.
- **Cotovelos Articulados**: O braço superior deve se conectar ao antebraço através de uma junta de cotovelo com rotação fisiológica natural.
- **Punhos e Mãos**: O antebraço deve terminar no punho, com a mão e dedos conectados sem lacunas ou interrupções de traço.
- **Acoplamento de Ferramentas**: Tesouras, pentes, copos, smartphones e bandejas devem estar firmemente encaixados na mão do personagem, nunca flutuando no vazio.

### 2.2 Tronco, Pernas e Pés
- **Cabeça e Pescoço**: Cabeça conectada ao pescoço e este ao tronco.
- **Pernas e Joelhos**: Duas pernas conectadas ao quadril, com joelhos articulados e calças estruturadas.
- **Pés e Calçados**: Tornozelos conectados a sapatos com solado, tocando a superfície física com grounding comprovado.

## 3. Como Executar a Auditoria
```bash
node scripts/audit-character-body-integrity.js
```
Pontuação mínima para aprovação: **95/100**, com **zero** erros críticos.

