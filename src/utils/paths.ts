/** Keep page and local asset URLs valid at the root or a GitHub Pages subpath. */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!base || path === base || path.startsWith(`${base}/`)) return path;
  return `${base}${path}`;
}

/** Identify the current page or its parent in a navigation list. */
export function currentNavItem(pathname: string, href: string, includeSubpages = false) {
  if (/[?#]/.test(href)) return;
  const current = pathname.replace(/\/$/, '');
  const target = withBase(href).replace(/\/$/, '');
  if (current === target) return 'page';
  if (includeSubpages && href !== '/' && current.startsWith(`${target}/`)) return 'location';
}
