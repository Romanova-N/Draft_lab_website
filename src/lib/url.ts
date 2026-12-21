// Builds a link to a page of this site. Needed because the site may be served from a sub-folder
// (e.g. <org>.github.io/<repository>/) before it gets its own domain; see `base` in astro.config.mjs.
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + path;
}

// The main menu, in order. `href` is the page address; `highlight` shows the item as a button in the header.
export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Research', href: '/research/' },
  { label: 'News', href: '/news/' },
  { label: 'Team', href: '/team/' },
  { label: 'Data & code', href: '/data-code/' },
  { label: 'Contact', href: '/contact/', highlight: true },
];
