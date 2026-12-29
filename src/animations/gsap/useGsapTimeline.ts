import { useCurrentFrame, useVideoConfig } from 'remotion';
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Hook profissional para integração determinística entre Remotion e GSAP.
 * 
 * Regra de Ouro:
 * A timeline do GSAP é pausada e controlada explicitamente via `timeline.seek(frame / fps)`.
 * Dessa forma, cada frame renderizado pelo Remotion tem exatamente os estilos calculados para
 * aquele milésimo de segundo, garantindo 100% de determinismo sem drift de requestAnimationFrame.
 */
export function useGsapTimeline(
  setup: (timeline: gsap.core.Timeline, scope: React.RefObject<HTMLDivElement | null>) => void,
  deps: React.DependencyList = []
) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scopeRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, autoRemoveChildren: false });
      setup(tl, scopeRef);
      timelineRef.current = tl;
    }, scopeRef);

    // Imediatamente sincroniza com o frame atual no momento da montagem
    if (timelineRef.current) {
      timelineRef.current.seek(frame / fps, false);
    }

    return () => {
      ctx.revert();
      timelineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useLayoutEffect(() => {
    if (timelineRef.current) {
      timelineRef.current.seek(frame / fps, false);
    }
  }, [frame, fps]);

  return { scopeRef, timelineRef };
}

