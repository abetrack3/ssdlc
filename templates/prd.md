---
status: draft
approved:
---

# PRD: {product name}

Source: [[docs/product/brief|docs/product/brief.md]] (approved {date})

## Functional areas

{The natural parts of the product, for example a customer-facing side and an administrative side. Capabilities are grouped under them.}

## Capabilities

| ID | Capability | Area | Priority | Brief link |
|---|---|---|---|---|
| CAP-01 | {short name} | {area} | Must | {part of the brief it comes from: problem, metric, Scope item…} |

Priority: Must (first release fails without it), Should, Could, Won't (this release). A Won't capability needs only its row here; its section is written when it is promoted.

## CAP-01: {name}

**Why:** {which part of the brief it serves}

**User stories**

1. As a {user}, I want {capability}, so that {benefit}.

**Acceptance criteria** (observable, pass/fail; include at least one failure or edge case; every story's promise is checked by at least one criterion)

- [ ] Given {context}, when {action}, then {result}.
- [ ] Given {error context}, when {action}, then {result}.

**Notes:** {related BR / NFR IDs, edge cases already known}

## User journeys (optional)

{End-to-end journeys that cross several capabilities, if they help. Detailed flows go to UX flows in Phase 3.}

## Out of scope

{Explicit list. Things people will assume are included but aren't.}

## Open questions

{Anything unsettled before Gate 2, and change requests waiting for triage.}
