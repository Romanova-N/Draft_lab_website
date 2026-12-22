# Notes

Dated log of decisions and changes, newest first. Short entries; details belong in the code or `HANDOFF.md`.

## 2026-12-22 (Home picture: redrawn paw prints)

- `steps_fixed.png` (from me) replaces the home drawing: same drawing with redrawn paw prints, cropped the same way
  (tight around the drawing, stray dot below removed) into `src/assets/home/mouse-cell-trail.png`.

## 2026-12-22 (Fix: wide project picture on phones)

- Project 02 (wide picture) stayed in two columns on phones, because its column rule outranked the phone rule. The
  wide columns now apply only above 900 px; on phones the picture is on top, as in the other projects.

## 2026-12-22 (Research projects can be deleted in the CMS)

- Deleting projects switched on in the CMS, for everyone (my choice; the free plan has no roles, and no paid plan
  is planned). Tested: deleting a project linked to partners, papers and the visuals builds fine; the projects
  after it are renumbered. Form field "Number" renamed "Position" and explained.

## 2026-12-21 (Research projects can be added in the CMS; shorter README)

- Projects: "Add a project" in the CMS (with a Number field); rename and delete stay off. A new project appears on
  the Research page at once; the UMAP and the methods diagram leave it out until it is placed by hand (before, the
  UMAP put it in a corner, partly cut off).
- README shortened (my review): short editor part, maintainer essentials, further development as pointers.
  Computer set-up and bigger changes moved to `docs/redesign_guide.md`.
- Theme colour (browser toolbar) and the Team map's cluster shading now follow the palette instead of lab blue.

## 2026-12-21 (Default look: KI teal, grey, news stream)

- For now (my choice), every page uses the KI teal palette with the grey section colour (`data-palette`,
  `data-tint` on `<html>` in `BaseLayout.astro`), and the News page the Stream layout. The preview switch still
  compares the options; its stored picks were reset so the new defaults show.

## 2026-12-21 (README and redesign guide)

- `README.md` rewritten for lab members: how the site and the CMS work, where content is stored, access for
  editors (invitation) and maintainers (GitHub Write/Admin), what to do when a build fails, further development.
- `docs/redesign_guide.md` started: where things are, and adding or removing a research project by hand
  (project file, colour and methods in `topic-viz.ts`, UMAP position, methods diagram order).
- Partner cards ignore tags of projects that no longer exist (they showed "Project 00").

## 2026-12-21 (CMS: forms for all sections)

- Lists split into one file per item: `src/content/funders/`, `collaborators/`, `data-code/`; `alumni.yaml` became
  Team files with `status: alumni` (+ `period`, `now`); `site.yaml` became `src/content/site/site.yaml`, grouped by
  page, now also holding the page headings and intros of News, Team, Data & code, Contact and the funding intro.
- Links between items are stored as file paths (what the CMS dropdowns save), converted to ids in
  `content.config.ts`. Empty form values ("" or null) count as not filled in; lists drop empty items.
- Checks in the schema: current members need a role and a photo, alumni a period. Group photo moved to
  `src/assets/home/`. News highlights: chosen news + a switch for the new-members card (after the first item).
- `.pages.yml`: News, Team and alumni (country list from the map), Research → Projects / Publications /
  Collaborations, Data & code, Funding, Page texts; six picture folders.
- Checked in a scratch copy: all pages show the same text as before, except the alumni order (now most recent first);
  form-like files with empty fields build; an incomplete person stops the build with a clear message.

## 2026-12-21 (CMS test: Pages CMS, News only)

- `.pages.yml`: News form (title, date, category, draft, picture + description, new lab members, link, text);
  Team listed read-only, only so news can pick new members. `settings.content.merge` keeps unlisted keys.
- News schema: `draft` (hidden from the site); `people` accepts the CMS's file paths (`src/content/team/x.md`),
  existing news converted; empty picture, description or link fields from the CMS are ignored instead of failing.
- `astro.config.mjs` takes address and sub-folder from the workflow (`SITE_URL`, `BASE_PATH`); default anderssonlab.com.
- `.github/workflows/deploy.yml`: build and publish on every push to `main` (checkout v7, setup-node v7 with Node 24,
  configure-pages v6, upload-pages-artifact v5, deploy-pages v5).
- Pages on `*.github.io` get `noindex`. `.gitignore`: `cache/` (mamba) and `.claude/` folders added.
- Checked in a scratch copy at a simulated github.io address: 7 pages, draft hidden, empty fields OK, every link
  inside the sub-folder, portraits of new members shown.

## 2026-12-21 (Home: methods flow hint removed)

- The hint "Hover over a topic or a method…" under the methods flow (2nd option of What we study) was removed.

## 2026-12-21 (Research: lineage-tracing picture)

- Project 02 (Lineage tracing) shows `cell_clones.png` from me (scRNA-seq, barcodes, clone tree), scaled to 1600 px
  wide as `src/assets/research/lineage-tracing.png`, shown whole on white. The last image placeholder is gone.
- It looked too small (my review): new `imageWide: true` in the project file gives the picture the wider column
  (7 : 5) and drops the frame margin, so the figure is about 1.5× larger on desktop.

## 2026-12-21 (Home: new drawing in the top section)

- `mouse_clones.png` (from me; tried before: "Curious Mouse Cell Trail", "Mouse Pawprints to Cellular Branches"),
  cropped tight to the drawing so the mouse is as large as possible; a stray dot far below it removed
- The second hero paragraph ("We build in utero genetic tools (NEPTUNE)…") was removed (my decision), for less
  empty space; `heroText` is gone from `site.yaml` and the schema.
- On desktop the drawing now sits lower (my request): its bottom is level with the buttons.
- The heading is always 2 lines ("Understanding / how life develops") and a bit smaller on desktop, so the
  text block is about as tall as the drawing (my request).
- Tried a large lab logo above the drawing; removed again (my decision). A 250 px copy of the logo exists on the
  old site (`EA_LAB_logo_01.png`), 2.3× the one in the header. replaces the inner-ear illustration: empty margins cropped, background made
  pure white, saved as `src/assets/home/mouse-cell-trail.png`. Text and picture now have equal columns, and the
  picture is larger on tablets and phones, because its lines are thin.

## 2026-12-21 (Team bios: broken lines)

- Bios of Bettina, Johan and Robert had every line saved as its own paragraph (copied from the old site). Lines
  rejoined into the real paragraphs; no words changed.

## 2026-12-20 (Team page: spatial-style origins map)

- The flight map was replaced (my idea change): the world as a grid of hexagonal spots, like a spatial
  transcriptomics slide (Natural Earth 1:50m countries, public domain → `src/lib/world-map.ts`, 6-unit grid,
  3,766 land spots). Countries of lab members are coloured clusters; on hover/tap/focus their spots rise in a wave
  from the middle and a bubble shows the photos, first names and places. Small countries grow to 6 spots.
- Each person has `country:` (no cities). Kaliningrad is kept apart from Russia (grey). Prompt: "Where do our lab
  members come from? Point at a cluster."

## 2026-12-20 (Team page: "where we come from" map)

- World map under the team grid (Natural Earth 1:110m land, public domain, turned into one SVG path in
  `src/lib/world-map.ts`). A parked plane over Stockholm with the prompt and an arrow; pressing it sends a plane to
  each person with a `from:` field, leaving a dashed trail, and their round photo pops up on landing. Pressing again
  replays. With "reduce motion", the end state shows at once. Prompt text: `originsPrompt` in `site.yaml`.
- Test with 2 people: Yue Meng (Singapore), Adrian Santiago Rivera (Mexico City).
- All members added. Emma and Johan (Stockholm) appear as photos at Stockholm in place of the plane button; the
  other 9 fly, nearest first. Overlapping photos are pushed apart at build time, with a thin line to their place.
  Trails in the arrow's blue. A "Fly again" button appears at the end.

## 2026-12-20 (News: only 2026 for now)

- Removed the only older news (ERC Consolidator Grant LIMITLESS, Dec 2024); older news to be collected later.
  Its picture `src/assets/news/2024-12-erc.jpg` is unused now.

## 2026-12-20 (Contact page)

- Join us text from me (corrected): master's projects, postdoc and PhD applications, early contact for personal grants.
- Street address (Solnavägen 9) added; new "Find us" section with an OpenStreetMap map and a marker on BioMedicum
  (position from OpenStreetMap, `mapLatitude`/`mapLongitude` in `site.yaml`). OpenStreetMap, not Google Maps, so no
  visitor data go to Google.
- Changed to Google Maps at my request (pin found by searching the address; `mapQuery` in `site.yaml`).

## 2026-12-20 (Data & code page)

- GitHub band with a link to the lab organization (`githubUrl` in `site.yaml`), then "Data from our papers": one card
  per paper with its datasets and code (`src/content/data-code.yaml`, collection `dataCode`).
- He et al. 2026 preprint: Zenodo barcode library (cited in its methods) + GitHub repo; its ArrayExpress data are
  private until publication. Science 2025: ArrayExpress E-MTAB-14817 and E-MTAB-14691 (found by search in
  ArrayExpress, submitter Emma Andersson) + 2 GitHub repos. All links returned 200.
- After review: preprint shows only its GitHub repo (data upon publication); Science paper got a third repo,
  deHaan_Apex_vs_Base_2024.

## 2026-12-20 (team bios trial)

- To try in the preview: the bio opens as a panel next to the photo (to the right in the two left columns, to the
  left in the two right columns), on hover or on click "Read bio". Desktop only; the bubble stays on small screens.
- Chosen: open on click. Animated: the panel unrolls from the photo's edge (0.8 s), text already in place. Trial switch removed.

## 2026-12-20 (team → alumni)

- Moinul Hoque (postdoc 2026, now postdoc at The Chinese University of Hong Kong) and Parag Khanna (postdoc
  2025–2026, current position to add) moved from the team to the alumni list. Their photos stay unused in
  `src/assets/team/` until I decide.

## 2026-12-20 (News page rework)

- One stream of all news by year, with a tag on each card and filter buttons (All, Papers, Awards & grants,
  People & lab life, Media). Two layouts to compare in the preview:
  Stream (newest story as a big card) or Highlights of the year (KAW grant, new members card, preprint).
- News categories changed to paper/grant/award/people/lab-life/media; new field `people` (team file names) shows
  the new members' portraits on the card.
- Added: julbord (Dec), welcome news for Karolis & Adrian (Nov), Nadezhda & Marco (Oct), Tingyu & Giannis (Jun),
  Yue (May), and the He et al. preprint (Sep).
- Julbord photo cropped to the people (original in `assets_incoming/`); the big card's picture no longer sets the
  card height. Preprint news: sketch from Figure 1 panel A (bioRxiv, CC BY-NC), only 464 px wide.

## 2026-12-20 (separating the research projects)

- To compare in the preview (new "Projects" row in the switch): thin lines between projects, every project on a
  light panel, or every second project on a light panel. Published site unchanged until I choose.
- Chosen: thin lines between projects. The temporary switch row was removed.

## 2026-12-20 (collaborations)

- Research page, Collaborations section: cards (my choice: option A's link to the project + option D's logo cards,
  at the end of the page). Content in `src/content/collaborators.yaml`, new collection `collaborators`.
- Partners: Tropicarium, Helge Rask-Andersen & Hao Li (Uppsala), Andras Simon Lab, Enric Llorens Bobadilla Lab
  (project 03); Katja Petzold Lab (project 05). Logos: Tropicarium (their site), Uppsala University seal and
  KI logo (their sites), in `src/assets/collaborators/`. All 5 links returned 200.
- Uppsala University logo: the words "UPPSALA UNIVERSITET" under the seal removed, image cropped to the seal (my request).
- After review: cards show only the project number; projects 03 and 05 got an "In collaboration with" line
  (names link to the cards); new notes for Helge ("inner ear and hearing") and Enric ("spiny mice").

## 2026-12-20 (research topics: longer texts, key papers)

- Each topic text +2–3 sentences, written by the agent from the abstracts (PubMed) of its key papers; lineage
  tracing got a first text (was a placeholder). New field `keyPapers` (max 2 publication ids) in each topic file.
- Key papers now sit in a full-width row under the picture and text, two side by side (one column on phones).
- Lineage tracing: text from me (Dec 20, corrected by the agent); key papers Science 2025 + new bioRxiv preprint
  He et al. 2026 (added to the publications as `2026-he-in-utero-barcoding.yaml`, metadata from bioRxiv).

## 2026-12-20 (research page more compact)

- Project order: in utero genetics, lineage tracing, inner ear regeneration, Alagille & Notch, miRNA (`order:` in
  `src/content/research/`); also used by the home page legend.
- Shorter page: smaller gaps between projects, picture column narrower than the text (5:7), body text normal
  size, tighter publication list. Page header padding reduced on all pages (`PageHeader.astro`).
- Inner ear regeneration project: new circular illustration (from `assets_incoming/`, WhatsApp image of
  2026-12-08) as `src/assets/research/inner-ear-regeneration-circle.jpg`. The Home hero keeps the old illustration.

## 2026-12-20 (funding, second pass)

- Preview broke (LocalImageUsedWrongly, old Göran Gustafsson logo): agent builds rewrote `.astro/`, which the
  running preview shares. Fix: restart the preview. From now on the agent builds in a copy (see `CLAUDE.md`).
- Leaving out the grants listed below was approved.
- Years in the list coloured like the years on the cards (`--blue` of the palette); list back to a wrapping
  row (no columns); "KAW Foundation" in the list so it fits on one line.
- Cards: KAW 2026–2031, ERC Proof of Concept In_UteROBO 2026–2028, ERC Consolidator LIMITLESS 2025–2030
  (dates from CORDIS 101335279 and 101171156); logos centred; KAW and LIMITLESS texts from the old site.
- List "Current and recent support" = grants and prizes from 2020 on with Emma as main recipient, as
  "year · name", newest first. Source: Emma's KI profile (ki.se/en/people/emma-andersson, grants with dates),
  plus HRF, StratNeuro, StratRegen, LEO and KVA pages. All 9 links shown return 200 (checked 2026-12-20).
- Moved to "additional" (not shown): KAW Petzold 2016, Swedish Foundations' Starting Grant 2019, Hjärnfonden and
  Novo Nordisk Foundation (no year or PI found). Dead links fixed or removed.

## 2026-12-20 (funding update)

- Featured funding, in this order: KAW project grant 2026 "Regenerative blueprints for hearing restoration"
  (SEK 30 M, 5 years; kaw.wallenberg.org/en/research-projects-2026), Göran Gustafsson Prize 2026, ERC
  Consolidator Grant LIMITLESS (€2.2 M, 5 years). Texts checked against the ESBT page
  (spatialbiology.tech/industry-collaboration). New in the list: ERC Proof of Concept 2026. The older KAW
  collaborative grant moved from the cards to the list.
- Logos on the featured cards (`logo:` and `order:` fields in `funders.yaml`): KAW English logo (from
  kaw.wallenberg.org, recoloured from white to KAW blue), ERC logo with the EU emblem (erc.europa.eu/support/logos;
  the ERC asks funded projects to show it), Göran Gustafsson Foundation monogram (from uu.se, only 130 px).

## 2026-12-20 (team by surname)

- Team page: Emma (PI, `order: 1`) first, then everyone alphabetically by surname. The `order` field was removed
  from the other people's files. New optional `surname` field for names whose last word is not the surname
  (set for Adrian: "Santiago Rivera", to confirm).

## 2026-12-20 (more compact home page)

- Less space between all sections (`--space-section` in `tokens.css`, applies to every page) and under section
  headings. Home: smaller hero padding and gaps in Meet the lab and Funding.
- Research block about 25 % shorter: UMAP drawing 620 → 540 units high with clusters moved closer, both visuals
  max 940 px wide, slider arrows and option name moved above the visual, smaller hover line.
- UMAP: hint/summary line under the plot removed; labels placed per cluster (`labelPlace` in `TopicUmap.astro`):
  Alagille above, miRNA to the right (wraps); Yet unknown moved left, away from Lineage tracing, label below,
  pop-up "Stay tuned or propose your idea!"; label boxes now grow with their text
  (long names overflowed the white box before). Drawing 540 → 510 units high.

## 2026-12-20 (two research visuals left)

- Kept: the UMAP and the methods flow. UMAP changes: an invisible area around each cluster reacts to the mouse
  (no flicker between dots); labels are links and highlight their cluster; a card pops up beside the hovered
  cluster with its methods (one by one); small dots (about 9 px) each with a thin grey edge, styled after Fig. 1a of
  Nat Commun 2020, doi:10.1038/s41467-020-15351-4 (the "cartoon" dots were rejected); grey cluster "Yet unknown",
  moved away from the axis arrows. Methods flow: topics now on the left (clickable), methods on the right.

## 2026-12-20 (five research visuals to compare)

- The first UMAP was too sparse and hid the topic names until hover. Five prototypes now sit in a temporary slider
  in "What we study": dense annotated UMAP (labels always on, trajectory In utero → Lineage tracing → Inner ear),
  lineage tree (grows on scroll), spatial embryo of hexagonal spots (hover pops up the methods), methods → topics
  flow (Sankey), and the UMAP with animated velocity arrows. Dots are drawn as one path per cluster to keep the
  page light. Shapes were checked with rough Python renders of the built SVG (no browser in the agent's sandbox).

## 2026-12-20 (home page, first review)

- Hero: second button now "Latest news". Topic cards replaced by `src/components/UmapTopics.astro`: dots generated
  at build time from a fixed seed; hover enlarges and darkens a cluster, fades the others and shows its name; click
  opens the topic on the Research page. Phones and touch screens get a colour legend instead of hover labels.
  Cluster colours from KI's palette plus the logo blue. New topic "Lineage tracing" (placeholder) and a grey
  "Not annotated yet" cluster.
- Meet the lab: new text (language corrected), link "Want to be part of the crew? Get in touch".
- New Contact page (in the menu, shown as a button); the Join us block moved there from Home.
- Header switches to the phone menu below 960 px (was 820 px), because the menu now has six items.

## 2026-12-20 (Karolinska palettes)

- Added two palettes from KI's colour palette (staff.ki.se/colour-palette, page updated 16-02-2026) to
  `src/styles/tokens.css`: `ki-plum` (dark plum #4F0433, plum #870052, orange #FF876F) and `ki-teal`
  (dark blue #002C34, dark orange #B84145, orange #FF876F). Light colours from KI: light blue #EDF4F4,
  light grey #F1F1F1, light orange #FEEEEB. The preview switcher now compares palette × light colour.
- KI rules followed: plum is not used as a large background (KI reserves it for the logo and infographics),
  plum text is never put on orange, and orange is used only as an accent.

## 2026-12-20 (first draft)

- Built the first draft of all pages with Astro 7.5. Content copied from the old site with scripts; texts verbatim,
  titles checked word for word against the old Publications page. Corrections listed in `HANDOFF.md`.
- Taken from the inspiration sites: short text-first hero with one strong image (Schlissel, Stegle); small uppercase
  labels above large headings (Gerri, TransDEvo); cards linking to sub-pages (TransDEvo, Stegle); subtle fade-in on
  scroll (Koeppel, Squarespace sites); the recruitment block near the bottom (all five). Their fonts are all one
  sans-serif family (Inter, Onest, Outfit, Figtree, Poppins); Koeppel pairs a serif heading font with a sans body,
  an option to try later.
- Logo colours measured from the logo file: navy `#0c3054`, mid blues `#4884b4` / `#549cd8`. The site uses
  `#0a2540` (navy), `#2b6aa3` (readable mid blue for text) and `#549cd8` (accents on dark backgrounds).
- The two old GIF animations (8.7 and 10 MB) were converted to animated WebP (0.9 and 2.3 MB) in `public/media/`.
- Team bios open in a "bubble" (the browser's built-in popover), so it works by mouse, touch and keyboard.
- Preview-only switch at the bottom left compares light blue / dim grey / white section backgrounds.

## 2026-12-20

- Project started. Agreed: Astro site, code in the lab GitHub organization, GitHub Pages hosting,
  GitHub-based CMS for content, English only, Node.js via conda.
- Design brief recorded in `RULES.md` section 3 (minimal; desktop and phone; white + dim grey or light blue +
  dark blue `#0a2540`; sticky header; minimal font, Inter for now; product-website best practice).
- Reviewed the current site (anderssonlab.com: Home, Lab members, Publications); summary in `docs/project_context.md`.
