# Redesign guide

How to change the structure and design of the site, by hand or with an AI agent. Content (texts, people, news,
papers) is edited in the CMS instead; see [`README.md`](../README.md).

## Before you start

- You need write access to the repository (see README, "Become a maintainer").
- Small changes can be made on GitHub in the browser: open a file, click the pencil icon (Edit), change it and
  click "Commit changes". The site is rebuilt and published 1–2 minutes later.
- For bigger changes, work on your computer (README, "Preview the site on your computer") and check the preview
  at phone width and desktop width before publishing.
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

Projects cannot be added in the CMS, because each one also has a colour and a place in the visuals of the home
page ("What we study"), which are set by hand. Adding one takes five steps. Below, the new project's id is
`new-project`: replace it everywhere with a short name of your own, lowercase, words joined by `-`
(e.g. `heart-development`). The id must be exactly the same in every step.

### 1. The project file

Create `src/content/research/new-project.md` (on GitHub: open the folder `src/content/research`, then
"Add file" → "Create new file"). Copy an existing project file as a model:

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

If you skip this step, the cluster lands in the bottom-right corner, partly cut off.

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

Delete its file in `src/content/research/` and its lines from steps 2–4. Papers and collaborations that were
tagged with it keep the tag in their files; the site ignores it, so nothing breaks. To tidy up, untick it there
in the CMS.

### Note

`src/components/UmapTopics.astro`, `viz/UmapDense.astro`, `viz/LineageTree.astro` and `viz/EmbryoMap.astro` also
list the projects, but they are old drafts that the site no longer uses; they can be ignored (or deleted).
