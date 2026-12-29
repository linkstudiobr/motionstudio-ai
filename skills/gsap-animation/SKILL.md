---
name: gsap-animation
description: Timelines GSAP determinísticas com Remotion — sem setTimeout/setInterval, sempre frame-controlled com timeline.seek(frame/fps). Inclui presets de easing, cleanup no unmount e padrões de teste.
---

# GSAP Animation — Timelines Determinísticas com Remotion

GSAP é uma ferramenta poderosa, mas requer configuração específica para funcionar corretamente com a renderização frame-a-frame do Remotion. Esta skill define o padrão obrigatório.

---

## 1. O Problema: GSAP vs. Remotion

Remotion renderiza cada frame independentemente em instâncias separadas do Chromium. As animações GSAP normalmente dependem do tempo real (RAF, setTimeout) — isso **quebra** a renderização:

- Frames renderizados em paralelo resultam em estados de animação inconsistentes
- Vídeo renderizado tem frames "piscando" ou congelados
- A composição parece correta no preview mas quebra no MP4 final

**Solução: controle manual do progresso da timeline via `frame / fps`**

---

## 2. Padrão Obrigatório: useGsapTimeline

```tsx
import gsap from 'gsap';
import { useRef, useLayoutEffect } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';

export const MyAnimatedComponent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // 1. Crie a timeline PAUSADA uma única vez
  useLayoutEffect(() => {
    const tl = gsap.timeline({ paused: true });

    tl.fromTo('.my-element',
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
    );

    tl.fromTo('.my-text',
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' },
      '-=0.2' // overlap de 0.2s com animação anterior
    );

    tlRef.current = tl;

    // CLEANUP obrigatório
    return () => {
      tl.kill();
    };
  }, []); // array vazio — criado UMA vez

  // 2. Sincronize a timeline com o frame atual
  useLayoutEffect(() => {
    if (!tlRef.current) return;
    const currentTime = frame / fps;
    tlRef.current.seek(currentTime, false); // false = não disparar callbacks
  }, [frame, fps]);

  return (
    <div ref={containerRef}>
      <div className="my-element">...</div>
      <div className="my-text">...</div>
    </div>
  );
};
```

---

## 3. Presets de Easing GSAP

| Nome GSAP | Resultado visual | Uso ideal |
|---|---|---|
| `power3.out` | Rápido no início, desacelera suave | Entrada de elementos |
| `power3.in` | Lento no início, acelera | Saída de elementos |
| `power3.inOut` | Suave nos dois extremos | Transições entre cenas |
| `expo.out` | Muito rápido, pouso preciso | Tipografia de impacto |
| `back.out(1.7)` | Ultrapassagem e volta (overshoot) | Cards, botões, elementos popup |
| `elastic.out(1, 0.3)` | Elástico múltiplas oscilações | Efeitos de atenção |
| `bounce.out` | Quique ao final | Elementos lúdicos |
| `circ.out` | Curva circular suave | Movimentos naturais |

---

## 4. Timelines com Múltiplas Cenas

```tsx
// Para uma composição com 4 cenas de 3s cada (a 60fps = 720 frames total)
useLayoutEffect(() => {
  const tl = gsap.timeline({ paused: true });

  // CENA 1 — 0s–3s
  tl.fromTo('.scene1-bg', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0)
    .fromTo('.scene1-title', { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out' }, 0.2)
    .fromTo('.scene1-sub', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.6);

  // SAÍDA CENA 1 / ENTRADA CENA 2 — em 3s
  tl.to('.scene1-elements', { opacity: 0, y: -40, duration: 0.3 }, 2.7)
    .fromTo('.scene2-bg', { opacity: 0 }, { opacity: 1, duration: 0.5 }, 3.0);

  // CENA 2 — 3s–6s
  tl.fromTo('.scene2-title', { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }, 3.2);

  tlRef.current = tl;
  return () => { tl.kill(); };
}, []);
```

---

## 5. Integrando GSAP com useGsapTimeline (Hook Customizado)

Se o projeto tiver um hook `useGsapTimeline`, use-o como wrapper:

```tsx
// Verificar se existe em src/animations/useGsapTimeline.ts
import { useGsapTimeline } from '../animations/useGsapTimeline';

const { containerRef } = useGsapTimeline((tl) => {
  tl.fromTo('.element', { opacity: 0 }, { opacity: 1, duration: 0.5 });
}, []);
```

---

## 6. Regras Proibidas

- **NUNCA** use `gsap.to()`, `gsap.from()` fora de um contexto `paused: true` + `seek()`
- **NUNCA** use `ScrollTrigger`, `Draggable` ou plugins que dependem de eventos do browser
- **NUNCA** use `timeline.play()`, `timeline.pause()`, `timeline.restart()` no componente
- **NUNCA** use `setTimeout`, `setInterval` ou `requestAnimationFrame` junto com GSAP
- **SEMPRE** faça `tl.kill()` no cleanup do `useLayoutEffect`
- **SEMPRE** `paused: true` na criação da timeline

---

## 7. Debugging de Animações GSAP

```tsx
// Para inspecionar o estado de animação em um frame específico
useLayoutEffect(() => {
  if (!tlRef.current) return;
  const time = frame / fps;
  tlRef.current.seek(time, false);
  
  // Debug: logar estado no frame 30
  if (frame === 30) {
    console.log('Timeline time:', time, 'Duration:', tlRef.current.duration());
  }
}, [frame, fps]);
```

---

## 8. Checklist de Qualidade GSAP

- [ ] Timeline criada com `paused: true`
- [ ] `timeline.seek(frame / fps, false)` no segundo `useLayoutEffect`
- [ ] Cleanup `tl.kill()` no return do primeiro `useLayoutEffect`
- [ ] Nenhum `setTimeout` ou `setInterval` no componente
- [ ] Todos os seletores CSS são únicos por instância do componente
- [ ] Testado com typecheck: `npm run typecheck`

