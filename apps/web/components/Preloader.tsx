'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('is-loading')) return;
    const obj = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => { try { sessionStorage.setItem('pre', '1'); } catch {} gsap.set(root.current, { display: 'none' }); },
    });
    tl.to(obj, { v: 100, duration: 1.9, ease: 'power2.inOut', onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(obj.v)).padStart(3, '0'); } })
      .to('.pre__line', { scaleX: 1, duration: 1.9, ease: 'power2.inOut' }, 0)
      .to('.pre__in', { yPercent: -30, autoAlpha: 0, duration: 0.7, ease: 'power3.in' }, '+=0.1')
      .to(root.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'power4.inOut' }, '<0.1')
      .add(() => { html.classList.remove('is-loading'); window.dispatchEvent(new Event('app:ready')); }, '<0.4');
    return () => { tl.kill(); };
  }, []);

  return (
    <div className="pre" ref={root} aria-hidden="true">
      <div className="pre__in">
        <span className="pre__name">Naguib Sawiris</span>
        <span className="pre__num" ref={num}>000</span>
      </div>
      <div className="pre__line" />
    </div>
  );
}
