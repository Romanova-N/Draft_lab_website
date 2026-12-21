# Agent instructions

These instructions apply to every coding agent working in this repository
(Claude Code, Codex, Cursor, Copilot, ...) and to human collaborators.
Detailed standards are in `RULES.md`, which is the source of truth.

This is the public website of the lab. It is built with Astro, its code lives in the lab's GitHub organization,
and GitHub Pages publishes it. Lab members change the **content** (people, news, publications, ...) through a
GitHub-based CMS, with no coding. **Design and structure** are changed in code, usually by asking an AI agent:
the steps for that are in `docs/redesign_guide.md` (to be written once the first version is live).

## At the start of every session

1. Read `HANDOFF.md` for the current state and the next step.
   It is a handoff note, not proof: verify its claims against the code and the running site.
2. Read `RULES.md` before editing code, styles, content or configuration.
3. Read `docs/project_context.md` (and `docs/project_context.private.md` if present) for what the lab is
   and who the site is for.
4. Run `git status --short` and preserve any existing uncommitted work.

## Hard limits

IMPORTANT:
- The repository is public. Never commit credentials, tokens, private contact details, unpublished results,
  or anything from `*.private.*` files.
- Never read, print, copy or search for credentials: `.env`, `~/.ssh`, `~/.config`, tokens, API keys
- Do not run `git push`, do not change GitHub, DNS or domain settings, do not upload anything anywhere
- Never invent content: no made-up people, bios, roles, publications, citations, numbers, quotes, funders or news.
  When real content is missing, use a placeholder that is visibly marked as one (`[PLACEHOLDER: ...]`)
  and list it in `HANDOFF.md`.
- Ask before deleting files, removing content, or making large changes across many files

## Working agreement

- For tasks with several steps, first propose a short plan and wait for approval
- Make the smallest complete change; one task at a time
- If a request is ambiguous or conflicts with `RULES.md`, ask instead of guessing
- If the request is a question ("why", "what is", "explain"), answer it and propose any change;
  make the change only after I agree
- Design choices are mine: when there is a real choice (layout, colour, font, wording), show 2–3 options
  side by side in the preview, with a recommendation, rather than picking silently
- If you notice a problem outside the current task, mention it; don't fix it unasked

## Before finishing a task

1. `npm run build` finishes without errors or warnings.
2. Check the changed pages in the preview at phone width (375 px) and desktop width (1280 px and wider),
   including the sticky header and the mobile menu.
3. Review the diff for secrets, private details and placeholder text that should not go live.
4. Report briefly:
   - what changed, and what you checked, with the outcome
   - what could **not** be checked (e.g. the live domain, the CMS login)
   - anything I must decide or provide (texts, photos, logos)
5. Update `HANDOFF.md` if the state, a decision or the next step changed, and add a dated entry to `docs/notes.md`.
