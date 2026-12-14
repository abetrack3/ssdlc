---
date: 2026-12-14
status: proposed
---

# 0006: The process names what a project needs; the project names the vendor

`docs/sdlc/` reaches every project as a subtree ([[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]]), so anything written in it is true for every project or wrong for some. Over a few versions it picked up vendor assumptions. A GitHub server was "adopted" for code-host access. Phase 0 gave a CLI priority over other ways to reach the tracker. The seed put the PR template where only one code host reads it. A draft of [[docs/sdlc/decisions/0005-tracker-apart-from-code-host|0005]] shipped a sync job for one CI system and one tracker, and named one project's tracker, version and ticket keys. Project facts are already ruled out ([[docs/sdlc/decisions/0001-two-layer-docs|0001]]; 0004, Decision 5), but nothing said where the line falls for vendors, or where a project's own platform facts should go instead.

## Requirements

1. **Every sentence in the process holds in every project.** A project on another code host, CI or tracker can follow it without editing it.
2. **The process stays executable.** It still names the tools it is built on; a process that only says "use some tracker" is a textbook, not a set of instructions.
3. **Project platform facts have one home**, in a consistent format, so agents and people find them in the same place in every project.
4. **No speculative abstraction.** Nothing is made swappable before a second option is actually in use.

## Considered options

| Option | Verdict |
|---|---|
| Keep vendor details in the process and add others as projects need them | Fails 1: every project inherits the first project's choices, and the docs grow a branch per vendor |
| Remove every vendor name from the process | Fails 2 and 4: the process is built on git, Claude Code and Matt Pocock's skills, and hiding that helps no one |
| **Three tiers, a test for each sentence, and a toolchain record in each project** (chosen) | Meets all four |
| Split `docs/product/` into business (`docs/product/`) and technical (`docs/project/`) folders | Not needed: `docs/product/` already holds only business artifacts, and the product's technical artifacts already have paths the skills and gates depend on (`docs/architecture.md`, `docs/adr/`, `docs/quality/`, `CODING_STANDARDS.md`). What was missing is one record of the project's platforms. "product" and "project" also differ by two letters, which invites mix-ups |

## Decision

1. **Three tiers.** Everything the process refers to is one of these:

   | Tier | What | Where it lives |
   |---|---|---|
   | Process choices | Used by every project; changing one is a process decision | Named in `docs/sdlc/`. Today: git and git subtree, Markdown artifacts in the repository, Claude Code and its `.claude/` config, Matt Pocock's skills ([[docs/sdlc/decisions/0002-one-planning-spine\|0002]], [[docs/sdlc/decisions/0003-tool-choice-full-comparison\|0003]], [[docs/sdlc/decisions/0004-one-process-source-many-projects\|0004]]) |
   | Project choices | Each project picks: code host, CI, tracker, how agents reach each, deployment target, stack | `docs/sdlc/` states the requirements and how to choose. The project records its pick: the stack and deployment in its ADRs and architecture, the rest in its toolchain record |
   | Project facts | One project's values: hosts, URLs, IDs, ticket keys, editions, versions, setting names | Never in `docs/sdlc/`. In the toolchain record, `docs/agents/`, or the code that uses them |

2. **The test.** Before a sentence goes into `docs/sdlc/`, ask: would it still be true if the next project used a different code host, CI and tracker? If not, it is a project choice or fact. Move it to the project, or rewrite it as a requirement.

3. **Vendors appear only as examples of a category**, never as something a step depends on, and never with facts that go stale (plans, editions, versions, limits). Example ticket keys are neutral: `PROJ-12`, `#12`.

4. **Each project keeps a toolchain record**, `docs/toolchain.md`, from [[docs/sdlc/templates/toolchain|templates/toolchain.md]]. Phase 0 writes it, and it is updated whenever a platform, access path or integration changes. It holds the code host, CI and tracker, how agents reach each, how merges close tickets and why, the names of settings and secrets and where they are set, pinned versions, and how the code host's branch rules were set. The line between it and the architecture: what would change if the product were rewritten in another stack belongs in the architecture; the rest belongs in the toolchain record.

5. **The code host must meet the process's requirements**, checked in Phase 0 before it is chosen: SHA-256 repositories, pull or merge requests, and branch rules that block direct and force pushes while allowing merge commits without requiring linear history (0004, Decision 3).

6. **Agents reach each system by the path the project picks**: an MCP server, a CLI or an API. Whatever the path, its credential is limited to the project, and merging stays out of the agent's reach. If a skill writes instructions for a different path (for example a setup skill that writes CLI commands), the project rewrites them for its own path.

7. **The seed holds only files that work on any code host**, plus the Claude Code config, which is a process choice. The PR template moves to `seed/pull-request-template.md`, and Phase 0 copies it to wherever the project's code host reads PR templates. This replaces the `seed/github/` detail in 0004, Decision 6, which stays as written because 0004 is accepted.

8. **"PR" means a pull request or a merge request**, whatever the code host calls it.

## Consequences

- **Docs changed:** [[docs/sdlc/phases/00-setup|Phase 0]] gains the code-host requirements and the toolchain record; steps 2, 5 and 6 drop vendor how-tos and the CLI priority. [[docs/sdlc/tooling|tooling.md]] lists the jobs each project fills itself and keeps vendor tools only as vetted options. [[docs/sdlc/operating-model|operating-model.md]], [[docs/sdlc/artifacts|artifacts.md]], the [[docs/sdlc/README|README]] and [[docs/sdlc/phases/05-build|Phase 5]] lose their vendor wording.
- **New template:** [[docs/sdlc/templates/toolchain|templates/toolchain.md]].
- **Projects copy the PR template again** after pulling this version, to their code host's location.
- **Accepted lock-in, named:** the process depends on Claude Code more deeply than on any code host (the `.claude/` seed, the approved-docs hook, `skillOverrides`, plan mode, `/security-review`). `AGENTS.md` already works across agent tools. Making the harness swappable waits until a second harness is actually used, recorded in a retro.
- **Review:** a sentence that fails the test is a process defect. Fix it the way any process lesson is fixed ([[docs/sdlc/README#Improving the process|README › Improving the process]]).
