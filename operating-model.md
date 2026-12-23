---
maturity: draft
---

# Operating model

How AI agents take part in the lifecycle: who does the work, with which instructions and tools, how work is handed on, and where you decide.

## Agents, skills, tools and workflows

Four things that are easy to confuse. Each solves a different problem, so don't compare them as alternatives.

| Concept | Question | Examples |
|---|---|---|
| **Agent** | Who performs the task? | a Claude Code session; a subagent it starts; another harness such as Codex |
| **Skill** | Which specialised instructions does the agent apply? | `/to-spec`, `tdd`, `/code-review`, Impeccable, Ponytail |
| **Tool / plugin** | What capability can it invoke? | git, a code host's CLI or MCP server, the test runner, a browser, Graphify, RTK |
| **Workflow / framework** | In what order is work done, and with which artifacts? | this process; BMAD; Spec Kit; gstack's sprint |

This process is the workflow. It picks one set of skills for each step ([[docs/sdlc/tooling|tooling.md]]) so that no two frameworks compete to own the same step.

## The operating model

You set direction and approve. One primary agent session orchestrates: it reads the phase doc, plays the role the step needs, uses that step's skill, and writes the result into the repository. The repository, not the chat, carries state between sessions and roles.

```mermaid
flowchart TB
    YOU["YOU: PRODUCT OWNER<br/>priorities, business decisions, approvals at gates"]
    ORCH["PRIMARY AGENT SESSION (orchestrator)<br/>reads AGENTS.md and the phase doc,<br/>plays the role the step needs,<br/>checks dependencies, runs the gate loop"]
    REPO["SOURCE OF TRUTH: GIT REPOSITORY<br/>brief, PRD, requirements, architecture, ADRs,<br/>AGENTS.md, specs, tickets, code, tests, releases"]

    YOU -->|"request, decisions"| ORCH
    ORCH -->|"gate evidence, questions"| YOU
    ORCH <-->|"read and write artifacts"| REPO

    subgraph ROLES["Logical roles (skills the session applies)"]
        direction TB
        BA["Business analyst<br/>/grill-with-docs, /research"]
        PM["Product manager<br/>PRD and requirements templates, /grill-me"]
        AR["Architect<br/>architecture template, ADRs, /prototype"]
        UXD["UX designer<br/>UX flows; Level 3: Impeccable"]
        PL["Planner<br/>/to-spec, /to-tickets"]
        DEV["Developer<br/>/implement, tdd"]
        RV["Reviewer and security<br/>/code-review, /security-review"]
        QA["QA<br/>tests, verification-before-completion"]
        OPS["Release and operations<br/>Phase 6 and 7 steps"]
    end

    ORCH --> BA --> PM
    PM --> AR
    PM --> UXD
    AR --> PL
    UXD --> PL
    PL --> DEV --> RV --> QA --> OPS

    BA --> REPO
    PM --> REPO
    AR --> REPO
    UXD --> REPO
    PL --> REPO
    DEV --> REPO
    RV --> REPO
    QA --> REPO
    OPS --> REPO

    DEV -. "Spec or design issue" .-> AR
    QA -. "Requirement gap" .-> PM
    OPS -. "Production feedback" .-> YOU
```

On the code host the repository side of this is: tickets → branches → pull or merge requests → CI → release. The tickets live in the tracker, which may be the code host, `.scratch/` or a separate tool; everything else is the same. `docs/toolchain.md` names which platforms the project uses.

## Logical roles

Roles are logical, not separate running agents. At Levels 1–5 one primary session plays them in turn, with the skill named below. More running agents add coordination cost, duplicated work and conflicting decisions; add real subagents only at Level 6 (see [[docs/sdlc/operating-model#When to add real subagents|below]]). Two review roles are the exception, because a review needs a reader who didn't do the work: `/code-review` starts its own subagents, and the gatekeeper runs in the `gate-checker` subagent.

| Role | Responsibility | Phase | Played with | Produces | You approve at |
|---|---|---|---|---|---|
| Business analyst | Problem, users, domain terms, business rules | 1, 2 | `/grill-with-docs`, `/research`, brief template | brief, glossary, BR list | G1 |
| Product manager | Capabilities, priorities, stories, acceptance criteria, NFRs | 2 | PRD and requirements templates, `/grill-me` | PRD, requirements | G2 |
| Architect | Stack, components, data, interfaces, decisions | 3 (and 5 on escalation) | architecture template, `domain-modeling` (ADRs), `/prototype` | architecture, ADRs | G3 |
| UX designer | Flows, wireframes; design system at Level 3 | 3 | UX flows template; Level 3: Impeccable, UI/UX Pro Max, Unslop | UX flows | G3 |
| QA (test architect) | What gets tested, where, how | 3, 5, 6 | test strategy template, `tdd` seams | test strategy, test evidence | G3, G5, G6 |
| Planner | Feature spec and vertical-slice tickets | 4 | `/to-spec`, `/to-tickets` | spec, tickets | G4 |
| Developer | Implementation, test-first | 5 | plan mode, `/implement`, `tdd`, `diagnosing-bugs` | code, tests, PR | G5 |
| Reviewer | Standards and spec conformance | 5 | `/code-review` (Standards + Spec subagents) | findings | G5 |
| Security reviewer | Threats at design; risky changes at review | 3, 5, 6 | architecture › Threat list, `/security-review` | threat list, findings | G3, G5, G6 |
| Release engineer (DevOps) | CI, deployment, rollback | 0, 6 | Phase 6 steps, release template | CI config, release record | G6 |
| Operator | Health, incidents, runbooks | 7 | Phase 7 steps, runbook and incident templates | runbooks, incident reports | weekly review |
| Gatekeeper | Checks gate evidence item by item, from a fresh context and with read-only tools. The primary session runs the loop around it: it sorts the findings, fixes what needs no decision and asks you about the rest ([[docs/sdlc/gates#Running a gate\|gates.md]]) | every gate | `/gate-check <N>` in the `gate-checker` subagent | gate report | the gate itself, with `/gate <N>` |
| Process steward | Turns retros into process changes | after G1, G2 and G3, and after each feature | retro template, `/retro`, process-decision template | CHANGELOG entries, decisions | process change approval |

## Responsibility (RACI)

You are **Responsible** and **Accountable** for every artifact, even when an agent drafted it. Agents are **Consulted**: they draft, propose, check and recommend. Anyone else affected (a future collaborator, users reading release notes) is **Informed**.

| Activity | You | Agent | Others |
|---|---|---|---|
| Product direction, scope, priorities | R, A | C (recommends) | I |
| Brief, PRD, requirements | A (approves) | R (drafts), C | — |
| Architecture, ADRs | A | R (drafts), C | — |
| Specs, tickets | A | R | — |
| Code and tests | A (merges) | R (writes) | — |
| Release to production | R, A | C (prepares) | I (release notes) |
| Process changes | A | R (proposes) | — |

An agent can be Responsible only for low-level, reversible actions (formatting, running a command, committing to a feature branch). Accountability never moves to an agent.

## Handoffs through artifacts

Context passes between roles and sessions only through files in the repo:

1. **Each output cites its input.** A spec cites its CAP/BR/NFR/ADR IDs; a ticket cites its spec; a PR cites its ticket ([[docs/sdlc/artifacts#IDs and traceability|IDs and traceability]]).
2. **The next role loads the artifact, not the chat.** Before coding, the session reads the ticket, the spec and the ADRs it names. At a gate, `/gate-check` reads the evidence files and is told nothing else.
3. **Agents augment the source of truth; they never overwrite it.** Approved artifacts change only with your OK (the approved-docs hook asks). A disagreement found during build becomes a spec discrepancy, not a quiet edit.
4. **One owner per artifact at a time.** When two sessions run in parallel, they work on different tickets in different worktrees, never on the same file.

## Sessions and context

- **Start every session from the repo.** The session reads [[AGENTS|AGENTS.md]], then the phase doc for the step, then the artifacts that step consumes. A new session should not need anything from an old chat.
- **One ticket per session** for build work, so the context holds the ticket, its spec and the code it touches, and nothing else.
- **Hand over explicitly.** When a session must stop mid-task, run `/handoff`: it writes what is done, what is next and where the evidence is.
- **Retrieve narrowly.** Follow the [[docs/sdlc/tooling#Context retrieval policy|context retrieval policy]]: search first, read the exact files, and never paste whole folders into context.
- **Agent-first mode.** Agents execute and prepare; you approve the important decisions listed in [[docs/sdlc/decision-rights|decision-rights.md]]. Agents don't ask permission for reversible work inside an approved ticket; they do stop at every gate.

## When to add real subagents

Separate running agents (subagents or parallel sessions) are a Level 6 step. Add one only when a retro shows a concrete gap, for example:

- a review lens `/code-review` doesn't cover (security, performance, accessibility) keeps missing defects;
- independent tickets wait in a queue while you have attention to review more PRs;
- a role needs a deliberately different model (a second-model reviewer).

Each subagent gets a narrow brief (the ticket contract from [[docs/sdlc/phases/04-planning#Ticket contract|Phase 4]]), its own worktree, and permission no wider than its role in [[docs/sdlc/decision-rights|decision-rights.md]]. A developer subagent must never be able to reinterpret an approved requirement because another way is easier to build.
