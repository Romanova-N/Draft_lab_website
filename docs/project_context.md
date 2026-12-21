# Project context

General context for anyone working on the site. Current state, decisions and open questions are in `HANDOFF.md`.

## In one sentence

A new, minimal, mobile-friendly website for the Andersson Lab (developmental biology and regeneration,
Karolinska Institutet), replacing the current WordPress site, that lab members can update without coding.

## Who maintains it

- Content (people, news, publications, ...): any lab member, through the GitHub-based CMS. All members have
  personal GitHub accounts with access to the lab's GitHub organization.
- Design and structure: whoever is in charge at the time, by asking an AI agent and following
  `docs/redesign_guide.md`.
- The site must keep working after the people who built it leave: no paid services, no personal accounts as owners.

## The current site (for reference, December 2026)

anderssonlab.com, WordPress with a free theme. A copy of the current home-page HTML block is in
`~/Server/home_page_copy.html` (outside this repository).

| Page | Content |
|---|---|
| Home | Hero: title "Andersson Lab — Developmental Biology & Regeneration", mission text, group photo (May 2026), buttons "Recent papers" and "Meet the lab". 4 research topic cards (inner ear regeneration; in utero genetics / NEPTUNE; Notch / Alagille syndrome; miRNA–mRNA targeting). Lab news, about 6 dated items with image, text and link. |
| Lab members | Intro; 13 current members as photo + name + role + bio; alumni (about 18) as a text list with years and current position. |
| Funding | Not reviewed yet. |
| Publications | About 38 papers 2017–2026, grouped by year, newest first; PI in bold; † corresponding author, * / # equal contribution; DOI / PMID links; some journal cover images. |
| Contact | Not reviewed yet. |

Images live under `anderssonlab.com/wp-content/uploads/`. Content will be migrated from there; check with me
before reusing photos of people.

## Content types (planned collections)

team members · alumni · publications · news · research topics · funders · open positions (jobs)

## Terms

- **Astro**: the tool that turns the content files and page templates into the finished HTML site.
- **CMS** (content management system): the editing panel with forms; here it saves edits as commits on GitHub.
- **GitHub Pages**: GitHub's free hosting for static websites.
- **DNS**: the domain settings that say which server an address like anderssonlab.com points to.
- **Dev server / preview**: the local copy of the site at `http://localhost:4321` that reloads on every change.
