'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIMELINE } from '@/lib/content';
import { Reveal } from './Reveal';

/** Desktop: pinned, scrolls sideways as you scroll down. Phones: a vertical list that draws in. */
export function Timeline() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const dist = () => Math.max(0, track.current!.scrollWidth - window.innerWidth + 40);
      gsap.to(track.current, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.tl__pin', pin: true, scrub: 1, start: 'top top', end: () => `+=${dist()}`, invalidateOnRefresh: true } });
      gsap.fromTo('.tl__fill', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.tl__pin', scrub: 1, start: 'top top', end: () => `+=${dist()}`, invalidateOnRefresh: true } });
    });
    mm.add('(max-width: 899px)', () => {
      gsap.utils.toArray<HTMLElement>('.tl__item').forEach((item) => {
        gsap.from(item, { y: 50, autoAlpha: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 88%', once: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="timeline" className="tl" ref={root}>
      <div className="tl__pin">
        <div className="tl__head">
          <h2 className="section-title"><Reveal>A career, in order.</Reveal></h2>
        </div>
        <div className="tl__track" ref={track}>
          {TIMELINE.map((t) => (
            <div className="tl__item" key={t.year}>
              <div className="tl__year">{t.year}</div>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </div>
          ))}
        </div>
        <div className="tl__bar"><div className="tl__fill" /></div>
      </div>
    </section>
  );
}
