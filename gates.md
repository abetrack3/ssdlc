---
maturity: draft
---
# Gates

A gate is the point where an artifact stops being a draft and becomes something later work can build on. Agents prepare the evidence; **you approve**. Run a gate with `/gate <N>`.

## How a gate runs

1. The agent checks every item below against the actual artifacts and reports each one as pass, fail or n/a, with the file and section as evidence.
2. You decide: **approve**, **approve with accepted risks** (listed in the artifact's Open questions), or **revise**.
3. On approval, the agent sets `status: approved` and `approved: YYYY-MM-DD` in each artifact's frontmatter (ADRs: `status: accepted`). From then on, edits ask first.

**Proportional approval**: typo fixes, formatting and wording that doesn't change meaning don't need a gate. A change to scope, a business rule, an NFR, a security boundary or an accepted ADR always goes back through its gate.

## G1 Business

Evidence: [[docs/product/brief|docs/product/brief.md]], [[GLOSSARY|GLOSSARY.md]]

- [ ] The problem is stated from the user's side, along with how they cope today
- [ ] Target users are specific enough to picture one person
- [ ] At least one success metric that could actually be measured
- [ ] Scope and out-of-scope are both stated
- [ ] Open questions are either answered or explicitly accepted as risks
- [ ] Key terms are in the glossary

## G2 Requirements

Evidence: [[docs/product/prd|docs/product/prd.md]], [[docs/product/requirements|docs/product/requirements.md]]

- [ ] Every capability has an ID, a priority and acceptance criteria
- [ ] Every acceptance criterion can be observed (pass/fail is clear)
- [ ] Every NFR has a measurable target or a binary check
- [ ] Business rules are listed with IDs and don't contradict each other
- [ ] Out-of-scope is explicit
- [ ] Every capability traces back to the brief's problem or a success metric

## G3 Design

Evidence: [[docs/architecture|docs/architecture.md]], `docs/adr/`, [[docs/product/ux-flows|docs/product/ux-flows.md]]

- [ ] Every NFR maps to a design element
- [ ] The stack ADR is accepted; other hard-to-reverse choices have ADRs
- [ ] The data model covers every Must capability
- [ ] The threat list covers data the product stores and every external boundary
- [ ] Every Must capability has a user flow
- [ ] The walking skeleton is described

## G4 Task

Evidence: the feature spec and tickets in the tracker

- [ ] The spec cites its CAP/BR/NFR IDs and the relevant ADRs
- [ ] Test seams are agreed
- [ ] Every acceptance criterion of the capability is covered by a ticket
- [ ] Every ticket is a vertical slice that can be verified on its own
- [ ] Blocking edges are correct; the first ticket can start now
- [ ] The spec uses glossary terms

## G5 Quality

Evidence: the PR, CI results, `/code-review` output

- [ ] Every ticket acceptance criterion is met, each with a test or a recorded manual check
- [ ] Tests, typecheck and lint are green in CI
- [ ] `/code-review` Spec and Standards findings are fixed or explicitly accepted
- [ ] Spec discrepancies are resolved in the spec, not just in the code
- [ ] No approved artifact changed without approval
- [ ] Docs are updated where behaviour or decisions changed

## G6 Release

Stub: develop this with [[docs/sdlc/phases/06-verify-release|phase 6]].

- [ ] The release candidate passes acceptance on staging or preview
- [ ] The rollback plan exists and has been tried
- [ ] Release notes are written
