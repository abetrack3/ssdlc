# Retro: {feature or phase} ({date})

Process version used: {x.y.z}

Gate runs: {for each gate: how many runs it took, how many had blocking findings, and what kept coming up}

{A phase retro (after G1, G2 or G3) is named `YYYY-MM-DD-phase-N-<name>.md` and answers "n/a: no code yet" where a question is about code. A gate may start this file early, to save the process lessons it finds.}

## What was delivered

{Capability / tickets, or the phase's artifacts, with links to PRs.}

## What went well

{Steps, tools or habits worth keeping.}

## Friction

{Where time was lost, where the agent drifted, where a gate missed something, where docs were unclear.}

## Is the process working?

| Question | Answer, with evidence |
|---|---|
| Could the agent understand the approved requirement without being re-told the context? | {…} |
| Did it implement without violating architecture or business rules? | {…} |
| Could the result be independently tested and reviewed? | {…} |
| Could the same process run again for the next feature unchanged? | {…} |

## Process lessons → promote

Lessons saved at a gate wait here until the retro. You decide each one, and the approved rows are promoted together: one process change to `docs/sdlc/` with one CHANGELOG entry.

| Lesson | Process doc to change | Change |
|---|---|---|
| {lesson} | {phases/0x-…, gates.md, tooling.md…} | {concrete edit} |

## Environment changes

{Changes to [[AGENTS|AGENTS.md]], hooks, permissions or skills that `/retro` suggested, and whether they were applied. `/retro` is optional for a phase.}

## Adoption level check

{Did any "move up when" condition from the README's adoption table actually show up? Evidence?}
