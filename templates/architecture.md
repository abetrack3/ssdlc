---
status: draft
approved:
---

# Architecture: {product name}

Sources: PRD and requirements (approved {date}). Decisions with trade-offs are ADRs in `docs/adr/`; this doc describes the resulting shape.

## Context

{The system and everything outside it: users, devices, external services. A Mermaid diagram is welcome.}

## Components

| Component | Responsibility | Talks to |
|---|---|---|
| {name} | {one line} | {components / externals} |

## Data model

{Main entities, their relationships, and where each is stored. Use glossary terms.}

## Interfaces

{APIs, events, storage formats or device integrations, at the level of contracts rather than code.}

## Deployment

{Where it runs, how it is built and shipped, environments.}

## Threat list

| Threat | Asset / boundary | Mitigation |
|---|---|---|
| {what could go wrong} | {what is exposed} | {what prevents or limits it} |

## NFR coverage

| NFR | How the design meets it |
|---|---|
| NFR-01 | {design element} |

## Walking skeleton

{The thinnest end-to-end path the first ticket will build: stack set up, test runner, CI, one trivial flow.}

## Open questions

{Anything unsettled before Gate 3.}
