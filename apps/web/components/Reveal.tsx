'use client';
import { createElement, Fragment, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { whenReady } from '@/lib/ready';

/** Splits text into words that rise out of a mask when the element scrolls into view. */
export function Reveal({ children, as = 'span', className, delay = 0 }: { children: string; as?: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll('.wi');
    let trigger: ScrollTrigger | undefined;
    const off = whenReady(() => {
      trigger = ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: () => { gsap.fromTo(words, { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: 1.1, ease: 'power4.out', stagger: 0.07, delay }); },
      });
    });
    return () => { off(); trigger?.kill(); gsap.killTweensOf(words); };
  }, [delay]);

  return createElement(
    as,
    { ref, className },
    children.split(' ').map((w, i, a) => (
      <Fragment key={i}><span className="w"><span className="wi">{w}</span></span>{i < a.length - 1 ? ' ' : ''}</Fragment>
    )),
  );
}
