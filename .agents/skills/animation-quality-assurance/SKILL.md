---
name: animation-quality-assurance
description: Motor automatizado de auditoria pré-render e pós-render para projetos de animação e motion graphics. Inspeciona integridade biomecânica, ausência de deslizamento de pés (moonwalk), continuidade de trajetórias, integridade de articulações e sincronismo milimétrico áudio-visual.
---

# Skill: Animation Quality Assurance

Esta skill estabelece a suíte de **auditoria técnica e verificação de conformidade de movimento** do MotionStudio AI.

---

## 1. Critérios de Rejeição Sumária (Checklist Zero Tolerância)

O auditor reprova sumariamente qualquer composição que apresente:

1. **Foot Sliding (Deslizamento de Pé no Solo)**:
   - Um pé na fase de apoio (**Stance Phase**) que deslize mais de $2.0\text{px}$ na coordenada global do mundo.
2. **Walking in Place (Andar no Lugar)**:
   - Personagem configurado em pose de locomoção (`walking`) com velocidade de deslocamento $< 0.1\text{px/frame}$.
3. **Teletransporte Acidental (Popping / Teleport)**:
   - Salto instantâneo $> 40\text{px}$ em um único frame sem que haja corte cinematográfico intencional de câmera.
4. **Hiperextensão Articular (Snapping)**:
   - Distância entre a raiz (quadril/ombro) e o efetor (pé/mão) superior à soma do comprimento dos ossos conectados.
5. **Ação Truncada / Incompleta**:
   - Personagem que inicia a aproximação para uma porta e desaparece antes de atingi-la.
6. **Colisão de Elementos (Text Overlap)**:
   - Textos sobrepostos a cards, letreiros cortando bordas ou falta de clearance de 24px a 32px.
7. **Emojis Nativos**:
   - Uso de qualquer caractere unicode em vez de ícones vetoriais SVG da biblioteca `lucide-react`.

---

## 2. Execução Automatizada dos Testes

Antes de autorizar a entrega final de qualquer projeto:

```bash
# 1. Validação estática de tipos e código
npm run typecheck

# 2. Auditoria biomecânica de cinemática e qualidade de animação
node scripts/test-animation-quality.js

# 3. Auditoria geral do MotionStudio
node scripts/audit-motion-quality.js renders/NomeDoProjeto/video.mp4
```

---

## 3. Protocolo de Correção Automática

Quando uma falha de cinemática for acusada:
- Se **Foot Sliding** for detectado: Recalcular a velocidade com acoplamento determinístico via `computeGaitState`.
- Se **Walk in Place** for detectado: Atribuir trajetória linear ou congelar o ciclo de pernas para pose `idle`.
- Se **Teleport** for detectado: Interpolar as posições com curva contínua `Easing.bezier(0.16, 1, 0.3, 1)`.
