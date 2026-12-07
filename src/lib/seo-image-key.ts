/** Map a rendered image URL back to the media key stored in seo_targets. */
export function seoImageKey(src: string): string {
  if (!src) return '';
  let path = src;
  try {
    if (/^https?:\/\//i.test(src)) path = new URL(src).pathname;
  } catch {
    return '';
  }
  path = path.split(/[?#]/, 1)[0].replace(/^\/+/, '');
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/^\/+|\/+$/g, '');
  if (basePath && path.startsWith(`${basePath}/`)) path = path.slice(basePath.length + 1);
  return path.replace(/^wm-photo\/[^/]+\/v\d+\//,'').replace(/\.w(?:320|640)\.webp$/i, '.webp');
}

export function seoImageAlt(
  map: Record<string, string>,
  src: string | undefined,
  fallback: string | undefined,
): string {
  if (!src) return fallback ?? '';
  const key = seoImageKey(src);
  return Object.prototype.hasOwnProperty.call(map, key) ? map[key] : (fallback ?? '');
}
