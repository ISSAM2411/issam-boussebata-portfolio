import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot || window.matchMedia('(pointer: coarse)').matches) return;

    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], input, textarea, select');
      if (interactive) {
        dot.classList.add('scale-[2.2]', 'bg-[#D4B3FF]');
        dot.classList.remove('bg-[#00FB96]');
      } else {
        dot.classList.remove('scale-[2.2]', 'bg-[#D4B3FF]');
        dot.classList.add('bg-[#00FB96]');
      }
    };

    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      dot.style.transform = `translate3d(${x - 5}px, ${y - 5}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      className="hidden md:block fixed top-0 left-0 z-[110] h-2.5 w-2.5 rounded-full bg-[#00FB96] pointer-events-none transition-[transform,background-color] duration-200 mix-blend-difference"
    />
  );
}
