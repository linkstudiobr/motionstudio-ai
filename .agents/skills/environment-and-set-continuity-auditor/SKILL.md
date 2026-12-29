---
name: environment-and-set-continuity-auditor
description: Auditoria de continuidade de cenários e sets arquitetônicos, garantindo layout consistente de paredes, piso, bancadas, estações fixas, espelhos, portas e iluminação ao longo da produção.
---

# Environment and Set Continuity Auditor

## 1. Visão Geral
Esta skill valida a coerência espacial e física de ambientes que aparecem múltiplas vezes em uma animação. Ela garante que uma barbearia, escritório, restaurante ou rua mantenha suas proporções, estações fixas e arquitetura idênticas quando a câmera retornar ao local.

## 2. Verificações de Continuidade
1. **Nível do Piso (`floorLevelY`)**: Deve permanecer constante entre tomadas internas do mesmo set.
2. **Estações Fixas**: Mesas, espelhos ovais e cadeiras devem ocupar as mesmas coordenadas X e Y relativas.
3. **Paleta de Iluminação**: Cores de paredes, reflexos de espelhos e gradientes de madeira devem permanecer fiéis à identidade cromática da produção.
4. **Evolução Narrativa Coerente**: Elementos adicionados (clientes sentados, copos de café, decorações) devem complementar o cenário sem deslocar a mobília original.

## 3. Como Executar a Auditoria
```bash
node scripts/audit-environment-set-continuity.js
```

