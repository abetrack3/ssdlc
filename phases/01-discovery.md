---
maturity: draft
---

# Phase 1: Discovery

## Purpose

Decide whether the problem is worth solving, for whom, and what success looks like, before anyone talks about solutions.

## Why it matters

The most expensive defect is building the wrong product. Agents will build whatever they are pointed at, quickly and confidently. Discovery is the one place where you are forced to say *why*.

## Inputs

- Your idea, plus any notes, competitor examples or research you already have.

## Steps

1. **Grill the idea**: run `/grill-with-docs`. It interviews you relentlessly and writes resolved terms into [[GLOSSARY|GLOSSARY.md]] as they settle. Cover the problem, who has it, how they cope today, what "better" means, and what is explicitly out of scope.
2. **Research the gaps** (optional): for facts you can't answer from experience (market, domain rules, competitors), use `/research` and cite the sources in the brief.
3. **Draft the brief**: write [[docs/product/brief|docs/product/brief.md]] from [[docs/sdlc/templates/brief|../templates/brief.md]], using only what the grilling settled. Anything unsettled goes under "Open questions", not into confident-sounding prose.
4. **Gate**: run `/gate 1` and decide.

## Outputs

| Artifact | Path | Template |
|---|---|---|
| Product brief | [[docs/product/brief\|docs/product/brief.md]] | [[docs/sdlc/templates/brief\|brief.md]] |
| Glossary | [[GLOSSARY\|GLOSSARY.md]] (repo root) | written by `/grill-with-docs` |

## Done when

The Problem, Users and Success metrics sections are free of TBDs, every open question is either answered or accepted as a known risk, and Gate 1 is approved.

## Gate

[[docs/sdlc/gates#G1 Business|G1 Business]]

## Lessons

None yet. Add lessons from retros here.
