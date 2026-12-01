import { API_URL } from './config';
import { findImage } from './images';
import { PLACEHOLDER_PROJECTS } from './placeholder';
import type { Project } from './types';


// A photo dropped in public/images/<slug>.jpg is used automatically when the project has no coverUrl.
const withImage = (p: Project): Project => ({ ...p, coverUrl: p.coverUrl ?? findImage(p.slug) });

/** Reads from the NestJS API. If the API is unreachable the site falls back to the bundled projects. */
export async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`${API_URL}/projects`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error(String(res.status));
    return ((await res.json()) as Project[]).map(withImage);
  } catch {
    return PLACEHOLDER_PROJECTS.map(withImage);
  }
}

export async function getProject(slug: string): Promise<Project | null> {
  try {
    const res = await fetch(`${API_URL}/projects/${slug}`, { next: { revalidate: 60 } });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(String(res.status));
    return withImage((await res.json()) as Project);
  } catch {
    const p = PLACEHOLDER_PROJECTS.find((x) => x.slug === slug);
    return p ? withImage(p) : null;
  }
}
