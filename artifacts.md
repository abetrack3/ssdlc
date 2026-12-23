---
maturity: draft
---

# Artifacts

Which documents exist in software engineering, which ones this process keeps, where they live, who writes them and who reads them next. Think of the documents as a chain of increasingly specific decisions:

- **Why** does the business need this? (business requirements: here, the brief)
- **What** should the product accomplish? (product requirements: the PRD)
- **What must the system do, and how well?** (system requirements: the requirements doc, a lightweight SRS)
- **How** will the system be structured? (architecture, ADRs, UX flows)
- **How** will we build and verify this slice? (feature spec, tickets, tests)
- **What happened** when it shipped and ran? (release records, runbooks, incidents, retros)

## The document chain

How the artifacts feed each other. Every box below is kept by default. The extra documents listed under [[docs/sdlc/artifacts#Always maintain, create when justified|Always maintain, create when justified]] are added only when a trigger there applies.

```mermaid
flowchart TB
    B["BUSINESS INTENT<br/>problem, opportunity, desired outcome"]

    subgraph BUS["Business: why"]
        BRIEF["Product brief<br/>docs/product/brief.md<br/>(lean BRD + vision)"]
        GLOS["Glossary<br/>GLOSSARY.md"]
        CFN["Carry-forward notes<br/>docs/product/carry-forward.md<br/>(raw input, never approved)"]
    end

    subgraph PROD["Product: what"]
        PRD["PRD<br/>docs/product/prd.md<br/>capabilities, stories, acceptance criteria"]
    end

    subgraph SYS["System: what, and how well"]
        REQ["Requirements (lightweight SRS)<br/>docs/product/requirements.md<br/>business rules, NFRs, constraints, interfaces"]
    end

    subgraph DES["Design: how"]
        ARCH["Architecture<br/>docs/architecture.md<br/>context, components, data, interfaces, threats"]
        ADR["ADRs<br/>docs/adr/"]
        UX["UX flows<br/>docs/product/ux-flows.md"]
        TS["Test strategy<br/>docs/quality/test-strategy.md"]
    end

    subgraph DEL["Delivery: build and verify"]
        SPEC["Feature spec<br/>tracker"]
        TIX["Tickets<br/>tracker"]
        CODE["Code, migrations, tests"]
        PR["Pull requests with evidence"]
    end

    subgraph REL["Release"]
        RR["Release record<br/>docs/releases/"]
    end

    subgraph OPS["Operations and learning"]
        RUN["Runbooks<br/>docs/ops/runbooks/"]
        INC["Incident reports<br/>docs/ops/incidents/"]
        RET["Retros<br/>docs/retros/"]
    end

    B --> BRIEF
    BRIEF --> GLOS
    BRIEF --> PRD
    CFN -. "Phase 2 notes" .-> PRD
    CFN -. "Phase 3 notes" .-> ARCH
    CFN -. "Phase 4 notes" .-> SPEC
    PRD --> REQ
    PRD --> UX
    REQ --> ARCH
    REQ --> TS
    ARCH --> ADR
    PRD --> SPEC
    REQ --> SPEC
    ARCH --> SPEC
    ADR --> SPEC
    UX --> SPEC
    TS --> SPEC
    SPEC --> TIX --> CODE --> PR
    PR --> RR
    RR --> RUN
    RUN --> INC
    PR --> RET
    INC -. "Change request" .-> PRD
    RET -. "Process lesson" .-> B
```

## Taxonomy

The standard document types, what each answers, and how this process covers it. ISO/IEC/IEEE 29148 names the formal requirement layers: the business requirements specification (BRS), stakeholder requirements (StRS, close to a PRD), and the system and software requirements specifications (SyRS, SRS).

| Document | Answers | Usual author | This process |
|---|---|---|---|
| Business case | Is the value worth the cost and risk? | Founder, sponsor | Brief › Vision, Success metrics, Risks. A separate doc only when someone else funds the work |
| Vision statement | What changes for the user? | Founder, PM | Brief › Vision |
| BRD / BRS | Why the business needs it: goals, scope, constraints | Business analyst | **Brief** (lean BRD) |
| MRD | What the market needs; competitors | Product marketing | Brief › How they cope today, plus `/research` notes. Rarely separate |
| Stakeholder analysis | Who is affected, who decides | Business analyst | Brief › Users. Separate only with several real stakeholders |
| Business process models (AS-IS / TO-BE) | How work flows today and after | Business analyst | Optional appendix to requirements when the domain is process-heavy |
| Personas, user journeys | Who uses it and how they move through it | PM, UX | Brief › Users; journeys in PRD or UX flows |
| PRD / StRS | What the product must do: capabilities, priorities | Product manager | **PRD** |
| Epics, user stories | Deliverable chunks of a capability | PM | PRD capabilities (epics) and their stories; feature specs (detailed stories) |
| Use cases, scenarios | End-to-end interactions, including failure paths | Business analyst | PRD acceptance criteria; feature spec when a flow is complex |
| Acceptance criteria | Testable conditions of satisfaction | PM, QA | In the PRD per capability and in each ticket. Never a separate doc |
| SRS / SyRS / FRS | What the system must do, in detail, and its qualities | System analyst, architect | **Requirements** (business rules, NFRs, constraints, external interfaces). Functional detail per feature lives in the feature spec |
| NFR specification | Performance, security, reliability, accessibility targets | Architect, product | Requirements › NFRs (ISO 25010 quality model as a checklist of categories) |
| Requirements traceability matrix (RTM) | Which requirement is covered by which design, test and code | QA, analyst | The ID chain (below). A separate matrix only when following links stops being enough |
| Architecture description (HLD, C4) | How the system is structured | Architect | **Architecture** |
| ADRs | Why a hard-to-reverse decision was made | Architect | **ADRs** |
| Data model / ERD | Entities and relationships | Architect, developer | Architecture › Data model |
| API / integration specs | Contracts between components and with externals | Architect, developer | Architecture › Interfaces; OpenAPI or schema files in the code when an API exists |
| Threat model | What can go wrong at each boundary | Security reviewer | Architecture › Threat list (STRIDE prompts) |
| UX/UI specifications | Flows, wireframes, design system | UX designer | **UX flows**; a design system file when the product has a UI and reaches Level 3 |
| Technical design / implementation plan | How this feature will be built | Developer | Feature spec › Implementation decisions; plan mode per ticket |
| Test strategy | What kinds of testing, where, with which tools | QA | **Test strategy** (one per product) |
| Coding standards | How code must be written in this product | Architect, developer | **Coding standards** (`CODING_STANDARDS.md`), read by `/code-review` |
| Test plans, test cases | What to run for a feature or release | QA | Ticket acceptance criteria become tests; release acceptance list in the release record |
| Test evidence, defect reports | What was run and what failed | QA | PR Evidence section, CI results; defects are tracker issues |
| Release notes, deployment plan, rollback plan | What ships, how, and how to undo it | DevOps, developer | **Release record** |
| Runbooks | How to do a recurring operational task | DevOps, operations | **Runbooks** |
| SLIs, SLOs, dashboards, alerts | Is it healthy? | DevOps | Requirements › NFRs (targets) and Phase 7 monitoring setup |
| Incident / problem reports | What broke, why, and what prevents it | Operations | **Incident reports** |
| Retrospectives | What to keep and change in the process | Everyone | **Retros** |

## Always maintain, create when justified

**Always maintain** (every product, from the phase that creates it):

| Artifact | Contains | Phase |
|---|---|---|
| Toolchain record | Code host, CI, tracker, how agents reach them, how merges close tickets, setting names, pinned versions | 0 |
| Product brief | Vision, problem, users, objectives, scope, success metrics | 1 |
| Glossary | Resolved domain terms. Approved at G1; new terms may be added after that, but changing an approved meaning needs your OK | 1 onwards |
| Carry-forward notes | Detail heard before the phase that needs it, until that phase takes it up. Never approved | 1 onwards, when early detail comes up |
| PRD | Capabilities, stories, priorities, acceptance criteria | 2 |
| Requirements | Business rules, NFRs with targets, constraints, interfaces: the lightweight SRS | 2 |
| Architecture and ADRs | System shape, data, interfaces, threats, decisions with reasons | 3 |
| UX flows | User flows for every Must capability (products with a user interface) | 3 |
| Test strategy | Test levels, tools, seams, what runs in CI | 3 |
| Coding standards | Stack conventions, boundaries, testing and security conventions; the Phase 5 coding rules by reference | 3 |
| Feature specs and tickets | The contract for each feature and slice | 4 |
| Release records | Notes, deployment steps, rollback plan, acceptance results | 6 |
| Runbooks and incident reports | Operational procedures and what happened | 7 |
| Retros | What to keep and change, and process lessons | after G1, G2 and G3, and at the end of each feature |

**Create when justified.** A separate BRD, a full SRS, formal business process models, a separate RTM, or detailed interface specifications. Create one when at least one of these holds, and record the reason in the brief or requirements' Open questions:

- More than one stakeholder must sign off, and they need a document of their own.
- A regulator, auditor or contract requires a specific document.
- The domain is process-heavy (workflows with many actors and states).
- Several external systems integrate, and their contracts need versioning.
- Following the ID chain no longer answers "what covers this requirement?"

An SRS is not a technical design. It states required behaviour and constraints. Architecture describes the solution chosen to meet them. Keep the two separate, even when both are short.

## Producers and consumers

Every artifact has a producer, a next reader, and an approver. Roles are logical: one agent session can play several, and you approve all of them ([[docs/sdlc/operating-model|operating-model.md]]).

| Artifact | Produced by (role) | Next consumer | Approved at |
|---|---|---|---|
| Brief, glossary | Business analyst | Product manager, architect | G1 |
| Carry-forward notes | Whoever hears the detail (usually the business analyst) | The phase each note is filed under | never; G2–G4 check each note is taken up or dropped |
| PRD | Product manager | Architect, UX designer, planner | G2 |
| Requirements | Product manager, architect | Architect, QA, security reviewer | G2 |
| Architecture | Architect | Planner, developer, security reviewer, DevOps | G3 |
| ADRs | Architect | Developer, reviewer (so nobody "fixes" a deliberate choice) | G3 or the gate where the decision arose |
| UX flows | UX designer | Planner, developer, QA | G3 |
| Test strategy | QA | Planner, developer, CI | G3 |
| Coding standards | Architect | Developer, reviewer (`/code-review` Standards axis) | G3 |
| Feature spec | Planner | Developer, reviewer (`/code-review` Spec axis) | G4 |
| Tickets | Planner | Developer, QA | G4 |
| Code, tests, PR | Developer | Reviewer, QA, you | G5 |
| Review findings | Reviewer | Developer, you | G5 |
| Release record | Release engineer | You, operator, users (notes) | G6 |
| Runbooks | DevOps, operator | Future operators and agents | when first used |
| Incident report | Operator | Product manager (change requests), architect | weekly review |
| Retro | You and the agent | Process steward (`docs/sdlc/` edits) | process change approval |

## IDs and traceability

The IDs are the traceability matrix. Each link points one level up:

```mermaid
flowchart LR
    M["Brief success metric"] --> C["CAP-nn<br/>PRD capability"]
    C --> AC["Acceptance criteria<br/>in the PRD"]
    BR["BR-nn<br/>business rule"] --> S
    N["NFR-nn<br/>quality target"] --> S
    D["ADR-nnnn"] --> S
    AC --> S["Feature spec<br/>cites CAP, BR, NFR, ADR"]
    S --> T["Ticket<br/>cites its spec"]
    T --> P["PR<br/>cites its ticket"]
    P --> E["Tests and evidence<br/>one per acceptance criterion"]
    E --> RR["Release record<br/>lists PRs and CAPs shipped"]
```

- **Rules are matched to a capability in its spec.** "Applies to" in the requirements names at least one owner per rule, and Phase 4 finds the rest ([[docs/sdlc/phases/04-planning#Matching the rules|Matching the rules]]).
- Capabilities: `CAP-01`…; business rules: `BR-01`…; NFRs: `NFR-01`…; ADRs: `docs/adr/NNNN-slug.md`.
- A feature spec names its CAP and every BR, NFR and ADR it depends on. A ticket names its spec. A PR names its ticket. A release record names the PRs and CAPs it ships.
- Going the other way ("what covers NFR-04?") is a search for the ID. When that search stops being enough, create a separate RTM.

## Where artifacts live

A reference layout. Create folders only when a phase produces their first real artifact.

```text
project/
├── AGENTS.md                      agent instruction manual (Phase 0, commands added at G3)
├── README.md                      what the product is, its status, how to run it
├── GLOSSARY.md                    domain terms (Phase 1 onwards)
├── CODING_STANDARDS.md            read by /code-review (Phase 3)
├── docs/
│   ├── README.md                  map of product artifacts, with which exist
│   ├── toolchain.md               code host, CI, tracker and how they are wired (Phase 0)
│   ├── sdlc/                      this process (project-agnostic)
│   ├── product/
│   │   ├── brief.md               Phase 1
│   │   ├── carry-forward.md       Phase 1 onwards, when early detail comes up
│   │   ├── prd.md                 Phase 2
│   │   ├── requirements.md        Phase 2
│   │   └── ux-flows.md            Phase 3
│   ├── architecture.md            Phase 3
│   ├── adr/NNNN-slug.md           Phase 3 onwards
│   ├── quality/test-strategy.md   Phase 3
│   ├── releases/vX.Y.Z.md         Phase 6
│   ├── ops/runbooks/<task>.md     Phase 7
│   ├── ops/incidents/YYYY-MM-DD-<slug>.md   Phase 7
│   └── retros/YYYY-MM-DD-<feature>.md       end of each feature;
│                                  YYYY-MM-DD-phase-N-<name>.md after G1, G2 and G3
├── .scratch/<feature>/            local tracker: spec.md, issues/NN-slug.md (committed)
├── src/ or apps/, tests/          code, decided by the stack ADR
└── <code host and CI config>      PR template, CI pipelines, any tracker sync job;
                                   paths set by the host and CI (docs/toolchain.md)
```

**Two files say where the project stands**: the status in the root `README.md` and the Created column in the artifact map, `docs/README.md`. The gate approval updates both in its own commit ([[docs/sdlc/gates#The approval|gates.md › The approval]]), so they don't fall behind the phases.

The toolchain record holds the project's platform facts, so the process never has to ([[docs/sdlc/decisions/0006-process-names-needs-project-names-vendors|0006]]).

Organise the repo around artifacts, not around agents: an agent role has no folder of its own; it reads and writes the artifacts above.
