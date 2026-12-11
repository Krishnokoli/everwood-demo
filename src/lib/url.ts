/**
 * Build an internal URL under the site base (/everwood-demo/ on GitHub Pages).
 * Never hard-code root paths like "/work/": always call url('work/').
 */
const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export function url(path = ''): string {
  const clean = path.replace(/^\/+/, '');
  return BASE + clean;
}

/** True when `current` (Astro.url.pathname) is inside the section `path`. */
export function isActive(current: string, path: string): boolean {
  const target = url(path);
  return path === '' ? current === target : current.startsWith(target);
}
