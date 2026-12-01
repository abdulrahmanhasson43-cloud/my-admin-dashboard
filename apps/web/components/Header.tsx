import { SITE } from '@/lib/site';
import { TLink } from './TLink';

export function Header() {
  return (
    <header className="header">
      <TLink href="/" className="wordmark" aria-label={`${SITE.name}, home`}>
        <svg width="10" height="14" viewBox="0 0 10 14" aria-hidden="true"><path d="M1 13L9 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        {SITE.name}
      </TLink>
      <nav className="nav" aria-label="Primary">
        <TLink href="/#ventures">Ventures</TLink>
        <TLink href="/#timeline">Timeline</TLink>
        <TLink href="/#about">About</TLink>
        <TLink href="/#contact" className="btn btn--dark nav__cta">Get in touch</TLink>
      </nav>
    </header>
  );
}
