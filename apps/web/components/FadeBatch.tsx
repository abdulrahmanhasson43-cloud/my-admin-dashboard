'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { whenReady } from '@/lib/ready';

/** Fades and lifts every [data-fade] element on the page as it enters the viewport. */
export function FadeBatch() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    let triggers: ScrollTrigger[] = [];
    const off = whenReady(() => {
      triggers = ScrollTrigger.batch('[data-fade]', {
        start: 'top 92%', once: true,
        onEnter: (els) => gsap.fromTo(els, { y: 32, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out', stagger: 0.12 }),
      });
    });
    return () => { off(); triggers.forEach((t) => t.kill()); };
  }, []);
  return null;
}
