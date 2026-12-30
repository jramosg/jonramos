import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const htmlCache = new Map<string, string>();

function resolveClientDir(): string {
  let dir = path.dirname(fileURLToPath(import.meta.url));
  let prev = '';
  while (dir !== prev) {
    if (path.basename(dir) === 'server') {
      return path.resolve(dir, '../client');
    }
    prev = dir;
    dir = path.dirname(dir);
  }
  return path.resolve(process.cwd(), 'dist/client');
}

export async function readPrerenderedHome(
  lang: string,
): Promise<string | null> {
  const cached = htmlCache.get(lang);
  if (cached !== undefined) {
    return cached;
  }

  const filePath = path.join(resolveClientDir(), lang, 'index.html');
  try {
    const html = await fs.readFile(filePath, 'utf-8');
    htmlCache.set(lang, html);
    return html;
  } catch {
    return null;
  }
}
