'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STATS } from '@/lib/content';

export function Stats() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.stat').forEach((stat, i) => {
        const out = stat.querySelector<HTMLElement>('.stat__n')!;
        const { value } = STATS[i];
        const dec = Number.isInteger(value) ? 0 : 1;
        if (reduce) return;
        const obj = { v: 0 };
        out.textContent = (0).toFixed(dec);
        ScrollTrigger.create({
          trigger: stat, start: 'top 88%', once: true,
          onEnter: () => gsap.to(obj, { v: value, duration: 2.2, ease: 'power3.out', onUpdate: () => { out.textContent = obj.v.toFixed(dec); } }),
        });
        gsap.from(stat, { autoAlpha: 0, y: 40, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: stat, start: 'top 90%', once: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div className="stats" ref={root}>
      {STATS.map((s) => (
        <div className="stat" key={s.label}>
          <div className="stat__v">{s.prefix}<span className="stat__n">{s.value}</span>{s.suffix}</div>
          <p>{s.label}</p>
        </div>
      ))}
    </div>
  );
}
