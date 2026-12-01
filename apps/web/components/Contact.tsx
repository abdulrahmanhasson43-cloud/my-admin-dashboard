'use client';
import { FormEvent, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { API_URL } from '@/lib/config';
import type { Project } from '@/lib/types';
import { Art } from './Art';
import { Reveal } from './Reveal';
import { watchTone } from '@/lib/tone';

export function Contact({ projects }: { projects: Project[] }) {
  const field = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.utils.toArray<HTMLElement>('.contact__row').forEach((row, i) => {
        const [from, to] = i % 2 === 0 ? [0, -50] : [-50, 0];
        gsap.fromTo(row, { xPercent: from }, { xPercent: to, duration: 70 + i * 10, ease: 'none', repeat: -1 });
      });
    }, field);
    const unwatch = watchTone(document.querySelector('.contact__card')!);
    return () => { ctx.revert(); unwatch(); };
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(Array.isArray(body?.message) ? body.message[0] : body?.message ?? 'The message was not sent');
      }
      form.reset();
      setState('sent');
    } catch (err) {
      setError(err instanceof TypeError ? 'Could not reach the server. Check your connection and try again.' : (err as Error).message);
      setState('error');
    }
  }

  const rows = [0, 1, 2, 3, 4];
  return (
    <section id="contact" className="contact">
      <div className="contact__card">
        <div className="contact__field" ref={field} aria-hidden="true">
          {rows.map((r) => (
            <div className="contact__row" key={r}>
              {Array.from({ length: 16 }, (_, i) => {
                const p = projects[(i + r * 2) % projects.length];
                return <div className="contact__tile" key={i}><Art project={p} variant={(i % 8) + r} /></div>;
              })}
            </div>
          ))}
        </div>
        <div className="contact__shade" />
        <div className="contact__content">
          <h2 className="section-title"><Reveal>Get in touch.</Reveal></h2>
          <p>For business, media and partnership enquiries. Tell us who you are and what you have in mind.</p>
          <form onSubmit={onSubmit} className="form">
            <label>Name<input name="name" required minLength={2} maxLength={120} autoComplete="name" /></label>
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            <label>Message<textarea name="message" required minLength={10} maxLength={4000} rows={4} /></label>
            <button className="btn btn--light" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send message'}</button>
            <p className="form__status" role="status" aria-live="polite">
              {state === 'sent' && 'Message sent. We will reply by email.'}
              {state === 'error' && error}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
