import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { DarkZone } from '@/components/DarkZone';
import { FadeBatch } from '@/components/FadeBatch';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { Stats } from '@/components/Stats';
import { Timeline } from '@/components/Timeline';
import { Ventures } from '@/components/Ventures';
import { getProjects } from '@/lib/api';
import { MARQUEE } from '@/lib/content';

export const revalidate = 60;

export default async function Home() {
  const projects = await getProjects();
  return (
    <>
      <FadeBatch />
      <Hero projects={projects} />
      <DarkZone>
        <div className="bridge" />
        <Stats />
        <Ventures projects={projects} />
        <Marquee items={MARQUEE} />
        <Timeline />
      </DarkZone>
      <About />
      <Contact projects={projects} />
    </>
  );
}
