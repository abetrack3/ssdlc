---
date: 2026-12-06
status: accepted
---

# 0003: Keep the planning flow, re-argued against the installed alternatives

Decision [[docs/sdlc/decisions/0002-one-planning-spine|0002]] chose Matt Pocock's skills as the single planning flow, but it compared only the skill sets that happened to be installed (Superpowers and the Pocock skills) and named BMAD from memory. Since then BMAD v7, Spec Kit (`specify` CLI), gstack, pstack, Ponytail, UI/UX Pro Max and Unslop were installed and read at source. This record re-argues the choice with all of them. **The planning flow stays the same**; what changes is the reasoning and what is borrowed from the others.

## The question

Which workflow should own the feature loop (spec → tasks → implementation → verification), and where do the others fit? The process needs exactly one owner of specs and tasks, otherwise two sources of truth appear ([[docs/sdlc/decisions/0002-one-planning-spine|0002]]).

## Considered options

| Option | What it is (from its installed source) | Fit |
|---|---|---|
| **Matt Pocock skills** (chosen) | Composable skills: `/grill-with-docs` (glossary), `domain-modeling` (ADRs), `/to-spec` (problem, solution, stories, implementation decisions, testing decisions, out of scope), `/to-tickets` (vertical slices with blocking edges), `/implement` → `tdd` → `code-review` (Standards + Spec) | A lightweight spec-driven flow. One spec and one ticket list per feature, in the tracker; glossary and ADRs maintained as it goes. Planning skills are language-agnostic. Leaves Phases 1–3 and 6–7 to this process, which already defines them |
| **Spec Kit** (`specify` 1.4.8) | constitution → specify → clarify → plan → tasks → analyze → implement; per feature `specs/NNN-feature/` with spec, plan, research, data-model, contracts, tasks | Same stages as the chosen flow, with more documents per feature and no glossary or ADR integration. Adopting it means replacing `/to-spec` and `/to-tickets`, not adding to them |
| **BMAD Method v7** | Personas (analyst, PM, PO, UX, architect, developer) over a ticket tree (program → initiative → epic → story), spec-driven at every level, EARS acceptance criteria, `_bmad/` project install, step-file workflows | Covers Phases 1–6 with its own artifact model and output folder. Adopting it means replacing the brief/PRD/requirements/architecture artifacts and the tracker convention: a second source of truth unless everything moves. Strong for a portfolio or a team |
| **gstack** | Sprint skills (`/office-hours`, `/autoplan`, plan reviews, `/review`, `/qa`, `/gstack-ship`) plus global hooks | Not a spec owner: its plan reviews feed your own plan. Its measured strengths are review and browser QA. The full install changes global Claude Code settings |
| **pstack** | A working mode with principles, multi-model arenas and swarms | A style layer, not a flow. Its "never block on the human" rule conflicts with gates |

## Decision

1. The Matt Pocock skills stay the only planning flow (spec owner and task owner).
2. Ideas borrowed without adopting the tools:
   - Spec Kit's `analyze`: a cross-artifact consistency check is now a G4 item and Phase 4 step 5.
   - BMAD's logical roles: the role table in [[docs/sdlc/operating-model|operating-model.md]]. BMAD's "start at the lowest level that holds the work" and its Ready-for-Development standard: Phase 4.
   - Ponytail's smallest-complete-change discipline and five pstack principles: the Phase 5 coding rules.
3. Candidates by level ([[docs/sdlc/tooling#Every tool considered|tooling.md]]): gstack `/qa` and `/review` at Level 3 for Phase 6 browser acceptance and as a second review lens; Impeccable as the primary UI skill, UI/UX Pro Max as design reference data and Unslop as a UI audit, all at Level 3.
4. `/security-review` (built into Claude Code) joins Level 1 as a conditional G5 item.

## Consequences

- No change to the planning flow, so nothing already written needs migrating.
- Skill name collisions are now a known risk: installing pstack replaced the Pocock `tdd` skill that `/implement` calls. Phase 0 step 3 checks the source of every required skill after each install, and the Pocock `tdd` must be reinstalled for Claude Code before the first feature.
- The skills installed for this comparison are not linked into Claude Code (they were installed for other harnesses). That is fine for candidates; anything adopted later must be linked and verified (Phase 0 step 3).
- Revisit this decision if: the work grows to several products or a team (BMAD), specs keep missing technical design detail that a separate plan document would hold (Spec Kit), or two retros show review or QA misses that a Level 3 tool would catch (gstack).
