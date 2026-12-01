import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Arrow } from '@/components/Art';
import { FadeBatch } from '@/components/FadeBatch';
import { Reveal } from '@/components/Reveal';
import { TLink } from '@/components/TLink';
import { Visual } from '@/components/Visual';
import { getProject, getProjects } from '@/lib/api';

export const revalidate = 60;
type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = await getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const [project, all] = await Promise.all([getProject(slug), getProjects()]);
  if (!project) notFound();
  const next = all[(all.findIndex((p) => p.slug === project.slug) + 1) % all.length];
  const facts: [string, string][] = [['Since', project.year], ['Markets', project.location], ['Role', project.role], ['Key figure', project.area]];

  return (
    <article className="pj">
      <FadeBatch />
      <p className="pj__cat" data-fade>{project.category}</p>
      <h1 className="pj__title"><Reveal>{project.title}</Reveal></h1>
      <dl className="pj__facts">
        {facts.map(([k, v]) => (<div key={k} data-fade><dt>{k}</dt><dd>{v}</dd></div>))}
      </dl>
      <div className="pj__cover" data-fade><Visual project={project} /></div>
      <div className="pj__text">
        <p className="pj__lead" data-fade>{project.summary}</p>
        {project.description.split('\n\n').map((para, i) => (<p key={i} data-fade>{para}</p>))}
      </div>
      <TLink href={`/projects/${next.slug}`} label={next.title} className="pj__next" data-cursor="Next">
        <span>Next venture</span>
        <strong>{next.title}</strong>
        <span className="btn btn--dark btn--arrow">Read the story <Arrow /></span>
      </TLink>
    </article>
  );
}
