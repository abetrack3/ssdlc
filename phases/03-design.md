---
maturity: draft
---

# Phase 3: Design

## Purpose

Choose the structure that will satisfy the requirements: stack, components, data, interfaces, security posture and the main user flows.

## Why it matters

The decisions made here are the ones that are expensive to reverse. Recording them, with the reasons, stops a later agent from "fixing" a choice that was made on purpose.

## Inputs

- Approved PRD and requirements.

## Steps

1. **Draft the architecture**: write [[docs/architecture|docs/architecture.md]] from [[docs/sdlc/templates/architecture|../templates/architecture.md]]. Cover context, components, data model, interfaces, deployment, a short threat list (what could go wrong and how it is mitigated), and how each NFR is met.
2. **Record the decisions**: write ADRs in `docs/adr/` through the `domain-modeling` skill for each decision that is hard to reverse, surprising without context, and a real trade-off. The stack choice always qualifies.
3. **Prototype open questions**: when a design question can't be settled on paper, run `/prototype` to answer it with throwaway code, then record the decision. Keep only the decision, not the prototype.
4. **Sketch UX flows**: write user flows for the Must capabilities to [[docs/product/ux-flows|docs/product/ux-flows.md]] (text, Mermaid or sketches). Visual polish waits for Level 3.
5. **Plan the walking skeleton**: the first feature's first ticket will set up the stack, test runner, CI and one trivial end-to-end path. Note it in the architecture doc.
6. **Gate**: run `/gate 3`, then add the stack's test, lint and typecheck commands to [[CLAUDE|[[AGENTS|AGENTS.md]].

## Outputs

| Artifact | Path | Template |
|---|---|---|
| Architecture | [[docs/architecture\|docs/architecture.md]] | [[docs/sdlc/templates/architecture\|architecture.md]] |
| ADRs | `docs/adr/NNNN-slug.md` | the `domain-modeling` skill's ADR format |
| UX flows | [[docs/product/ux-flows\|docs/product/ux-flows.md]] | none yet |

## Done when

Every NFR maps to a design element, the stack ADR is accepted, every Must capability has a user flow, and Gate 3 is approved.

## Gate

[[docs/sdlc/gates#G3 Design|G3 Design]]

## Lessons

None yet.
