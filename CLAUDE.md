@AGENTS.md
@RULES.md
@HANDOFF.md
@docs/project_context.md
@docs/project_context.private.md

# Claude Code

The files imported above are the shared project instructions. Keep project rules in `AGENTS.md` and `RULES.md`,
not here, so all agents follow the same standard. Only Claude-specific notes belong in this file.
`docs/project_context.private.md` is local only and may be missing; that is expected.

- Preview: try to start the dev server yourself (`npm run dev`). If the sandbox refuses to open a local port,
  ask me to run it in the VS Code terminal and keep editing files; the preview reloads on its own.
- `git push` is blocked for you; I review and push.
- While my preview runs, do not run `npm run build` in this folder: the build rewrites `.astro/`, which the
  preview shares, and can break it until I restart it. Build a copy instead (copy `src`, `public`, the config
  files and `package.json` to a scratch folder, link `node_modules`, build there).
