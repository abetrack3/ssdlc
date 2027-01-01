---
maturity: draft
---

# Phase 3: Design

## Purpose

Choose the structure that will satisfy the requirements: stack, components, data, interfaces, security posture, the main user flows, and how the product will be tested and deployed.

## Why it matters

The decisions made here are the ones that are expensive to reverse. Recording them, with the reasons, stops a later agent from "fixing" a choice that was made on purpose, and stops agents from reconsidering settled questions in every session. Security issues found in design are far cheaper to fix than after release.

## Entry criteria

- Approved PRD and requirements (G2).
- The [[docs/sdlc/templates/carry-forward|carry-forward notes]] under Phase 3 (`docs/product/carry-forward.md`), if any.

## Roles

| Role | Played with | Does |
|---|---|---|
| Architect (agent) | architecture template, `domain-modeling` (ADRs), `codebase-design`, `/prototype` | Drafts architecture and ADRs, prototypes open questions |
| UX designer (agent) | UX flows template; Level 3: Impeccable, UI/UX Pro Max | Drafts user flows and wireframes |
| Security reviewer (agent) | architecture › Threat list | Walks every boundary with STRIDE |
| QA (agent) | test strategy template | Drafts test levels, seams and CI scope |
| You | — | Accept ADRs; approve at G3 |

## Steps

Architecture and experience design run as two tracks that meet at the gate.

```mermaid
flowchart TB
    IN["Approved PRD and requirements"]

    subgraph ARCH["Architecture track"]
        direction TB
        A1["1. Context and components<br/>(C4 levels 1 and 2)"]
        A2["2. Stack ADR and other ADRs"]
        A3["3. Data model and interfaces"]
        A4["4. Threat list (STRIDE)"]
        A5["5. Deployment and walking skeleton"]
        A1 --> A2 --> A3 --> A4 --> A5
    end

    subgraph UXT["Experience track"]
        direction TB
        U1["6. User flows for every<br/>Must capability"]
        U2["7. Wireframes or a /prototype<br/>for risky screens"]
        U1 --> U2
    end

    T1["8. Test strategy"]
    CS["9. Coding standards<br/>CODING_STANDARDS.md"]
    P{"Open question that paper<br/>can't settle?"}
    PR["/prototype: answer it,<br/>keep only the decision"]
    G3{"10. Gate 3"}
    RT["11. Retro; promote<br/>process lessons"]
    OUT(["Approved design: commands into<br/>AGENTS.md, then Phase 4"])

    IN --> A1
    IN --> U1
    A3 --> P
    U2 --> P
    P -->|"Yes"| PR --> A2
    P -->|"No"| T1
    A5 --> T1
    T1 --> CS --> G3
    G3 -->|"Revise"| A1
    G3 -->|"Approve"| RT --> OUT
```

1. **Context and components**: write [[docs/architecture|docs/architecture.md]] from [[docs/sdlc/templates/architecture|../templates/architecture.md]]. Start with a context diagram (the system, its users and external systems: C4 level 1) and a container diagram (deployable parts and data stores: C4 level 2), in Mermaid. Read the carry-forward notes under Phase 3 first: each one is taken up in the architecture, an ADR, the UX flows or the test strategy, with where it went, or is dropped with your OK.
2. **Record the decisions**: write ADRs in `docs/adr/` through the `domain-modeling` skill for each decision that is hard to reverse, surprising without context, and a real trade-off. The stack choice always qualifies (see [[docs/sdlc/phases/03-design#Choosing the stack|Choosing the stack]]). Typical others: database, monolith vs services, authentication approach, payment or other critical integrations, hosting.
3. **Data model and interfaces**: main entities with relationships (an ER diagram in Mermaid), where each is stored, and which business rules constrain them. Interfaces as contracts: API resources and their shapes, events, file formats, integrations with externals.
4. **Threat list**: walk every boundary in the context diagram with STRIDE (spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege). For each real threat note the asset, the boundary and the mitigation. Anything touching authentication, personal data or payments is always listed. A threat that the design accepts instead of mitigating is also listed under the architecture's Open questions, so that you decide on it at the gate.
5. **Deployment and walking skeleton**: where it runs, environments (local, preview or staging, production), how it is built and shipped, and how secrets are handled. Then describe the walking skeleton: the thinnest end-to-end path the first ticket will build (stack set up, test runner, CI, one trivial request through every layer, deployed to staging).
6. **User flows**: for every Must capability, write the flow to [[docs/product/ux-flows|docs/product/ux-flows.md]] from [[docs/sdlc/templates/ux-flows|../templates/ux-flows.md]]: entry point, steps, decisions, error and empty states, exit. Mermaid flowcharts work well.
   When a flow contains an action that no story in the PRD includes ("sign out", "cancel a payment that is still pending"), take it back to the PRD at once, through [[docs/sdlc/gates#Change control|change control]]: add a story, and a criterion that checks that the action succeeds. A spec starts from stories and criteria, so an action that exists only in a flow is missed, or found only when Gate 2 runs again.
7. **Wireframes**: for screens where the layout itself is a risk, sketch a wireframe or build a throwaway `/prototype`. Visual design (palette, type, components) waits for Level 3, unless the product's value is mostly visual.
8. **Test strategy**: write `docs/quality/test-strategy.md` from [[docs/sdlc/templates/test-strategy|../templates/test-strategy.md]]: test levels and what each covers, the test runner, seams agents should test at, how NFRs are checked, and what runs in CI on every PR versus before a release.
9. **Coding standards**: write `CODING_STANDARDS.md` at the repository root from [[docs/sdlc/templates/coding-standards|../templates/coding-standards.md]]: the stack conventions, the architectural boundaries, and the testing and security conventions this design implies. It brings in the Phase 5 coding rules by reference. `/code-review` reads this file for its Standards axis, so a rule that isn't written here (or enforced by a tool) isn't reviewed.
10. **Gate**: run the gate loop for Gate 3 ([[docs/sdlc/gates#Running a gate|gates.md › Running a gate]]). When it ends, you decide with `/gate 3`. Once it is approved, add the stack's install, run, test, typecheck and lint commands to [[AGENTS|AGENTS.md]], and fill its stack, coding standards pointer, constraints and testing sections ([[docs/sdlc/phases/00-setup#What AGENTS.md must contain|Phase 0 › What AGENTS.md must contain]]).
11. **Retro**: before the next phase starts, write `docs/retros/YYYY-MM-DD-phase-3-design.md` from [[docs/sdlc/templates/retro|../templates/retro.md]], or finish the file the gate started, and decide its process lessons. The approved ones are promoted together, as one process change ([[docs/sdlc/README#Improving the process|Improving the process]]). `/retro` is optional here. The retro comes now because the next phase should run on the corrected process.

Use terms as the glossary defines them. When a design decision changes what a term means, update the glossary in the same change (an approved meaning needs your OK).

When a design question can't be settled on paper at any step, run `/prototype` to answer it with throwaway code, then record the decision. Keep only the decision, not the prototype.

### Choosing the stack

- **Default to a modular monolith** for a solo developer: one deployable, clear internal modules along the PRD's functional areas, one database. Split into services only when an ADR shows a real need (independent scaling, isolation, a separate team).
- **Choose by need and familiarity, not novelty.** For each layer (frontend, backend, database, cache, file or image storage, background jobs, containerisation, reverse proxy, CI/CD, monitoring), pick what the NFRs require and what you can debug at 2 a.m. Add a layer (a cache, a queue) only when an NFR asks for it.
- **Prefer boring, well-documented choices.** Agents write better code in widely used stacks with stable APIs.
- **Record the stack ADR** with the options considered, the deciding NFRs, and what would make you revisit it.
- **Candidates, not decisions.** Any stack table written before this step is a list of candidates; the ADR decides.

## Outputs

| Artifact | Path | Template |
|---|---|---|
| Architecture | [[docs/architecture\|docs/architecture.md]] | [[docs/sdlc/templates/architecture\|architecture.md]] |
| ADRs | `docs/adr/NNNN-slug.md` | the `domain-modeling` skill's ADR format |
| UX flows | [[docs/product/ux-flows\|docs/product/ux-flows.md]] | [[docs/sdlc/templates/ux-flows\|ux-flows.md]] |
| Test strategy | `docs/quality/test-strategy.md` | [[docs/sdlc/templates/test-strategy\|test-strategy.md]] |
| Coding standards | `CODING_STANDARDS.md` (repo root) | [[docs/sdlc/templates/coding-standards\|coding-standards.md]] |
| AGENTS.md commands and stack | [[AGENTS\|AGENTS.md]] | — |
| Phase retro | `docs/retros/YYYY-MM-DD-phase-3-design.md` | [[docs/sdlc/templates/retro\|retro.md]] |

Next consumers: the planner (Phase 4), the developer and reviewer (Phase 5), the release engineer (Phase 6).

## Done when

Every NFR maps to a design element, nothing in the design contradicts a business rule, an NFR or an acceptance criterion, the stack ADR is ready to be accepted (the approval at Gate 3 accepts it), the threat list covers every boundary and its accepted threats are under Open questions, every Must capability has a user flow, the test strategy and `CODING_STANDARDS.md` exist, the walking skeleton is described, every carry-forward note under Phase 3 is taken up or dropped, Gate 3 is approved, AGENTS.md has the stack commands, and the phase's retro is written with its lessons decided.

## Gate

[[docs/sdlc/gates#G3 Design|G3 Design]]

## Common failure modes

| Failure | Sign | Prevention |
|---|---|---|
| Resume-driven stack | A technology chosen because it is new or interesting | The stack ADR names the deciding NFRs |
| Premature distribution | Several services for a solo product | Modular monolith default |
| Decision without a record | An agent later "simplifies" a deliberate choice | ADR for every hard-to-reverse choice |
| Security as an afterthought | No threat list, or one without mitigations | STRIDE per boundary before G3 |
| Pixel polish before flows | Visual design debated while flows are unclear | Flows first; visual design at Level 3 |
| No test plan | Phase 5 invents test levels per ticket | Test strategy before G3 |
| Unreviewable standards | `/code-review` Standards axis reports only generic smells | Conventions written in `CODING_STANDARDS.md` before G3 |

## Lessons

None yet.
