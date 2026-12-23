---
maturity: draft
---

# Phase 5: Build (per ticket)

## Purpose

Implement one ticket test-first, prove it meets its acceptance criteria, and merge it.

## Why it matters

Small, verified increments keep every change reviewable. You approve on evidence (tests, review findings, a clean diff), not on the agent's confidence. A feature isn't complete because it worked in the agent's demonstration.

## Entry criteria

- One ticket from an approved G4 that meets the Definition of Ready ([[docs/sdlc/gates#Definition of Ready and Done|gates.md]]): all its blockers are merged.
- AGENTS.md lists the commands to run tests, typecheck and lint.

## Roles

| Role | Played with | Does |
|---|---|---|
| Developer (agent) | plan mode, `/implement`, `tdd`, `diagnosing-bugs` | Plans, implements test-first, commits |
| Reviewer (agent) | `/code-review` (Standards + Spec), `/security-review` when required | Reviews the diff against the repo's standards and the spec |
| QA (agent) | `verification-before-completion`, `unlazy` for multi-part tickets | Proves each acceptance criterion with evidence |
| You | — | Approve the plan, decide spec discrepancies, approve and merge at G5 |

## Steps

```mermaid
flowchart TB
    T["Ready ticket"]
    B["1. Branch feat/NN-slug<br/>(worktree if parallel)"]
    C["2. Load context:<br/>ticket, spec, ADRs, relevant code"]
    P["3. Plan mode: files, risks, steps"]
    PA{"You approve the plan?"}
    I["4. /implement: red, green, refactor<br/>at the agreed seams"]
    D{"Spec wrong or incomplete?"}
    SD["5. Spec discrepancy flow"]
    V["6. Tests, typecheck, lint pass;<br/>/code-review; /security-review if required"]
    PR["7. Push, open PR with evidence;<br/>CI green"]
    G5{"8. Gate 5"}
    M["Merge"]
    R{"Last ticket of the feature?"}
    RT["9. Retro file and /retro;<br/>promote lessons"]
    N(["Next ticket, or Phase 6"])
    T --> B --> C --> P --> PA
    PA -->|"Revise"| P
    PA -->|"Approve"| I --> D
    D -->|"Yes"| SD --> I
    D -->|"No"| V --> PR --> G5
    G5 -->|"Changes requested"| I
    G5 -->|"Approve"| M --> R
    R -->|"Yes"| RT --> N
    R -->|"No"| N
```

1. **Branch**: create `feat/<NN>-<slug>` off `main`, or a worktree (`using-git-worktrees`) when running tickets in parallel. One ticket per branch and per PR.
2. **Load context**: the agent reads the ticket, its spec, the ADRs it names, and only the code it touches, following the [[docs/sdlc/tooling#Context retrieval policy|context retrieval policy]]. It does not load whole folders or rely on an earlier chat.
3. **Plan**: in plan mode, the agent lists the files it expects to touch, the dependencies, the risks and the steps. A new dependency, a schema change or a change to a shared interface is called out explicitly. You approve the plan before any code is written.
4. **Implement**: run `/implement <ticket>`. It works test-first through `tdd` at the agreed seams: a failing test for the next acceptance criterion, the smallest code that passes it, then refactor. It follows the [[docs/sdlc/phases/05-build#Coding rules|coding rules]] below, which reach it through AGENTS.md's pointer to `CODING_STANDARDS.md`, then runs `/code-review` and commits. `/implement` commits to the current branch, which is why step 1 comes first.
5. **Spec discrepancy**: when the agent finds the spec is wrong or incomplete, it stops and follows the flow below.
6. **Verify**: tests, typecheck and lint pass locally. `/code-review` findings are fixed or listed for you: its Spec axis checks the diff against the spec, and its Standards axis against `CODING_STANDARDS.md` plus a baseline of code smells. Run `/security-review` when the change touches authentication, authorisation, personal data, payments, secrets or an external boundary. Use `verification-before-completion` before claiming done, and `unlazy` when the ticket has several independent outcomes.
7. **PR**: push (you approve the push), open a PR using the template (ticket, spec IDs, what changed, evidence, discrepancies), and confirm CI is green. The Ticket section says `Closes <ticket>`, so the merge closes the ticket: the code host does it for its own issues, and a separate tracker does it the way `docs/toolchain.md` records ([[docs/sdlc/tooling#Tracker contract|Tracker contract]]). With the local tracker, the PR sets the ticket file's `Status:` to done itself.
8. **Gate**: run the gate loop for Gate 5 ([[docs/sdlc/gates#Running a gate|gates.md › Running a gate]]). When it ends, you decide with `/gate 5`. Merge only after you approve. Then check the ticket reached done. If the project closes tickets with an agent step after the merge ([[docs/sdlc/decisions/0005-tracker-apart-from-code-host|0005]], Decision 4), the agent now moves each ticket the PR closes to done through its tracker access path, and comments with the PR's link.
9. **Retro** (after the last ticket of a feature), in two parts:
   1. **Process retro**: write `docs/retros/YYYY-MM-DD-<feature>.md` from [[docs/sdlc/templates/retro|../templates/retro.md]] with the agent: what was delivered, friction, the four "is the process working?" answers, and process lessons. The file may already exist, with lessons saved at this feature's gates. Promote the approved lessons together, as one process change ([[docs/sdlc/README#Improving the process|Improving the process]]).
   2. **Environment retro**: run `/retro` on the feature's sessions. It proposes improvements to the agent's environment (navigation pointers, automated checks, `CODING_STANDARDS.md` rules, AGENTS.md trimming) and writes no file itself. Apply the ones you accept, and record them under "Environment changes" in the retro file.

When something is broken or failing, use `diagnosing-bugs`: reproduce, find the root cause, fix it once where it starts, add a regression test.

## Spec discrepancy

When implementation shows the spec is wrong, incomplete or impossible, the coding agent never silently changes the specification or works around it.

```mermaid
flowchart TB
    F["Developer agent finds a missing requirement,<br/>a contradiction or an impossible assumption"]
    S["Stop implementing that part"]
    R["Record it under Open questions<br/>in the spec or ticket: what, why, options"]
    A{"You (product owner / architect) decide"}
    U1["Spec updated and re-approved<br/>(G4; G2 or G3 if a rule, NFR or ADR changes)"]
    U2["Ticket re-scoped or split"]
    C["Code and tests brought back into line<br/>with the updated spec"]
    PRN["PR lists the discrepancy<br/>and where the spec changed"]
    F --> S --> R --> A
    A -->|"Spec changes"| U1 --> C
    A -->|"Scope changes"| U2 --> C
    C --> PRN
```

The order is fixed: the spec gets updated first, then the code follows it.

## Coding rules

Apply to every change, on top of the stack conventions in `CODING_STANDARDS.md`, which includes these rules by reference so that `/code-review` enforces them. They combine the Ponytail discipline and selected pstack principles.

1. **Smallest complete change.** Take the first option that fully works: don't build it if nobody asked; reuse what the codebase already has; then the standard library or platform; then an installed dependency; only then new code. Never add a dependency for a few lines.
2. **Finish everything the change touches.** Callers, tests, fixtures, config and exports the change breaks are part of the task. Before editing a function, find every caller.
3. **No speculative code.** No abstraction, option, wrapper, config or "for later" code nobody asked for. Keep the existing structure, layers and conventions.
4. **Never cut** validation at trust boundaries, error handling that prevents data loss, security, accessibility, or anything the ticket asks for.
5. **Fix root causes.** Trace a symptom to the first place the system went wrong and fix it there, once, in the shared code.
6. **Test behaviour, not implementation.** Assert what users of the code can observe, at the agreed seam, so tests survive refactoring.
7. **Prove it works.** Verify against the real artifact (run it, hit the endpoint, open the screen), not "it compiles".
8. **Small verifiable units.** Each commit leaves the build green; each step ends in a check.
9. **Comment only the why** the code can't show. A known shortcut gets `shortcut: <limit>, <when to upgrade>`.

## Outputs

| Artifact | Where |
|---|---|
| Branch, commits | git |
| Code, migrations, tests | the repository |
| Pull request with evidence | the code host (template: where `docs/toolchain.md` says the host reads it) |
| Updated docs, AGENTS.md commands, runbooks | the repository |
| Retro (last ticket of a feature) | `docs/retros/YYYY-MM-DD-<feature>.md` |

## Done when

The PR is merged with every acceptance criterion evidenced (Definition of Done in [[docs/sdlc/gates#Definition of Ready and Done|gates.md]]), and for the last ticket of a feature the retro is saved and its process lessons promoted.

## Gate

[[docs/sdlc/gates#G5 Quality|G5 Quality]]

## Common failure modes

| Failure | Sign | Prevention |
|---|---|---|
| Code before plan | Edits appear before you approved a plan | Plan mode first |
| Tests after the fact | Tests written to match the code, not the criteria | `tdd` red-green-refactor at agreed seams |
| Silent spec drift | Code does something the spec doesn't say | Spec discrepancy flow |
| Scope creep | The diff touches unrelated files | One ticket per PR; reviewer flags unrelated changes |
| "Done" without evidence | PR has no test output or acceptance mapping | PR template Evidence section; G5 |
| Bloat | New abstractions or dependencies nobody asked for | Coding rules 1–3 |

## Lessons

None yet.
