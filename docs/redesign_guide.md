# Redesign guide

How to change the structure and design of the site, by hand or with an AI agent. Content (texts, people, news,
papers) is edited in the CMS instead; see [`README.md`](../README.md).

## Before you start

- You need write access to the repository (see README, "Become a maintainer").
- Small changes can be made on GitHub in the browser: open a file, click the pencil icon (Edit), change it and
  click "Commit changes". The site is rebuilt and published 1–2 minutes later.
- For bigger changes, work on your computer (see "Work on your computer" at the end) and check the preview at
  phone width and desktop width before publishing.
- If the build fails, nothing is published and the last good version stays online. The error is shown in the
  **Actions** tab of the repository (red ✗ → "build" → the step that failed).
- AI agents: follow [`AGENTS.md`](../AGENTS.md) and [`RULES.md`](../RULES.md) as well.

## Where things are

| What | File |
|---|---|
| Colours, fonts, sizes, spacing | `src/styles/tokens.css` |
| Base styles (text, links, buttons) | `src/styles/global.css` |
| One file per page | `src/pages/` (`index.astro` = Home) |
| Reusable pieces (header, footer, cards) | `src/components/` |
| Menu items | `navigation` in `src/lib/url.ts` |
| Kinds of content and their fields | `src/content.config.ts` |
| CMS forms (must match the fields above) | `.pages.yml` |
| Research visuals on the home page | `src/components/viz/` and `src/lib/topic-viz.ts` |

## Add a research project

A new project is added in the CMS (Research → Projects → **Add a project**) and appears on the Research page at
once. The visuals of the home page ("What we study") leave it out until it has a colour and a place there, which
are set by hand in steps 2–5 below. Below, the project's id is `new-project`: it is the name of its file in
`src/content/research/` (made from the title, e.g. `heart-development.md` → `heart-development`). Use exactly that
id in every step.

### 1. The project file

Usually made in the CMS. Without the CMS: create `src/content/research/new-project.md` (on GitHub: open the folder
`src/content/research`, then "Add file" → "Create new file"), with an existing project file as a model:

```markdown
---
title: Heart development
order: 6
summary: One or two sentences for the home page.
imageAlt: ""
keyPapers: []
---

The longer description for the Research page.
```

`order` is the project's number on the Research page ("Project 06") and its position there. After this step,
the rest (text, picture, key papers) can be edited in the CMS.

### 2. Colour and methods: `src/lib/topic-viz.ts`

- In `topicColors`, add a line with the project's colour:
  `'new-project': '#a2d2df', // a short name of the colour`
  Choose a colour that is clearly different from the others and readable on white.
- In `topicMethods`, add the methods the project uses, by their ids from the `methods` list just above it:
  `'new-project': ['omics', 'mouse'],`
  A method that is not in the list yet is added to `methods` first:
  `{ id: 'heart-imaging', label: 'Live heart imaging' },`

### 3. Its cluster on the UMAP: `src/components/viz/TopicUmap.astro`

In `layout`, add the position and size of the cluster:

```ts
'new-project': { x: 215, y: 405, size: 0.9 },
```

- The drawing is 1000 wide and 510 high; `x` counts from the left, `y` from the top.
- `size` 1.0 is a normal cluster; 0.8 is smaller, 1.15 larger.
- Free space: the "Yet unknown" cluster sits at `x: 215, y: 405` (`unknownSpot`). A new project can take that
  place; then move `unknownSpot` elsewhere, or keep it as a hint that more is to come.
- The label goes above the cluster in the top half of the drawing and below it in the bottom half. To place it
  differently, add the project to `labelPlace` with `'above'`, `'below'`, `'right'` or `'top-left'`.

Until this step is done, the project is not shown on the UMAP.

### 4. Its place in the methods diagram: `src/components/viz/MethodsFlow.astro`

Add the id to `topicOrder`, where it fits best (the order of the projects on the left side, top to bottom; try to
keep the lines from crossing):

```ts
const topicOrder = ['in-utero-genetics', 'lineage-tracing', 'new-project', 'inner-ear-regeneration', ...];
```

A project that has no methods in step 2 is left out of this diagram.

### 5. Check

Look at the home page ("What we study", both versions in the slider while that choice is open) and the Research
page, at phone and desktop width. Things to check: the cluster does not overlap another one or its label, the
colour is different enough, and hovering the cluster shows the right methods.

### Remove a project

Delete it in the CMS (or delete its file in `src/content/research/`); that is all that is needed. The projects
after it are renumbered. Left behind, all harmless: its lines from steps 2–4 (unused; remove them to tidy up),
its picture in `src/assets/research/` (no longer shown), and its tag on papers and collaborations (ignored; untick
it there in the CMS to tidy up).

### Note

`src/components/UmapTopics.astro`, `viz/UmapDense.astro`, `viz/LineageTree.astro` and `viz/EmbryoMap.astro` also
list the projects, but they are old drafts that the site no longer uses; they can be ignored (or deleted).

## Work on your computer

Once per computer, with [conda/mamba](https://github.com/conda-forge/miniforge) and git:

```bash
git clone <repository address>
cd <folder>
mamba env create -f environment.yml
```

Every time:

```bash
mamba activate labsite
git pull           # get the latest changes, including those made in the CMS
npm install        # only the first time, and after dependencies change
npm run dev        # preview at http://localhost:4321, reloads on every change
```

Stop the preview with Ctrl+C. `npm run build` makes the finished site in `dist/` and must finish without errors.
Publish: commit the changes and `git push` to the `main` branch.

## Bigger changes

- **A new kind of content** (e.g. open positions) needs three parts that match: the fields in
  `src/content.config.ts`, a form in `.pages.yml`, and a page or component that shows it.
- **The lab's own domain** (e.g. anderssonlab.com): repository Settings → Pages → Custom domain, plus the DNS
  records GitHub shows there, set by whoever manages the domain. No code change needed.
- **Moving the repository** to the lab's GitHub organization: Settings → Transfer ownership; then install the
  Pages CMS app for the organization and check that editors still have access (invite again if not).
- **Finer editor permissions** (e.g. News only): Pages CMS Pro (paid, per project) has roles; or self-host Pages CMS.
- **Another CMS**: the content is plain files, so another Git-based CMS (e.g. Sveltia CMS, Decap CMS) can be
  connected later.
