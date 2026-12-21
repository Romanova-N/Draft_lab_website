# Project handoff

Current state of the project, so the next session (agent or person) can continue without reading old chats.
Keep it short and current: rewrite sections instead of appending. The dated history goes in `docs/notes.md`.
This file is in git (public repository): no private details or credentials.

## Current state

First draft of all pages (2026-12-20): Home, Research, News, Team, Data & code, Contact, plus a 404 page.
Home reworked after first review: hero buttons Research + News, interactive UMAP of research topics instead of
topic cards, new Meet the lab text with a link to Contact, Join us moved to the new Contact page.
All content was copied from the old site (anderssonlab.com) into `src/content/`. Missing content is marked
`[PLACEHOLDER: ...]`. `npm run build` passes without errors or warnings. Not yet reviewed in a browser by a person.
Online for testing in my personal GitHub account (first push 2026-12-21; I push, the agent cannot write to `.git`).
CMS (Pages CMS) prepared for all sections on 2026-12-21: News, Team and alumni, Research (projects, publications,
collaborations), Data & code, Funding, Page texts. Not yet tried in the CMS app beyond the first News test.

## Next step

1. Me: `git pull` (the CMS saves on GitHub), then commit and push the all-sections version; try every section in
   the CMS, also as an invited editor (second email address).
2. Adjust the forms from what the test shows. Choose the News layout (Stream or Highlights); with Highlights, add
   a field for the place of the new-members card.

## Build steps

| Step | What | Status | Notes |
|---|---|---|---|
| 1 | Astro project, design tokens, header and footer | draft done | |
| 2 | Home page | draft done | light colour still to choose |
| 3 | Research, News, Team, Data & code pages and content collections | draft done | |
| 4 | Content migration from the current site | done for Home, Lab members, Publications, Funding, Contact | |
| 5 | CMS for lab members | all sections prepared | Pages CMS (hosted); to be tested in the app |
| 6 | GitHub repository, Pages deployment | workflow ready | test in my personal account first |
| 7 | Domain | planned | |
| 8 | `docs/redesign_guide.md`, `README.md` for maintainers | done (2026-12-21) | guide so far: where things are, add/remove a research project |

## Decisions and evidence

| Date | Decision | Reason |
|---|---|---|
| 2026-12-20 | Astro, plain CSS, GitHub Pages, repository in the lab GitHub organization | free, static, durable after people leave |
| 2026-12-20 | GitHub-based CMS for content editing | all members already have GitHub accounts with access to the lab organization |
| 2026-12-20 | Redesigns are done in code with an AI, following `docs/redesign_guide.md` | the code is open; no website builder |
| 2026-12-20 | English only | one version of each text for editors |
| 2026-12-20 | Node.js from a conda environment | same setup as other projects |
| 2026-12-20 | Design brief: minimal, mobile and desktop equal, white + light grey/blue + dark blue, sticky header, Inter | see `RULES.md` section 3 |
| 2026-12-20 | Menu: Home · Research · News · Team · Data & code · Contact (Contact as a button) | my draft structure |
| 2026-12-20 | Home: description → UMAP of topics → meet the lab (+ link to Contact) → funding | my review of the first draft |
| 2026-12-21 | CMS: Pages CMS (hosted, free plan) | editors are invited by email and need no GitHub access; only content in `.pages.yml` is editable |
| 2026-12-21 | Edits go live right after Save; a Draft switch keeps an item off the site | my choice; drafts are still readable in the public repository |
| 2026-12-21 | Access: personal email invitations, no shared password; write access to the repository only for 2–3 maintainers | invitations can be removed one by one and show who changed what |
| 2026-12-20 | Inspiration sites: gerrilab.org, schlissel-lab.org, steglelab.org, koeppellab.com, transdevolab.com | see `docs/notes.md` for what was taken from each |

## Environment and verification

- Environment: `environment.yml` (Node.js 24). npm packages: `astro` 7.5, `@fontsource-variable/inter`.
- Last checks run: `npm run build` passes, 6 pages (2026-12-20). The generated HTML was checked for content counts
  (38 publications, 13 people with bio bubbles, 18 alumni, 6 news items) and for bold PI names.
- Not checked: how the pages look. The agent cannot open a browser or run the dev server inside its sandbox.
- `public/media/.claude/` is an empty Claude Code helper folder; it is ignored by git and can be deleted.

## Placeholders and content to check

- **Lineage tracing**: still needs an image.
- **He et al. 2026 preprint** (added to publications from bioRxiv metadata): equal-contribution marks (*, #) are not
  in the bioRxiv data; add them if needed.
- **Research texts**: the 2–3 new sentences per topic were written by the agent from paper abstracts. Please check,
  as well as the 2 key papers chosen per topic (`keyPapers:` in `src/content/research/`).
- **PNAS 2026 paper (Liu et al.)**: its link is a preprint-style DOI (10.64898/...); PubMed lists the published
  DOI 10.1073/pnas.2614077123. Not changed yet.
- **Contact map**: Google Maps embed (my choice, Dec 20). It loads only when scrolled to, but then the visitor's
  browser contacts Google (and may get Google cookies). A cookie/consent notice may be needed; check with KI's rules.
- **Collaborations** (Research page, `src/content/collaborators.yaml`): 5 cards with logos and project number at the
  end of the page, plus an "In collaboration with" line in each project that links to the cards. Notes for Helge and
  Enric are mine; the other 3 are from the partners' public pages. The Uppsala card links to Helge's
  staff page at Uppsala University (my choice).
- **Data & code** page (`src/content/data-code.yaml`): GitHub link + data and code of 2 papers. Science 2025: the
  2 ArrayExpress datasets (E-MTAB-14817, E-MTAB-14691) were found by search (submitted by Emma, released Feb 2025),
  not read from the paper's data statement (science.org blocks automated reading). Confirm. He 2026 preprint:
  only the GitHub repo, with "data available upon publication"; add the data then. Other papers can be added the same way.
- **News page layout (open choice).** TEMPORARY "News" row in the preview switch: Stream (big card for the newest
  story) or Highlights of the year (chosen in `site.yaml`, `newsHighlights`). After the choice: remove the other,
  the row in `TintSwitcher.astro` and the line in `BaseLayout.astro`.
- **New-member news** (2026-05 to 2026-11): texts from me (Dec 20, corrected by the agent), except Tingyu's,
  which the agent wrote from her Team bio. "Ioannis" in my request vs "Giannis" on the Team page: the Team name is used.
- **Preprint news picture**: cropped from bioRxiv's Figure 1 (largest copy is 1280 px wide), so it may look soft on
  sharp screens; the original figure file from the authors would be sharper.
- **Older news** (before 2026): to collect later. The ERC 2024 news was removed; its picture
  `src/assets/news/2024-12-erc.jpg` is unused (delete with my OK, or reuse).
- **News categories**: paper, grant, award, people (new members), lab-life, media; set per news file.
- **Logo**: the file is 108 × 47 px and looks blurry on sharp screens; an SVG or a larger PNG is needed.
- **Research visual (open choice).** Home shows a TEMPORARY slider with two options (`src/components/viz/`):
  `TopicUmap.astro` (cartoon UMAP with methods pop-ups) and `MethodsFlow.astro` (topics → methods). After the
  choice: keep one, delete the slider `TopicVisuals.astro`. No longer used, to delete with my OK:
  `viz/UmapDense.astro`, `viz/LineageTree.astro`, `viz/EmbryoMap.astro`, `UmapTopics.astro`, `TopicCard.astro`.
- **Methods per topic** (`src/lib/topic-viz.ts`, used by the embryo and the methods flow): a DRAFT compiled by
  the agent from publications, news and bios. Please check.
- **Key papers per project** (Research page): the agent tagged related papers by their titles
  (`topics:` in each publication file). Please check the tags.
- **Parag Khanna** (alumni): current position unknown; add `now:` in `src/content/alumni.yaml` when known.
- **Funding logos**: the Göran Gustafsson logo is a small file (130 px, from uu.se); a better one could come from
  the foundation. `src/assets/funders/kaw.png` (Swedish KAW logo) is no longer used; delete with my OK.
- **Funding** (`src/content/funders.yaml`): the ERC Proof of Concept card text was written by the agent from the
  KI news story (no text on the old site). Check. List years = start of the grant (KI profile) or year of the prize.
  Left out (approved 2026-12-20): Hjärnfonden, Novo Nordisk Foundation, the European Commission grant 2023–2025.
- **Adrian's surname** for sorting on the Team page: set to "Santiago Rivera" (`surname:` in his file). Confirm.
- **"Where we come from" map** (Team page, `OriginsMap.astro`): hexagon spot map, each country a coloured cluster;
  hovering (or tapping) lifts its spots and shows the people from there. Set per person with `country:` (Natural
  Earth's short English name, e.g. Sweden, Russia). Kaliningrad stays grey (not coloured with Russia). Small countries are enlarged to 6 spots. Where people come from is
  personal: confirm everyone agrees. `src/lib/world-map.ts` is generated (script not in the repo yet).
- **Photos of people**: copied from the old site; confirm everyone agrees to appear on the new one.
- **Micro-CT animation**: 2.3 MB even after compression; a short video file would be lighter.
- Corrections made while copying: two typos in news ("bould", "Best Porter Award"), a broken DOI link
  (Večeřa et al. 2020), a stray "1" in a title (Hildebrandt et al. 2021), "HBP" → "HPB" consortium (Marsee et al. 2021).

## Open questions

- **Palette and background colour.** Default for now (2026-12-21): KI teal + grey. Three palettes to compare in the preview (switch at the bottom left):
  Lab blue (current site), KI plum (Karolinska's main brand colours) and KI teal (Karolinska's dark blue and
  orange family). Plus the light section colour: light blue, grey, light orange or white. All combinations pass
  WCAG AA contrast. Agent's recommendation: KI teal with KI light blue (fits the blue lab logo and the inner-ear
  illustration; KI plum would clash with the blue logo unless the logo is recoloured).
- **Domain.** The current site runs at anderssonlab.com. Who controls that domain? If the lab keeps it, its DNS
  settings are pointed to GitHub Pages at launch. Until then the site is tested at the free `github.io` address.
- **CMS structure (2026-12-21).** One file per item everywhere; links between items (key papers, project tags,
  partners' projects, highlights, new members, data per paper) are dropdowns that save file paths. Alumni are Team
  files with status "alumni", sorted by the last year in "Time in the lab": Elisabeth Verboven and Paulina
  Zydowicz-Machtel have no years, so they are listed last; add their years. Research projects can be edited, not
  added and deleted in the CMS but not renamed;
  a new one is shown on the home visuals only after it is placed by hand (`docs/redesign_guide.md`).
  Deleting is allowed (2026-12-22); no paid Pages CMS plan, so no separate editor roles. Animations, `order` and `imageBackground` of projects are
  not in the form. 21 funders with "Not shown" are kept from the old site. Commit identity stays "app": with "user",
  editors' email addresses would appear in the public history.
- **Unused files that would become public** with the repository: portraits of Moinul and Parag (former members),
  `news/2024-12-erc.jpg`, `funders/kaw.png`, and the unused components listed above. Delete before pushing (needs my OK).
- **Publications.** Kept by hand in the CMS, or filled from PubMed/ORCID with a script? A script saves work but
  needs checking (name variants, preprints).
- **Repository.** Name, and public visibility (free GitHub Pages needs a public repository unless the organization
  has a paid plan).
