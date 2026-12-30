---
name: commercial-motion
description: Estrutura narrativa para vídeos publicitários e comerciais — Hook (0-3s) → Problema/Valor → Benefícios → Demo → CTA. Adaptação de ritmo por objetivo e formatos por plataforma (Reels 9:16, YouTube 16:9, LinkedIn 1:1).
---

# Commercial Motion — Vídeos Publicitários e Comerciais

Motion Design comercial obedece a regras narrativas precisas. O espectador decide nos primeiros 3 segundos se vai continuar assistindo. Esta skill define a estrutura para criar vídeos que convertem.

---

## 1. A Estrutura Fundamental

```
HOOK (0–15%) → PROBLEMA/VALOR (15–45%) → BENEFÍCIOS (45–70%) → DEMO/PROVA (70–85%) → CTA (85–100%)
```

### Breakdown por duração

| Duração total | Hook | Problema | Benefícios | Demo | CTA |
|---|---|---|---|---|---|
| 15s | 0–2s | 2–6s | 6–10s | 10–12s | 12–15s |
| 30s | 0–4s | 4–12s | 12–20s | 20–25s | 25–30s |
| 60s | 0–8s | 8–22s | 22–40s | 40–50s | 50–60s |

---

## 2. O Hook — Os Primeiros 3 Segundos

**O hook é o elemento mais importante de qualquer vídeo comercial.**

### Tipos de Hook Efetivos

| Tipo | Exemplo | Quando usar |
|---|---|---|
| Pergunta provocativa | "Sua rede está sendo invadida agora?" | Problema de segurança, saúde, finanças |
| Dado surpreendente | "87% das empresas sofrerão um ataque em 2025" | B2B, tech, corporativo |
| Contraste visual | Antes (problema) vs. Depois (solução) em 2s | Produto físico, SaaS |
| Personagem em situação | Pessoa estressada → tranquila com o produto | Consumer, lifestyle |
| Movimento extremo | Zoom, flash, impacto visual imediato | Entretenimento, games |

### Implementação do Hook

```tsx
// Hook: texto de impacto + movimento explosivo
<Sequence from={0} durationInFrames={180}>
  {/* Background carrega instantaneamente */}
  <RadialBackdrop variant="cyber" />
  
  {/* Título com elastic-punch nos primeiros 30 frames */}
  <div style={{
    position: 'absolute',
    top: '35%',
    left: '50%',
    transform: 'translateX(-50%)',
    textAlign: 'center',
  }}>
    <KineticText
      text="SUA REDE ESTÁ SEGURA?"
      mode="elastic-punch"
      startFrame={0}
      style={{ fontSize: '7rem', fontWeight: 900, color: '#ff3040' }}
    />
  </div>
  
  {/* Ícone com entrada dramática */}
  <div style={{
    position: 'absolute',
    top: '20%',
    left: '50%',
    transform: `translateX(-50%) scale(${hookScale})`,
    opacity: hookOpacity,
  }}>
    <AlertTriangle size={80} color="#ff3040" />
  </div>
</Sequence>
```

---

## 3. Desenvolvimento Narrativo

### Mostrar o Problema (não apenas descrever)
```tsx
// Animação visual do problema: ícones de risco aparecendo
<Sequence from={120} durationInFrames={240}>
  {['Dados expostos', 'Acesso não autorizado', 'Sem monitoramento'].map((text, i) => (
    <div key={i} style={{
      transform: `translateY(${(1 - problemProgress(i)) * 60}px)`,
      opacity: problemProgress(i),
    }}>
      <AlertTriangle size={24} color="#ff3040" />
      <span>{text}</span>
    </div>
  ))}
</Sequence>
```

### Apresentar a Solução com Contraste
```tsx
// Transição clara: vermelho (problema) → azul/verde (solução)
// Use CinematicFlash branco para marcar a virada narrativa
<Sequence from={360} durationInFrames={12}>
  <CinematicFlash color="white" peakFrame={6} durationFrames={12} />
</Sequence>
```

---

## 4. Formatos por Plataforma

### Instagram Reels / TikTok / YouTube Shorts (9:16, 1080×1920)
```tsx
// Características:
// - Hook DEVE estar nos primeiros 1.5s (antes do swipe)
// - Texto grande: min 5rem para títulos
// - CTA visual forte no último frame
// - Áudio importante (muitos assistem sem som — usar legendas/texto na tela)
// - Duração: 7s–15s para máximo engajamento
```

### YouTube / Apresentações (16:9, 1920×1080)
```tsx
// Características:
// - Hook pode ser até 5s (espectador já escolheu assistir)
// - Hierarquia visual mais complexa possível
// - Gráficos e dados com mais detalhes
// - Duração: 30s–3min dependendo do objetivo
```

### LinkedIn / Feed Instagram (1:1, 1080×1080)
```tsx
// Características:
// - Layout centrado, elementos dentro de zona segura central (800×800)
// - Tom mais profissional e sóbrio
// - Texto pode ser um pouco menor (não é mobile-first)
// - Duração: 15s–60s
```

---

## 5. Intensidade de Ritmo por Objetivo

| Objetivo | Ritmo | Cortes | Música |
|---|---|---|---|
| Urgência/Alerta | Rápido | < 2s por cena | Energética, tempo acelerado |
| Luxo/Premium | Lento | 4–6s por cena | Minimalista, orquestral |
| Tech/SaaS | Médio | 3–4s por cena | Eletrônica, moderna |
| Institucional | Lento-médio | 4–5s por cena | Corporativa, inspiradora |
| Entretenimento | Variável | 0.5–3s por cena | Pop, energia alta |

---

## 6. CTA — Call to Action

O CTA deve aparecer por pelo menos **2 segundos completos** (120 frames a 60fps).

```tsx
// CTA final com countdown visual
<Sequence from={780} durationInFrames={120}>
  <AbsoluteFill style={{ background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    
    {/* Logo ou marca */}
    <KineticText text="NOME DA EMPRESA" mode="fade-up" startFrame={0}
      style={{ fontSize: '3.5rem', fontWeight: 900, color: '#ffffff' }} />
    
    {/* Chamada para ação */}
    <KineticText text="acesse link.com.br" mode="fade-up" startFrame={20}
      style={{ fontSize: '2.2rem', color: '#00f0ff', fontWeight: 600 }} />
    
    {/* Ícone de ação */}
    <div style={{ marginTop: '2rem' }}>
      <ArrowRight size={36} color="#00f0ff" />
    </div>
  </AbsoluteFill>
</Sequence>
```

---

## 7. Checklist de Qualidade Comercial

- [ ] Hook comunica o tema central nos primeiros 3s sem áudio
- [ ] Texto principal legível sem som (não depende 100% do áudio)
- [ ] CTA visível por >= 2s (120 frames a 60fps)
- [ ] Paleta de cores consistente do início ao fim
- [ ] Não mais de 7 palavras por frame de texto principal
- [ ] Logotipo/marca aparece no último cena
- [ ] Formato correto para a plataforma de destino
- [ ] Duração ajustada para o tipo de plataforma

