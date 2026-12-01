import { findImage } from '@/lib/images';
import { SITE } from '@/lib/site';
import { Reveal } from './Reveal';
import { Visual } from './Visual';

export function About() {
  const portrait = findImage('naguib');
  return (
    <section id="about" className="about">
      <h2 className="section-title"><Reveal>The engineer behind the ventures.</Reveal></h2>
      <div className="about__grid">
        <div className="about__photo" data-fade>
          <Visual gray project={{ title: SITE.title, palette: ['#d9d9d9', '#8a8a8a', '#bdbdbd', '#3a3a3a'], coverUrl: portrait }} />
        </div>
        <div className="about__copy">
          <p className="about__role" data-fade>Chairman, ORA Developers and La Mancha</p>
          <p data-fade>Naguib Onsi Sawiris was born in Cairo in 1954 and studied at ETH Zurich. In 1979 he joined the family group, Orascom, working on its railway, information technology and telecom businesses.</p>
          <p data-fade>He founded Orascom Telecom in 1997 and took it into markets others avoided. After the 2011 VimpelCom merger he turned to gold through La Mancha, to media through Euronews, and in 2016 to real estate with ORA Developers.</p>
          <p data-fade>ORA now builds large mixed-use communities and hotels in Egypt, Greece, Cyprus, Grenada, Pakistan and the UAE. He also supports education and social development through the Sawiris Foundation for Social Development.</p>
        </div>
      </div>
    </section>
  );
}
