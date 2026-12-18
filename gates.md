---
maturity: draft
---
# Gates

A gate is the point where an artifact stops being a draft and becomes something later work can build on. Gates stop agents from building on assumptions you never approved. Agents prepare the evidence; **you approve**. Run a gate with `/gate <N>`.

## Gate flow

```mermaid
flowchart TB
    START(["New product or major initiative"])
    G1["G1 BUSINESS<br/>Is the problem worth solving?<br/>Are scope and success metrics clear?"]
    G2["G2 REQUIREMENTS<br/>Are requirements testable?<br/>Are business rules and NFRs clear?"]
    G3["G3 DESIGN<br/>Are architecture, UX, data, security<br/>and test decisions sound?"]
    G4["G4 TASK<br/>Is the slice small and fully specified?"]
    G5["G5 QUALITY<br/>Do tests pass? Does the change<br/>satisfy its spec?"]
    G6["G6 RELEASE<br/>Are acceptance, rollback and<br/>operational checks ready?"]
    F1["Revise business assumptions"]
    F2["Clarify or revise requirements"]
    F3["Revise architecture or UX"]
    F4["Rework the feature plan"]
    F5["Fix code, tests or spec"]
    F6["Resolve release blockers"]
    DONE(["Released; Phase 7 watches it"])

    START --> G1
    G1 -->|"Approved"| G2
    G1 -->|"Revise"| F1 --> G1
    G2 -->|"Approved"| G3
    G2 -->|"Revise"| F2 --> G2
    G3 -->|"Approved"| G4
    G3 -->|"Revise"| F3 --> G3
    G4 -->|"Approved"| G5
    G4 -->|"Revise"| F4 --> G4
    G5 -->|"Passed"| G6
    G5 -->|"Failed"| F5 --> G5
    G6 -->|"Approved"| DONE
    G6 -->|"Blocked"| F6 --> G6
    G5 -. "next ticket" .-> G4
```

G1–G3 run once per product (and again on a major change). G4 and G5 run for every feature and ticket. G6 runs per release.

## How a gate runs

1. The agent checks every item below against the actual artifacts and reports each one as pass, fail or n/a, with the file and section as evidence. A verdict without a citation counts as a fail.
2. You decide: **approve**, **approve with accepted risks** (listed in the artifact's Open questions as "accepted risk"), or **revise**.
3. On approval, the agent sets `status: approved` and `approved: YYYY-MM-DD` in each artifact's frontmatter (ADRs: `status: accepted`). From then on, edits ask first.

**Proportional approval**: typo fixes, formatting and wording that doesn't change meaning don't need a gate. Adding a term to an approved glossary doesn't either; changing or removing an approved term's meaning needs your OK. A change to scope, a business rule, an NFR, a security boundary, an accepted ADR, or a high-impact data operation always goes back through its gate.

## Evidence and approver per gate

| Gate | Evidence | Approver | Checked by |
|---|---|---|---|
| G1 Business | brief, glossary | you | `/gate 1` |
| G2 Requirements | PRD, requirements | you | `/gate 2` |
| G3 Design | architecture, ADRs, UX flows, test strategy, coding standards | you | `/gate 3` |
| G4 Task | feature spec, tickets | you (or a written delegation policy at Level 6) | `/gate 4` |
| G5 Quality | PR, CI results, `/code-review` output, security review when required | you | `/gate 5` |
| G6 Release | release record (acceptance results, rollback plan, notes), staging build | you | `/gate 6` |

## G1 Business

Evidence: [[docs/product/brief|docs/product/brief.md]], [[GLOSSARY|GLOSSARY.md]]

- [ ] The problem is stated from the user's side, along with how they cope today
- [ ] Target users are specific enough to picture one person
- [ ] At least one success metric that could actually be measured, with its source
- [ ] Scope and out-of-scope are both stated. Scope stays at headline level: detail meant for later phases is in the carry-forward notes, not the brief
- [ ] Constraints, assumptions and risks are listed, each risk with how you'd notice it early
- [ ] Open questions are either answered or explicitly accepted as risks
- [ ] Key terms are in the glossary, and the glossary has frontmatter so it can be approved

## G2 Requirements

Evidence: [[docs/product/prd|docs/product/prd.md]], [[docs/product/requirements|docs/product/requirements.md]]

- [ ] Every capability has an ID, a priority and acceptance criteria. A Won't capability needs only an ID and a brief link; its stories and criteria are written when it is promoted
- [ ] Every acceptance criterion can be observed (pass/fail is clear), including at least one failure or edge case per Must capability
- [ ] Every user story is covered by at least one acceptance criterion: whatever a story promises ("at once", "so that a leaked credential stops working") is checked by a criterion. A promise no criterion checks is a rule left for the code to decide
- [ ] Every action a business rule or a permission table describes ("a suspended account can be reinstated", "an order can be edited after it is placed") appears in the stories and acceptance criteria of the capability that owns it. A spec starts from stories and criteria, so an action that exists only in a rule gets built by guesswork or not at all. An action counts as covered only when a criterion checks that it succeeds: a criterion that checks only its refusal doesn't cover it. A story covers an action when it names the action or plainly includes it: "change my notification settings" includes turning one notification off, but "cancel or refund an order" doesn't include refunding one item of it
- [ ] Every NFR has a measurable target or a binary check
- [ ] Business rules are listed with IDs, cite every capability they apply to, and don't contradict each other. A rule applies to a capability, and its "Applies to" lists it, when the capability's acceptance criteria or Notes cite it, when its criteria describe the rule's effect or bring it in by naming a group ("the same rules as any upload"), or when the rule constrains what one of the capability's actions does. A rule that defines a quantity (a total, a count, a balance) constrains every action that changes that quantity, not only the actions that check or report it. Check both directions: from each capability to its rules, and from each rule to every capability whose actions it constrains. A capability that only presents actions other capabilities own (for example, a user interface over them) lists a rule only when its own criteria or Notes cite or describe it. It gets the other rules through the capabilities whose actions it presents.
- [ ] Every capability traces back only to these sections of the approved brief (one or more), and no other: the problem, the users, the vision, a success metric, a Scope item (In or Out (later)) or a risk. The other sections are excluded: "How they cope today" is context for the problem (cite the problem instead), "Constraints and assumptions" become NFRs and constraints, not capabilities, and nothing traces to an Open question. Adding a section to this list is a process change: it needs your approval and a CHANGELOG entry
- [ ] External interfaces and constraints are listed
- [ ] Out-of-scope is explicit
- [ ] Every carry-forward note under Phase 2 is taken up (with where it went) or dropped with your OK

## G3 Design

Evidence: [[docs/architecture|docs/architecture.md]], `docs/adr/`, [[docs/product/ux-flows|docs/product/ux-flows.md]], `docs/quality/test-strategy.md`, `CODING_STANDARDS.md`

- [ ] The stack ADR is accepted; every other hard-to-reverse choice has an ADR
- [ ] Every NFR maps to a design element
- [ ] The data model covers every Must capability and every business rule that constrains data
- [ ] Interfaces (internal and external) are described as contracts
- [ ] The threat list covers the data the product stores and every external boundary
- [ ] Every Must capability has a user flow (n/a for products without a user interface)
- [ ] The test strategy names test levels, the test runner, and what runs in CI
- [ ] `CODING_STANDARDS.md` exists with the stack conventions and architectural boundaries, and brings in the Phase 5 coding rules
- [ ] The walking skeleton and the deployment target are described
- [ ] Every carry-forward note under Phase 3 is taken up (with where it went) or dropped with your OK

## G4 Task

Evidence: the feature spec and tickets in the tracker

- [ ] The spec cites its CAP, BR and NFR IDs and the relevant ADRs, and uses glossary terms
- [ ] Test seams are agreed
- [ ] Every acceptance criterion of the capability is covered by at least one ticket
- [ ] Every ticket meets the [[docs/sdlc/phases/04-planning#Ticket contract|ticket contract]] and is a vertical slice that can be verified on its own
- [ ] Spec, tickets, PRD and requirements are consistent: no ticket contradicts a business rule, NFR or ADR, and nothing in the spec is missing from the tickets
- [ ] Blocking edges are correct; the first ticket can start now
- [ ] Every carry-forward note under Phase 4 that concerns this capability is taken up in the spec or dropped with your OK

## G5 Quality

Evidence: the PR, CI results, `/code-review` output

- [ ] Every ticket acceptance criterion is met, each with a test or a recorded manual check
- [ ] Tests, typecheck and lint are green in CI
- [ ] `/code-review` Spec and Standards findings are fixed or explicitly accepted
- [ ] Changes touching authentication, authorisation, personal data, payments, secrets or an external boundary have a `/security-review` with findings fixed or accepted
- [ ] Spec discrepancies are resolved in the spec, not just in the code
- [ ] No approved artifact changed without approval
- [ ] Docs are updated where behaviour or decisions changed (including AGENTS.md commands and runbooks)

## G6 Release

Evidence: the release record `docs/releases/vX.Y.Z.md` (from [[docs/sdlc/templates/release|templates/release.md]]), the staging or preview build

- [ ] The release lists every PR and CAP it ships, and each was merged through G5
- [ ] The release candidate passes the acceptance list on staging or preview, with results recorded
- [ ] Regression suite and the NFR checks named in the test strategy pass, with results recorded
- [ ] Database migrations are listed; destructive ones have a tested backup and restore
- [ ] The rollback plan exists and was rehearsed on staging
- [ ] Monitoring and alerts for the changed areas are in place (Phase 7)
- [ ] Release notes for users are written
- [ ] Open defects are either fixed or accepted as known issues in the notes

## Definition of Ready and Done

**Definition of Ready** (a ticket may start when):

- It has passed G4 and all its blockers are merged.
- It meets the ticket contract: acceptance criteria, what must not change, constraints, verification commands.
- Any question it raises is answered in the spec, not in chat.

**Definition of Done** (a ticket is done when):

- Every acceptance criterion has a passing test or a recorded manual check.
- Tests, typecheck and lint pass locally and in CI.
- `/code-review` ran and its findings are fixed or accepted; `/security-review` ran if required by G5.
- Docs, AGENTS.md commands and runbooks are updated where behaviour changed.
- The PR passed G5 and is merged, and the ticket is done in the tracker (the merge does this through the PR's `Closes` line; check it did). For the last ticket of a feature, the retro is saved.

**Definition of Done for a release:** G6 approved, deployed, post-deploy smoke test passed, release record complete.

## Change control

What happens when something already approved needs to change:

| Change | Goes back to | How |
|---|---|---|
| Problem, users, scope or success metric | G1 | Edit the brief (the hook asks), set `status: review`, re-run `/gate 1`, then re-check downstream artifacts |
| Capability, acceptance criterion, business rule, NFR | G2 | Edit PRD or requirements, `status: review`, `/gate 2`; open specs and tickets that cite the ID are updated next |
| Architecture, stack, data model, security boundary | G3 | A new ADR (superseding the old one if needed), architecture update, `/gate 3` |
| Spec wrong or incomplete during build | G4 | [[docs/sdlc/phases/05-build#Spec discrepancy\|Spec discrepancy]]: record, decide, update the spec, then the code |
| Defect found after merge | G5 | New ticket; fix through the normal loop |
| Release blocked | G6 | Fix, or drop the PR from the release, and re-run the checks |
| The process itself | — | Propose an edit to `docs/sdlc/` with a CHANGELOG entry; you approve |

A change that arrives in a chat is not a change until it is written into the artifact and re-approved.
