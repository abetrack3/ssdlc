---
version: 0.1.0
maturity: draft
---

# The process

How software gets built here, by one developer (you, the product owner and final approver) working with AI agents. This folder is **project-agnostic**. To start a new product, copy it along with `.claude/` and the working rules in [[CLAUDE|[[AGENTS|AGENTS.md]]. The product's own material lives outside this folder, mapped in the project's [[docs/README|docs/README.md]].

## Principles

1. **Approved artifacts are the source of truth**: what's written and approved counts, not what was said in a chat.
2. **Order of investment**: process, then artifacts, then agents, then skills, then optimisation.
3. **Every phase ends at a gate** you approve. The approval effort scales with risk.
4. **Tracer bullets**: thin end-to-end slices instead of big horizontal batches.
5. **The spec is a contract**: the coding agent implements it, and changes to it are proposed, never made silently.
6. **Write down what you've done**: the process records practice that was actually used, and lessons are promoted from retros.

## Lifecycle

| #   | Phase                                                    | Question it answers                     | Main outputs                 | Gate            |
| --- | -------------------------------------------------------- | --------------------------------------- | ---------------------------- | --------------- |
| 1   | [[docs/sdlc/phases/01-discovery\|Discovery]]             | Is this worth building, and for whom?   | brief, glossary              | G1 Business     |
| 2   | [[docs/sdlc/phases/02-requirements\|Requirements]]       | What must it do, and how well?          | PRD, requirements            | G2 Requirements |
| 3   | [[docs/sdlc/phases/03-design\|Design]]                   | How will it be structured?              | architecture, ADRs, UX flows | G3 Design       |
| 4   | [[docs/sdlc/phases/04-planning\|Planning]]               | What exactly is the next slice?         | feature spec, tickets        | G4 Task         |
| 5   | [[docs/sdlc/phases/05-build\|Build]]                     | Does the slice work and match its spec? | code, tests, PR              | G5 Quality      |
| 6   | [[docs/sdlc/phases/06-verify-release\|Verify & release]] | Is it safe to ship?                     | release notes, rollback plan | G6 Release      |
| 7   | [[docs/sdlc/phases/07-operate\|Operate]]                 | What is reality telling us?             | metrics, incidents, feedback | back to 1 or 2  |

Phases 1–3 run once per product, and again for a major change in direction. Phases 4–5 form the **feature loop**, repeated for every capability. The flow isn't strictly one-way: going back a phase is normal. The failure is going back *silently*, for example code that quietly drifts from an approved spec.

```
capability ─► /to-spec ─► /to-tickets ─► per ticket: branch ─► plan ─► /implement (test-first) ─► /code-review ─► PR ─► merge
                                                                                                                      │
                                                                       after the last ticket of the feature ─► /retro ┘
```

Gate checklists: [[docs/sdlc/gates|gates.md]]. Who may decide what: [[docs/sdlc/decision-rights|decision-rights.md]]. Which tool at which step: [[docs/sdlc/tooling|tooling.md]].

## Status conventions

**Product artifacts** carry `status:` in their frontmatter: `draft` → `review` → `approved` (→ `superseded`). ADRs use `proposed` → `accepted`. A hook asks for confirmation before any edit to an `approved` or `accepted` file.

**Process docs** (this folder) carry `maturity:`

- `stub`: an outline only, waiting for first real use
- `draft`: written down, not yet used on a real feature
- `tried`: used on at least one real feature
- `proven`: used on three or more features without needing changes

## Improving the process

1. After the last ticket of each feature, run `/retro` and save the result with [[docs/sdlc/templates/retro|templates/retro.md]] to the project's `docs/retros/`.
2. For each **process lesson**, edit the relevant doc here, bump `version` above (patch for wording, minor for a changed step, major for a changed phase or gate), and add a [[docs/sdlc/CHANGELOG|CHANGELOG.md]] entry.
3. A lesson that changes a phase, gate or tool choice also gets a record in `decisions/` using [[docs/sdlc/templates/process-decision|templates/process-decision.md]].
4. Update the `maturity:` of each phase doc you used.

## Adoption levels

Move up a level only when its condition shows up in practice. **Current: Level 1.**

| Level | Adds | Move up when |
|---|---|---|
| 1 Core discipline | git, artifacts, gates, tests, CI, PRs | you can reliably finish and review one feature |
| 2 Structured agent workflow | gate skills, more hooks, stricter traceability | artifact quality or gate checks vary between features |
| 3 Specialist skills | UI/UX skills (impeccable), language-specific skills | the same quality gap recurs across retros |
| 4 Code intelligence | one of Graphify / Gortex, then CodeSearch if needed | agents repeatedly waste time finding their way around the code |
| 5 Token optimisation | RTK, Headroom, terse output | you've measured context or tool-output overhead as a real cost |
| 6 Automation | specialist subagents, automated review, controlled deploys | coordination or repetitive human effort is the bottleneck |

## Contents

- `phases/`: one file per phase: purpose, inputs, steps, outputs, gate, tools, lessons
- [[docs/sdlc/gates|gates.md]], [[docs/sdlc/decision-rights|decision-rights.md]], [[docs/sdlc/tooling|tooling.md]]
- `templates/`: starting points for the artifacts (brief, PRD, requirements, architecture, retro, process decision)
- `decisions/`: why the process is the way it is
- [[docs/sdlc/CHANGELOG|CHANGELOG.md]]: process versions
