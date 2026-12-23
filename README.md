---
version: 0.11.1
maturity: draft
---

# The process

How software gets built here, by one developer working with AI agents. You are the product owner, the architect of record and the final approver; agents do most of the analysis, drafting, implementation and checking. This folder is **project-agnostic**. It has one source repository and reaches each project as a git subtree, so every project runs a known version and improvements flow back ([[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]]). To start a new product, follow [[docs/sdlc/phases/00-setup|Phase 0: Setup]]. The product's own material lives outside this folder, mapped in the project's [[docs/README|docs/README.md]].

Everything a new project needs to run the lifecycle is in this folder. If an instruction is missing here, that is a process defect: record it and fix the doc (see [[docs/sdlc/README#Improving the process|Improving the process]]).

The folder names the tools the process is built on (git, Claude Code, Matt Pocock's skills) but not the platforms a project picks for itself: its code host, CI and tracker. For those it states what they must do, and each project records its picks in `docs/toolchain.md` ([[docs/sdlc/decisions/0006-process-names-needs-project-names-vendors|0006]]).

The words the process uses, such as code host, tracker, ticket, gate and PR, each have one meaning, given in the [[docs/sdlc/glossary|process glossary]]. The product's own words go in the project's `GLOSSARY.md`.

## Principles

1. **Approved artifacts are the source of truth.** What is written and approved counts, not what was said in a chat. An agent should be able to open the repo cold and learn what is being built, why, how it is structured, what has been decided, what is in progress, and what "done" means for the current task.
2. **Documentation before implementation.** Agents implement approved requirements, never vague instructions.
3. **Agents never invent requirements.** When something is ambiguous, they record the ambiguity and ask, instead of silently making a business decision.
4. **No autonomous architectural change.** Agents may propose a change to architecture, security or data; you approve it.
5. **Small, independently testable increments.** Thin end-to-end slices, never a whole module at once.
6. **Every change carries its evidence.** A feature isn't done because it worked in a demo. It is done when tests and checks prove its acceptance criteria.
7. **Human approval at gates, proportional to risk.** Every phase ends at a gate you approve. Formatting needs no gate; scope, business rules, security boundaries, high-impact data operations and production releases always do.
8. **Order of investment.** Process first, then artifacts, then agents, then specialist skills, then optimisation. A tool is adopted only when a measured problem asks for it (see [[docs/sdlc/README#Adoption levels|Adoption levels]]).
9. **Write down what you have done.** Instructions here are complete from the start, but each doc's `maturity:` says honestly how far it has been tried. Lessons from retros are promoted into these docs.

## Lifecycle

| #   | Phase                                                    | Question it answers                     | Main outputs                                   | Gate            |
| --- | -------------------------------------------------------- | --------------------------------------- | ---------------------------------------------- | --------------- |
| 0   | [[docs/sdlc/phases/00-setup\|Setup]]                     | Is the factory ready to run?            | repo, tracker, guardrails, agent config        | setup checklist |
| 1   | [[docs/sdlc/phases/01-discovery\|Discovery]]             | Is this worth building, and for whom?   | brief, glossary, retro                         | G1 Business     |
| 2   | [[docs/sdlc/phases/02-requirements\|Requirements]]       | What must it do, and how well?          | PRD, requirements (lightweight SRS), retro     | G2 Requirements |
| 3   | [[docs/sdlc/phases/03-design\|Design]]                   | How will it be structured and used?     | architecture, ADRs, UX flows, test strategy, retro | G3 Design   |
| 4   | [[docs/sdlc/phases/04-planning\|Planning]]               | What exactly is the next slice?         | feature spec, tickets                          | G4 Task         |
| 5   | [[docs/sdlc/phases/05-build\|Build]]                     | Does the slice work and match its spec? | code, tests, PR, retro                         | G5 Quality      |
| 6   | [[docs/sdlc/phases/06-verify-release\|Verify & release]] | Is it safe to put in front of users?    | release record, rollback plan, deployed build  | G6 Release      |
| 7   | [[docs/sdlc/phases/07-operate\|Operate & learn]]         | What is reality telling us?             | metrics, incidents, runbooks, change requests  | back to 1, 2 or 4 |

Phase 0 runs once per repository. Phases 1–3 run once per product, and again for a major change of direction. Phases 4–5 are the **feature loop**, repeated for every capability. Phase 6 runs per release, which may bundle several features. Phase 7 runs continuously once real users exist.

The flow isn't strictly one-way. Design exposes missing requirements, build exposes design issues, operations change priorities. Going back is normal; going back **silently** is the failure, for example code that quietly drifts from an approved spec. Every return goes through change control ([[docs/sdlc/gates#Change control|gates.md › Change control]]).

## Lifecycle map

The master map: phases, the work inside each, the artifacts each produces, and the feedback paths between them.

```mermaid
flowchart TB
    START(["Product or business idea"])

    subgraph P0["00 SETUP (once per repo)"]
        direction TB
        S1["Repo, code host, tracker, branch rules"] --> S2["Agent config, hooks, skills verified"]
    end

    subgraph P1["01 DISCOVERY"]
        direction TB
        D1["Problem and users"] --> D2["How they cope today"] --> D3["Success metrics"] --> D4["Scope, constraints, risks"]
        DA["Brief, glossary"]
        D4 --> DA
    end

    subgraph P2["02 REQUIREMENTS"]
        direction TB
        R1["Capabilities and priorities"] --> R2["Stories and acceptance criteria"] --> R3["Business rules"] --> R4["NFRs with targets"]
        RA["PRD, requirements"]
        R4 --> RA
    end

    subgraph P3["03 DESIGN"]
        direction TB
        A1["Stack and architecture"] --> A2["Data model and interfaces"] --> A3["Threat list"]
        U1["User flows"] --> U2["Wireframes or prototypes"]
        T1["Test strategy"]
        AA["Architecture, ADRs, UX flows, test strategy"]
        A3 --> AA
        U2 --> AA
        T1 --> AA
    end

    subgraph P45["04 PLANNING + 05 BUILD (per feature)"]
        direction TB
        I1["Feature spec"] --> I2["Vertical-slice tickets"] --> I3["Plan, test-first code"] --> I4["Review, PR, merge"]
        IA["Spec, tickets, code, tests, PRs, retro"]
        I4 --> IA
    end

    subgraph P6["06 VERIFY AND RELEASE"]
        direction TB
        Q1["Release candidate"] --> Q2["Acceptance on staging"] --> Q3["Regression and NFR checks"] --> Q4["Deploy, smoke test"]
        QA["Release record, rollback plan"]
        Q4 --> QA
    end

    subgraph P7["07 OPERATE AND LEARN"]
        direction TB
        O1["Health and product signals"] --> O2["Feedback and incidents"] --> O3["Change requests"]
        OA["Runbooks, incident reports, metrics"]
        O3 --> OA
    end

    START --> P0 --> P1 --> P2 --> P3 --> P45 --> P6 --> P7
    P7 -. "Change of direction" .-> P1
    P7 -. "New or changed capability" .-> P2
    P7 -. "Defect or small improvement" .-> P45
    P45 -. "Build reveals a design issue" .-> P3
    P3 -. "Design exposes a missing requirement" .-> P2
```

## The feature loop

The loop you will run most often. One capability becomes a spec, the spec becomes tickets, and each ticket goes through branch → plan → test-first code → review → PR → merge. Releases happen in Phase 6, either per feature or for several features at once.

```mermaid
flowchart TB
    CAP["Next approved capability<br/>(highest Must in the PRD)"]
    SPEC["/to-spec: feature spec<br/>cites CAP, BR, NFR, ADR IDs"]
    G4{"G4: spec and tickets approved?"}
    TICK["/to-tickets: vertical-slice tickets<br/>with acceptance criteria"]
    BR["Branch or worktree per ticket"]
    CTX["Load context: ticket, spec, ADRs,<br/>relevant code (retrieval policy)"]
    PLAN["Plan mode: files, risks, steps<br/>you approve the plan"]
    IMP["/implement: test-first at agreed seams"]
    CHK["Run tests, typecheck, lint"]
    REV["/code-review: Standards + Spec"]
    DISC{"Spec wrong or incomplete?"}
    PR["Open PR with evidence; CI green"]
    G5{"G5: you approve the PR?"}
    MERGE["Merge to main"]
    MORE{"More tickets in this feature?"}
    RETRO["/retro: promote process lessons"]
    REL["Phase 6: release when ready"]
    FIX["Fix code or tests"]
    SCH["Record discrepancy; you decide;<br/>spec updated first"]

    CAP --> SPEC --> TICK --> G4
    G4 -->|"Revise"| SPEC
    G4 -->|"Approved"| BR --> CTX --> PLAN --> IMP --> CHK --> REV --> DISC
    DISC -->|"Yes"| SCH --> SPEC
    DISC -->|"No"| PR --> G5
    CHK -.->|"Failing"| FIX
    FIX --> IMP
    G5 -->|"Changes requested"| FIX
    G5 -->|"Approved"| MERGE --> MORE
    MORE -->|"Yes"| BR
    MORE -->|"No"| RETRO --> REL
```

A worked example, generic on purpose: you want a "catalogue management" capability. (1) Discovery and requirements already list it as `CAP-03` with acceptance criteria and its business rules. (2) Design already has the data model and the ADRs it needs. (3) In Phase 4 you discuss it, `/to-spec` writes the spec and `/to-tickets` cuts it into four slices; you approve at G4. (4) For each ticket the agent branches, plans, implements test-first, reviews and opens a PR; you approve each at G5 and merge. (5) After the last ticket you run `/retro`. (6) Phase 6 deploys to staging, you accept it there, and it goes to production behind G6. Throughout, agents do most of the work, and you keep the decisions that change product direction, architecture or data.

## Milestones

For a new product, the phases group into five milestones. Each closes on gates, not on dates.

| Milestone | Focus | Exit condition |
|---|---|---|
| M0 Discovery | Phase 0 and Phase 1 | Setup checklist done, G1 approved |
| M1 Specification | Phase 2 | G2 approved: PRD and requirements |
| M2 Foundation | Phase 3, then the walking skeleton | G3 approved, and the walking-skeleton ticket merged with CI green |
| M3 MVP | Phases 4–5 for every Must capability | Every Must capability merged through G5 |
| M4 Launch readiness | Phase 6 for the first release | G6 approved, first production release live, Phase 7 signals in place |

## Adoption levels

Tools are added in levels. Move up only when the trigger shows up in practice, with evidence from a retro. **Current: Level 1.**

```mermaid
flowchart TB
    L1["LEVEL 1 CORE DISCIPLINE<br/>git, tracker, PRs, CI, AGENTS.md,<br/>brief, PRD, lightweight SRS, ADRs, tests, gates"]
    L2["LEVEL 2 STRUCTURED AGENT WORKFLOW<br/>stricter gate automation, more hooks,<br/>traceability checks"]
    L3["LEVEL 3 SPECIALIST SKILLS<br/>UI/UX skills, language skills,<br/>browser QA, deeper review"]
    L4["LEVEL 4 CODE INTELLIGENCE<br/>Graphify OR Gortex,<br/>then CodeSearch if still needed;<br/>qmd OR Basic Memory for docs"]
    L5["LEVEL 5 TOKEN OPTIMISATION<br/>RTK, Headroom, terse output<br/>after measuring overhead"]
    L6["LEVEL 6 AUTOMATION<br/>specialist subagents, automated review,<br/>controlled deploys"]
    L1 --> L2 --> L3 --> L4 --> L5 --> L6
```

| Level | Adds | Move up when (evidence needed) |
|---|---|---|
| 1 Core discipline | git, tracker, artifacts, gates, tests, CI, PRs, the policies in [[docs/sdlc/tooling\|tooling.md]] | You have finished and reviewed one feature end to end through G5 |
| 2 Structured agent workflow | gate checks scripted or hooked, more hooks, stricter traceability | Two retros show gate checks or artifact quality varying between features |
| 3 Specialist skills | UI/UX skills, language skills, browser QA, second review lens | The same quality gap appears in two or more retros (for example UI polish, missed browser bugs) |
| 4 Code intelligence | one of Graphify / Gortex, then CodeSearch if needed | Retros show agents repeatedly spending turns finding their way around the code |
| 5 Token optimisation | RTK, Headroom, terse output | You measured context or tool-output overhead as a real cost (for example a usage report) |
| 6 Automation | specialist subagents, automated review, controlled deploys | Coordination or repetitive human effort is the bottleneck in retros |

Triggers are evidence, not feelings. Examples: "two of the last three retros list UI rework as friction" (→ Level 3); "a usage report shows more than a third of tokens spent on command output" (→ Level 5). Record each move as a process decision in `decisions/`.

## Working cadence

**Per ticket (daily):**

1. Pick one approved ticket whose blockers are done, and read its acceptance criteria.
2. Prepare context: the ticket, its spec, the relevant ADRs, and only the code it touches.
3. Plan before implementing: the agent lists files, dependencies, risks and steps, and you approve.
4. Implement and verify: small increments, tests run on every step.
5. Review and merge: read the diff, the test evidence and the acceptance-criteria coverage, then merge only after G5.

**Per gate:** one session runs the gate loop ([[docs/sdlc/gates#Running a gate|gates.md › Running a gate]]). Fresh read-only checks find the problems, the session fixes what needs no decision, and you answer the rest and approve.

**Per phase and per feature:** a retro after G1, G2 and G3, before the next phase starts, and after the last ticket of each feature.

**Weekly (30 minutes):** review the roadmap (PRD priorities), open questions in artifacts, accepted risks, ADRs that may need revisiting, technical debt, failing or flaky tests, CI health, merged PRs whose tickets aren't done in the tracker, and how well the AI tooling is working (where did agents waste time this week?). Anything that changes the process goes through [[docs/sdlc/README#Improving the process|Improving the process]].

## Is the process working?

Four questions, asked in every retro. Everything else is secondary.

1. Can an agent understand an approved requirement without being re-told the same context?
2. Can it implement a feature without violating existing architecture or business rules?
3. Can the result be independently tested and reviewed?
4. Can you reproduce the same process for the next feature?

## Two projects, one priority

You are running two projects at once: **A**, the product, and **B**, the process that builds it. Project B exists to serve Project A. Don't let it become so elaborate that it delays the product. Warning signs: a week passes with process changes but no product artifact or merged ticket; a tool is installed without a trigger from the adoption table; a new framework is evaluated while the current one hasn't been used on a feature yet. When you notice one, stop, and take the next product step.

## Anti-patterns and drift signals

| Anti-pattern | What it looks like | Counter |
|---|---|---|
| Hallucinated requirements | The agent adds behaviour nobody approved | Spec-first; compare every PR to its ticket; `/code-review` Spec axis; reject or record as a new request |
| Scope creep through agents | Each session proposes "one more" improvement | Fixed scope per feature; new ideas go to the PRD's Open questions or the tracker, not into the current branch |
| Two sources of truth | Two planning frameworks, two specs, a plan that lives only in chat | One planning flow ([[docs/sdlc/decisions/0002-one-planning-spine\|0002]]); artifacts in the repo, never only in a conversation |
| Skipping review | "The agent says it's done" | Evidence at G5; tests in CI; `verification-before-completion` |
| Silent spec drift | Code and spec disagree and nobody wrote it down | [[docs/sdlc/phases/05-build#Spec discrepancy\|Spec discrepancy]] rule |
| Token over-optimisation | Compression or terse modes cut requirements out of context | Compress boilerplate only; specs and tickets always go in full |
| Orchestration over delivery | Days spent tuning agents, hooks and tools | [[docs/sdlc/README#Two projects, one priority\|Two projects]] rule; adopt by level only |
| Tool sprawl | Several tools doing one job (two UI skills, two graph tools) | One tool per job; the tool table in [[docs/sdlc/tooling\|tooling.md]] names the chosen one |
| Index over source | Trusting a graph or search index over the current file | Read the actual source before a consequential change |

## Status conventions

**Product artifacts** carry `status:` in their frontmatter: `draft` → `review` → `approved` (→ `superseded`). ADRs use `proposed` → `accepted` (→ `superseded`). A hook asks for confirmation before any edit to an `approved` or `accepted` file.

**Process docs** (this folder) carry `maturity:`

- `draft`: written down, not yet used on a real feature
- `tried`: used on at least one real feature
- `proven`: used on three or more features without needing changes

## Improving the process

1. Write a retro with [[docs/sdlc/templates/retro|templates/retro.md]] to the project's `docs/retros/` after each of G1, G2 and G3, before the next phase starts, and after the last ticket of each feature. After a feature, also run `/retro` for environment improvements ([[docs/sdlc/phases/05-build#Steps|Phase 5, step 9]]); after a phase it is optional. Phase 0 has no retro.
2. **A process lesson found at a gate waits.** Save it to that phase's or feature's retro file, creating the file if needed, and go on with the gate under the process as it stands. Changing a checklist while a gate uses it makes earlier passes count for nothing. The one exception is an item that can't get a verdict: you pick how to read it for this gate, and the wording fix still waits. At G6, the lesson goes into the retro of the last feature in the release.
3. At the retro, you decide each **process lesson**. Promote the approved ones together, as one process change: edit the relevant docs here, bump `version` above once, and add one [[docs/sdlc/CHANGELOG|CHANGELOG.md]] entry. While the version is `0.x`, every change bumps the minor or patch number; from `1.0.0`, a changed phase or gate is major, a changed step or tool is minor, and wording is patch.
4. A lesson that changes a phase, gate or tool choice also gets a record in `decisions/` using [[docs/sdlc/templates/process-decision|templates/process-decision.md]].
5. Update the `maturity:` of each phase doc you used.
6. Process changes are proposed by agents and approved by you ([[docs/sdlc/decision-rights|decision-rights.md]]).

### Sharing changes between projects

Each project holds this folder as a git subtree of the `sdlc` repository ([[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]]). The remote is named `sdlc` in every project.

Both `main` branches are protected, so every change arrives through a pull request, and nothing here needs a force push.

- **Send an improvement back.** Commit the change to `docs/sdlc/` on its own, with no product files in the same commit. If this project squash-merges its PRs, push before the PR merges, or give the process change a PR of its own. Then run `git subtree push --prefix docs/sdlc sdlc process/<short-name>`, which creates a new branch in `sdlc`, and open a PR there. Merge it with a merge commit. If the pushed branch shares no history with `sdlc`'s `main`, copy the changed files into a clone of `sdlc`, commit them on a `process/<short-name>` branch and open a PR.
- **Take an update.** Between features, never in the middle of a gate, read the CHANGELOG entries since this project's `version:`. Then, on a branch, run `git subtree pull --prefix docs/sdlc sdlc main --squash` and open a PR. **Merge that PR with a merge commit, never squash or rebase**: subtree finds its last pull through the commit that a squash or rebase throws away ([[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]], Decision 3). If an entry says a file in `seed/` changed, copy it again to where Phase 0 step 1 put it (`.claude/`, `AGENTS.md`, or the PR template's location in `docs/toolchain.md`). If a file in `.claude/agents/` changed, start a new session before the next gate, so the agent is loaded.
- **Never adapt this folder to one product.** Product material lives outside it ([[docs/sdlc/decisions/0001-two-layer-docs|0001]]).

## Contents

- `phases/`: one file per phase (00–07): purpose, entry criteria, roles, steps with tools, outputs, done-when, gate, failure modes, lessons
- [[docs/sdlc/artifacts|artifacts.md]]: every document type, what this process keeps, who produces and consumes it, IDs and traceability
- [[docs/sdlc/operating-model|operating-model.md]]: how agents, skills and tools map onto roles, and how work is handed off
- [[docs/sdlc/gates|gates.md]]: gate flow, how a gate is checked and approved, checklists, Definition of Ready and Done, change control
- [[docs/sdlc/decision-rights|decision-rights.md]]: what agents may do alone and what needs you
- [[docs/sdlc/tooling|tooling.md]]: which tool at which step, every tool considered, context retrieval policy, installs
- [[docs/sdlc/glossary|glossary.md]]: the process's words, one meaning each, and the words to avoid
- `templates/`: starting points for the hand-written artifacts
- `decisions/`: why the process is the way it is
- `seed/`: the files Phase 0 copies into a project: `claude/` → `.claude/` (stored without the leading dot), `AGENTS.md`, and `pull-request-template.md`, which goes wherever the project's code host reads PR templates
- [[docs/sdlc/CHANGELOG|CHANGELOG.md]]: process versions
