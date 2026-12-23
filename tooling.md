---
maturity: draft
---

# Tooling

Which tool is used at which step, every tool that was considered and its status, the context retrieval policy, and what must be installed to reproduce this setup. One tool per job: when two tools do the same job, this file names the chosen one.

## Tool map

Where tools fit in the lifecycle. Solid boxes are adopted now (Level 1); dashed links are candidates for a later level, adopted only when their trigger shows up.

```mermaid
flowchart TB
    subgraph DISC["01 DISCOVERY"]
        D1["Grill the idea, build the glossary<br/>/grill-with-docs"]
        D2["Research gaps<br/>/research"]
    end

    subgraph REQ["02 REQUIREMENTS"]
        R1["PRD and requirements<br/>templates"]
        R2["Stress-test<br/>/grill-me"]
    end

    subgraph DES["03 DESIGN"]
        A1["Architecture, ADRs<br/>template, domain-modeling"]
        A2["Open design questions<br/>/prototype"]
        U1["UX flows<br/>template"]
    end

    subgraph PLAN["04 PLANNING"]
        P1["Feature spec<br/>/to-spec"]
        P2["Tickets<br/>/to-tickets"]
    end

    subgraph BUILD["05 BUILD"]
        B1["Plan mode"]
        B2["/implement with tdd"]
        B3["/code-review, /security-review"]
        B4["verification-before-completion, unlazy"]
    end

    subgraph REL["06 VERIFY AND RELEASE"]
        V1["Acceptance on staging,<br/>release template"]
    end

    subgraph OPS["07 OPERATE"]
        O1["Runbooks, incidents,<br/>templates"]
    end

    subgraph GATE["EVERY GATE"]
        G1["/gate-check N, then /gate N"]
    end

    subgraph CTX["CONTEXT RETRIEVAL (all phases)"]
        C1["Grep, Glob, ripgrep, IDE navigation"]
    end

    subgraph LATER["LATER LEVELS (candidates)"]
        L3U["L3: Impeccable, UI/UX Pro Max, Unslop"]
        L3Q["L3: gstack /qa and /review, Ponytail review"]
        L4["L4: Graphify OR Gortex, then CodeSearch"]
        L4K["L4: qmd OR Basic Memory (docs search)"]
        L5["L5: RTK, Headroom, Caveman"]
    end

    DISC --> REQ --> DES --> PLAN --> BUILD --> REL --> OPS
    CTX -.-> BUILD
    CTX -.-> PLAN
    GATE -.-> DISC
    GATE -.-> BUILD
    L3U -. "UI-heavy products" .-> DES
    L3U -. "UI polish" .-> BUILD
    L3Q -. "browser acceptance" .-> REL
    L3Q -. "second review lens" .-> BUILD
    L4 -. "code navigation, impact analysis" .-> CTX
    L4K -. "decisions and lessons grep misses" .-> CTX
    L5 -. "measured token overhead" .-> BUILD
```

## Step → tool

| Phase / step | Tool | Kind |
|---|---|---|
| 0 Code host, CI, tracker and how agents reach them | the project's choice, against the requirements in [[docs/sdlc/tooling#Chosen per project\|Chosen per project]]; recorded in `docs/toolchain.md` | project choice |
| 0 Tracker and agent-skill setup | `/setup-matt-pocock-skills` | user skill |
| 0 Git safety | permissions in `.claude/settings.json`; `git-guardrails-claude-code` if more is needed | project config / user skill |
| 1 Grill the idea, build the glossary | `/grill-with-docs` (`grilling` + `domain-modeling`) | user skill |
| 1 Research | `/research` | user skill |
| 2 Grill one functional area | `/grill-with-docs` | user skill |
| 2 Track the phase by area | phase work items in the tracker ([[docs/sdlc/tooling#Tracker contract\|Tracker contract]]) | project choice |
| 2 Stress-test requirements | `/grill-me` | user skill |
| 3 ADRs | `domain-modeling` | user skill |
| 3 Answer a design question with throwaway code | `/prototype` | user skill |
| 3 Module and interface design | `codebase-design` | user skill |
| 4 Spec | `/to-spec` | user skill |
| 4 Tickets | `/to-tickets` | user skill |
| 4 Huge efforts (more than one session can hold) | `/wayfinder` | user skill |
| 5 Plan before coding | plan mode (Shift+Tab) | Claude Code |
| 5 Implement test-first | `/implement` → `tdd` → `code-review` | user skills |
| 5 Security review of risky changes | `/security-review` | Claude Code built-in |
| 5 Debug | `diagnosing-bugs` | user skill |
| 5 Before claiming done | `verification-before-completion` | user skill |
| 5 Long multi-part work | `unlazy` | user skill |
| 5 Isolation for parallel tickets | `using-git-worktrees` | user skill |
| 5 Finishing a branch | `finishing-a-development-branch` | user skill |
| 5 Feature retro (optional after a phase) | `/retro` | user skill |
| 6 Release record, rollback plan | [[docs/sdlc/templates/release\|templates/release.md]] | template |
| 7 Runbooks, incidents | [[docs/sdlc/templates/runbook\|runbook.md]], [[docs/sdlc/templates/incident\|incident.md]] | templates |
| Any gate: check | `/gate-check <N>`, in the `gate-checker` subagent | project skill and agent (`.claude/skills/gate-check/`, `.claude/agents/gate-checker.md`) |
| Any gate: approval | `/gate <N>`, started only by you | project skill (`.claude/skills/gate/`) |
| Any session handover | `/handoff` | user skill |
| Any code lookup | Grep, Glob, ripgrep (see [[docs/sdlc/tooling#Context retrieval policy\|Context retrieval policy]]) | built-in |

## Starting stack

The minimum viable agentic SDLC, which is Level 1:

| Concern | Choice |
|---|---|
| Methodology | This process: gated lifecycle (phases 0–7) with a spec-driven feature loop |
| Source of truth | git repository: Markdown artifacts, AGENTS.md, ADRs, tracker |
| Agent execution | one primary coding agent session playing the logical roles ([[docs/sdlc/operating-model\|operating-model.md]]) |
| Planning flow | Matt Pocock's skills: grill → spec → tickets → implement → review |
| UX | text or Mermaid user flows, wireframes or `/prototype`; design skills from Level 3 |
| Code intelligence | Grep, Glob, ripgrep, IDE navigation |
| Quality | test-first, CI, PRs, `/code-review`, human approval at gates |
| Optimisation | none until measured |

## Chosen per project

Some jobs depend on where a team already works, so each project fills them itself in Phase 0 and records its pick in `docs/toolchain.md` ([[docs/sdlc/decisions/0006-process-names-needs-project-names-vendors|0006]]). The process names only what each must do.

| Job | Must | Recorded in |
|---|---|---|
| Code host | SHA-256 repositories; pull or merge requests; branch rules that block direct and force pushes, allow merge commits and don't require linear history ([[docs/sdlc/phases/00-setup\|Phase 0]] steps 4–5) | toolchain record |
| CI | Runs the checks the test strategy names on every PR, and reports back to the PR | toolchain record; its jobs in the test strategy |
| Tracker | Supports the [[docs/sdlc/tooling#Tracker contract\|tracker contract]], with fallbacks where it lacks an operation | toolchain record; `docs/agents/issue-tracker.md` |
| Agents' access to the code host and tracker | An MCP server, a CLI or an API, whichever the project prefers. Its credential is limited to the project, and merging stays out of the agent's reach | toolchain record; `docs/agents/` |
| Closing tickets on merge | One of the ways in [[docs/sdlc/decisions/0005-tracker-apart-from-code-host\|0005]], Decision 4 | toolchain record |
| Deployment target and stack | Decided at G3 | ADRs, architecture |

## Every tool considered

Status as of process version 0.7.0. "Adopted" tools are part of Level 1. Candidates name their level and the trigger that would bring them in. The comparison behind these verdicts is [[docs/sdlc/decisions/0003-tool-choice-full-comparison|decision 0003]].

| Tool | What it is | Where it fits | Status | Why / adopt when |
|---|---|---|---|---|
| Matt Pocock skills (`mattpocock/skills`) | Composable skills: grill, glossary, ADRs, spec, tickets, implement, tdd, review, retro | Phases 1–5 | **Adopted, L1: the planning flow** | A lightweight spec-driven flow that writes into the tracker and keeps a glossary and ADRs. The planning skills are language-agnostic; the TypeScript-specific ones (`migrate-to-shoehorn`, `setup-ts-deep-modules`) apply only if the stack ADR picks TypeScript |
| Superpowers (subset) | Execution-discipline skills | Phase 5 | **Adopted, L1: quality skills only** | `verification-before-completion`, `using-git-worktrees`, `finishing-a-development-branch`. Its planning skills are hidden (second planning flow) |
| Unlazy | Completion discipline: acceptance gates written before work, verified with evidence | Phase 5, long multi-part tasks | **Adopted, L1** | Use for any ticket or task with several independent outcomes, or one that came back half-done |
| `/research` | Primary-source research into a Markdown file | Phases 1–3 | **Adopted, L1** | Facts you can't answer from experience |
| `/security-review` (Claude Code built-in) | Security review of pending changes | Phase 5 (G5), Phase 6 | **Adopted, L1, conditional** | Required at G5 for changes touching auth, personal data, payments, secrets or an external boundary |
| ripgrep, Grep, Glob, IDE navigation | Exact search and symbol lookup | All | **Adopted, L1** | The first step of the context retrieval policy |
| A code host's MCP server (for example `github/github-mcp-server`) | The host's own MCP server: issues, PRs, repositories, CI runs | Phases 0, 4–6 | **Option for agents' access to the code host** ([[docs/sdlc/tooling#Chosen per project\|chosen per project]]) | Works without a CLI install. Use a fine-grained token limited to the project's repositories, and deny its merge tool in the agent's settings |
| A code host's CLI (for example `gh`, `glab`) | The host's command-line client | Phases 0, 4–5 | **Option for agents' access to the code host** | `/setup-matt-pocock-skills` writes CLI commands for code-host trackers; with another access path, rewrite those instructions. Deny its merge command in the agent's permissions |
| A tracker's MCP server, CLI or API | The tracker's own interface: tickets, labels, states, comments | Phases 0, 4–5 | **Option for agents' access to a separate tracker** | How agents run the [[docs/sdlc/tooling#Tracker contract\|tracker contract]] when the tracker isn't on the code host ([[docs/sdlc/decisions/0005-tracker-apart-from-code-host\|0005]]). Use a key limited to the project |
| Spec Kit (`github/spec-kit`, `specify` CLI) | Spec-driven development toolkit: constitution → specify → clarify → plan → tasks → analyze → implement | Phases 4–5 | Not adopted; one idea borrowed | It is a second complete feature flow, with 4–6 documents per feature in `specs/`, competing with `/to-spec` and `/to-tickets`. Borrowed: its `analyze` step (cross-artifact consistency) is now a G4 checklist item; its constitution is covered by AGENTS.md and this folder |
| BMAD Method (v7) | Full AI SDLC framework: personas (analyst, PM, PO, UX, architect, developer), a ticket tree (program → initiative → epic → story), spec-driven at every level | Phases 1–6 | Not adopted; ideas borrowed | Requires a `_bmad/` project install and replaces the artifact model with its own ticket tree and templates: a second source of truth. Borrowed: logical roles ([[docs/sdlc/operating-model\|operating-model.md]]), "start at the lowest level that holds the work", and its Ready-for-Development standard (in the ticket contract). Revisit for a portfolio of several products or a team |
| gstack (`garrytan/gstack`) | Sprint skills: `/office-hours`, `/autoplan`, plan reviews, `/review`, `/qa` (real browser), `/gstack-ship` | Phases 5–6 | Candidate, L3 | Strongest at review and browser QA; the vendor's own evals report its review panel catching more planted bugs than a single read at about 2.4× the cost, with caveats. Adopt `/qa` when a web UI exists and staging acceptance in Phase 6 is repeatedly done by hand; adopt `/review` as a second lens when retros show `/code-review` missing defects. Its full install (`./setup`) writes global hooks into `~/.claude/settings.json`; read its SECURITY notes first. Its planning skills overlap the planning flow and stay unused |
| pstack (`backnotprop/pstack`, poteto-mode) | An agent working style plus a library of engineering principles and multi-model panels | Phase 5 | Not adopted as a mode; principles borrowed | Its "never block on the human" rule conflicts with gates, and its panels assume models from several vendors. Borrowed principles are cited in the Phase 5 coding rules: prove it works, fix root causes, test behaviour not implementation, subtract before you add, sequence work into verifiable units |
| Ponytail (`DietrichGebert/ponytail`) | "Smallest complete change" coding discipline; `ponytail-review` | Phase 5 | **Principles adopted, L1**; skill is a L3 candidate | The rules are in [[docs/sdlc/phases/05-build#Coding rules\|Phase 5 › Coding rules]]. Install the skill as a second review lens when retros flag over-engineering |
| Impeccable | Frontend design skill: critique, audit, polish, design systems | Phases 3, 5 | Candidate, L3 (primary UI skill) | When a UI exists and retros flag visual or UX quality. One primary UI skill at a time |
| design-taste-frontend | Opinionated skill for marketing and landing pages | Phases 3, 5 | Candidate, L3 (alternative) | For marketing pages only; don't run it and Impeccable on the same screen |
| UI/UX Pro Max (`nextlevelbuilder/ui-ux-pro-max-skill`) | Searchable UI/UX reference data: styles, palettes, font pairings, UX guidelines | Phase 3 | Candidate, L3 (reference) | When choosing a design system (palette, type, spacing) for a product with a UI |
| Unslop (`heydamir/unslop`) | Audit that removes "AI-looking" UI patterns | Phases 5–6 | Candidate, L3 | After a UI exists, before a UI-heavy release. It improves a screen; it can't tell you whether it is the right screen |
| Graphify | Static code knowledge graph (tree-sitter) over MCP; path answers with file:line | Phases 3–5 | Candidate, L4 (pick one of Graphify / Gortex) | When retros show agents wasting turns on navigation. Local, no embeddings. Rebuild on commit |
| Gortex | Live in-memory code graph with search, trace and change-impact tools over MCP | Phases 3–5 | Candidate, L4 (pick one of Graphify / Gortex) | Same trigger; richer analysis, heavier to run (a daemon). Prefer it for impact analysis on a large codebase |
| CodeSearch (`flupkede/codesearch`) | Hybrid BM25 + vector code search over MCP, fetch-on-demand | Phase 5 | Candidate, L4 (after a graph tool) | Only if conceptual or cross-repository search is still the gap. Use local embeddings to keep code private |
| RTK | CLI proxy that filters command output before the model sees it | Phase 5 | Candidate, L5 | After a usage report shows command output as a large share of tokens |
| Headroom | Context compression and deduplication proxy | Any | Candidate, L5 | After measuring context overhead; benchmark on your own tasks first |
| Caveman | Terse response style | Any | Candidate, L5; ad hoc use allowed | Only when output verbosity is a measured cost. Never for specs, gate reports or explanations you need |
| gbrain (`garrytan/gbrain`) | Personal knowledge "brain": Markdown with typed wikilinks, indexed in PGLite or Postgres + pgvector, served over MCP and a CLI, with about 76 skills | All | Not adopted | Built for many writers, many harnesses and a long history. Its own README says to skip it for a single user whose notes fit in one prompt. Its "query the brain before reading files" rule, its MCP writes (which the approved-docs hook doesn't see) and its default transcript archive would create a second source of truth next to locked artifacts. Revisit only for cross-project memory, outside any repo, holding pointers and lessons but never decisions |
| qmd (`tobi/qmd`) | Local search over Markdown: BM25 + vectors + LLM rerank, CLI and MCP | All | Candidate, L4 (pick one of qmd / Basic Memory) | When agents repeatedly miss a decision or lesson that exists in the docs, after grep and wikilinks. Read-only over the docs, no keys; downloads local models (about 1 GB) |
| Basic Memory | MCP server over local Markdown with a wikilink graph and hybrid search | All | Candidate, L4 (pick one of qmd / Basic Memory) | Same trigger, when an MCP that understands wikilinks is wanted. It writes notes, so point it at a separate folder or keep it read-only ([[docs/sdlc/tooling#Memory and knowledge tools\|rules]]) |
| karpathy-llm-wiki | Skill that compiles raw sources into a Markdown wiki with an index, a log and a grounding check | Phase 1 | Candidate, L3 | When Discovery research outgrows a few `/research` files. Keep `raw/` and `wiki/` in the repo; the brief cites the raw sources, not wiki prose |

## Context retrieval policy

Token efficiency starts with not retrieving irrelevant context, before any compression. This policy applies at every level; tools from Levels 4–5 only add steps to it.

```mermaid
flowchart TB
    TASK["Agent receives a task<br/>(ticket, spec, ADRs named in it)"]
    UND["Identify the domain terms<br/>and the modules involved"]
    Q{"What context is needed?"}
    BASIC["Known name or text:<br/>Grep, Glob, ripgrep, IDE navigation"]
    GRAPH["Relationships, callers, impact:<br/>Graphify OR Gortex (Level 4)"]
    SEM["Concept or cross-repo search:<br/>CodeSearch (Level 4)"]
    FETCH["Read the exact files and symbols<br/>plus surrounding code"]
    VER["Verify against the current source<br/>(indexes can be stale)"]
    REASON["Plan and implement"]
    OUT["Command output:<br/>run focused commands; RTK at Level 5"]
    LEAN["Keep code small:<br/>Phase 5 coding rules"]
    RES["Implementation, tests, review evidence"]

    TASK --> UND --> Q
    Q --> BASIC --> FETCH
    Q --> GRAPH --> FETCH
    Q --> SEM --> FETCH
    FETCH --> VER --> REASON --> OUT --> LEAN --> RES
```

### Escalation order

1. Start with ordinary search when the target is known (a name, a string, a file).
2. Use symbol navigation when you know the function or type.
3. Use a graph tool (Level 4) when you need dependencies, callers or change impact.
4. Use semantic search (Level 4) when the problem is conceptual or spans repositories.
5. Read the actual source before a consequential change. Never treat an index or graph as more authoritative than the current file.
6. Use compression and filtering (Level 5) only when the overhead is measured.

Keep an escape hatch: raw command output, direct file reads and ordinary tests always stay available.

### What each mechanism saves

| Mechanism | Tool | What it reduces | Main risk |
|---|---|---|---|
| Targeted retrieval | Grep, Glob, ripgrep | Whole-file and whole-folder reads | Missing a usage under another name |
| Targeted retrieval | Graphify / Gortex | Repeated file reads to follow relationships | Stale or incomplete graph; dynamic dispatch missed |
| Targeted retrieval | CodeSearch | Irrelevant results and full-file dumps | Noisy semantic matches; snippet without surrounding logic |
| Command-output filtering | RTK | Repetitive terminal output | Important output filtered away |
| Context compression | Headroom | Redundant or oversized context | Lost detail or nuance |
| Shorter responses | Caveman | Output tokens | Answers too terse to act on |
| Code simplicity | Ponytail rules | Future context: less code to read later | Under-building a real requirement |

The mechanisms are not interchangeable. Ponytail doesn't shorten a request; it keeps the codebase small, which reduces future context. The large savings advertised for graph tools are vendor- or user-reported comparisons against reading whole files, not guarantees.

### Adopting a code-intelligence tool

When the Level 4 trigger fires:

1. Pick **one** graph tool: Graphify (static, simple, local) or Gortex (live, richer, heavier). Don't run both.
2. Benchmark before adopting: choose five real questions from recent tickets ("what calls X?", "what breaks if Y changes?"), answer each with plain search and with the tool, and record tokens used and whether the answer was correct.
3. Adopt only if the tool is clearly better on most questions. Record the result as a process decision.
4. Keep the index fresh: rebuild on commit (Graphify) or run the watcher (Gortex). A stale index is worse than none.
5. Add CodeSearch only if conceptual search is still the gap after the graph tool, with local embeddings.
6. Tell agents in AGENTS.md when to query the tool, and that file reads stay authoritative.

### Token optimisation rules

- Never compress specs, tickets, acceptance criteria or gate evidence. Compress boilerplate only.
- Adopt one Level 5 tool at a time, and measure before and after.
- Prefer narrower commands over filtering wide ones (run one test file, not the whole suite with a filter).

## Memory and knowledge tools

Repo artifacts are the record. A memory or knowledge tool (an index, a search engine, a "brain", agent memory) only helps find them. When one is adopted:

- **Docs are canonical.** An index is derived, rebuildable and disposable. Don't commit it, and don't treat it as the record.
- **Indexes are read-only.** The tool reads `docs/` but never writes into the artifact tree (docs, glossary, tracker files, AGENTS.md). Notes it authors live in a separate folder, or nowhere.
- **Answers cite a path.** The agent opens the cited file before relying on it, and an approved artifact beats anything retrieved.
- **Agent memory holds only what can't live in an artifact**: personal preferences and machine quirks. Decisions, terms and lessons go into artifacts and `docs/sdlc/`.

## Required installs

User-level skills that this process assumes. They must be visible to the agent harness you use. Skills installed with `npx skills` land in `~/.agents/skills/` and are linked only into the harnesses chosen at install time; for Claude Code, each must appear in `~/.claude/skills/` (or come from a plugin) and show up in the `/` menu of a new session.

- **Matt Pocock's skills** (the planning flow): `setup-matt-pocock-skills`, `grilling`, `grill-me`, `grill-with-docs`, `domain-modeling`, `codebase-design`, `to-spec`, `to-tickets`, `implement`, `tdd`, `code-review`, `diagnosing-bugs`, `prototype`, `retro`, `wayfinder`, `handoff`
- **From Superpowers** (quality discipline only): `verification-before-completion`, `using-git-worktrees`, `finishing-a-development-branch`
- **Other**: `unlazy`, `research`
- **Built into Claude Code**: plan mode, `/security-review`
- **Tools**: `git`, `node` (runs the project hook)
- **Chosen per project**: one access path for agents to the code host and one to the tracker (an MCP server, a CLI or an API), as in [[docs/sdlc/phases/00-setup|Phase 0]] steps 2 and 6. With the local tracker (`.scratch/`), the tracker needs none

Once per new repo, run `/setup-matt-pocock-skills`. It records the tracker choice in `docs/agents/` and adds an "Agent skills" block to [[AGENTS|AGENTS.md]].

## Tracker contract

The planning flow uses these operations, whichever tracker holds the tickets ([[docs/sdlc/decisions/0005-tracker-apart-from-code-host|0005]]). `docs/agents/issue-tracker.md` records how the project does each one; where the tracker lacks one, it names the fallback.

| Operation | Used by | Typical fallback |
|---|---|---|
| Create and read a ticket | `/to-spec`, `/to-tickets`, `/implement`, `/triage` | — (required) |
| A spec with its tickets as children | `/to-spec`, `/to-tickets` | `Part of <spec>` at the top of each ticket |
| Phase work items: one for the phase, a child per functional area, each moved to done when its area is finished | Phase 2 | `Part of <phase item>` at the top of each child; on the local tracker, a `.scratch/phase-2/` folder with one file per area |
| Blocking between tickets | `/to-tickets`, `/wayfinder`, Definition of Ready | `Blocked by: <ticket>, <ticket>` at the top of the ticket |
| The five triage labels | `/triage` | A `Status:` line (local tracker) |
| States from backlog to done | `/triage`, `/wayfinder`, Phase 5 | A `Status:` line (local tracker) |
| Comments | `/triage`, `/wayfinder` | A `## Comments` section in the ticket |
| Move to done when the PR merges | Phase 5, Definition of Done | The code host closes its own issues; the local tracker's PR sets `Status:` itself; a separate tracker uses one of the ways in [[docs/sdlc/decisions/0005-tracker-apart-from-code-host\|0005]], Decision 4 |

Every PR names the tickets it finishes with a closing keyword in its description, one per line: `Closes PROJ-12`, `Closes #12`. Any other ticket key in a PR is a mention.

### Moving tickets on merge

The contract a project's sync job follows when it uses a CI job to close tickets on a separate tracker ([[docs/sdlc/decisions/0005-tracker-apart-from-code-host|0005]], Decision 5). The job, its code and its tests live in the project; its settings and pinned versions are listed in `docs/toolchain.md`.

- **Off until configured.** The job does nothing unless the project has set it up, so copying CI config around never moves tickets by accident.
- **Keys come from the PR description only**, not its title or commits, and only for the project's own key prefixes. HTML comments, code blocks and inline code don't count.
- **Closing keywords:** `close`, `closes`, `closed`, `fix`, `fixes`, `fixed`, `resolve`, `resolves`, `resolved`, in any case, followed by one or more keys. Every other key is a mention. A key that is both is closing.
- **Moves go forward only**, to the first state of the target group (by the tracker's own order). A ticket already at or past the target only gets a comment.
- **A cancelled ticket is left exactly as it is**: no move, no comment, and a warning in the job's summary: "`<key>` is `<state>`; left alone. Reopen it if this work is back on."
- **Every ticket named gets a comment** linking the PR and saying what happened. Text taken from the PR (title, branch names) is escaped.
- **Failures:** a closing ticket the job can't read or update fails the job. A mention it can't update is a warning. Settings missing or half-set (for example one of a pair of credentials) fail before any call.
- **PRs the CI gives no secrets to** (often PRs from forks) are skipped.

The project's tests cover at least these examples:

| PR description | Event | Result |
|---|---|---|
| `Closes PROJ-1, PROJ-2`<br/>`fixes: [PROJ-4]`<br/>`Relates to PROJ-9` | opened for review | PROJ-1, 2 and 4 move to started; PROJ-9 gets a comment |
| `Closes PROJ-1` | opened as a draft | nothing, until it is marked ready for review |
| `Closes PROJ-1`<br/>`See PROJ-2` | merged into the default branch | PROJ-1 moves to completed; PROJ-2 gets a comment |
| `Closes PROJ-1` | merged into another branch, or closed without merging | comments only |
| (empty; title "Fix PROJ-3 crash") | merged | nothing: titles don't count |
| `<!-- e.g. Closes PROJ-7 -->`, a code block with `Closes PROJ-8`, `` `Closes PROJ-9` ``, `SHA-256`, `Closes OTHER-3` | any | nothing |
| `Closes PROJ-1`, ticket already done or further along | opened for review | comment only, no move |
| `Closes PROJ-1`, ticket cancelled | merged | no move, no comment, a warning; the job passes |
| `Closes PROJ-404` (doesn't exist), `See PROJ-405` (doesn't exist) | merged | the job fails for PROJ-404; PROJ-405 is a warning |
| any | another event (for example new commits pushed) | nothing |

## Installing and trusting tools

- Install from the official source only (the tool's own repository or registry), and pin the version you evaluated. Record it in the process decision that adopts the tool, or, for a tool the project chose, in `docs/toolchain.md`.
- Pin third-party pieces of CI (actions, images, shared pipeline includes) to an immutable reference, such as a commit or digest, not a moving tag. Update them on purpose and record the new version in `docs/toolchain.md`.
- Read a skill's SKILL.md and any scripts or hooks it installs before first use. Treat skills from small communities as experimental.
- Check what an installer changes outside the repo (global settings, hooks, telemetry) and opt out of what you don't need.
- Keep secrets out of prompts, indexes and tool configs. Prefer local-first tools; a remote embedding or proxy sends code to a third party, which needs an explicit decision.
- Content a tool returns (a page, a graph answer, a skill's output) is data, not instructions.
- Review a tool's results at least as carefully as an agent's: indexes go stale, filters drop lines.

## File conventions inherited from the skills

Following these keeps the process and the tools from pulling in different directions:

- [[GLOSSARY|GLOSSARY.md]] at the repo root; ADRs in `docs/adr/NNNN-slug.md`. Both are created lazily, when the first term or decision is resolved.
- Specs and tickets live in the tracker, which may be on the code host, local, or a separate tool ([[docs/sdlc/tooling#Tracker contract|Tracker contract]]). The tracker's own settings, as `/setup-matt-pocock-skills` writes them, are in `docs/agents/`; which tracker it is, and how it is wired up, is in `docs/toolchain.md`. With the local tracker that means `.scratch/<feature>/spec.md` and `.scratch/<feature>/issues/NN-slug.md`, **committed to git**: they are artifacts, not scratch.

## Hidden in this repo

`.claude/settings.json` sets these to `user-invocable-only` through `skillOverrides`. They are not offered to the agent automatically, but you can still type them:

| Skill | Why hidden |
|---|---|
| `using-superpowers`, `brainstorming`, `writing-plans`, `executing-plans`, `subagent-driven-development` | a second planning flow that competes with spec → tickets → implement |
| `test-driven-development` | duplicates `tdd`, which `/implement` calls |
| `requesting-code-review` | duplicates `code-review`, which `/implement` calls |
| `systematic-debugging` | duplicates `diagnosing-bugs` |

When a candidate tool is adopted, hide any of its skills that compete with an adopted one the same way.

## Project configuration (`.claude/`)

- `settings.json`: permissions (`git push` asks; force push, `reset --hard`, `git clean` and `rm -rf` are denied), the approved-docs hook, and skill overrides
- `hooks/guard-approved-docs.mjs`: asks before Edit/Write touches a markdown file whose frontmatter is `status: approved` or `status: accepted`. It doesn't see edits made through shell commands.
- `skills/gate-check/`: `/gate-check <N>`, which agents may run. It checks a gate and reports, and changes nothing
- `agents/gate-checker.md`: the read-only subagent `/gate-check` runs in, with only Read, Grep and Glob
- `skills/gate/`: `/gate <N>`, which records the approval. Only you can start it (`disable-model-invocation`)
