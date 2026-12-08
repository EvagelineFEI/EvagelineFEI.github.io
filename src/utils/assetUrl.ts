/**
 * Resolves a local asset path (e.g. "upload/feifei_1.jpeg" or "/upload/feifei_1.jpeg")
 * safely relative to Vite's BASE_URL so it works both at root (/) and subpaths (/repo/).
 */
export function assetUrl(path: string | null | undefined): string {
  if (!path) return '';
  if (/^https?:\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const clean = path.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${encodeURI(clean)}`;
}
