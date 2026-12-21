# Andersson Lab website

The public website of the Andersson Lab (Karolinska Institutet). Lab members update it in a web editor, without
coding. The live address is shown on GitHub under **Settings → Pages**.

## How it works

```text
 Editor (app.pagescms.org)  ──Save──▶  GitHub repository  ──1–2 min──▶  website
```

- All content (texts, people, news, papers, pictures) is stored as files in this GitHub repository.
- The editor, [Pages CMS](https://pagescms.org), shows these files as forms. Every **Save** changes the files on
  GitHub directly, and GitHub then rebuilds and publishes the site by itself.
- Before publishing, the content is checked. If something is missing, the old version stays online.
- Every earlier version is kept, so nothing is lost.

## For editors

You only use the editor; you need no GitHub account and no other access.

1. Ask a maintainer to invite you by email.
2. Open the link in the invitation and sign in with that same email address.
3. Change what you need and click **Save**. The website shows it 1–2 minutes later.

Please remember:

- Everything is **public**, including news saved as a draft. No confidential or unpublished results.
- Photos of people and where they come from: only with their consent.
- A change does not appear after 5 minutes? Tell a maintainer.

## For maintainers

Maintainers can also invite editors, fix problems and change the code. Keep their number small (2–3).

**Become one:** create a GitHub account, then ask an admin of the repository to add you (repository →
**Settings → Collaborators and teams → Add people** → role **Write**, or **Admin** to also change settings and
the domain). Then sign in at [app.pagescms.org](https://app.pagescms.org) with **Sign in with GitHub**.

**Invite or remove an editor:** in Pages CMS, open the project → **Collaborators**. Remove people there when they
leave the lab; their access does not depend on GitHub.

**A change did not appear:** on GitHub, open the **Actions** tab. A red ✗ marks a failed build; click it → *build*
→ the failed step. The message names the file and the problem (e.g. "Yue Meng: current members need a photo").
Fix it in the editor and save; the site rebuilds by itself.

**Undo a change:** on GitHub, open the file → **History** → the version before the change, and copy its text back.

**Where things are stored:**

| Content | Folder (one file per item) |
| --- | --- |
| News | `src/content/news/` |
| Team and alumni | `src/content/team/` |
| Research projects | `src/content/research/` |
| Publications | `src/content/publications/` |
| Collaborations | `src/content/collaborators/` |
| Data & code | `src/content/data-code/` |
| Funding | `src/content/funders/` |
| Page texts, contact details | `src/content/site/site.yaml` (one file) |
| Pictures | `src/assets/` (one folder per section) |

The editor's forms are defined in `.pages.yml`, the checks in `src/content.config.ts`, publishing in
`.github/workflows/deploy.yml`.

## Further development

Changes to design and structure are made in the code, most easily by asking an AI coding agent (e.g. Claude Code)
opened in this folder; it follows [`AGENTS.md`](AGENTS.md) and [`RULES.md`](RULES.md).
Step-by-step instructions, also for doing it by hand, are in [`docs/redesign_guide.md`](docs/redesign_guide.md):

- **New research project:** added in the editor, it appears on the Research page at once. Its cluster in the home
  page visuals is added by hand (guide: "Add a research project").
- Preview the site on your computer; new kinds of content; the lab's own domain; moving the repository to the
  lab's GitHub organization; finer editor permissions.

Current state of the project: [`HANDOFF.md`](HANDOFF.md).
