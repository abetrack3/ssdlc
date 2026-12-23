---
maturity: draft
---

# Phase 4: Planning (per feature)

## Purpose

Turn one capability into a precise, agent-ready **spec** and a set of thin **tickets**.

## Why it matters

The spec is the contract: the coding agent implements it and `/code-review` checks the diff against it. Tickets sized to fit one context window keep the agent accurate. Vague, oversized tasks are where agents drift, invent requirements or quietly reinterpret an approved one.

## Entry criteria

- Approved design (G3), and AGENTS.md has the stack commands.
- The next capability: the highest-priority Must in the PRD not yet built (or a change request from Phase 7).
- The [[docs/sdlc/templates/carry-forward|carry-forward notes]] under Phase 4 (`docs/product/carry-forward.md`), if any.

## Roles

| Role | Played with | Does |
|---|---|---|
| Planner (agent) | `/to-spec`, `/to-tickets`, `/grill-me` or `/grill-with-docs` | Writes the spec and slices it into tickets |
| Architect (agent) | ADRs, `codebase-design` | Checks the spec's implementation decisions against the architecture |
| You | — | Agree test seams, push back on slices, approve at G4 |

## Spec-driven development, as practised here

Spec-driven development (SDD) makes a written specification the contract that design, tasks, code and tests follow. Frameworks such as BMAD and Spec Kit spell out the same stages with their own documents. Here each stage maps onto one artifact and one skill, so there is exactly one spec and one task list per feature:

```mermaid
flowchart TB
    YOU["You: product owner"]

    subgraph PRODUCT["Product level (Phases 1-3, once per product)"]
        BA["Business analyst: brief"]
        PM["Product manager: PRD, requirements"]
        AR["Architect: architecture, ADRs"]
        UXD["UX designer: UX flows"]
        BA --> PM
        PM --> AR
        PM --> UXD
    end

    subgraph FEATURE["Feature level (Phases 4-5, every capability)"]
        PROP["01 Proposal: what change and why<br/>pick the CAP, talk it through"]
        SPEC["02 Specification: stories, scenarios,<br/>constraints: /to-spec"]
        DES["03 Design: implementation decisions,<br/>test seams: inside the spec"]
        TASKS["04 Tasks: vertical-slice tickets<br/>/to-tickets"]
        IMPL["05 Implementation: code and tests<br/>/implement with tdd"]
        VER["06 Verification: acceptance evidence<br/>/code-review, CI, G5"]
        PROP --> SPEC --> DES --> TASKS --> IMPL --> VER
        VER -. "Correction or spec change" .-> SPEC
    end

    YOU --> BA
    AR --> PROP
    UXD --> PROP
    VER --> PR["Pull request"]
    PR --> HUM{"You approve?"}
    HUM -->|"Yes"| MERGE["Merge; release in Phase 6"]
    HUM -. "Product or architecture change" .-> YOU
```

Pick the size from the work, not the calendar: start at the lowest level that holds it. One small change is a single ticket under an existing spec. One capability is one spec with several tickets. Several capabilities that share rules or entities go back to Phase 2 first. Work that won't fit one session's planning uses `/wayfinder` to map it before speccing.

## Steps

1. **Pick the capability**: name its CAP ID and re-read its acceptance criteria, business rules, NFRs and the ADRs in its area. Find the carry-forward notes under Phase 4 that concern this capability: each one is taken up in the spec, or is dropped with your OK.
   - **Match the rules**: go through every business rule in the requirements and list the ones that apply to this capability, by the test in [[docs/sdlc/phases/04-planning#Matching the rules|Matching the rules]]. The spec cites each one. This is done here, one capability at a time, because a complete rule-to-capability table for the whole product is too large to keep right by hand.
2. **Talk it through**: discuss the feature in the conversation. Use `/grill-with-docs` when domain terms shift, or `/grill-me` when they don't. When the discussion changes what a term means, update the glossary in the same change (an approved meaning needs your OK). Any question that changes a business rule or NFR goes back to Phase 2 through change control. A detail that concerns only this capability and changes no approved rule is settled in the spec.
3. **Write the spec**: run `/to-spec`. It publishes the spec to the tracker. Check that the spec cites its CAP/BR/NFR IDs and relevant ADRs, uses glossary terms, and agree the **test seams** it proposes (as few and as high as possible).
4. **Slice into tickets**: run `/to-tickets`. Each ticket is a slice (a narrow end-to-end path) with acceptance criteria and blocking edges. Push back on any ticket you couldn't verify on its own. Check every ticket against the [[docs/sdlc/phases/04-planning#Ticket contract|ticket contract]].
5. **Check consistency**: read spec, tickets, PRD and requirements side by side. Every acceptance criterion of the capability is covered by a ticket; no ticket contradicts a business rule, NFR or ADR; nothing in the spec's scope is missing from the tickets, and nothing in the tickets is outside it.
6. **Gate**: run the gate loop for Gate 4 ([[docs/sdlc/gates#Running a gate|gates.md › Running a gate]]). When it ends, you decide with `/gate 4`.

**First feature only**: ticket 01 is the walking skeleton from the architecture doc (stack setup, test runner, CI, one trivial end-to-end path, deployed to staging). It also adds the required CI checks to the branch rules.

## Matching the rules

"Applies to" in the requirements names at least one capability that owns each rule. It is a starting point, not a complete list, so read every rule and don't rely on that column. A rule applies to a capability when at least one of these holds:

- "Applies to" names the capability.
- The capability's acceptance criteria or Notes cite the rule.
- Its criteria describe the rule's effect, or bring it in by naming a group ("the same rules as any order").
- The rule constrains what one of the capability's actions does. A rule that defines a quantity (a total, a count, a balance) constrains every action that changes that quantity, not only the actions that check or report it.

A capability that only presents actions other capabilities own (for example, a user interface over them) takes a rule only when its own criteria or Notes cite or describe it. It gets the other rules through the capabilities whose actions it presents.

The result lives in the spec. A match that "Applies to" doesn't list is no error, and the approved requirements don't change for it.

## Feature-level handoffs

| Stage | Role | Output | Consumed by |
|---|---|---|---|
| Business analysis (Phase 1–2) | Business analyst | Problem and business rules | Product manager |
| Product definition (Phase 2) | Product manager | Capability, stories, acceptance criteria | Planner, architect |
| Architecture (Phase 3) | Architect | Architecture and ADRs in the capability's area | Planner |
| Proposal | Planner with you | Agreed scope of the change | Spec |
| Specification | Planner, reviewed by you | Spec: stories, implementation decisions, testing decisions, out of scope | Developer, reviewer |
| Design check | Architect role | Implementation decisions consistent with ADRs | Planner |
| Tasks | Planner | Ordered vertical-slice tickets with blocking edges | Developer |
| Implementation (Phase 5) | Developer | Code, migrations, tests | Reviewer, QA |
| Verification (Phase 5) | Reviewer, QA | Requirement-to-test evidence | You at G5 |
| Review (Phase 5) | You | Approved pull request | Release (Phase 6) |

## Ticket contract

Every ticket gives the coding agent a compact, explicit contract. `/to-tickets` writes most of it; check the rest before G4.

```text
TASK
  Ticket ID and title; the spec it belongs to
CONTEXT
  Spec section, CAP / BR / NFR IDs, ADRs that constrain it
  The modules it is expected to touch (no line-level paths)
EXPECTED CHANGE
  What must be implemented
  What must not change (behaviour, interfaces, data)
ACCEPTANCE CRITERIA
  Observable behaviour, edge cases, error handling
ENGINEERING CONSTRAINTS
  Coding rules, security requirements, data and API contracts
VERIFICATION
  Tests to add at the agreed seam; commands to run (from AGENTS.md)
  Evidence expected in the PR
DELIVERABLE
  Branch, code, tests, docs updates, one PR
BLOCKED BY
  Ticket IDs that must merge first
```

A ticket is **ready for development** when every task in it is actionable, ordered by dependency, testable without reading the code, complete (nothing left as a placeholder), and free of unresolved ambiguity.

## Outputs

| Artifact | Where | Produced by |
|---|---|---|
| Feature spec | tracker (local: `.scratch/<feature>/spec.md`) | `/to-spec` |
| Tickets | tracker (local: `.scratch/<feature>/issues/NN-slug.md`) | `/to-tickets` |

## Done when

Every acceptance criterion of the capability is covered by at least one ticket, every ticket meets the ticket contract and can be verified on its own, the spec cites every rule that applies to the capability, blocking edges are correct, the consistency check passed, the carry-forward notes under Phase 4 for this capability are taken up or dropped, and Gate 4 is approved.

## Gate

[[docs/sdlc/gates#G4 Task|G4 Task]]

## Common failure modes

| Failure | Sign | Prevention |
|---|---|---|
| Horizontal slicing | "Ticket 1: database; ticket 2: API; ticket 3: UI" | Vertical slices: each ticket works end to end |
| Oversized ticket | It needs more than one session | Split until each fits; `/wayfinder` for huge efforts |
| Spec as chat summary | The spec lacks IDs or testing decisions | Check citations and seams at step 3 |
| Second plan | A separate plan doc or framework plan next to the spec | One spec, one ticket list per feature |
| Missed rule | A rule that binds the capability first comes up in code review | Match every rule in step 1; don't rely on "Applies to" |
| Silent rule change | A business rule changes inside a spec | Rule changes go to Phase 2 through change control |

## Lessons

None yet.
