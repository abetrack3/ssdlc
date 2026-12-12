---
date: 2026-12-12
status: accepted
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
2. A commit that changes `docs/sdlc/` changes nothing else. This keeps every process change paired with its CHANGELOG entry and keeps product commit messages out of `sdlc`. `git subtree split` doesn't refuse a commit that also touches product files. It keeps only the `docs/sdlc/` part of the commit, but carries its message into `sdlc`. If the product repository squash-merges its pull requests, a commit like this is folded into the squash commit on `main`. So run `git subtree push` from the branch before its pull request is merged, or give the process change a pull request of its own.
3. **Nothing in this flow writes to a protected `main` directly or needs a force push.** `git subtree push` creates a new `process/<short-name>` branch in `sdlc`. Every `subtree add` and `subtree pull` in a project runs on a branch and lands through a pull request. Those pull requests are merged with a **merge commit**, never squashed or rebased. `subtree add --squash` and `subtree pull --squash` create a merge commit, and one of its parents is a synthetic commit carrying `git-subtree-dir:` and `git-subtree-split:` lines. Subtree finds the last version pulled by searching for those lines:
   - A squash merge throws that commit away. The next `subtree pull` can't find its base and conflicts across the whole folder, and the next `subtree push` builds a history that shares nothing with `sdlc`.
   - A rebase merge drops the merge commit and replays the synthetic commit, whose files sit at the repository root instead of under `docs/sdlc/`.
   - "Require linear history" refuses the merge commit, so the pull request can't be merged at all.

   So branch protection on a project's `main` allows merge commits and doesn't require linear history. The same holds for `sdlc`: `process/*` branches merge there with a merge commit, so the commits on `sdlc`'s `main` are the ones the project pushed, and the next split from that project doesn't send them again.
4. A project takes updates between features, never in the middle of a gate. Before pulling, read the CHANGELOG entries since the version the project runs.
5. A project never edits `docs/sdlc/` to fit its own product. Product-specific material lives outside the folder, as decided in [[docs/sdlc/decisions/0001-two-layer-docs|0001]]. An edit made in a project is either a process lesson for every project or it doesn't belong there.
6. The rest of the seed (`.claude/`, `.github/PULL_REQUEST_TEMPLATE.md`, `AGENTS.md`) is still copied, because these files must sit at the repository root. Their source copies live in the `sdlc` repository under `seed/`, without the leading dots (`seed/claude/`, `seed/github/`), so that Claude Code doesn't load a second `.claude/` from inside `docs/sdlc/`. In a project they appear at `docs/sdlc/seed/`. A CHANGELOG entry that changes one of these files says so, and projects copy it again after pulling. Packaging `.claude/` as a Claude Code plugin waits until hand copying causes real friction, recorded in a retro.

## Consequences

- [[docs/sdlc/phases/00-setup|Phase 0]] step 1 adds the process with `git subtree` instead of copying it. Its entry criteria, checklist and failure modes changed to match. The [[docs/sdlc/README#Improving the process|README › Improving the process]] section gains the update and push-back commands.
- [[docs/sdlc/phases/00-setup|Phase 0]] step 5 says which merge methods branch protection must allow (Decision 3). Its failure modes gain a squash-merged subtree pull request. The `.claude/settings.json` seed asks before `git subtree push`, as it already does before `git push`.
- **Until a second project starts, nothing moves.** The process stays in the first product's repository and no `sdlc` repository exists yet. When the second project starts:
  1. Create the `sdlc` repository from this folder's history: `git subtree split --prefix docs/sdlc -b sdlc-export`, then push that branch to the new repository as `main`. Add the `seed/` folder there, holding the rest of the seed. Only then turn on branch protection for `sdlc`'s `main`, with the same rules as a project's `main`.
  2. Make the first product's repository look as if it never held the folder, then add the folder the way every other project does. Before the repository's first push, rewrite its history to drop `docs/sdlc/`: `git filter-branch --index-filter 'git rm -r -q --cached --ignore-unmatch docs/sdlc' --prune-empty -- main`. The process's history is already in `sdlc` after step 1. Then, on a branch, run `git subtree add --prefix docs/sdlc sdlc main --squash` and merge that pull request with a merge commit.

     Don't `git rm -r docs/sdlc` and then add the subtree back. `git subtree split` keeps the commit that removed the folder as an unsplit parent, because its parent still had the folder. The next `subtree push` then sends the project's whole earlier history to `sdlc`, product files included. A rehearsal against local bare repositories showed this. Rewriting history is safe only before the repository is pushed anywhere. If it has already been pushed, stop and plan again before going further.
- If `git subtree push` can't produce a branch that shares history with `sdlc` (for example after a subtree pull request was squash-merged by mistake), copy the changed files into a clone of `sdlc`, commit on a `process/<short-name>` branch there and open a pull request. The next `subtree pull` reconciles the project.
- This record doesn't decide how a product's own repositories are laid out. Phase 0 assumes one repository per product, holding all its apps and its product docs. Splitting a product across repositories is a design decision, recorded in that product's ADR at G3.
- Revisit this decision if subtree commands cause friction in two retros, or if a second person starts contributing to the process.
