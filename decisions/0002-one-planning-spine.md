---
date: 2026-11-30
status: accepted
---

# 0002: One planning flow: the Matt Pocock skills

Two installed skill sets each offered a complete idea → plan → implement flow: Superpowers (brainstorming → writing-plans → executing-plans) and Matt Pocock's (grill → to-spec → to-tickets → implement). Running both produces competing plans and specs, the "two sources of truth" failure. We adopted Matt Pocock's set as the only planning flow. It is built around a spec in an issue tracker and vertical-slice tickets, and it maintains a glossary and ADRs, which matches this process's artifact model.

## Considered options

- **Superpowers as the flow**: strong execution discipline, but its plans are session documents rather than tracked artifacts.
- **BMAD**: a full role-based framework; it would have been a third flow with its own artifact set.

## Consequences

- The competing skills are hidden through `skillOverrides` in `.claude/settings.json` (listed in [[docs/sdlc/tooling|tooling.md]]), and Superpowers' quality skills are kept.
- The process follows the Matt Pocock skills' file conventions (root [[GLOSSARY|GLOSSARY.md]], `docs/adr/`, specs in the tracker) instead of inventing its own.
- BRD/PRD/SRS-level product docs aren't covered by those skills, so Phases 1–3 add [[docs/product/brief|brief.md]], [[docs/product/prd|prd.md]], [[docs/product/requirements|requirements.md]] and [[docs/architecture|architecture.md]].
