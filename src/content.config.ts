// The content model: which kinds of content exist and which fields each one has.
// Lab members edit the files in src/content/ (through the CMS); this file checks that they are complete.
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string() });

// General texts and contact details, one entry with id "site"
const site = defineCollection({
  loader: file('src/content/site.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tagline: z.string(),
      institution: z.string(),
      department: z.string(),
      location: z.string(),
      address: z.string(), // street address, shown on the Contact page
      mapQuery: z.string(), // Contact page map: the place Google Maps searches for
      email: z.string(),
      heroEyebrow: z.string(),
      heroTitle: z.string(),
      heroSubtitle: z.string(), // sentence under the main heading
      heroImage: image(),
      heroImageAlt: z.string(),
      labIntro: z.string(), // Team page intro
      meetLabText: z.string(), // Home page, Meet the lab
      groupPhoto: image(),
      groupPhotoCaption: z.string(),
      researchIntro: z.string(),
      joinText: z.string(),
      // News page, "Highlights of the year": news file names, in order; "new-members" adds a card listing
      // everyone who joined that year (from the news with category people)
      newsHighlights: z.object({ year: z.number(), items: z.array(z.string()) }).optional(),
      githubUrl: z.string(), // the lab's GitHub organization
      originsPrompt: z.string(), // Team page map: the text that points to the plane
    }),
});

// One Markdown file per research topic; the text below the front matter is the longer description
const research = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/research' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      summary: z.string(), // short text for the home page card
      image: image().optional(), // a still image from src/assets/
      animation: z.string().optional(), // or an animated image in public/media/
      poster: z.string().optional(), // still frame shown until the animation loads
      imageAlt: z.string(),
      imageFit: z.enum(['cover', 'contain']).default('cover'),
      imageBackground: z.string().optional(), // e.g. black for figures on a black background
      imageWide: z.boolean().default(false), // Research page: a wider picture column, for detailed figures
      links: z.array(link).default([]),
      keyPapers: z.array(z.string()).max(2).default([]), // up to 2 publication ids (file names in src/content/publications/)
    }),
});

// One Markdown file per person; the text below the front matter is the bio
const team = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/team' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      order: z.number().default(10), // leave empty: people are listed by surname; 1 = always first (the PI)
      surname: z.string().optional(), // only if the surname is not the last word of the name, e.g. "Santiago Rivera"
      photo: image(),
      photoAlt: z.string().optional(),
      // the country the person comes from, for the map on the Team page: its short English name,
      // e.g. "Sweden", "Russia", "United Kingdom". Leave out to keep the person off the map.
      country: z.string().optional(),
    }),
});

const alumni = defineCollection({
  loader: file('src/content/alumni.yaml'),
  schema: z.object({
    name: z.string(),
    period: z.string(), // role and years in the lab
    now: z.string().optional(), // current position
  }),
});

// One YAML file per publication
const publications = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/publications' }),
  schema: z.object({
    year: z.number(),
    authors: z.string(), // as printed; the PI's name is shown in bold automatically
    title: z.string(),
    journal: z.string(),
    details: z.string().optional(), // e.g. "Review", "On the cover", "Accepted"
    pmid: z.string().optional(),
    links: z.array(link).default([]),
    topics: z.array(z.string()).default([]), // research topic file names, to list it as a key paper there
  }),
});

// One Markdown file per news item; the text below the front matter is the news text
// Empty form fields from the CMS ("" or nothing) count as "not filled in", so they never stop the build
const empty = (v: unknown) => v === '' || v === null || (typeof v === 'object' && v !== null && !Object.values(v).some(Boolean));
const optional = <T extends z.ZodTypeAny>(schema: T) => z.preprocess((v) => (empty(v) ? undefined : v), schema.optional());

// "src/content/team/yue-meng.md" or "yue-meng" -> "yue-meng" (the id Astro gives the team file)
const teamFileName = (path: string) => path.replace(/^.*\//, '').replace(/\.md$/, '');

const news = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      // tag shown on the card and used by the filter buttons
      category: z.enum(['paper', 'grant', 'award', 'people', 'lab-life', 'media']),
      image: optional(image()),
      imageAlt: optional(z.string()),
      // new members, whose portraits are shown: team files, as the CMS saves them (src/content/team/<name>.md)
      people: z.array(z.string().transform(teamFileName).pipe(reference('team'))).default([]),
      draft: z.boolean().default(false), // true: saved, but not shown on the site
      link: optional(link),
    }),
});

const funders = defineCollection({
  loader: file('src/content/funders.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tier: z.enum(['featured', 'current', 'additional']),
      label: z.string().optional(), // featured cards: years of the grant, e.g. "2026–2031"
      year: z.number().optional(), // list: year the grant started or the prize was given
      note: z.string().optional(),
      url: z.string().optional(),
      logo: image().optional(), // shown on featured cards; file in src/assets/funders/
      order: z.number().default(100), // smaller numbers first
    }),
});

// Collaborating labs and institutions, shown as cards at the end of the Research page
const collaborators = defineCollection({
  loader: file('src/content/collaborators.yaml'),
  schema: ({ image }) =>
    z.object({
      name: z.string(), // lab, people or institution, e.g. "Katja Petzold Lab"
      institution: z.string(),
      note: z.string().optional(), // one line on what they work on
      url: z.string().optional(),
      logo: image().optional(), // file in src/assets/collaborators/
      projects: z.array(z.string()).default([]), // research topic file names this collaboration belongs to
      order: z.number().default(100), // smaller numbers first
    }),
});

// Data and code behind our papers, shown on the Data & code page: one entry per paper
const dataCode = defineCollection({
  loader: file('src/content/data-code.yaml'),
  schema: z.object({
    publication: reference('publications'), // publication file name
    items: z.array(
      z.object({
        type: z.enum(['data', 'code']),
        repository: z.string(), // e.g. ArrayExpress, Zenodo, GitHub
        name: z.string(), // accession number, DOI or repository name
        description: z.string(),
        url: z.string(),
      }),
    ),
    note: z.string().optional(), // e.g. data that become public later
  }),
});

export const collections = { site, research, team, alumni, publications, news, funders, collaborators, dataCode };
