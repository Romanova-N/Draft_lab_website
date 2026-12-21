import { defineConfig } from 'astro/config';

export default defineConfig({
  // The public address. The publishing workflow (.github/workflows/deploy.yml) passes GitHub's address, e.g.
  // https://<user>.github.io with the sub-folder /<repository-name>; with a domain of its own it is the domain
  // and no sub-folder. Without the workflow (on your computer) the final domain is used.
  site: process.env.SITE_URL || 'https://anderssonlab.com',
  base: process.env.BASE_PATH || undefined,
});
