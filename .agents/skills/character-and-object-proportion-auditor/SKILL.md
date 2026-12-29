---
name: character-and-object-proportion-auditor
description: Auditoria de proporções antropométricas humanas e relação proporcional de tamanho entre personagens, móveis (assentos, mesas) e ferramentas manuais.
---

# Character and Object Proportion Auditor

## 1. Visão Geral
Esta skill impede que objetos pareçam absurdamente gigantescos ou microscópicos em relação aos personagens humanos da cena. Ela calibra a ergonomia de cadeiras, balcões, ferramentas e dispositivos para garantir estética profissional de animação.

## 2. Faixas Canônicas de Proporção
- **Cadeira vs Personagem**: Razão de altura entre `0.85` e `1.25`. A cadeira não pode parecer um brinquedo de boneca nem um trono de gigante.
- **Bancada/Mesa vs Personagem**: Tampo funcional entre `0.50` e `0.80` da altura do personagem (altura de cintura/cotovelo).
- **Ferramentas Manuais**: Tesouras e pentes entre `0.06` e `0.15` da altura total (escala cartoon legível, permitindo visualização de corte em vídeo mobile 9:16).
- **Smartphones**: Entre `0.05` e `0.12` da altura total (encaixado na palma da mão).

## 3. Como Executar a Auditoria
```bash
node scripts/audit-character-object-proportion.js
```

