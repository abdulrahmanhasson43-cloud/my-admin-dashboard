import { ScrollTrigger } from 'gsap/ScrollTrigger';

const active = new Set<Element>();
/** Switches the header to its light-on-dark look while `el` sits under it. */
export function watchTone(el: Element) {
  const st = ScrollTrigger.create({
    trigger: el, start: 'top 70px', end: 'bottom 70px',
    onToggle: (self) => {
      self.isActive ? active.add(el) : active.delete(el);
      document.documentElement.dataset.tone = active.size ? 'dark' : 'light';
    },
  });
  return () => { st.kill(); active.delete(el); document.documentElement.dataset.tone = active.size ? 'dark' : 'light'; };
}
