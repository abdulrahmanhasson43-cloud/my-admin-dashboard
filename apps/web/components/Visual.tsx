'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Project } from '@/lib/types';

type V = Pick<Project, 'title' | 'palette'> & { coverUrl?: string | null };

function glyph(title: string) {
  const w = title.split(' ');
  return w.length > 1 ? w.map((x) => x[0]).join('').slice(0, 2) : title.length <= 3 ? title : title.slice(0, 2);
}

/** A photo when one exists, otherwise a slow-moving gradient field in the venture's colours. Parallaxes on scroll. */
export function Visual({ project, gray = false }: { project: V; gray?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [broken, setBroken] = useState(false); // if a photo fails to load, fall back to the gradient

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const inner = root.current?.querySelector('.vis__inner');
    if (!inner) return;
    const tween = gsap.fromTo(inner, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, []);

  const [c0, c1, c2, c3] = project.palette;
  return (
    <div className={gray ? 'vis vis--gray' : 'vis'} ref={root} style={{ ['--c0' as string]: c0, ['--c1' as string]: c1, ['--c2' as string]: c2, ['--c3' as string]: c3 }}>
      {project.coverUrl && !broken ? (
        <img className="vis__inner vis__img" src={project.coverUrl} alt={project.title} loading="lazy" onError={() => setBroken(true)} />
      ) : (
        <div className="vis__inner vis__gen" aria-hidden="true"><span className="vis__glyph">{glyph(project.title)}</span></div>
      )}
    </div>
  );
}
