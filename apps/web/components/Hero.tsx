'use client';
import { Fragment, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Project } from '@/lib/types';
import { whenReady } from '@/lib/ready';
import { Arrow, Art } from './Art';
import { TLink } from './TLink';

const N = 14; // tiles in the loop. Wrap-around happens far outside the visible area.
const SPEED = 0.3; // steps per second

const Words = ({ text }: { text: string }) => (
  <>{text.split(' ').map((w, i, a) => <Fragment key={i}><span className="w"><span className="wi">{w}</span></span>{i < a.length - 1 ? ' ' : ''}</Fragment>)}</>
);

export function Hero({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = stage.current;
    const section = root.current;
    if (!el || !section) return;
    const tiles = Array.from(el.querySelectorAll<HTMLElement>('[data-tile]'));
    const state = { t: 0 };
    const mobile = matchMedia('(max-width: 760px)');
    const layout = () => {
      const sq = tiles[0].offsetHeight;
      const sx = mobile.matches ? sq * 0.55 : sq; // steeper staircase on phones so it fits the narrow stage
      const w = el.clientWidth;
      tiles.forEach((tile, i) => {
        const pos = (((i - state.t) % N) + N) % N;
        tile.style.transform = `translate3d(${w - 2 * sq - pos * sx}px, ${(pos - 1) * sq}px, 0)`;
      });
    };
    layout();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const loop = reduce ? null : gsap.to(state, { t: N, duration: N / SPEED, ease: 'none', repeat: -1, onUpdate: layout });
    window.addEventListener('resize', layout);

    const ctx = gsap.context(() => {
      const play = () => {
        if (reduce) return;
        gsap.timeline({ defaults: { ease: 'power4.out' } })
          .fromTo('.hero__title .wi', { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: 1.2, stagger: 0.09 })
          .fromTo('.tile > *', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1, stagger: 0.05 }, '-=0.9')
          .fromTo('.hero__aside', { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1 }, '-=0.7');
      };
      const off = whenReady(play);
      if (!reduce && matchMedia('(min-width: 761px)').matches) {
        // Exit: a gentle lift as the page scrolls on. Nothing fades, so the text and button always stay readable.
        gsap.to('.hero__title', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true } });
        gsap.to('.hero__track', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true } });
      }
      return off;
    }, section);

    return () => { loop?.kill(); window.removeEventListener('resize', layout); ctx.revert(); };
  }, []);

  return (
    <section className="hero" ref={root}>
      <h1 className="hero__title">
        <span className="hero__line"><Words text="From telecoms" /></span>
        <span className="hero__line"><Words text="to new cities." /></span>
      </h1>
      <div className="hero__stage" ref={stage}>
        <div className="hero__track">
          {Array.from({ length: N }, (_, i) => {
            const p = projects[i % projects.length];
            return (
              <TLink key={i} href={`/projects/${p.slug}`} label={p.title} className="tile" data-tile data-cursor="View" tabIndex={i < 6 ? 0 : -1} aria-label={p.title}>
                <div className="tile__img">
                  {p.coverUrl ? (
                    <Image src={p.coverUrl} alt="" fill sizes="(max-width: 760px) 50vw, 26vw" loading="eager" />
                  ) : (
                    <div className="vis" style={{ ['--c0' as string]: p.palette[0], ['--c1' as string]: p.palette[1], ['--c2' as string]: p.palette[2], ['--c3' as string]: p.palette[3] }}><div className="vis__inner vis__gen" aria-hidden="true" /></div>
                  )}
                </div>
                <div className="tile__sq"><Art project={p} shape="square" variant={Math.floor(i / projects.length)} /></div>
              </TLink>
            );
          })}
        </div>
      </div>
      <div className="hero__aside">
        <p>Entrepreneur and engineer. Founder of Orascom Telecom, chairman of ORA Developers and of the La Mancha gold fund.</p>
        <TLink href="/#ventures" className="btn btn--dark btn--arrow">View the ventures <Arrow /></TLink>
      </div>
    </section>
  );
}
