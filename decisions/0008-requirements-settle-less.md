---
date: 2026-12-23
status: accepted
---

# 0008: Phase 2 settles product-wide rules, and Phase 4 matches rules to each capability

Phase 2 asked for a complete list, on every business rule, of the capabilities it applies to. That is a table of every rule by every capability, kept by hand in prose, and each gate check found a few more missing entries. Nothing kept detail about a single capability out of the requirements either, and each such rule made the table larger. The whole product was grilled at once, so decisions that a session on one area would have raised came up at the gate, one or two at a time.

Now Phase 2 works one functional area at a time, with a self-check after each. A depth test decides what belongs there. A rule names at least one capability that owns it, and Phase 4 matches all the rules to one capability while writing its spec, where the complete list is needed.

## Considered options

- **Keep the complete list and check it with a script.** Rejected for now: a script can match citations, but not a rule that limits an action without being cited. Scripted checks also belong to Level 2.
- **Drop "Applies to" and build the list from the PRD's citations.** Rejected: a rule nobody cites would have no owner, and nothing would show it.
- **Restate each rule in the PRD where it applies.** Rejected: the copies drift apart. The PRD cites rules by ID with a short name, and the requirements win when they disagree.
- **Defer nothing, so that Phase 3 has every detail.** Rejected: design needs the rules that shape data, permissions, interfaces and targets, which the depth test keeps.

## Consequences

- **Docs changed:** Phase 2 (steps, the depth test), Phase 4 (matching the rules), G2 and G4 in gates.md, the PRD and requirements templates, and the tracker contract, which gains phase work items.
- **G2 still checks** that every story has a criterion and every action a rule describes has a story and a criterion.
- **Watch for:** rules missed at G4, and Phase 4 questions that turn out to need a design change. The second means the depth test defers too much.
