---
maturity: draft
---

# Phase 4: Planning (per feature)

## Purpose

Turn one capability into a precise, agent-ready **spec** and a set of thin **tickets**.

## Why it matters

The spec is the contract: the coding agent implements it and `/code-review` checks the diff against it. Tickets sized to fit one context window keep the agent accurate. Vague, oversized tasks are where agents drift.

## Inputs

- Approved design (Gate 3), plus the next capability: the highest-priority Must in the PRD not yet built.

## Steps

1. **Pick the capability**: name its CAP ID.
2. **Talk it through**: discuss the feature in the conversation. Use `/grill-with-docs` when domain terms shift, or `/grill-me` when they don't.
3. **Write the spec**: run `/to-spec`. It publishes the spec to the tracker. Check that the spec cites its CAP/BR/NFR IDs and relevant ADRs, and agree the **test seams** it proposes.
4. **Slice into tickets**: run `/to-tickets`. Each ticket is a tracer bullet (a narrow end-to-end path) with acceptance criteria and blocking edges. Push back on any ticket you couldn't verify on its own.
5. **Gate**: run `/gate 4`.

**First feature only**: ticket 01 is the walking skeleton (stack setup, test runner, CI, one trivial end-to-end path).

## Outputs

| Artifact | Where | Produced by |
|---|---|---|
| Feature spec | issue tracker (local: `.scratch/<feature>/spec.md`) | `/to-spec` |
| Tickets | issue tracker (local: `.scratch/<feature>/issues/NN-slug.md`) | `/to-tickets` |

## Done when

Every acceptance criterion of the capability is covered by at least one ticket, each ticket can be verified on its own, its blocking edges are correct, and Gate 4 is approved.

## Gate

[[docs/sdlc/gates#G4 Task|G4 Task]]

## Lessons

None yet.
