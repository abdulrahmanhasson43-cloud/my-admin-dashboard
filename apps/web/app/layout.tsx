import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/inter-tight';
import '@fontsource/inter/600.css'; // static cut, used for outlined text (no overlapping contours)
import './globals.css';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Interactions } from '@/components/Interactions';
import { Preloader } from '@/components/Preloader';
import { SmoothScroll } from '@/components/SmoothScroll';
import { TransitionProvider } from '@/components/TransitionProvider';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: { default: `${SITE.title}, telecoms, gold and real estate`, template: `%s | ${SITE.name}` },
  description: SITE.description,
};
export const viewport: Viewport = { themeColor: '#eeeeee' };

// Runs before first paint: marks JS as available and shows the preloader once per session.
const boot = `(function(){var d=document.documentElement;d.classList.add('js');try{if(!sessionStorage.getItem('pre')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('is-loading')}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" translate="no" data-tone="light" suppressHydrationWarning>
      <head><meta name="google" content="notranslate" /><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body>
        <noscript><style>{'.wi,[data-fade],.tile>*{transform:none!important;opacity:1!important}.pre{display:none!important}'}</style></noscript>
        <Preloader />
        <SmoothScroll />
        <Interactions />
        <TransitionProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </TransitionProvider>
      </body>
    </html>
  );
}
