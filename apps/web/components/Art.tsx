import type { Project } from '@/lib/types';

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Props = { project: Pick<Project, 'slug' | 'palette' | 'title'>; variant?: number; shape?: 'wide' | 'square'; gray?: boolean; label?: boolean };

/** Generated placeholder artwork. Replace with real photos by setting coverUrl / gallery on a project. */
export function Art({ project, variant = 0, shape = 'wide', gray = false, label = false }: Props) {
  const [bg, a, b, ink] = project.palette;
  const r = rng(hash(project.slug) + variant * 7919);
  const common = { preserveAspectRatio: 'xMidYMid slice' as const, style: gray ? { filter: 'grayscale(1) contrast(1.05)' } : undefined };
  const a11y = label ? { role: 'img', 'aria-label': project.title } : { 'aria-hidden': true as const };

  if (shape === 'square') {
    const flip = r() > 0.5;
    return (
      <svg viewBox="0 0 100 100" {...common} {...a11y}>
        <rect width="100" height="100" fill={a} />
        <polygon points={flip ? '0,72 72,0 100,0 100,28 28,100 0,100' : '0,0 28,0 100,72 100,100 72,100 0,28'} fill={b} />
      </svg>
    );
  }

  const blocks: { x: number; w: number; h: number; fill: string }[] = [];
  const fills = [b, ink, a, b, ink];
  let x = -10;
  for (let i = 0; i < 5; i++) {
    const w = 60 + r() * 70;
    blocks.push({ x, w, h: 70 + r() * 150, fill: fills[(i + variant) % fills.length] });
    x += w * 0.82;
  }
  const cx = 60 + r() * 280, cy = 60 + r() * 70, rad = 55 + r() * 60;
  const bandX = 120 + r() * 200;

  return (
    <svg viewBox="0 0 400 300" {...common} {...a11y}>
      <rect width="400" height="300" fill={bg} />
      <circle cx={cx} cy={cy} r={rad} fill={a} />
      <polygon points={`${bandX},0 ${bandX + 70},0 ${bandX - 130},300 ${bandX - 200},300`} fill={b} opacity=".85" />
      {blocks.map((k, i) => (
        <g key={i}>
          <rect x={k.x} y={300 - k.h} width={k.w} height={k.h} fill={k.fill} />
          {Array.from({ length: Math.floor(k.h / 16) }, (_, n) => (
            <line key={n} x1={k.x} x2={k.x + k.w} y1={300 - k.h + 10 + n * 16} y2={300 - k.h + 10 + n * 16} stroke={bg} strokeOpacity=".35" strokeWidth="1.5" />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3.5 10.5l7-7M4.5 3.5h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
