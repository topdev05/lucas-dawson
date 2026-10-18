const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix in-app paths when the site is served from a subpath, such as GitHub Pages. */
export function siteHref(href: string) {
  if (!basePath || !href.startsWith("/") || href.startsWith("//")) return href;
  return `${basePath}${href}`;
}
