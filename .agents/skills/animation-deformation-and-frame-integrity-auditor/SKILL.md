---
name: animation-deformation-and-frame-integrity-auditor
description: Auditoria de integridade de frames animados e ausência de deformação indevida durante interpolações, prevenindo estiramentos anômalos de membros (rubber-banding) e saltos bruscos de posição (matrix jitter).
---

# Animation Deformation and Frame Integrity Auditor

## 1. Visão Geral
Esta skill monitora a suavidade e consistência física das transformações ao longo da timeline. Ela assegura que nenhuma interpolação cause deformação abrupta de malha, inversão súbita de juntas ou teletransporte acidental de personagens entre quadros consecutivos a 60 FPS.

## 2. Limites de Tolerância Dinâmica
- **Delta de Escala Máximo**: Menor que `0.05` por frame a 60 FPS em transições contínuas.
- **Delta de Posição Espacial Máximo**: Menor que `45px` por frame em movimentos regulares (evitando deslocamentos supersônicos que quebram a ilusão de vida).
- **Continuidade de Juntas**: Articulações de joelhos e cotovelos devem obedecer arcos cinemáticos suaves sem estiramento involuntário.

## 3. Como Executar a Auditoria
```bash
node scripts/audit-animation-deformation.js
```

