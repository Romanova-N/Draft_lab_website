# Andersson Lab website

The public website of the Andersson Lab (Karolinska Institutet). Lab members update its content in a web editor,
without coding. This file explains how it works, how to get access, and where to go for bigger changes.

The live address is shown on GitHub in the repository under **Settings → Pages**.
For agents and developers: current state in [`HANDOFF.md`](HANDOFF.md), rules in [`AGENTS.md`](AGENTS.md) and
[`RULES.md`](RULES.md).

## How it works

```text
 CMS (app.pagescms.org)  ──Save──▶  GitHub repository  ──1–2 min──▶  website (GitHub Pages)
 forms for lab members              all content as files              rebuilt after every change
```

- **The repository** on GitHub holds everything: the content (texts, people, news, papers, pictures) and the code
  that turns it into the website.
- **The CMS** ([Pages CMS](https://pagescms.org), a free web app) shows that content as forms. It stores nothing
  itself: every **Save** writes the change directly into the repository on GitHub, as a recorded step (a
  "commit") with date and author. The forms are defined in `.pages.yml`; the layout and design are not editable there.
- **Publishing is automatic.** After every change, GitHub rebuilds the site and publishes it, in 1–2 minutes
  (the instructions for that are in `.github/workflows/deploy.yml`).
- **A safety check.** Every build checks that the content is complete (e.g. a current member needs a photo).
  If something is missing, nothing is published and the last good version stays online.
- **Nothing is lost.** GitHub keeps every earlier version of every file.

Good to know: the repository is **public**, so anyone can read its files, including news saved as drafts. Never
put confidential or unpublished information there. Photos and countries of people only with their consent.

## Where things are stored

| Content | Folder | One file per |
| --- | --- | --- |
| News | `src/content/news/` | news item |
| Team and alumni | `src/content/team/` | person (`status: current` or `alumni`) |
| Research projects | `src/content/research/` | project |
| Publications | `src/content/publications/` | paper |
| Collaborations | `src/content/collaborators/` | partner |
| Data & code | `src/content/data-code/` | paper with data or code |
| Funding | `src/content/funders/` | grant or prize |
| Page texts, contact details | `src/content/site/site.yaml` | (one file, grouped by page) |
| Pictures | `src/assets/` (`news/`, `team/`, `research/`, `home/`, `funders/`, `collaborators/`) | picture |
| Animations | `public/media/` | animation |

Texts are Markdown (`.md`) or YAML (`.yaml`) files: plain text that can also be read on GitHub. Pictures are
resized automatically for the web.

## Edit the website (editors)

Editors change content only; they need no GitHub account.

1. Ask a maintainer to invite you (they need your email address).
2. Open the link in the invitation email and sign in with **that same email address**.
3. Choose the project; the sections are in the menu on the left. Change a form and click **Save**.
4. Check the website 1–2 minutes later (reload the page).

Tips:

- **Draft** (News): saved but not shown on the website until you switch it off.
- **Someone leaves the lab**: open the person under *Team and alumni*, set *Status* to *Former member*, fill in
  *Time in the lab* and, if known, *Now*.
- **A change does not appear** after a few minutes: tell a maintainer; the build probably found something
  missing (see "When something goes wrong").
- Unsaved changes stay in your browser, so closing the tab does not lose them.

## Maintainers (full access)

Maintainers can do everything editors can, plus: invite and remove editors, change the forms, fix failed builds
and change the code. Keep their number small (2–3 people).

### Become a maintainer

1. Have a GitHub account ([github.com/signup](https://github.com/signup)).
2. An administrator of the repository adds you: on GitHub, repository → **Settings → Collaborators and teams →
   Add people** → your GitHub username → role **Write** (or **Admin** for full control, including settings,
   publishing and the domain). In a personal repository the menu is called **Collaborators**.
3. Sign in at [app.pagescms.org](https://app.pagescms.org) with **Sign in with GitHub**; the project is listed.

### Invite or remove an editor

In Pages CMS: open the project → **Collaborators** → **Invite collaborator** → email address. To remove
someone, use the same page. Editors' access is independent of GitHub, so it must be removed here when they leave.

### Set-up done once (already done; needed again only when moving the site)

- GitHub: **Settings → Pages → Source: GitHub Actions**.
- Pages CMS: sign in with GitHub and install its GitHub app for this repository only
  ("Only select repositories"). For a repository in an organization, an owner of the organization approves it.

### When something goes wrong

- **The site did not update**: on GitHub, open the **Actions** tab. A red ✗ marks a failed build: click it →
  *build* → the failed step. The message names the file and the problem, e.g.
  `team → yue-meng data does not match collection schema … Yue Meng: current members need a photo`. Fix it in the CMS and save; the site rebuilds by itself.
- **Undo a change**: on GitHub, open the file → **History** → pick the version before the change → copy its text
  back (in the CMS or with the pencil icon on GitHub). Whoever uses git can also revert the commit.
- **A picture is missing or too large**: the CMS accepts pictures up to 5 MB; smaller is better (under 1 MB for
  photos).

## Further development

| Goal | How |
| --- | --- |
| Change design or layout, add a page or section | With an AI coding agent (e.g. Claude Code, Codex) opened in this folder: it reads `AGENTS.md` and `RULES.md`. By hand: [`docs/redesign_guide.md`](docs/redesign_guide.md). |
| Add or remove a research project (with its place in the home page visuals) | [`docs/redesign_guide.md`](docs/redesign_guide.md), "Add a research project". |
| Add a new kind of content (e.g. open positions) | Three parts that must match: the fields in `src/content.config.ts`, a form in `.pages.yml`, and a page or component that shows it. |
| Use the lab's own domain (e.g. anderssonlab.com) | Repository **Settings → Pages → Custom domain**, plus the DNS records GitHub shows there, set by whoever manages the domain. No code change needed. |
| Move the repository to the lab's GitHub organization | Repository **Settings → Transfer ownership**. Then install the Pages CMS app for the organization and check that editors still have access (invite again if not). |
| Finer editor permissions (e.g. News only) | Pages CMS Pro (paid, per project) has roles; or self-host Pages CMS (open source). |
| Another CMS | The content is plain files, so another Git-based CMS (e.g. Sveltia CMS, Decap CMS) can be connected later. |

## Preview the site on your computer

For maintainers who change code. Once per computer, with [conda/mamba](https://github.com/conda-forge/miniforge):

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

Stop the preview with Ctrl+C. `npm run build` makes the finished site in `dist/`; it must finish without errors.
To publish code changes: commit them and `git push` to the `main` branch.
