// The content model: which kinds of content exist and which fields each one has.
// Lab members edit the files in src/content/ through the CMS (forms defined in .pages.yml, which must match this
// file); this file checks that they are complete. If a check fails, the site is not published and the last good
// version stays online.
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// ---- helpers ----

// Empty form fields from the CMS ("" or nothing) count as "not filled in", so they never stop the build
const empty = (v: unknown) =>
  v === '' || v === null || (typeof v === 'object' && v !== null && !Array.isArray(v) && !Object.values(v).some(Boolean));
const optional = <T extends z.ZodTypeAny>(schema: T) => z.preprocess((v) => (empty(v) ? undefined : v), schema.optional());
// a field with a default: an empty value gets the default
const filled = <T extends z.ZodTypeAny>(schema: T) => z.preprocess((v) => (empty(v) ? undefined : v), schema);
// a list where empty items are dropped and a missing list counts as empty
const list = <T extends z.ZodTypeAny>(schema: T) =>
  z.preprocess((v) => (Array.isArray(v) ? v.filter((x) => !empty(x)) : []), z.array(schema));

// The CMS dropdowns save links to other entries as file paths ("src/content/team/yue-meng.md");
// the site uses the file name without folder and extension ("yue-meng"), which is the entry's id.
const fileId = (path: string) => path.replace(/^.*\//, '').replace(/\.(md|yaml|yml)$/, '');
const linkTo = (collection: Parameters<typeof reference>[0]) => z.string().transform(fileId).pipe(reference(collection));
const idOf = z.string().transform(fileId); // the id only, for code that compares names

const link = z.object({ label: z.string(), url: z.string() });

// ---- collections ----

// Texts and settings used across the site, grouped by page: one file, src/content/site/site.yaml
const site = defineCollection({
  loader: glob({ pattern: 'site.yaml', base: './src/content/site' }),
  schema: ({ image }) =>
    z.object({
      lab: z.object({
        name: z.string(),
        tagline: z.string(),
        institution: z.string(),
        department: z.string(),
        location: z.string(), // building and town, e.g. "BioMedicum, Solna"
      }),
      contact: z.object({
        title: z.string(),
        intro: z.string(),
        email: z.string(),
        address: z.string(), // street address, shown on the Contact page
        mapQuery: z.string(), // Contact page map: the place Google Maps searches for
        joinText: z.string(),
      }),
      home: z.object({
        eyebrow: z.string(), // small line above the main heading
        title: z.string(),
        subtitle: z.string(), // sentence under the main heading
        image: image(),
        imageAlt: z.string(),
        meetLabText: z.string(),
        groupPhoto: image(),
        groupPhotoCaption: z.string(),
        fundingIntro: z.string(),
      }),
      research: z.object({ intro: z.string() }),
      news: z.object({
        title: z.string(),
        intro: z.string(),
        // "Highlights of the year": chosen news, in order; newMembersCard adds a card listing everyone who joined
        // that year (from the news with category people), after the first highlight
        highlights: z.object({
          year: z.number(),
          items: list(idOf),
          newMembersCard: filled(z.boolean().default(false)),
        }),
      }),
      team: z.object({
        title: z.string(),
        intro: z.string(),
        mapPrompt: z.string(), // the line above the map of where members come from
        alumniIntro: z.string(),
      }),
      dataCode: z.object({
        intro: z.string(),
        githubUrl: z.string(), // the lab's GitHub organization
      }),
    }),
});

// One Markdown file per research project; the text below the front matter is the longer description.
// Projects added in the CMS appear on the Research page at once; in the home page visuals only after they have been
// given a colour and a place there by hand (docs/redesign_guide.md).
const research = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/research' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      summary: z.string(), // short text for the home page
      image: optional(image()), // a still image from src/assets/research/
      animation: optional(z.string()), // or an animated image in public/media/
      poster: optional(z.string()), // still frame shown until the animation loads
      imageAlt: filled(z.string().default('')),
      imageFit: filled(z.enum(['cover', 'contain']).default('cover')),
      imageBackground: optional(z.string()), // e.g. black for figures on a black background
      imageWide: filled(z.boolean().default(false)), // Research page: a wider picture column, for detailed figures
      links: list(link),
      keyPapers: list(idOf).pipe(z.array(z.string()).max(2)), // up to 2 publications
    }),
});

// One Markdown file per person, current or former; the text below the front matter is the bio.
// Moving someone to the alumni = switching "status" to alumni and filling in "period" (and "now" if known).
const team = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/team' }),
  schema: ({ image }) =>
    z
      .object({
        name: z.string(),
        status: filled(z.enum(['current', 'alumni']).default('current')),
        role: optional(z.string()), // current members
        order: filled(z.number().default(10)), // 10 = listed by surname; 1 = always first (the PI)
        surname: optional(z.string()), // only if the surname is not the last word of the name, e.g. "Santiago Rivera"
        photo: optional(image()),
        photoAlt: optional(z.string()),
        // the country the person comes from, for the map on the Team page (Natural Earth's short English name,
        // the CMS offers a list). Leave out to keep the person off the map.
        country: optional(z.string()),
        period: optional(z.string()), // alumni: role and years in the lab, e.g. "Postdoc 2021–2025"
        now: optional(z.string()), // alumni: current position
      })
      .superRefine((p, ctx) => {
        if (p.status === 'current' && !p.role) ctx.addIssue({ code: 'custom', message: `${p.name}: current members need a role` });
        if (p.status === 'current' && !p.photo) ctx.addIssue({ code: 'custom', message: `${p.name}: current members need a photo` });
        if (p.status === 'alumni' && !p.period) ctx.addIssue({ code: 'custom', message: `${p.name}: alumni need a period, e.g. "Postdoc 2021–2025"` });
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
    details: optional(z.string()), // e.g. "Review", "On the cover", "Accepted"
    pmid: optional(z.coerce.string()),
    links: list(link),
    topics: list(idOf), // research projects, to list it as a key paper there
  }),
});

// One Markdown file per news item; the text below the front matter is the news text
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
      people: list(linkTo('team')), // new members, whose portraits are shown
      draft: filled(z.boolean().default(false)), // true: saved, but not shown on the site
      link: optional(link),
    }),
});

// One YAML file per grant, prize or funder
const funders = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/funders' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      // featured = large card on the home page; current = list on the home page; additional = kept, not shown
      tier: z.enum(['featured', 'current', 'additional']),
      label: optional(z.string()), // featured cards: years of the grant, e.g. "2026–2031"
      year: optional(z.number()), // list: year the grant started or the prize was given
      note: optional(z.string()),
      url: optional(z.string()),
      logo: optional(image()), // shown on featured cards
      order: filled(z.number().default(100)), // featured cards: smaller numbers first
    }),
});

// Collaborating labs and institutions, shown as cards at the end of the Research page: one YAML file each
const collaborators = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/collaborators' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(), // lab, people or institution, e.g. "Katja Petzold Lab"
      institution: z.string(),
      note: optional(z.string()), // one line on what they work on
      url: optional(z.string()),
      logo: optional(image()),
      projects: list(idOf), // research projects this collaboration belongs to
      order: filled(z.number().default(100)), // smaller numbers first
    }),
});

// Data and code behind our papers, shown on the Data & code page: one YAML file per paper
const dataCode = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/data-code' }),
  schema: z.object({
    publication: linkTo('publications'),
    items: list(
      z.object({
        type: z.enum(['data', 'code']),
        repository: z.string(), // e.g. ArrayExpress, Zenodo, GitHub
        name: z.string(), // accession number, DOI or repository name
        description: optional(z.string()),
        url: z.string(),
      }),
    ),
    note: optional(z.string()), // e.g. data that become public later
  }),
});

export const collections = { site, research, team, publications, news, funders, collaborators, dataCode };
