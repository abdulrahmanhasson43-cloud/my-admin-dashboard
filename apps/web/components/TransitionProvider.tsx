'use client';
import { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Ctx = createContext<{ go: (href: string, label?: string) => void }>({ go: () => {} });
export const useTransition = () => useContext(Ctx);

function scrollToHash(hash: string, immediate = false) {
  const el = document.getElementById(hash);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { immediate, duration: 1.6 });
  else el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' });
}

/** A black curtain wipes up over the page, the route changes underneath, then the curtain lifts away. */
export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const st = useRef({ busy: false, hash: '' });
  const first = useRef(true);
  const pathRef = useRef(pathname);
  pathRef.current = pathname;

  const go = useCallback((href: string, text = '') => {
    if (st.current.busy) return;
    const [path, hash = ''] = href.split('#');
    if (!path || path === window.location.pathname) {
      if (hash) scrollToHash(hash);
      else window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { router.push(href); return; }
    st.current = { busy: true, hash };
    if (label.current) label.current.textContent = text;
    gsap.set(curtain.current, { pointerEvents: 'all' });
    gsap.fromTo(curtain.current, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'power4.inOut', onComplete: () => router.push(href) });
    // Safety: never leave the curtain stuck if the navigation fails.
    const startPath = pathRef.current;
    window.setTimeout(() => { if (st.current.busy && pathRef.current === startPath) release(); }, 8000);
  }, [router]);

  const release = () => {
    gsap.to(curtain.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'power4.inOut', delay: 0.2, onComplete: () => { st.current.busy = false; gsap.set(curtain.current, { pointerEvents: 'none' }); } });
  };

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!st.current.busy) return;
    window.scrollTo(0, 0);
    window.__lenis?.scrollTo(0, { immediate: true });
    if (st.current.hash) { const h = st.current.hash; requestAnimationFrame(() => scrollToHash(h, true)); }
    ScrollTrigger.refresh();
    release();
  }, [pathname]);

  return (
    <Ctx.Provider value={{ go }}>
      {children}
      <div className="curtain" ref={curtain} aria-hidden="true"><span ref={label} /></div>
    </Ctx.Provider>
  );
}
