---
name: advanced-kinetic-typography
description: Tipografia cinética profissional para Remotion. Animações de texto por palavra e caractere, máscaras de corte, revelação tridimensional, tracking dinâmico e integração narrativa para comerciais publicitários.
---

# Skill: Advanced Kinetic Typography

Esta skill governa o design, a física de revelação e a coreografia de textos no **MotionStudio AI**.

---

## 1. Princípios da Tipografia Cinética Profissional

- **Textos não são slides**: O texto deve nascer com dinamismo e intenção visual, integrando-se organicamente à mensagem.
- **Leitura Antes do Malabarismo**: O espectador precisa ler e absorver a frase com facilidade.
- **Hierarquia Estrita**:
  - Títulos Principais: `4.5rem` a `6.4rem` (`Plus Jakarta Sans`, 900)
  - Subtítulos e Proposições: `2.0rem` a `2.6rem` (`Inter`, 600)
  - Badges e Rótulos: `1.3rem` a `1.6rem` (`Inter`, 800)
  - Mínimo Absoluto em 9:16: `1.2rem`

---

## 2. Técnicas de Animação de Texto

### A. Word-by-Word Stagger com Snap Elástico
Divide a frase em palavras e aciona cada uma com atraso escalonado de 3 a 5 frames:

```tsx
const words = phrase.split(' ');
return (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25em', justifyContent: 'center' }}>
    {words.map((word, i) => {
      const spr = spring({
        frame: frame - (startFrame + i * 4),
        fps,
        config: { damping: 11, stiffness: 160, mass: 0.6 },
      });
      return (
        <span
          key={i}
          style={{
            display: 'inline-block',
            transform: `scale(${spr}) translateY(${(1 - spr) * 35}px)`,
            opacity: Math.min(Math.max(spr, 0), 1),
          }}
        >
          {word}
        </span>
      );
    })}
  </div>
);
```

### B. Máscara de Revelação Inferior (Bottom-Wipe Reveal)
O texto sobe por trás de uma janela de recorte invisível (`overflow: 'hidden'`), criando um efeito editorial sofisticado:

```tsx
<div style={{ overflow: 'hidden', height: lineHeight }}>
  <div style={{ transform: `translateY(${interpolate(frame, [0, 20], [100, 0], { easing: Easing.bezier(0.16, 1, 0.3, 1) })}%)` }}>
    TEXTO REVELADO
  </div>
</div>
```

### C. Tracking Animado (Expansão de Espaçamento de Letras)
Expande o `letterSpacing` de `0.02em` para `0.15em` durante a aproximação lenta, conferindo sensação de prestígio e escala cinematográfica.

---

## 3. Destaque Seletivo de Palavras (Chroma Accent)

Nunca pinte toda a frase da mesma cor quando quiser enfatizar uma ideia. Isole palavras-chave de impacto (ex: *"VISTO"*, *"TRÁFEGO"*, *"CLIENTES"*) e aplique gradientes metálicos dourados (`#FFF0B3` $\to$ `#D4AF37`) com brilho especular (`textShadow`).

---

## 4. Checklist de Validação Tipográfica

- [ ] A velocidade da animação permite leitura confortável do texto completo?
- [ ] O texto permanece estático ou em respiração estável por pelo menos 1.5 segundo após a animação de entrada?
- [ ] O contraste visual está adequado contra fundos claros ou escuros?
- [ ] Nenhuma letra ou caractere acentuado está sendo cortado nas bordas da tela?

