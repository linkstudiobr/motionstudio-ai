---
name: brand-logo-specialist
description: Especialista em animação cerimonial de logotipos, identidades visuais de luxo, preservação de integridade de marca e encerramentos memoráveis no MotionStudio AI.
---

# Skill: Brand & Logo Animation Specialist

Esta skill governa a revelação, física e presença de logotipos e identidades de marca no **MotionStudio AI**.

---

## 1. Princípio Fundamental: Respeito à Identidade da Marca

> **Regra de Ouro**: O logotipo é o ativo mais valioso do cliente. É estritamente proibido distorcer suas proporções originais (squash/stretch assimétrico no logo), estourar suas cores ou aplicar deformações grotescas que comprometam seu reconhecimento imediato.

---

## 2. A Coreografia de Revelação em 5 Fases

O logo de uma marca premium não pode simplesmente "aparecer" com um fade seco:

```
FASE 1: CONVERGÊNCIA (Frames 0 a 15)
Partículas e feixes de luz viajam das quatro bordas da tela para o centro focal.

FASE 2: TRAÇADO DE CONTORNO (Frames 12 a 26)
A moldura e os anéis ao redor se desenham com gradiente metálico e strokeDashoffset.

FASE 3: IMPACTO 3D & SNAP (Frames 20 a 34)
O card do logotipo surge com spring elástico (damping: 12, stiffness: 150) e leve rotação tridimensional.

FASE 4: BRILHO ESPECULAR / SHIMMER (Frames 35 a 55)
Uma faixa de luz branca/dourada percorre a borda chanfrada em 45 graus.

FASE 5: ESTABILIDADE E FIXAÇÃO (Últimos 120 a 180 frames)
O logo permanece 100% nítido, centralizado e legível, com pulso sutil de respiração luminosa para memorização.
```

---

## 3. Exemplo de Implementação com Shimmer e Spring 3D

```tsx
<div
  style={{
    position: 'relative',
    width: 320,
    height: 320,
    borderRadius: 44,
    padding: 8,
    background: 'linear-gradient(135deg, #F3C766 0%, #D4AF37 40%, #8C6D2D 70%, #F5D77F 100%)',
    boxShadow: '0 25px 70px rgba(0, 0, 0, 0.9), 0 0 60px rgba(212, 175, 55, 0.4)',
    transform: `scale(${Math.min(spring({ frame: relFrame, fps, config: { damping: 12, stiffness: 150 } }), 1)}) rotateY(${Math.sin((frame / fps) * 1.5) * 4}deg)`,
  }}
>
  <div style={{ width: '100%', height: '100%', borderRadius: 36, overflow: 'hidden' }}>
    <Img src={staticFile('images/logo.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
  </div>
</div>
```

---

## 4. Checklist de Integridade da Marca

- [ ] A proporção original (aspect ratio) do logo foi 100% preservada sem estiramentos?
- [ ] O logo permanece estável nos últimos 2 a 3 segundos para leitura do espectador?
- [ ] A chamada para ação (CTA) e os canais de contato acompanham o encerramento sem obstruir a marca?

