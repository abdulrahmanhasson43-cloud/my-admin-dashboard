'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Project } from '@/lib/types';
import { Arrow } from './Art';
import { Reveal } from './Reveal';
import { TLink } from './TLink';
import { Visual } from './Visual';

/** Full-screen panels that stack: each one slides over the last while the last recedes. */
export function Ventures({ projects }: { projects: Project[] }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>('.vn');
      panels.forEach((panel, i) => {
        gsap.fromTo(panel.querySelector('.vn__vis'), { clipPath: 'inset(16% 12% 16% 12% round 8px)' }, { clipPath: 'inset(0% 0% 0% 0% round 8px)', ease: 'none', scrollTrigger: { trigger: panel, start: 'top 80%', end: 'top 10%', scrub: true } });
        gsap.fromTo(panel.querySelectorAll('.vn__fade'), { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: panel, start: 'top 55%', once: true } });
        const next = panels[i + 1];
        if (next) gsap.to(panel.querySelector('.vn__in'), { scale: 0.92, autoAlpha: 0.25, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="ventures" className="vs" ref={root}>
      <div className="vs__head">
        <h2 className="vs__title"><Reveal>Selected ventures.</Reveal></h2>
        <p data-fade>Telecoms, media, gold and real estate. Eight chapters, from 1997 to today.</p>
      </div>
      {projects.map((p, i) => (
        <article className="vn" key={p.id} style={{ ['--c0' as string]: p.palette[0], ['--c1' as string]: p.palette[1] }}>
          <div className="vn__in">
            <TLink href={`/projects/${p.slug}`} label={p.title} className="vn__link" data-cursor="View" aria-label={`${p.title}, read the story`} />
            <div className="vn__text">
              <span className="vn__meta vn__fade"><b>{String(i + 1).padStart(2, '0')}</b> {p.category} · {p.year}</span>
              <h3 className="vn__title"><Reveal>{p.title}</Reveal></h3>
              <p className="vn__sum vn__fade">{p.summary}</p>
              <dl className="vn__facts vn__fade">
                <div><dt>Markets</dt><dd>{p.location}</dd></div>
                <div><dt>Role</dt><dd>{p.role}</dd></div>
                <div><dt>Key figure</dt><dd>{p.area}</dd></div>
              </dl>
              <span className="btn btn--light btn--arrow vn__cta vn__fade">Read the story <Arrow /></span>
            </div>
            <div className="vn__vis"><Visual project={p} /></div>
          </div>
        </article>
      ))}
    </section>
  );
}
