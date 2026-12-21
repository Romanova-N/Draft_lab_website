# Andersson Lab website

The public website of the Andersson Lab, built with [Astro](https://astro.build) and published with GitHub Pages.

Current state: [`HANDOFF.md`](HANDOFF.md). Rules for people and AI agents: [`AGENTS.md`](AGENTS.md), [`RULES.md`](RULES.md).

## Edit content (no coding)

<!-- How lab members log in to the CMS and add a person, news item, publication. To be written with the CMS. -->

Until the CMS is set up, content is edited directly in these files:

| What | Where |
|---|---|
| Home page texts, contact details | `src/content/site.yaml` |
| Research projects | `src/content/research/` (one file per project) |
| Team members | `src/content/team/` (one file per person; photo in `src/assets/team/`) |
| Alumni | `src/content/alumni.yaml` |
| Publications | `src/content/publications/` (one file per paper) |
| News | `src/content/news/` (one file per item; image in `src/assets/news/`) |
| Funders | `src/content/funders.yaml` |

## Preview the site on your computer

Once per computer:

```bash
mamba env create -f environment.yml
```

Every time:

```bash
mamba activate labsite
npm install        # only the first time, and after dependencies change
npm run dev        # preview at http://localhost:4321, reloads on every change
```

In VS Code: Cmd+Shift+P → "Simple Browser: Show" → `http://localhost:4321`.
Stop the preview with Ctrl+C in the terminal.

`npm run build` makes the finished site in `dist/`; it must finish without errors before publishing.

## Publish

<!-- Push to main → GitHub Actions builds the site → live in about a minute. To be set up. -->

## Change the design

Colours, fonts and sizes: `src/styles/tokens.css`. Page layouts: `src/pages/`. Reusable pieces: `src/components/`.
More in `docs/redesign_guide.md` (to be written).
