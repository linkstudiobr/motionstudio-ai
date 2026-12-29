---
name: motion-quality-auditor
description: Auditor de qualidade independente para inspeção visual e geométrica automatizada de composições no MotionStudio AI. Detecta textos cortados, colisões de layout, quadros pretos, emojis proibidos e desconformidades de FPS antes da entrega.
---

# Skill: Motion Design Quality Auditor

Esta skill atua como um diretor técnico e revisor de qualidade independente no **MotionStudio AI**.

---

## 1. Princípio Fundamental: Proibido Aprovar Sem Evidência

> **Regra de Ouro**: Nenhum vídeo é considerado concluído apenas porque o processo de compilação ou renderização terminou sem erro de terminal. O vídeo deve ser inspecionado geométrica e visualmente.

---

## 2. Checklist Automatizado de Auditoria

O auditor utiliza o script automatizado [**`scripts/audit-motion-quality.js`**](file:///c:/Users/kevin_loka7ve/OneDrive/Desktop/LinkStudio/Motion%20desing/scripts/audit-motion-quality.js) para verificar:

1. **Integridade Estática**:
   - Zero emojis de sistema operacional no código (apenas Lucide SVG).
   - Ausência de animações CSS não determinísticas.
   - Textos protegidos por cálculo prévio de bounding box (`layoutSafety`).
2. **Conformidade Global de Root.tsx**:
   - Frame rate de 60.00 FPS mandatório para novas produções.
   - Resolução Full HD (1080×1920 para Reels).
3. **Auditoria de Vídeo via FFprobe & FFmpeg**:
   - Detecção de quadros pretos acidentais (`blackdetect`).
   - Detecção de congelamentos anormais (`freezedetect`).
   - Sincronia de áudio estéreo 48 kHz.

---

## 3. Comandos Operacionais de Auditoria

```powershell
# 1. Auditoria estática de código e composições
node scripts/audit-motion-quality.js

# 2. Auditoria técnica profunda em vídeo renderizado
node scripts/audit-motion-quality.js renders/NomeDaComposicao/video.mp4

# 3. Extração de folha de contato e frames de amostragem
ffmpeg -ss 00:00:03 -i renders/NomeDaComposicao/video.mp4 -frames:v 1 -y renders/NomeDaComposicao/previews/cena1.jpg
```

---

## 4. Procedimento de Correção Obrigatório

Se o auditor encontrar qualquer uma das seguintes falhas:
- **Texto vazando de um card**: Acionar a skill `smart-layout-text-safety` e aplicar `getAutoFitStyles` ou `SmartSafeCard`.
- **Texto cortado nas bordas durante zoom**: Acionar a skill `camera-safe-guard` e delimitar o zoom com `verifyAndClampCamera`.
- **Movimento seco ou abrupto**: Acionar a skill `organic-motion-physics` e substituir curvas lineares por `SPRING_CONFIGS.SNAPPY_CLEAN`.
- **Áudio descompassado**: Acionar a skill `audio-motion-sync` e realinhar os frames com a matriz temporal.

Re-renderize o vídeo e execute os testes novamente até obter aprovação com **STATUS: PASS**.

