---
maturity: draft
---

# Phase 2: Requirements

## Purpose

Turn the approved brief into what the product must do (**capabilities**) and how well it must do it (**non-functional requirements**), written so that each one can be tested.

## Why it matters

A requirement nobody can test can't be verified, by you or by an agent. NFRs left unstated (speed, privacy, offline use, accessibility) still get decided, just by accident inside the code.

## Inputs

- Approved [[docs/product/brief|docs/product/brief.md]] and [[GLOSSARY|GLOSSARY.md]].

## Steps

1. **Draft the PRD**: write [[docs/product/prd|docs/product/prd.md]] from [[docs/sdlc/templates/prd|../templates/prd.md]]. List capabilities with IDs (`CAP-01`…), each with user stories, acceptance criteria and a priority (Must / Should / Could / Won't). Keep it at product level. Per-feature detail comes in Phase 4.
2. **Draft the requirements**: write [[docs/product/requirements|docs/product/requirements.md]] from [[docs/sdlc/templates/requirements|../templates/requirements.md]], covering business rules (`BR-01`…), NFRs with measurable targets (`NFR-01`…) and constraints.
3. **Stress-test**: run `/grill-me` against both drafts to hunt for missing cases, contradictions and untestable wording. Fix what it finds.
4. **Gate**: run `/gate 2`.

## Traceability

The IDs *are* the traceability matrix: feature specs cite CAP/BR/NFR IDs, tickets cite their spec, and PRs cite their ticket. Add a separate matrix only when following these links stops being enough.

## Outputs

| Artifact | Path | Template |
|---|---|---|
| PRD | [[docs/product/prd\|docs/product/prd.md]] | [[docs/sdlc/templates/prd\|prd.md]] |
| Requirements (lightweight SRS) | [[docs/product/requirements\|docs/product/requirements.md]] | [[docs/sdlc/templates/requirements\|requirements.md]] |

## Done when

Every Must capability has acceptance criteria that can be observed, every NFR has a number or a pass/fail check, out-of-scope is explicit, and Gate 2 is approved.

## Gate

[[docs/sdlc/gates#G2 Requirements|G2 Requirements]]

## Lessons

None yet.
