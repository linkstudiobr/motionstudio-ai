# Diretrizes de Animação e Determinismo

Orientações para Motion Design com Remotion, GSAP e Three.js.

---

## 1. Princípios de Motion Design Profissional

1. **Aceleração e Desaceleração Intencional**:
   - Evite interpolação linear para elementos em cena.
   - Utilize `EASINGS.easeOutExpo` (entrada rápida com desaceleração suave) para textos e títulos.
   - Utilize curvas de elasticidade (`EASINGS.smoothSpring` ou `spring()` do Remotion) para elementos dinâmicos e botões/badges.

2. **Hierarquia e Escalonamento Temporal (Stagger)**:
   - Nunca anime todos os elementos ao mesmo tempo no mesmo frame.
   - Aplique micro-atrasos (stagger de 2 a 4 frames) entre palavras ou letras no `<KineticText>`.
   - Elementos secundários (linhas, partículas, ícones) devem reagir após a entrada do elemento principal.

3. **Contraste e Legibilidade**:
   - Textos devem manter contraste mínimo de 4.5:1 com o fundo.
   - Fundos em perspectiva e partículas devem permanecer com opacidade moderada (0.2 a 0.5) para não competir com a leitura.
   - Efeitos de luz e glow (`drop-shadow` / `box-shadow`) devem acentuar a marca, sem ofuscar as bordas dos caracteres.

---

## 2. Padrão de Integração Determinística GSAP + Remotion

A renderização do Remotion é dividida entre abas paralelas do Chromium headless que renderizam frames específicos fora de ordem.
Portanto, timelines do GSAP **nunca** devem avançar com o relógio do sistema.

### Implementação Correta:
```tsx
import { useGsapTimeline } from '../animations/gsap/useGsapTimeline';

export const MinhaCena: React.FC = () => {
  const { scopeRef } = useGsapTimeline((tl, scope) => {
    if (!scope.current) return;
    const items = scope.current.querySelectorAll('.badge');
    
    tl.fromTo(
      items,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
      0.5 // inicia em 0.5s da timeline
    );
  }, []);

  return (
    <div ref={scopeRef}>
      <div className="badge">Item 1</div>
      <div className="badge">Item 2</div>
    </div>
  );
};
```
O hook `useGsapTimeline` chama internamente:
```ts
timeline.seek(frame / fps, false);
```
Isso força o GSAP a calcular e aplicar instantaneamente os estilos CSS para aquele milésimo de segundo específico, sem depender de `requestAnimationFrame`.

---

## 3. Padrão de Integração Three.js Frame-a-Frame

No Three.js:
- Não instancie um loop contínuo de `requestAnimationFrame`.
- Atualize os objetos 3D dentro de um `useLayoutEffect` monitorando `[frame, fps]`:
```ts
useLayoutEffect(() => {
  if (!rendererRef.current || !sceneRef.current || !cameraRef.current) return;
  
  const time = (frame / fps) * speed;
  
  mesh.rotation.x = time * 0.7;
  mesh.rotation.y = time * 1.1;
  
  rendererRef.current.render(sceneRef.current, cameraRef.current);
}, [frame, fps, speed]);
```
Isso garante que o frame 100 gere exatamente o mesmo desenho tanto na visualização ao vivo quanto na renderização offline do vídeo MP4.

