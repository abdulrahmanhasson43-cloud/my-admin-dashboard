import { SITE } from '@/lib/site';
import { TLink } from './TLink';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__cols">
        <div><strong>Site</strong><TLink href="/#ventures">Ventures</TLink><TLink href="/#timeline">Timeline</TLink><TLink href="/#about">About</TLink><TLink href="/#contact">Contact</TLink></div>
        <div><strong>Contact</strong><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
        <div><strong>Elsewhere</strong>{SITE.socials.map((s) => <a key={s.label} href={s.href}>{s.label}</a>)}</div>
      </div>
      <p className="footer__legal">© {new Date().getFullYear()} {SITE.title}. Facts on this site are compiled from public sources.</p>
    </footer>
  );
}
