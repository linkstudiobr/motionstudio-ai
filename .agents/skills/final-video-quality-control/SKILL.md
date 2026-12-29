---
name: final-video-quality-control
description: Auditor pós-render de vídeo completo. Realiza inspeção temporal multi-frame em busca de falhas de continuidade, deformações anatômicas durante o movimento, sumiço de objetos, integridade de codecs e sincronismo áudio-visual.
---

# Final Video Quality Control (Controle Final Pós-Render)

Esta skill opera como a última barreira de qualidade antes da entrega do vídeo final ao usuário. Ela não se contenta com imagens estáticas; inspeciona múltiplos momentos temporais ao longo dos $360^{\circ}$ da linha do tempo da animação.

---

## 1. Verificações Temporais Obrigatórias

Para cada cena renderizada no arquivo MP4:

1. **Continuidade de Personagens durante o Movimento:**
   - O cabelo permanece conectado ao crânio em todos os frames de caminhada e giro?
   - Os sapatos permanecem no pé sem "escapar" durante o swing phase da passada?
   - Os braços e cotovelos mantêm volumes anatômicos ou sofrem esticamentos elásticos acidentais?
   - As expressões faciais transitam suavemente sem teletransporte de vetores?

2. **Estabilidade de Objetos e Mobília:**
   - As cadeiras de atendimento permanecem nas suas estações ou tremem/desaparecem durante cortes e travellings?
   - Ferramentas (tesouras, máquinas, celulares) permanecem nas mãos dos personagens?
   - Os clientes sentados continuam com o quadril apoiado no assento ou afundam/flutuam durante a cena?

3. **Arquitetura e Iluminação:**
   - As paredes, portas, vitrines e bancadas mantêm perspectiva constante?
   - Não há quadros pretos acidentais (*black frames*) entre transições de cena?

4. **Integridade de Codecs e Metadados:**
   - Resolução confirmada: $1080 \times 1920$ (9:16 Vertical)
   - Frame rate estável e determinístico.
   - Trilha de áudio contínua sem estalos (*clipping*) e sincronizada com os movimentos físicos.

---

## 2. Execução Automatizada via CLI

Execute a auditoria pós-render sobre qualquer arquivo de vídeo:
```bash
node scripts/final-video-quality-control.js renders/<Projeto>/<video.mp4>
```
O script extrai amostras sequenciais, roda algoritmos de `blackdetect`, analisa fluxos com `ffprobe` e gera o veredito de aprovação final.

