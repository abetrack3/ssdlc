---
maturity: draft
---

# Phase 5: Build (per ticket)

## Purpose

Implement one ticket test-first, prove it meets its acceptance criteria, and merge it.

## Why it matters

Small, verified increments keep every change reviewable. You approve on evidence (tests, review findings, a clean diff), not on the agent's confidence.

## Inputs

- One ticket with all its blockers done, from an approved Gate 4.

## Steps

1. **Branch**: create `feat/<NN>-<slug>` off `main`, or a worktree when running tickets in parallel.
2. **Plan**: in plan mode, the agent lists the files it expects to touch, the risks and the steps. You approve the plan before any code is written.
3. **Implement**: run `/implement <ticket>`. It works test-first through `tdd` at the agreed seams, runs `/code-review`, and commits.
4. **Spec discrepancy**: when the agent finds the spec is wrong or incomplete, it stops and records the gap under "Open questions" in the spec or ticket. You decide, the spec gets updated, and only then does the code follow.
5. **PR**: push, open a PR using the template, and confirm CI is green.
6. **Gate**: run `/gate 5`. Merge only after you approve.
7. **Retro** (after the last ticket of a feature): run `/retro`, save it to `docs/retros/YYYY-MM-DD-<feature>.md` from [[docs/sdlc/templates/retro|../templates/retro.md]], and promote process lessons (see [[docs/sdlc/README#Improving the process|../README.md]]).

Supporting skills: `diagnosing-bugs` when something is broken or failing, `verification-before-completion` before claiming done, and `unlazy` for long, multi-part tickets.

## Outputs

Branch, code, tests, PR with evidence, merged commit, and a retro at the end of each feature.

## Done when

The PR is merged with every acceptance criterion evidenced, and for the last ticket of a feature the retro is saved and its process lessons promoted.

## Gate

[[docs/sdlc/gates#G5 Quality|G5 Quality]]

## Lessons

None yet.
