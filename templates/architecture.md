---
status: draft
approved:
---

# Architecture: {product name}

Sources: PRD and requirements (approved {date}). Decisions with trade-offs are ADRs in `docs/adr/`; this doc describes the resulting shape.

## Context (C4 level 1)

{The system and everything outside it: users, devices, external services.}

```mermaid
flowchart LR
    U["{primary user}"] --> SYS["{product}"]
    ADMIN["{admin user}"] --> SYS
    SYS --> EXT1["{external service, e.g. payments}"]
    SYS --> EXT2["{external service, e.g. email}"]
```

## Containers (C4 level 2)

{Deployable parts and data stores, and how they talk.}

```mermaid
flowchart TB
    WEB["{frontend}"] --> API["{backend}"]
    API --> DB[("{database}")]
    API --> FILES[("{file or image storage}")]
```

## Components

| Component | Responsibility | Talks to |
|---|---|---|
| {name} | {one line, aligned with a PRD functional area} | {components / externals} |

## Data model

{Main entities, their relationships, and where each is stored. Use glossary terms. Name the business rules (BR-nn) that constrain each entity.}

```mermaid
erDiagram
    ENTITY_A ||--o{ ENTITY_B : has
```

## Interfaces

{APIs, events, storage formats or integrations, at the level of contracts rather than code. Link OpenAPI or schema files once they exist.}

## Deployment

{Where it runs; environments (local, staging or preview, production); how it is built and shipped; how secrets are stored; backups.}

## Threat list

Walk every boundary in the context diagram with STRIDE: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege.

| Threat (STRIDE) | Asset / boundary | Mitigation |
|---|---|---|
| {what could go wrong} | {what is exposed} | {what prevents or limits it, or "Accepted", and then it is also under Open questions} |

## NFR coverage

| NFR | How the design meets it |
|---|---|
| NFR-01 | {design element} |

## Walking skeleton

{The thinnest end-to-end path the first ticket will build: stack set up, test runner, CI, one trivial request through every layer, deployed to staging.}

## Open questions

{Anything unsettled before Gate 3, and every threat that the threat list accepts instead of mitigating.}
