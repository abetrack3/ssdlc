---
maturity: draft
---
# Gates

A gate is the point where an artifact stops being a draft and becomes something later work can build on. Gates stop agents from building on assumptions you never approved. Agents prepare and check the evidence; **you approve**. Agents check a gate with `/gate-check <N>`, and you approve it with `/gate <N>`.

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

## Running a gate

A gate has two parts: a **check**, which agents run, and an **approval**, which only you give. They are apart because a session that wrote or fixed an artifact checks what it remembers, not what the text says ([[docs/sdlc/decisions/0007-gate-checks-run-fresh|0007]]).

### The check

`/gate-check <N>` runs in a fresh `gate-checker` subagent. It can only read, and it gets the gate number and nothing from the conversation. The session running the gate never does the check itself. If the `gate-checker` agent isn't loaded, Claude Code runs the skill in a general agent that can write, so the check stops without giving a verdict. Start a new session, which loads the agent, and run it again. A stopped check doesn't count as a run.

The check reads the artifacts on the gate's Approves and Reads lines. It gives every item one verdict, with the file and section as evidence:

- **pass**, **fail** or **n/a**. A verdict without a citation counts as a fail. An item whose only gap is already recorded in the artifact as an accepted risk passes, and its verdict names that risk.
- **unclear**, when the item itself can be read two ways and the verdict depends on which. You pick the reading for this gate; fixing the item's wording is a process lesson.

Each finding also gets one category from [[docs/sdlc/gates#Finding categories|Finding categories]].

**Evidence outside the repository.** The checker reads only files. When evidence lives in the tracker, a PR or CI, the session first copies it word for word into a temporary folder that isn't committed, and passes that folder: `/gate-check 4 <folder>`. It copies, and never summarises, because a summary brings back the bias the fresh check removes.

### The loop

One session runs the whole gate, and you step in only for decisions:

1. **Check.** The first run is two separate checks with their findings merged, because one check misses things another finds. Every later run is one check. Each run covers the whole checklist and is told nothing about earlier runs.
2. **Sort.** Each finding goes where its category sends it. The check assigns the category, and the session changes one only with your OK.
3. **Fix and ask.** The session fixes what needs no decision and asks you about the rest in one batch.
4. **Repeat or stop.** If the run had a blocking finding, fix it and go back to 1. If it had none, the loop ends. Fixes for non-blocking findings don't need another run: the final report lists them.
5. **Limit.** After three runs with blocking findings, stop. The session says why the gate keeps finding them (for example, an earlier step was skipped), and you decide how to go on.

The **final report** gives each item's verdict and evidence, the fixes made since the last check, the accepted risks, the process lessons saved and the notes moved to a later phase. It names what every ID means.

### Finding categories

| Category | What it is | What happens to it |
|---|---|---|
| Cross-reference | A missing or wrong link between two items, such as a rule that names the wrong capability | The agent fixes it |
| Missing decision | Something nobody has settled | You decide it, or accept it as a risk |
| Missing coverage | A story, criterion, or failure case that should exist and doesn't | The agent writes it when the decision exists; otherwise it is a missing decision |
| Observation | Worth knowing, but neither a failure nor a process lesson | Listed in the report |
| Process lesson | The process itself is wrong or unclear | Saved to the retro file ([[docs/sdlc/README#Improving the process\|Improving the process]]) |
| Contradiction | Two statements that can't both be true, or a term used differently from the glossary | The agent corrects drift from a source of truth. Otherwise you decide which side changes, and always for a glossary term |
| Vague wording | The decision exists, but the text doesn't pin it down | The agent rewords it |
| Traceability | A missing or wrong link to the artifact upstream | The agent fixes the link. If nothing upstream asks for the item, it is scope creep: you decide |
| Later phase | Detail that belongs to a phase still to come | Moved to the carry-forward notes |

A finding **blocks** when a checklist item fails because of it, when it needs your decision, or when it is scope creep. Drift from a source of truth doesn't block unless a checklist item fails because of it: the agent corrects the copy to match the source. Observations, process lessons and later-phase findings never block.

For rules, the source of truth is the requirements. For capabilities, stories and acceptance criteria, it is the PRD.

### The approval

Only you start `/gate <N>`. It shows the final report, and you decide: **approve**, **approve with accepted risks** (listed in the artifact's Open questions as "accepted risk"), or **revise**. If the artifacts changed after the last check in a way the report doesn't list, the loop runs again first.

On approval, the agent makes one **approval commit** that:

- sets `status: approved` and `approved: YYYY-MM-DD` in the frontmatter of each artifact on the gate's **Approves** line (ADRs: `status: accepted`), and in no other. From then on, edits ask first.
- updates the status in the project's `README.md`, at G1, G2, G3 and G6.
- marks each artifact approved for the first time as created in the artifact map (`docs/README.md`).

**Proportional approval**: typo fixes, formatting and wording that doesn't change meaning don't need a gate. Adding a term to an approved glossary doesn't either; changing or removing an approved term's meaning needs your OK. A change to scope, a business rule, an NFR, a security boundary, an accepted ADR, or a high-impact data operation always goes back through its gate.

## Evidence and approver per gate

Each gate below lists its evidence on two lines. **Approves** names the artifacts whose status changes on approval. **Reads** names what the items also need, which this gate never approves. Every artifact an item names is on one of the two lines.

| Gate | Approves | Checked by | Approver | Approved with |
|---|---|---|---|---|
| G1 Business | brief, glossary | `/gate-check 1` | you | `/gate 1` |
| G2 Requirements | PRD, requirements | `/gate-check 2` | you | `/gate 2` |
| G3 Design | architecture, ADRs, UX flows, test strategy, coding standards | `/gate-check 3` | you | `/gate 3` |
| G4 Task | feature spec, tickets | `/gate-check 4` | you (or a written delegation policy at Level 6) | `/gate 4` |
| G5 Quality | PR | `/gate-check 5` | you | `/gate 5` |
| G6 Release | release record | `/gate-check 6` | you | `/gate 6` |

## G1 Business

**Approves:** [[docs/product/brief|docs/product/brief.md]], [[GLOSSARY|GLOSSARY.md]]
**Reads:** the carry-forward notes (`docs/product/carry-forward.md`), the sources the brief cites

- [ ] The problem is stated from the user's side, along with how they cope today
- [ ] Target users are specific enough to picture one person
- [ ] At least one success metric that could actually be measured, with its source
- [ ] Scope and out-of-scope are both stated. Scope stays at **headline level**: detail meant for later phases is in the carry-forward notes, not the brief
- [ ] Constraints, assumptions and risks are listed, each risk with how you'd notice it **early**
- [ ] Open questions are either answered or explicitly accepted as risks
- [ ] **Key terms** are in the glossary and used as it defines them, and the glossary has frontmatter so it can be approved
- [ ] The brief matches the sources it cites. Every claim it attributes to a source is supported by that source. Where a sentence mixes a sourced claim with your own knowledge, the citation shows which part it covers. Claims from your own knowledge carry no citation and aren't checked against sources. Every risk, constraint or warning a cited source states is in the brief (as a risk, constraint or assumption) or is set aside in it with a reason. An engineering limit, such as a maximum size, a rate or a speed, may go to the carry-forward notes instead

What the words in these items mean:

- **Headline level**: a Scope item names a capability or an area in one line. A condition, a number or an interface detail goes to the carry-forward notes. The item may add a short clause that explains what the capability is, as long as the clause holds no value or condition that a later phase would settle. "Gift cards, bought by one customer for another to spend" is headline level; "a gift card expires after 12 months" is a note for Phase 2.
- **Key terms**: words the brief uses with a product-specific meaning, or that a reader could take two ways. "Order" is one if it could mean either a request or a paid purchase.
- **Early**: each risk names something you could observe before serious harm, while there is still time to act. For "customers don't trust the quality", that is refund requests rising above 5% of orders. The brief names the signal; its exact threshold may wait for Phase 2.

## G2 Requirements

**Approves:** [[docs/product/prd|docs/product/prd.md]], [[docs/product/requirements|docs/product/requirements.md]]
**Reads:** the brief, the glossary, the carry-forward notes

- [ ] Every capability has an ID, a priority and acceptance criteria. A Won't capability needs only an ID and a brief link; its stories and criteria are written when it is promoted
- [ ] Every acceptance criterion can be observed (pass/fail is clear), including at least one failure or edge case per Must capability
- [ ] Every user story is covered by at least one acceptance criterion: whatever a story promises ("at once", "so that a leaked credential stops working") is checked by a criterion. A promise no criterion checks is a rule left for the code to decide
- [ ] Every action a business rule or a permission table describes ("a suspended account can be reinstated", "an order can be edited after it is placed") appears in the stories and acceptance criteria of the capability that owns it. A spec starts from stories and criteria, so an action that exists only in a rule gets built by guesswork or not at all. An action counts as covered only when a criterion checks that it succeeds: a criterion that checks only its refusal doesn't cover it. A story covers an action when it names the action or plainly includes it: "change my notification settings" includes turning one notification off, but "cancel or refund an order" doesn't include refunding one item of it
- [ ] Every NFR has a measurable target or a binary check
- [ ] Business rules are listed with IDs, don't contradict each other, and each names at least one capability that owns it under "Applies to". "All" doesn't count as an owner: a rule about everything still names the capability whose criteria check it. That list is a starting point, not a complete one: matching every rule to a capability happens in Phase 4, one capability at a time, and is checked at G4
- [ ] Every capability traces back only to these sections of the approved brief (one or more), and no other: the problem, the users, the vision, a success metric, a Scope item (In or Out (later)) or a risk. The other sections are excluded: "How they cope today" is context for the problem (cite the problem instead), "Constraints and assumptions" become NFRs and constraints, not capabilities, and nothing traces to an Open question. Adding a section to this list is a process change: it needs your approval and a CHANGELOG entry
- [ ] External interfaces and constraints are listed
- [ ] Terms are used as the glossary defines them. Where an artifact uses a term more broadly or more narrowly, the glossary is updated or the artifact is reworded, and you decide which
- [ ] Out-of-scope is explicit
- [ ] Every carry-forward note under Phase 2 is taken up (with where it went), moved to Phase 4 by [[docs/sdlc/phases/02-requirements#The depth test|the depth test]], moved to Phase 3 because it is a design choice (how the product does something, not what it must do), or dropped with your OK

## G3 Design

**Approves:** [[docs/architecture|docs/architecture.md]], `docs/adr/`, [[docs/product/ux-flows|docs/product/ux-flows.md]], `docs/quality/test-strategy.md`, `CODING_STANDARDS.md`
**Reads:** the PRD, the requirements, the glossary, the carry-forward notes, [[docs/sdlc/phases/05-build#Coding rules|Phase 5 › Coding rules]]

- [ ] The stack ADR is ready to be accepted: its choice is made, with the options and the reasons recorded. Its status stays `proposed` until the approval commit. Every other hard-to-reverse choice has an ADR
- [ ] Every NFR maps to a design element
- [ ] The data model covers every Must capability and every business rule that constrains data
- [ ] Interfaces (internal and external) are described as contracts
- [ ] The threat list covers the data the product stores and every external boundary
- [ ] Every Must capability has a user flow (n/a for products without a user interface)
- [ ] The test strategy names test levels, the test runner, and what runs in CI
- [ ] `CODING_STANDARDS.md` exists with the stack conventions and architectural boundaries, and brings in the Phase 5 coding rules
- [ ] The walking skeleton and the deployment target are described
- [ ] Nothing in the design contradicts a business rule, an NFR or an acceptance criterion. Where the design gives a number, such as a delay, a limit or a schedule, it is compared with the rule or target it serves. A contradiction fails this item even when the agent can correct it, so that the corrected design is checked again
- [ ] Terms are used as the glossary defines them. Where an artifact uses a term more broadly or more narrowly, the glossary is updated or the artifact is reworded, and you decide which
- [ ] Every carry-forward note under Phase 3 is taken up (with where it went) or dropped with your OK

## G4 Task

**Approves:** the feature spec and its tickets, in the tracker
**Reads:** the PRD, the requirements, the ADRs, the glossary, the carry-forward notes

- [ ] The spec cites its CAP, BR and NFR IDs and the relevant ADRs
- [ ] The spec cites every business rule that applies to its capability. The check goes through all the rules in the requirements by the test in [[docs/sdlc/phases/04-planning#Matching the rules|Phase 4 › Matching the rules]], not only those whose "Applies to" names the capability
- [ ] Terms are used as the glossary defines them. Where an artifact uses a term more broadly or more narrowly, the glossary is updated or the artifact is reworded, and you decide which
- [ ] Test seams are agreed
- [ ] Every acceptance criterion of the capability is covered by at least one ticket
- [ ] Every ticket meets the [[docs/sdlc/phases/04-planning#Ticket contract|ticket contract]] and is a vertical slice that can be verified on its own
- [ ] Spec, tickets, PRD and requirements are consistent: no ticket contradicts a business rule, NFR or ADR, and nothing in the spec is missing from the tickets
- [ ] Blocking edges are correct; the first ticket can start now
- [ ] Every carry-forward note under Phase 4 that concerns this capability is taken up in the spec or dropped with your OK

## G5 Quality

**Approves:** the PR (the approval is your merge)
**Reads:** the ticket and its spec, CI results, `/code-review` output, `/security-review` output when required, the approved artifacts and docs the PR touches

- [ ] Every ticket acceptance criterion is met, each with a test or a recorded manual check
- [ ] Tests, typecheck and lint are green in CI
- [ ] `/code-review` Spec and Standards findings are fixed or explicitly accepted
- [ ] Changes touching authentication, authorisation, personal data, payments, secrets or an external boundary have a `/security-review` with findings fixed or accepted
- [ ] Spec discrepancies are resolved in the spec, not just in the code
- [ ] No approved artifact changed without approval
- [ ] Docs are updated where behaviour or decisions changed (including AGENTS.md commands and runbooks)

## G6 Release

**Approves:** the release record `docs/releases/vX.Y.Z.md` (from [[docs/sdlc/templates/release|templates/release.md]])
**Reads:** the PRs it ships, the PRD, the requirements, the test strategy, the results from the staging or preview build, the monitoring setup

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
| Problem, users, scope or success metric | G1 | Edit the brief (the hook asks), set `status: review`, run Gate 1 again, then re-check downstream artifacts |
| Capability, acceptance criterion, business rule, NFR | G2 | Edit PRD or requirements, `status: review`, Gate 2 again. Changing a rule includes updating every acceptance criterion that cites it, in the same change. Open specs and tickets that cite the ID are updated next |
| Architecture, stack, data model, security boundary | G3 | A new ADR (superseding the old one if needed), architecture update, Gate 3 again |
| Spec wrong or incomplete during build | G4 | [[docs/sdlc/phases/05-build#Spec discrepancy\|Spec discrepancy]]: record, decide, update the spec, then the code |
| Defect found after merge | G5 | New ticket; fix through the normal loop |
| Release blocked | G6 | Fix, or drop the PR from the release, and re-run the checks |
| The process itself | — | Propose an edit to `docs/sdlc/` with a CHANGELOG entry; you approve |

A change that arrives in a chat is not a change until it is written into the artifact and re-approved.
