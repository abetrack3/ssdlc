# Process changelog

Versioning: while the version is `0.x`, every change bumps the minor or patch number. From `1.0.0`: **major** when a phase or gate changes, **minor** when a step or tool changes, **patch** for wording and clarifications.

## 0.7.0: 2026-12-13

The tracker can live apart from the code host, and merging a PR closes its tickets either way. Decision [[docs/sdlc/decisions/0005-tracker-apart-from-code-host|0005]] (proposed) compares moving tickets by hand, the tracker's own integration, a bridge service and a CI workflow, and chooses the workflow as the default. The first project tracks work in Plane, which the old Phase 0 had no place for.

- **[[docs/sdlc/phases/00-setup|Phase 0]]:** step 6 chooses between three kinds of tracker (on the code host, local, separate) by where the team tracks work, then wires up closing tickets on merge and checks it with a test PR. Step 2 installs the tracker's MCP server for a separate tracker. Step 1 copies the two new seed files (not the tests). The checklist, failure modes and outputs changed to match.
- **[[docs/sdlc/artifacts|artifacts.md]]:** the repository layout shows `tracker-sync.yml` and `.github/scripts/`.
- **[[docs/sdlc/tooling|tooling.md]]:** new "Tracker contract" section, the operations every tracker must support, with fallbacks. New rows for the tracker's MCP server and the `tracker-sync` workflow.
- **[[docs/sdlc/phases/05-build|Phase 5]]** step 7 and the Definition of Done in [[docs/sdlc/gates|gates.md]]: the PR says `Closes <ticket>`, and the ticket is done in the tracker once the PR merges.
- **Seed files added:** `seed/github/workflows/tracker-sync.yml` and `seed/github/scripts/tracker-sync.mjs`, with a Plane adapter. It reads `Closes` lines from the PR body only, moves tickets forward only, and leaves cancelled tickets alone with a warning in the check's summary. Its actions are pinned to commits. The workflow is off unless the `TRACKER_KIND` repository variable is set, so projects can copy it whatever their tracker. Tests: `node --test docs/sdlc/seed/github/scripts/`.
- **Seed file changed:** `seed/github/PULL_REQUEST_TEMPLATE.md` asks for `Closes <ticket>` in the Ticket section. Projects copy it, and the two new files, again after pulling.

## 0.6.1: 2026-12-12

- Decision [[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]] accepted again, with the 0.5.3 fix to the first project's switch. No step, gate or tool changes. This is the first change sent from a project with `git subtree push`.

## 0.6.0: 2026-12-12

The process has its own repository, created from the first project's history ([[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]] › Consequences, step 1). Projects now add it with `git subtree add` instead of copying it.

- **New `seed/` folder:** `seed/claude/` (`settings.json`, `hooks/guard-approved-docs.mjs`, `skills/gate/`), `seed/github/PULL_REQUEST_TEMPLATE.md` and `seed/AGENTS.md`. [[docs/sdlc/phases/00-setup|Phase 0]] step 1 copies them to the project root, restoring the leading dots. They match the files the first project already has, so it needs no copy.
- **The repository uses SHA-256 object IDs.** A project must use the same format to `subtree add`, `pull` or `push`. [[docs/sdlc/phases/00-setup|Phase 0]] step 1 now runs `git init --object-format=sha256 -b main`, and step 4 creates the remote as SHA-256.

## 0.5.3: 2026-12-12

The first project's switch to a subtree is fixed. Decision [[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]] is amended and back in review.

- **0004 › Consequences, step 2:** the first project strips `docs/sdlc/` from its unpushed history, then adds the subtree like any other project. The old method (`git rm -r docs/sdlc`, then `subtree add`) made the next `subtree push` send the project's whole earlier history, product files included. A rehearsal against local bare repositories caught it before anything was published.
- **[[docs/sdlc/phases/00-setup|Phase 0]]:** a new failure mode for removing and re-adding the folder.

## 0.5.2: 2026-12-12

Subtree now works with a protected `main`. Decision [[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]] is amended and accepted again.

- **0004:** new Decision 3. Every subtree add and pull lands through a PR merged with a merge commit, never squashed or rebased, in both the project and `sdlc`. Decision 2 now says why a docs/sdlc commit stays on its own: `subtree split` keeps only the folder's part of a mixed commit but carries its message. The old claim that the push fails on such a commit was wrong. The bootstrap steps protect `sdlc`'s `main` after the first push and run the first project's switch on a branch.
- **[[docs/sdlc/phases/00-setup|Phase 0]]:** step 5 requires merge commits to be allowed and linear history not to be required. The checklist and failure modes changed to match.
- **[[docs/sdlc/README#Sharing changes between projects|README › Sharing changes between projects]]:** pull and push go through branches and PRs, with the merge method stated.
- **Seed file changed:** `.claude/settings.json` asks before `git subtree push`, as it does before `git push`. Projects copy it again after pulling.

## 0.5.1: 2026-12-12

- Decision [[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]] accepted: the process has one source, shared into each project with `git subtree`. Its consequences for Phase 0 and the README shipped in 0.5.0; the `sdlc` repository is still created only when a second project starts. No step, gate or tool changes.

## 0.5.0: 2026-12-12

The process gets one source, shared into each project instead of copied. Decision [[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]] (proposed) compares copying, a parent workspace folder, a git submodule, a git subtree and a plugin, and chooses the subtree.

- **[[docs/sdlc/phases/00-setup|Phase 0]]:** step 1 adds `docs/sdlc/` with `git subtree add` from the `sdlc` repository and copies `.claude/`, `.github/` and `AGENTS.md` from its `seed/` folder. Step 4 now only creates the remote, since step 1 runs `git init`. The entry criteria add `git subtree` and a default of one repository per product. The checklist and failure modes changed to match.
- **[[docs/sdlc/README|README]]:** new section [[docs/sdlc/README#Sharing changes between projects|Sharing changes between projects]], covering how to push an improvement back, how to pull an update between features, and why a project never adapts this folder.
- Nothing moves until a second project starts. Then `sdlc` is created from this folder's history, and the first project switches to a subtree (0004 › Consequences).
- The README `version:` was still 0.4.1 after the 0.4.2 change. Corrected in this release.

## 0.4.2: 2026-12-12

- **Seed is now product-free.** `AGENTS.md` names no product and is copied unchanged; `README.md` holds the product name and is written fresh per project. [[docs/sdlc/phases/00-setup|Phase 0]] step 1 updated to match. Wording only.

## 0.4.1: 2026-12-12

- Decision [[docs/sdlc/decisions/0003-tool-choice-full-comparison|0003]] accepted: the Matt Pocock skills stay the only planning flow, re-argued against BMAD, Spec Kit, gstack and pstack. Its consequence of reinstalling the Pocock `tdd` before the first feature is done. No step, gate or tool changes.

## 0.4.0: 2026-12-12

The GitHub MCP server replaces `gh` as the default GitHub tool. `gh` stays only where a skill depends on it.

- **[[docs/sdlc/tooling|Tooling]]:** new rows for the GitHub MCP server (adopted at Level 1 when the remote is GitHub, with a fine-grained token and its merge tool denied) and `gh` (adopted only with GitHub Issues as the tracker). Required installs now split GitHub tools by remote and by tracker.
- **[[docs/sdlc/phases/00-setup|Phase 0]]:** step 2 installs the MCP server, and `gh` only for a GitHub Issues tracker. Step 5 sets branch protection in the web settings, with `gh api` as an option. Step 6 explains why GitHub Issues needs `gh`: the tracker instructions from `/setup-matt-pocock-skills` call `gh` commands. The checklist checks that the MCP server connects.

## 0.3.0: 2026-12-12

Memory and knowledge tools added to the tool list, after an audit of the installed skill packs found gbrain installed but absent from [[docs/sdlc/tooling|tooling.md]], which claims to list every tool considered.

- **Tooling, every tool considered:** gbrain (not adopted: built for many writers and a long history, and its "brain first" rule, MCP writes and transcript archive would create a second source of truth); qmd and Basic Memory (Level 4 candidates, pick one, for docs search when grep and wikilinks miss decisions or lessons); karpathy-llm-wiki (Level 3 candidate for heavy Discovery research). The tool map and the Level 4 box gain docs search.
- **Tooling, new section [[docs/sdlc/tooling#Memory and knowledge tools|Memory and knowledge tools]]:** docs are canonical, indexes are derived and read-only, answers cite a path, and agent memory holds only what can't live in an artifact.
- No step, gate or adopted tool changes.

## 0.2.0: 2026-12-06

Rewritten so that a fresh project holding only `docs/sdlc/` has complete instructions for every phase. Driven by a review of the full source conversation ("Agentic SDLC Planning", including its eight diagrams) and both research reports, which 0.1.0 had used only in part.

- **Diagrams integrated as Mermaid** into the docs that use them: lifecycle map, feature loop and adoption roadmap (README); document chain and ID chain (artifacts); operating model (operating-model); gate flow (gates); tool map and context retrieval policy (tooling); SDD stages (phase 4); spec discrepancy (phase 5); one step diagram per phase.
- **New docs:** [[docs/sdlc/artifacts|artifacts.md]] (document taxonomy incl. BRD/MRD/PRD/SRS, always-maintain vs create-when-justified, producers and consumers, IDs and traceability, repository layout); [[docs/sdlc/operating-model|operating-model.md]] (agent vs skill vs tool vs workflow, logical roles, RACI, handoffs, sessions, when to add subagents); [[docs/sdlc/phases/00-setup|Phase 0: Setup]] (seed copy, skill verification, branch protection, tracker, AGENTS.md contents, guardrail checks).
- **Phases 6 and 7 completed** (previously stubs), with G6 expanded and new templates: release, runbook, incident. New templates for UX flows and test strategy; architecture template gains C4, ER and STRIDE prompts; PRD template gains functional areas and failure-case criteria; retro template gains the four "is the process working?" questions.
- **Every phase doc** now has entry criteria, roles, a step diagram and common failure modes.
- **Gates:** gate-flow diagram, evidence table, Definition of Ready and Done, change-control table; G3 adds test strategy and interfaces; G4 adds the ticket contract and a cross-artifact consistency check; G5 adds a conditional `/security-review`.
- **Tooling:** status for every tool considered (20), the context retrieval policy (escalation order, what each mechanism saves, how to adopt a code-intelligence tool), tool trust rules, and skill visibility checks. Decision [[docs/sdlc/decisions/0003-tool-choice-full-comparison|0003]] (proposed) re-argues the planning-flow choice against the installed alternatives.
- **README:** principles from the source conversation, milestones M0–M4, working cadence, process success questions, the "two projects" rule, anti-patterns and drift signals; adoption levels with evidence-based triggers.
- **Decision rights:** rows for dependencies, migrations, CI and config changes, direct pushes, staging deploys, tool adoption.
- The "write down what you have done" principle now governs `maturity:` labels, not whether instructions exist. The `stub` maturity level is retired.
- Versioning rule clarified for `0.x`.
- **Checked against the installed skills' sources.** `/code-review` takes its Standards axis from files such as `CODING_STANDARDS.md`, so Phase 3 now writes that file from a new [[docs/sdlc/templates/coding-standards|coding-standards template]], with the Phase 5 coding rules included by reference, and G3 checks it. `/retro` only proposes environment changes and writes no file, so the Phase 5 retro step now has two parts: the retro file from the template, then `/retro`.

## 0.1.0: 2026-11-30

Initial draft, not yet used on a real feature.

- Seven phases (1–5 drafted, 6–7 stubs), six gates, decision rights, tool map
- The Matt Pocock skill flow adopted as the single planning flow ([[docs/sdlc/decisions/0002-one-planning-spine|0002]])
- Two-layer docs: process in `docs/sdlc/`, product artifacts elsewhere ([[docs/sdlc/decisions/0001-two-layer-docs|0001]])
- Approved-docs hook, git guardrails as permissions, `/gate` project skill
- Sources: the "Agentic SDLC Planning" lifecycle (phases, gates, adoption levels, feature task contract), mapped onto the Claude Code skills installed at the time
