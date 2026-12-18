---
maturity: draft
---

# Phase 2: Requirements

## Purpose

Turn the approved brief into what the product must do (**capabilities**, with stories and acceptance criteria) and how well it must do it (**business rules** and **non-functional requirements**), written so that each one can be tested.

## Why it matters

A requirement nobody can test can't be verified, by you or by an agent. NFRs left unstated (speed, privacy, offline use, accessibility) still get decided, just by accident inside the code. And the business rules that look obvious are where agents most often invent behaviour: settle them here, before anyone designs a data model around a wrong assumption.

## Entry criteria

- Approved [[docs/product/brief|docs/product/brief.md]] (G1) and [[GLOSSARY|GLOSSARY.md]].
- The [[docs/sdlc/templates/carry-forward|carry-forward notes]] under Phase 2 (`docs/product/carry-forward.md`), if any.

## Roles

| Role | Played with | Does |
|---|---|---|
| Product manager (agent) | PRD template, `/grill-me` | Drafts capabilities, stories, acceptance criteria, priorities |
| Business analyst (agent) | requirements template, `/grill-with-docs` | Drafts business rules, NFRs, constraints, interfaces |
| You | — | Decide priorities and rules; approve at G2 |

## Steps

```mermaid
flowchart TB
    IN["Approved brief and glossary"]
    C["1. Capabilities with IDs and priorities<br/>(CAP-nn, Must/Should/Could/Won't)"]
    S["2. Stories and observable<br/>acceptance criteria per capability"]
    BR["3. Hard business rules<br/>(BR-nn), see below"]
    N["4. NFRs with targets (NFR-nn),<br/>constraints, external interfaces"]
    G["5. Stress-test both drafts<br/>/grill-me"]
    G2{"6. /gate 2"}
    OUT(["Approved PRD and requirements:<br/>Phase 3"])
    IN --> C --> S --> BR --> N --> G --> G2
    G2 -->|"Revise"| C
    G2 -->|"Approve"| OUT
```

1. **Capabilities**: in [[docs/product/prd|docs/product/prd.md]] (from [[docs/sdlc/templates/prd|../templates/prd.md]]), list capabilities with IDs (`CAP-01`…) and a priority (Must / Should / Could / Won't). Group the product into its natural functional areas first (for example a customer-facing side and an administrative side), then list capabilities per area. Every capability traces back only to these sections of the brief (one or more), and no other: the problem, the users, the vision, a success metric, a Scope item (In or Out (later)) or a risk. "How they cope today" is context for the problem (cite the problem instead), "Constraints and assumptions" become NFRs and constraints, not capabilities, and nothing traces to an Open question. Work through the carry-forward notes under Phase 2 as you go: each one becomes a capability, story, rule, NFR or interface in steps 1–4 and is marked taken up with where it went, or is dropped with your OK.
2. **Stories and acceptance criteria**: for each capability that isn't Won't, write user stories and acceptance criteria in Given/When/Then form. Every criterion must be observable (pass or fail is clear). Include at least one failure or edge case per Must capability. Cover every story: whatever it promises ("at once", "so that a leaked credential stops working") is checked by at least one criterion, because a promise no criterion checks gets decided in the code. Keep it at product level: per-feature detail comes in Phase 4. A Won't capability gets its stories and criteria when it is promoted.
3. **Business rules**: in [[docs/product/requirements|docs/product/requirements.md]] (from [[docs/sdlc/templates/requirements|../templates/requirements.md]]), list the rules the domain imposes, with IDs (`BR-01`…) and every capability they apply to. A rule applies to a capability when the capability's acceptance criteria or Notes cite it, when its criteria describe the rule's effect or bring it in by naming a group ("the same rules as any upload"), or when the rule constrains what one of the capability's actions does: list each one, because a later spec finds its rules through this column. A rule that defines a quantity (a total, a count, a balance) constrains every action that changes that quantity, not only the actions that check or report it. Check both directions. Citations can be matched mechanically from capability to rule; the other direction needs a pass over each rule, asking which capabilities' actions it constrains. A capability that only presents actions other capabilities own (for example, a user interface over them) lists a rule only when its own criteria or Notes cite or describe it. It gets the other rules through the capabilities whose actions it presents. When a rule, or a permission table, describes an action that no story includes ("a suspended account can be reinstated"), add a story and a criterion for it to the capability that owns it, because a spec starts from stories and criteria and would miss an action that exists only in a rule. A criterion that checks only that the action is refused doesn't count: one must check that it succeeds. A broad story counts only when it plainly includes the action ("change my notification settings" includes turning one off; "cancel or refund an order" doesn't include refunding one item). Use the method in the next section to find the hard ones.
4. **NFRs, constraints, interfaces**: NFRs with a measurable target or a binary check (`NFR-01`…), using the ISO 25010 categories as a checklist (performance, security and privacy, reliability and availability, usability and accessibility, maintainability, portability, compatibility, localisation). Then constraints (platforms, regulation, budgets) and external interfaces (payment, delivery, identity, data sources).
5. **Stress-test**: run `/grill-me` against both drafts to hunt for missing cases, contradictions and untestable wording. Fix what it finds.
6. **Gate**: run `/gate 2`.

## Finding the hard business rules

Some rules hide inside an innocent-looking capability, and an agent will silently pick one interpretation. Hunt for them deliberately:

- **Shared underlying resources.** When several sellable items draw on one underlying stock, budget, seat or quota, modelling each item with independent stock lets you oversell the shared resource. Write the rule: what is the real unit of stock, and how does each item consume it?
- **Conversions and partial units.** Anything sold or consumed in fractions, sizes or bundles: what is the conversion, what is lost (waste, rounding), and what is the cost per unit?
- **State and lifecycle.** Orders, bookings, subscriptions: which states exist, which transitions are allowed, who may trigger each, and what happens on cancel or refund?
- **Money.** Rounding, currency, taxes, discounts stacking, refunds.
- **Time.** Time zones, cut-off times, expiry, scheduling conflicts.
- **Identity and permission.** Who can see or change what, and what an anonymous user can do.

Each rule found goes into the requirements with an ID and the capabilities it constrains. If a rule can't be settled yet, it goes to Open questions with the decision owner; it is never left for the code to decide.

## Traceability

The IDs *are* the traceability matrix: feature specs cite CAP/BR/NFR IDs, tickets cite their spec, and PRs cite their ticket ([[docs/sdlc/artifacts#IDs and traceability|artifacts.md › IDs and traceability]]). Add a separate matrix only when following these links stops being enough.

## Outputs

| Artifact | Path | Template |
|---|---|---|
| PRD | [[docs/product/prd\|docs/product/prd.md]] | [[docs/sdlc/templates/prd\|prd.md]] |
| Requirements (lightweight SRS) | [[docs/product/requirements\|docs/product/requirements.md]] | [[docs/sdlc/templates/requirements\|requirements.md]] |

Next consumers: the architect and UX designer roles in Phase 3, and the planner in Phase 4.

## Done when

Every Must capability has observable acceptance criteria, every NFR has a number or a pass/fail check, business rules have IDs and no contradictions, out-of-scope is explicit, every carry-forward note under Phase 2 is taken up or dropped, and Gate 2 is approved.

## Gate

[[docs/sdlc/gates#G2 Requirements|G2 Requirements]]

## Common failure modes

| Failure | Sign | Prevention |
|---|---|---|
| Untestable criteria | "Fast", "easy", "secure" with no number | Each criterion pass/fail; each NFR a target |
| Implementation in the PRD | Tables, frameworks or endpoints in product requirements | PRD says what; Phase 3 says how |
| Hidden business rule | A rule appears for the first time in code review | The hunt in "Finding the hard business rules" |
| Everything is Must | No Should or Could at all | Must means "the first release fails without it" |
| Happy path only | No failure or edge cases | One failure case per Must capability |

## Lessons

None yet.
