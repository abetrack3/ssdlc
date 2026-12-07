---
status: draft
approved:
---

# UX flows: {product name}

Sources: PRD (approved {date}), brief › Users. One section per Must capability. Visual design (palette, type, components) is out of scope here unless the product is at Level 3.

## Screens and navigation

{The main screens or views and how a user moves between them. A Mermaid flowchart is enough.}

```mermaid
flowchart LR
    HOME["Home"] --> LIST["List"] --> DETAIL["Detail"] --> ACTION["Primary action"]
```

## CAP-01: {capability name}

**User:** {which user from the brief}
**Goal:** {what they are trying to get done}
**Entry points:** {where the flow starts}

```mermaid
flowchart TB
    START(["{entry point}"]) --> S1["{step}"] --> D1{"{decision}"}
    D1 -->|"{yes}"| S2["{step}"] --> DONE(["{goal reached}"])
    D1 -->|"{no}"| E1["{error or alternative state}"]
```

**States to design:** empty, loading, error, success, no permission. {Note which apply.}

**Acceptance criteria covered:** {the CAP-01 criteria this flow satisfies}

**Wireframe or prototype:** {link or "not needed"}

## Open questions

{Anything unsettled before Gate 3.}
