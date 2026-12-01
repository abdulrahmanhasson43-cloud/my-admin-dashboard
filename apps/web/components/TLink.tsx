'use client';
import Link from 'next/link';
import type { ComponentProps, MouseEvent } from 'react';
import { useTransition } from './TransitionProvider';

/** A next/link that plays the page transition. `label` is shown on the curtain. */
export function TLink({ href, label, onClick, ...rest }: ComponentProps<typeof Link> & { label?: string }) {
  const { go } = useTransition();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    go(String(href), label);
  };
  return <Link href={href} onClick={handle} {...rest} />;
}
