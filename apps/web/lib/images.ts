import fs from 'fs';
import path from 'path';

const EXT = ['jpg', 'jpeg', 'png', 'webp', 'avif'];

/** Returns /images/<name>.<ext> when a file with that name exists in public/images, otherwise null. */
export function findImage(name: string): string | null {
  for (const ext of EXT) {
    if (fs.existsSync(path.join(process.cwd(), 'public', 'images', `${name}.${ext}`))) return `/images/${name}.${ext}`;
  }
  return null;
}
