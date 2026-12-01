'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { watchTone } from '@/lib/tone';

/** Wraps the dark part of the page so the header can switch to its light-on-dark look. */
export function DarkZone({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    return watchTone(ref.current!);
  }, []);
  return <div className="dark-zone" ref={ref}>{children}</div>;
}
