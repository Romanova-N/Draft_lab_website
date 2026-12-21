# Website rules

Detailed standards for agents and people working in this repository.
If a rule needs a project-specific exception, record the exception and the reason here.

## 1. Explanations: short and consistent

IMPORTANT: Keep every explanation as short as possible: usually one sentence, never more than a short paragraph.
- Explain only what is not obvious from the code or the heading
- Say a thing once, in the place where it belongs
- Write questions and proposals for me so they stand on their own, for someone who was not in the session:
  what the choice is, why it matters, the options and their effect, and a recommendation.
  Explain every tool or web term on first use (I am a biologist, not a web developer).

## 2. Goal and audience

The site presents the lab to the outside world, and should work like a good product website: in a few seconds a
visitor understands what the lab does, why it matters, and what to do next. Main visitors:
prospective PhD students and postdocs, collaborators, funders and reviewers, journalists, the public.

## 3. Design principles

These come from my brief and stay in force until I change them here.

1. **Minimal and easy to read.** Generous white space, one idea per section, short paragraphs,
   clear headings. Remove before adding. No clutter, no decoration without a purpose.
2. **Desktop and phone are equal.** Build mobile-first; every page must look deliberate at 375 px, 768 px and
   1280 px and wider. Tap targets at least 44 px. No horizontal scrolling.
3. **Colours: three for now** (they will change later, so they live in one file, see section 5):
   - white
   - a light background for alternating sections: **dim grey or very light blue**, still to choose by comparing
     both in the preview
   - **dark blue** as on the current site (`#0a2540`): header, headings, buttons, footer
   Colours must fit the lab logo. Text contrast meets WCAG AA (4.5:1 for body text).
4. **Sticky header.** The header stays at the top while scrolling: compact, solid background, logo left,
   navigation right, a menu button on phones. Anchored headings are not hidden under it (`scroll-margin-top`).
5. **Minimal fonts.** One sans-serif family, at most three weights. Current choice: **Inter**, self-hosted
   (Fontsource package), not loaded from Google's servers (faster, and no visitor data sent to Google).
   Body text 17–18 px, line length about 65–75 characters.
6. **Use the best practice of good product and company websites, not only of science sites**:
   - a clear value proposition at the top of the home page: who we are, what we do, why it matters, in one or two
     sentences, with one strong image
   - one primary call to action per page (e.g. "Join us", "Read the paper", "Contact us"), visually distinct
   - social proof: funders and affiliations as a logo strip, press coverage, key papers
   - show, don't tell: real photos, figures and short animations over long text
   - scannable pages: headings, short blocks, cards with a clear link
   - restrained motion only (subtle fades); no carousels, no autoplaying video with sound;
     respect "reduce motion" settings
   - fast, accessible, findable (sections 6 and 7)

Do not copy the design, text or branding of a specific other website.

## 4. Technology

| Part | Choice | Why |
|---|---|---|
| Site generator | Astro | Builds plain, fast HTML; content lives in simple files |
| Styling | Plain CSS with variables (`src/styles/`) and scoped styles in components | Readable without learning a CSS framework |
| Content | Astro content collections in `src/content/` (Markdown and YAML files with a schema) | The CMS edits exactly these files |
| Editing for lab members | Pages CMS (hosted), forms defined in `.pages.yml` | Forms instead of code; every edit is a commit |
| Hosting | GitHub Pages, built by a GitHub Actions workflow | Free; repository in the lab's GitHub organization |
| Node.js | conda environment from `environment.yml` | Same setup on every machine, as in other projects |

- Add JavaScript only where a feature needs it (e.g. the mobile menu). No front-end frameworks (React, Vue)
  unless there is a clear need, agreed first.
- Do not add, upgrade or remove npm packages or conda packages without asking. When agreed, record why
  (a one-line comment in `environment.yml`, or a line in `docs/notes.md` for npm packages).

## 5. Repository layout

- `src/pages/`        one file per page (URL = file path)
- `src/layouts/`      page frames (header, footer, `<head>` metadata)
- `src/components/`   reusable pieces (Header, Card, PersonCard, PublicationItem, ...)
- `src/content/`      all editable content, one folder per collection (site, team incl. alumni, publications,
                      news, research, funders, collaborators, data-code), one file per item; the schema is in
                      `src/content.config.ts`, the CMS forms in `.pages.yml` (keep both in step)
- `src/styles/tokens.css`  **all colours, fonts, sizes and spacing in one place**; components use only
                      these variables, never raw colour values
- `src/styles/global.css`  base styles (typography, links, layout helpers)
- `src/assets/`       images used by the site; Astro optimizes them
- `public/`           files served as they are (favicon, `admin/` for the CMS, `robots.txt`)
- `docs/`             project context, `notes.md` (dated decision log), `redesign_guide.md`
- `assets_incoming/`  drop folder for logos and photos from me; not in git. Files used by the site are copied
                      into `src/assets/` with a clear name.
- `HANDOFF.md`        current state and next step
- `README.md`         user manual: preview, edit content, publish

## 6. Content rules

- Every piece of content that lab members may change is a file in `src/content/`, never text hard-coded in a page.
  Page files contain layout only (exception: short fixed labels such as button text).
- Every image has meaningful `alt` text; decorative images have `alt=""`.
- Images: originals go through Astro's image handling (resized, modern formats); no image over ~500 KB
  in the repository without a reason.
- People's photos and names appear only with their consent; former members' photos are removed on request.
- No personal phone numbers or private e-mail addresses; use institutional contact details.
- Publications are written in one consistent citation format; DOI links where they exist.

## 7. Quality: speed, accessibility, findability

- Accessibility: semantic HTML (one `h1` per page, headings in order, `nav`, `main`, `footer`), visible keyboard
  focus, all functions usable by keyboard, colour contrast WCAG AA, language set to English.
- Speed: aim for Lighthouse scores of 90+ (Lighthouse is Chrome's built-in page audit). No large scripts,
  lazy-load images below the fold, fonts preloaded.
- Findability (SEO): unique title and description per page, Open Graph image for link previews
  (what LinkedIn or Slack show), `sitemap.xml`, readable URLs.
- Links to other sites open in the same tab unless there is a reason.

## 8. Code style

IMPORTANT: Lab members must be able to read and revise the code, often with an AI's help. Simple beats clever.
- Small components that do one thing, with descriptive names
- No unnecessary abstraction, no clever CSS tricks; a short comment where a rule is not obvious
- Use the standard settings of tools (Astro defaults, Prettier formatting)
- When in doubt between two solutions, choose the one a biologist with basic programming would understand

## 9. Git and publishing

- Check `git status --short` before editing; keep commits small and focused, with a message that says why
- Never commit `node_modules/`, `dist/`, `assets_incoming/`, `*.private.*` files or secrets (`.gitignore`)
- Do not rewrite history; do not push (I review and push). Pushing to the main branch publishes the site.

## Exceptions to the general project template

- Institution and lab names may appear in tracked files: they are the public content of the site.
- No `data/`, `notebooks/`, `results/` folders: this is a website, not an analysis project.
