---
date: 2026-12-12
status: proposed
---

# 0004: One source for the process, shared into each project with git subtree

Phase 0 used to copy `docs/sdlc/` into every new repository. Each copy then changed on its own, so a second project would create a second source of truth for the process, and an improvement made in one project would never reach the others. This record names a single source repository for the process and a way to move changes between it and each project. Each project decides when to take an update.

## Requirements

1. **One source.** The process lives in its own repository (here called `sdlc`), versioned by the `version:` field in its README and its CHANGELOG.
2. **Each project chooses when to update.** A project records which process version it runs and moves to a newer one on purpose. A gate must not change under a feature that is halfway through it.
3. **Each repository can be read on its own.** An agent, a cloud session, CI or a reviewer that clones only the product repository still finds the process there, and the `[[docs/sdlc/...]]` links still resolve.
4. **Improvements flow back.** A process lesson found while working on a product reaches the `sdlc` repository with a few commands. Copying it by hand doesn't count.

## Considered options

| Option | How it works | Verdict |
|---|---|---|
| Copy the seed (the old Phase 0) | Each project gets a separate copy | Fails 1 and 4: every project changes its copy on its own |
| A workspace folder holding the process next to every product repository | Projects read the process from a parent folder that isn't in their repository | Fails 2 and 3: every project always gets the newest process, and a clone elsewhere has none. Still fine as a local way to organise clones |
| git submodule | The project stores a pointer to one commit of `sdlc` | Meets 1, 2 and 4, but weak on 3: a plain clone leaves `docs/sdlc/` empty, and edits made inside the submodule are easily lost when git isn't on a branch there (detached HEAD) |
| **git subtree** (chosen) | The project holds ordinary files, and git records which `sdlc` commit they came from | Meets all four. The cost is a few unfamiliar commands, listed in Phase 0 and in the README |
| Claude Code plugin for the whole seed | Install the process like a skill pack | Fits `.claude/` (skills and hooks) but not documents that links and Obsidian expect at `docs/sdlc/` |

## Decision

1. `docs/sdlc/` comes into each project with `git subtree add --squash` from the `sdlc` repository. Updates arrive with `git subtree pull --squash`. Improvements go back with `git subtree push` to a branch of `sdlc`, then merge there.
2. A commit that changes `docs/sdlc/` changes nothing else. This keeps the push back to `sdlc` clean and keeps every process change paired with its CHANGELOG entry.
3. A project takes updates between features, never in the middle of a gate. Before pulling, read the CHANGELOG entries since the version the project runs.
4. A project never edits `docs/sdlc/` to fit its own product. Product-specific material lives outside the folder, as decided in [[docs/sdlc/decisions/0001-two-layer-docs|0001]]. An edit made in a project is either a process lesson for every project or it doesn't belong there.
5. The rest of the seed (`.claude/`, `.github/PULL_REQUEST_TEMPLATE.md`, `AGENTS.md`) is still copied, because these files must sit at the repository root. Their source copies live in the `sdlc` repository under `seed/`, without the leading dots (`seed/claude/`, `seed/github/`), so that Claude Code doesn't load a second `.claude/` from inside `docs/sdlc/`. In a project they appear at `docs/sdlc/seed/`. A CHANGELOG entry that changes one of these files says so, and projects copy it again after pulling. Packaging `.claude/` as a Claude Code plugin waits until hand copying causes real friction, recorded in a retro.

## Consequences

- [[docs/sdlc/phases/00-setup|Phase 0]] step 1 adds the process with `git subtree` instead of copying it. Its entry criteria, checklist and failure modes changed to match. The [[docs/sdlc/README#Improving the process|README › Improving the process]] section gains the update and push-back commands.
- **Until a second project starts, nothing moves.** The process stays in the first product's repository and no `sdlc` repository exists yet. When the second project starts:
  1. Create the `sdlc` repository from this folder's history: `git subtree split --prefix docs/sdlc -b sdlc-export`, then push that branch to the new repository as `main`. Add the `seed/` folder there, holding the rest of the seed.
  2. In the first product's repository, replace the folder with a subtree of the new repository (`git rm -r docs/sdlc`, commit, then `git subtree add --prefix docs/sdlc sdlc main --squash`), so that every project is set up the same way.
- If `git subtree push` fails (for example because a commit also touched product files), copy the changed files into a clone of `sdlc` and commit there. The next `subtree pull` reconciles the project.
- This record doesn't decide how a product's own repositories are laid out. Phase 0 assumes one repository per product, holding all its apps and its product docs. Splitting a product across repositories is a design decision, recorded in that product's ADR at G3.
- Revisit this decision if subtree commands cause friction in two retros, or if a second person starts contributing to the process.
