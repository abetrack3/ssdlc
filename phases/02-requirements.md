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
| Product manager (agent) | PRD template, `/grill-me` | Drafts capabilities, stories, acceptance criteria, priorities; self-checks each area |
| Business analyst (agent) | requirements template, `/grill-with-docs` | Drafts business rules, NFRs, constraints, interfaces |
| You | — | Decide priorities and rules; approve at G2 |

## Steps

```mermaid
flowchart TB
    IN["Approved brief and glossary"]
    C["1. Functional areas and capabilities<br/>(CAP-nn, Must/Should/Could/Won't);<br/>open the phase work items"]

    subgraph AREA["One functional area at a time"]
        direction TB
        GR["Grill the area<br/>/grill-with-docs"]
        S["2. Stories and observable<br/>acceptance criteria per capability"]
        BR["3. Hard business rules<br/>(BR-nn), see below"]
        N["4. NFRs with targets (NFR-nn),<br/>constraints, external interfaces"]
        SC["5. Self-check the area"]
        GR --> S --> BR --> N --> SC
    end

    MORE{"More areas?"}
    G["6. Stress-test both drafts<br/>/grill-me"]
    G2{"7. Gate 2"}
    RT["8. Retro; promote<br/>process lessons"]
    OUT(["Approved PRD and requirements:<br/>Phase 3"])
    IN --> C --> GR
    SC --> MORE
    MORE -->|"Yes"| GR
    MORE -->|"No"| G --> G2
    G2 -->|"Revise"| GR
    G2 -->|"Approve"| RT --> OUT
```

1. **Functional areas and capabilities**: in [[docs/product/prd|docs/product/prd.md]] (from [[docs/sdlc/templates/prd|../templates/prd.md]]), group the product into its natural functional areas first (for example a customer-facing side and an administrative side), then list capabilities per area with IDs (`CAP-01`…) and a priority (Must / Should / Could / Won't). Every capability traces back only to these sections of the brief (one or more), and no other: the problem, the users, the vision, a success metric, a Scope item (In or Out (later)) or a risk. "How they cope today" is context for the problem (cite the problem instead), "Constraints and assumptions" become NFRs and constraints, not capabilities, and nothing traces to an Open question. Work through the carry-forward notes under Phase 2 as you go: each one becomes a capability, story, rule, NFR or interface in steps 1–4 and is marked taken up with where it went, or is dropped with your OK. A note that fails [[docs/sdlc/phases/02-requirements#The depth test|the depth test]] moves to Phase 4 instead. A note that is a design choice moves to Phase 3: it says how the product does something, not what it must do. "A refund can be partial" stays here; "the refund amount is sent in a header" moves.
   Then open the **phase work items** in the tracker: one for the phase, with a child for each functional area. They show what is left in a phase that has no tickets yet.

**Steps 2–5 run once per functional area**, ideally in a session of its own. Start each area with `/grill-with-docs` on that area alone: a focused session raises decisions that a pass over the whole product leaves for the gate to find. All areas share one branch and one PR, whose Ticket section says `Closes <phase work item>`. An area's work item is done when its draft and self-check are finished and its questions are answered, and the agent closes it then. The work item tracks the work; the decisions themselves go in the PRD and the requirements. When grilling or drafting changes what a term means, update the glossary in the same change (an approved meaning needs your OK).

2. **Stories and acceptance criteria**: for each capability in the area that isn't Won't, write user stories and acceptance criteria in Given/When/Then form. Every criterion must be observable (pass or fail is clear). Include at least one failure or edge case per Must capability. Cover every story: whatever it promises ("at once", "so that a leaked credential stops working") is checked by at least one criterion, because a promise no criterion checks gets decided in the code. Keep it at product level, by the depth test: per-feature detail comes in Phase 4. A Won't capability gets its stories and criteria when it is promoted.
   A capability's Notes cite the rules it uses by ID with a short name ("BR-04, the refund window") and don't restate them. A criterion may use a rule's value, but it cites the rule beside it: "refused after 30 days (BR-04, the refund window)".
3. **Business rules**: in [[docs/product/requirements|docs/product/requirements.md]] (from [[docs/sdlc/templates/requirements|../templates/requirements.md]]), list the rules the domain imposes that pass the depth test, with IDs (`BR-01`…). Under "Applies to", name at least one capability that owns the rule. "All" doesn't count as an owner: a rule about everything still names the capability whose criteria check it. The list is a starting point and doesn't have to be complete: Phase 4 matches every rule to each capability as it is specified ([[docs/sdlc/phases/04-planning#Matching the rules|Matching the rules]]).
   A rule is written only here. When the two documents disagree, the requirements win for rules, and the PRD wins for capabilities, stories and acceptance criteria. Changing a rule includes updating every criterion that cites it, in the same change.
   When a rule, or a permission table, describes an action that no story includes ("a suspended account can be reinstated"), add a story and a criterion for it to the capability that owns it, because a spec starts from stories and criteria and would miss an action that exists only in a rule. A criterion that checks only that the action is refused doesn't count: one must check that it succeeds. A broad story counts only when it plainly includes the action ("change my notification settings" includes turning one off; "cancel or refund an order" doesn't include refunding one item). Use the method in "Finding the hard business rules" to find the hard ones.
4. **NFRs, constraints, interfaces**: NFRs with a measurable target or a binary check (`NFR-01`…), using the ISO 25010 categories as a checklist (performance, security and privacy, reliability and availability, usability and accessibility, maintainability, portability, compatibility, localisation). Then constraints (platforms, regulation, budgets) and external interfaces (payment, delivery, identity, data sources). Write what the area needs, and settle the ones that cover the whole product with the last area.
5. **Self-check**: in the same session, read the area's draft back and fix what is missing, so the gate doesn't have to find it:
   - every story is covered by a criterion that checks what it promises;
   - every action a rule or permission table describes has a story, and a criterion that checks it succeeds;
   - every capability's brief link is from the list in step 1;
   - no wording is vague enough to be read two ways.

   A missing decision goes to you at once, as grilling. This is no gate check: it gives no verdict, so it doesn't need a fresh session.
6. **Stress-test**: once every area is drafted, run `/grill-me` against both whole drafts to hunt for missing cases, untestable wording, and contradictions between areas. Fix what it finds.
7. **Gate**: run the gate loop for Gate 2 ([[docs/sdlc/gates#Running a gate|gates.md › Running a gate]]). When it ends, you decide with `/gate 2`.
8. **Retro**: before the next phase starts, write `docs/retros/YYYY-MM-DD-phase-2-requirements.md` from [[docs/sdlc/templates/retro|../templates/retro.md]], or finish the file the gate started, and decide its process lessons. The approved ones are promoted together, as one process change ([[docs/sdlc/README#Improving the process|Improving the process]]). `/retro` is optional here. The retro comes now because the next phase should run on the corrected process.

## The depth test

Phase 2 settles what the whole product must do. A rule or a question belongs here if at least one of these holds:

- it changes what a user can do across the product;
- Phase 3 must design around it: the data model, the permission or security model, an external interface or an NFR target;
- more than one capability depends on it.

Otherwise it is detail inside one capability. File it in the [[docs/sdlc/templates/carry-forward|carry-forward notes]] under Phase 4, where that capability's spec takes it up. "Who may refund an order" passes the test. "Which refund is shown first when two have the same date" doesn't.

A grilling question that fails the test is filed, not asked, unless you say "decide it now". When in doubt, defer it, unless changing the answer after Phase 3 would be expensive.

## Finding the hard business rules

Some rules hide inside an innocent-looking capability, and an agent will silently pick one interpretation. Hunt for them deliberately:

- **Shared underlying resources.** When several sellable items draw on one underlying stock, budget, seat or quota, modelling each item with independent stock lets you oversell the shared resource. Write the rule: what is the real unit of stock, and how does each item consume it?
- **Conversions and partial units.** Anything sold or consumed in fractions, sizes or bundles: what is the conversion, what is lost (waste, rounding), and what is the cost per unit?
- **State and lifecycle.** Orders, bookings, subscriptions: which states exist, which transitions are allowed, who may trigger each, and what happens on cancel or refund?
- **Money.** Rounding, currency, taxes, discounts stacking, refunds.
- **Time.** Time zones, cut-off times, expiry, scheduling conflicts.
- **Identity and permission.** Who can see or change what, and what an anonymous user can do.

Each rule found that passes the depth test goes into the requirements with an ID and a capability that owns it; the rest go to the carry-forward notes under Phase 4. If a rule that belongs here can't be settled yet, it goes to Open questions with the decision owner; it is never left for the code to decide.

## Traceability

The IDs *are* the traceability matrix: feature specs cite CAP/BR/NFR IDs, tickets cite their spec, and PRs cite their ticket ([[docs/sdlc/artifacts#IDs and traceability|artifacts.md › IDs and traceability]]). Add a separate matrix only when following these links stops being enough.

## Outputs

| Artifact | Path | Template |
|---|---|---|
| PRD | [[docs/product/prd\|docs/product/prd.md]] | [[docs/sdlc/templates/prd\|prd.md]] |
| Requirements (lightweight SRS) | [[docs/product/requirements\|docs/product/requirements.md]] | [[docs/sdlc/templates/requirements\|requirements.md]] |
| Phase work items | the tracker | — |
| Phase retro | `docs/retros/YYYY-MM-DD-phase-2-requirements.md` | [[docs/sdlc/templates/retro\|retro.md]] |

Next consumers: the architect and UX designer roles in Phase 3, and the planner in Phase 4.

## Done when

Every Must capability has observable acceptance criteria, every NFR has a number or a pass/fail check, business rules have IDs and no contradictions, out-of-scope is explicit, every carry-forward note under Phase 2 is taken up, moved to Phase 3 or 4, or dropped, every area's work item is done, Gate 2 is approved, and the phase's retro is written with its lessons decided.

## Gate

[[docs/sdlc/gates#G2 Requirements|G2 Requirements]]

## Common failure modes

| Failure | Sign | Prevention |
|---|---|---|
| Untestable criteria | "Fast", "easy", "secure" with no number | Each criterion pass/fail; each NFR a target |
| Implementation in the PRD | Tables, frameworks or endpoints in product requirements | PRD says what; Phase 3 says how |
| Hidden business rule | A rule appears for the first time in code review | The hunt in "Finding the hard business rules" |
| Spec detail in requirements | Rules about how one edge case behaves inside one capability | The depth test; file them for Phase 4 |
| Drafting at the gate | Gate runs keep raising new decisions | Grill and self-check one area at a time |
| Everything is Must | No Should or Could at all | Must means "the first release fails without it" |
| Happy path only | No failure or edge cases | One failure case per Must capability |

## Lessons

None yet.
