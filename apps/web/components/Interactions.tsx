'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/** Custom cursor (with a label on [data-cursor] elements) and magnetic buttons. Fine pointers only. */
export function Interactions() {
  const dot = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = dot.current!;
    const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' });
    const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' });
    let magnet: HTMLElement | null = null;
    const reset = () => { if (magnet) { gsap.to(magnet, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' }); magnet = null; } };

    const move = (e: PointerEvent) => {
      el.style.opacity = '1';
      x(e.clientX); y(e.clientY);
      const target = e.target as Element;
      const c = target.closest<HTMLElement>('[data-cursor]');
      el.classList.toggle('is-active', !!c);
      if (c && text.current) text.current.textContent = c.dataset.cursor ?? '';
      const b = target.closest<HTMLElement>('.btn');
      if (b !== magnet) reset();
      if (b) {
        magnet = b;
        const r = b.getBoundingClientRect();
        gsap.to(b, { x: (e.clientX - (r.left + r.width / 2)) * 0.25, y: (e.clientY - (r.top + r.height / 2)) * 0.35, duration: 0.4, ease: 'power3.out' });
      }
    };
    const leave = () => { el.style.opacity = '0'; reset(); };
    window.addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => { window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); };
  }, []);

  return <div className="cursor" ref={dot} aria-hidden="true"><span ref={text} /></div>;
}
