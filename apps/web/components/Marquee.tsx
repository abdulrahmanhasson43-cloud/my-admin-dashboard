'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** An endless row of sector names. It speeds up while the page is scrolled. */
export function Marquee({ items }: { items: string[] }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const loop = gsap.to(track.current, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        loop.timeScale(1 + Math.min(Math.abs(self.getVelocity()) / 180, 8));
        gsap.to(loop, { timeScale: 1, duration: 1.2, overwrite: true });
      },
    });
    return () => { st.kill(); loop.kill(); };
  }, []);

  const row = [...items, ...items];
  return (
    <div className="mq" aria-hidden="true">
      <div className="mq__track" ref={track}>
        {[0, 1].map((k) => (
          <div className="mq__set" key={k}>
            {row.map((t, i) => <span key={i} className={i % 2 ? 'is-outline' : ''}>{t}<i /></span>)}
          </div>
        ))}
      </div>
    </div>
  );
}
