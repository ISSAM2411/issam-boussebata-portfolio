import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useDirectionalReveal(
  containerRef: RefObject<HTMLElement | null>,
  deps: unknown[] = []
) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const elements = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));

      elements.forEach((el) => {
        const dir = el.dataset.reveal || 'up';
        const delay = Number(el.dataset.revealDelay || 0);
        const fromVars: gsap.TweenVars = {
          opacity: 0,
          duration: 0.95,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        };

        if (dir === 'left') fromVars.x = -64;
        else if (dir === 'right') fromVars.x = 64;
        else fromVars.y = 44;

        gsap.from(el, {
          ...fromVars,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, root);

    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refreshId);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
