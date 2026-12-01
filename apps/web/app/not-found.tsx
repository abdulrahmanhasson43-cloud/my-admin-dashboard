import { TLink } from '@/components/TLink';

export default function NotFound() {
  return (
    <section className="pj pj--empty">
      <h1 className="pj__title">Page not found.</h1>
      <p>The page may have moved or never existed.</p>
      <TLink href="/" className="btn btn--dark">Back to home</TLink>
    </section>
  );
}
