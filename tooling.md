---
maturity: draft
---

# Tooling

Which tool is used at which step, what must be installed to reproduce this setup, and what is deliberately left out for now.

## Step → tool

| Phase / step | Tool | Kind |
|---|---|---|
| 1 Grill the idea, build the glossary | `/grill-with-docs` (`grilling` + `domain-modeling`) | user skill |
| 1 Research | `/research` | user skill |
| 2 Stress-test requirements | `/grill-me` | user skill |
| 3 ADRs | `domain-modeling` | user skill |
| 3 Answer a design question with throwaway code | `/prototype` | user skill |
| 4 Spec | `/to-spec` | user skill |
| 4 Tickets | `/to-tickets` | user skill |
| 4 Huge efforts (more than one session can hold) | `/wayfinder` | user skill |
| 5 Plan before coding | plan mode (Shift+Tab) | Claude Code |
| 5 Implement test-first | `/implement` → `tdd` → `code-review` | user skills |
| 5 Debug | `diagnosing-bugs` | user skill |
| 5 Before claiming done | `verification-before-completion` | user skill |
| 5 Long multi-part work | `unlazy` | user skill |
| 5 Isolation for parallel tickets | `using-git-worktrees` | user skill |
| 5 Feature retro | `/retro` | user skill |
| Any gate | `/gate <N>` | project skill (`.claude/skills/gate/`) |
| Any session handover | `/handoff` | user skill |

## Required installs

User-level skills in `~/.claude/skills/` that this process assumes:

- **Matt Pocock's skills** (the planning flow): `setup-matt-pocock-skills`, `grilling`, `grill-me`, `grill-with-docs`, `domain-modeling`, `to-spec`, `to-tickets`, `implement`, `tdd`, `code-review`, `diagnosing-bugs`, `prototype`, `retro`, `wayfinder`, `handoff`
- **From Superpowers** (quality discipline only): `verification-before-completion`, `using-git-worktrees`, `finishing-a-development-branch`
- **Other**: `unlazy`, `research`
- Tools: `git`, `node` (runs the project hook). `gh` is needed only if the tracker is GitHub Issues.

Once per new repo, run `/setup-matt-pocock-skills`. It records the tracker choice in `docs/agents/` and adds an "Agent skills" block to [[CLAUDE|[[AGENTS|AGENTS.md]].

## File conventions inherited from the skills

Following these keeps the process and the tools from pulling in different directions:

- [[GLOSSARY|GLOSSARY.md]] at the repo root; ADRs in `docs/adr/NNNN-slug.md`. Both are created lazily, when the first term or decision is resolved.
- Specs and tickets live in the issue tracker. With the local tracker that means `.scratch/<feature>/spec.md` and `.scratch/<feature>/issues/NN-slug.md`, **committed to git**: they are artifacts, not scratch.

## Hidden in this repo

`.claude/settings.json` sets these to `user-invocable-only` through `skillOverrides`. They are not offered to the agent automatically, but you can still type them:

| Skill | Why hidden |
|---|---|
| `using-superpowers`, `brainstorming`, `writing-plans`, `executing-plans`, `subagent-driven-development` | a second planning flow that competes with spec → tickets → implement |
| `test-driven-development` | duplicates `tdd`, which `/implement` calls |
| `requesting-code-review` | duplicates `code-review`, which `/implement` calls |
| `systematic-debugging` | duplicates `diagnosing-bugs` |

## Project configuration (`.claude/`)

- `settings.json`: permissions (`git push` asks; force push, `reset --hard`, `git clean` and `rm -rf` are denied), the approved-docs hook, and skill overrides
- `hooks/guard-approved-docs.mjs`: asks before Edit/Write touches a markdown file whose frontmatter is `status: approved` or `status: accepted`. It doesn't see edits made through shell commands.
- `skills/gate/`: the `/gate <N>` checker

## Not adopted yet

| Tool | Level | Adopt when |
|---|---|---|
| impeccable / design-taste-frontend | 3 | a UI exists and retros flag visual quality |
| Graphify **or** Gortex | 4 | agents repeatedly waste turns finding their way around the code |
| CodeSearch | 4 | conceptual search is the gap that remains after a graph tool |
| RTK, Headroom | 5 | you've measured tool-output or context overhead as a real cost |
| caveman | 5 | output verbosity is a measured cost (also available ad hoc) |
| Custom subagents | 6 | a review or role gap shows up that `/code-review` doesn't cover |
