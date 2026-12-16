---
date: 2026-12-13
status: accepted
---

# 0005: The tracker can live apart from the code host, and a merge closes its tickets either way

Phase 0 offered two trackers: issues on the code host, or the local tracker in `.scratch/`. A team that already tracks its work in a separate tool had no place in the process, and recording that tool as an "other" tracker loses one useful thing. When the tracker is the code host, merging a PR that says `Closes #12` closes the issue. With a separate tracker, someone has to remember to move the ticket after every merge, and tickets drift away from the code. This record makes the separate tracker a supported kind, defines what any tracker must do for the planning flow, and says how each project makes a merge close its tickets.

Code host, CI and tracker are three separate choices. A project can host its code in one place, run CI in another, and track work in a third, or have no CI that reacts to PRs at all. Following [[docs/sdlc/decisions/0006-process-names-needs-project-names-vendors|0006]], this record states requirements and an order of preference. Each project records what it picked in its toolchain record.

## Requirements

1. **Choose the tracker by where the team tracks work.** Which tools happen to be installed doesn't decide it.
2. **The planning flow works the same on every tracker.** `/to-spec`, `/to-tickets`, `/implement`, `/triage` and `/wayfinder` each need the same few operations, wherever the tickets live.
3. **A merge finishes its tickets.** A PR merged into the default branch moves the tickets it closes to done, as the code host's own issues already do.
4. **Nothing new to host.** Whatever moves the tickets runs on something the project already has.
5. **No vendor in the process.** The process states what must happen; each project picks how, on its own code host, CI and tracker.

## Considered options

For closing tickets when the tracker is separate:

| Option | How it works | Verdict |
|---|---|---|
| Move tickets by hand after each merge (the status quo) | The person merging updates the tracker | Fails 3 when it is the only safeguard: easy to forget, and nothing shows when it was forgotten. Kept as the last resort, with a weekly check |
| The tracker's own integration with the code host | The tracker reads PR events and moves linked tickets | **Preferred where the project has it.** Nothing to maintain. Not every tracker, plan or edition offers one |
| A bridge service between the code host and the tracker | A small server receives webhooks from both sides | Fails 4: another service to run, secure and update |
| A sync job on the project's CI | On PR events, a job reads the PR's closing keywords and calls the tracker's API | Meets all five when the CI runs on PR events and can reach the tracker. Built per project, to one contract |
| One ready-made sync script in the seed | The process ships the job for every project | Fails 5: it only fits one CI system and one tracker, and copying it into every project spreads that choice |

## Decision

1. **Three kinds of tracker.** Phase 0 picks one:

   | Kind | Example | A merge closes tickets by |
   |---|---|---|
   | On the code host | The host's own issues | The host itself (`Closes #12`) |
   | Local | `.scratch/` files committed to git | The PR itself: it sets the ticket file's `Status:` to done |
   | Separate | A dedicated tracking tool | The first of the ways in Decision 4 that the project has |

   Agents reach the code host and the tracker by whatever path the project picks: an MCP server, a CLI or an API. The process doesn't prefer one ([[docs/sdlc/decisions/0006-process-names-needs-project-names-vendors|0006]]).

2. **The tracker contract.** Whatever the kind, the planning flow uses these operations: create and read a ticket; a spec with its tickets as children; blocking between tickets; the five triage labels; states from backlog to done; comments; and moving a ticket to done when its PR merges. `docs/agents/issue-tracker.md` records how the project does each one, and the fallback where the tracker lacks one (for example a `Blocked by:` line where it has no dependency links). [[docs/sdlc/tooling#Tracker contract|tooling.md › Tracker contract]] holds the list.

3. **A PR names the tickets it finishes.** The PR description says `Closes <ticket>` (`Closes PROJ-12`, `Closes #12`), one line per ticket. `close`, `fix` and `resolve` work in any form. Any other ticket key in the PR is a mention.

4. **How a merge closes tickets on a separate tracker, in order of preference.** The project takes the first one it has and records it, with the reason, in its toolchain record:
   1. **The tracker's own integration with the code host**, when the project's plan or edition includes it.
   2. **A sync job on the project's CI**, when that CI runs on PR events and can reach the tracker's API. The project builds it to [[docs/sdlc/tooling#Moving tickets on merge|the sync contract]], and tests it against the contract's examples. The job lives in the project, not in the process.
   3. **An agent step after the merge**, when neither exists. After you merge, the agent moves the PR's closing tickets through its tracker access path ([[docs/sdlc/phases/05-build|Phase 5]] step 8).

   Whichever way, the weekly review checks for merged PRs whose tickets are still open.

5. **The sync contract** (for way 2). It reads ticket keys from the PR description only, ignoring HTML comments and code. When a PR is opened for review (not as a draft), its closing tickets move to the first "started" state; when it merges into the default branch, to the first "completed" state. It comments on every other ticket the PR names. It never moves a ticket backwards. A PR closed without merging, or merged into another branch, only comments. A cancelled ticket is left exactly as it is, with no move and no comment, and the job's summary shows a warning, because naming a cancelled ticket can be legitimate. A closing ticket the job can't update fails the job; a mention it can't update is only a warning.

## Consequences

- **Docs changed:** [[docs/sdlc/phases/00-setup|Phase 0]] step 6, its checklist and failure modes; [[docs/sdlc/tooling|tooling.md]] gains the tracker contract and the sync contract with its examples; [[docs/sdlc/phases/05-build|Phase 5]] steps 7 and 8 and the Definition of Done in [[docs/sdlc/gates|gates.md]] say how a ticket gets closed; the weekly review in the [[docs/sdlc/README#Working cadence|README]] checks for drift; the PR template asks for the `Closes` line.
- **No sync code in the seed.** A project that builds the job owns it: its code, its tests, the versions it pins and the settings it needs, recorded in its toolchain record. If a second project needs the same job for the same CI and tracker, extract it into a reusable package in its own repository, never into `docs/sdlc/`.
- **The tracker must be reachable from CI** for way 2. A tracker behind a login needs a credential the CI can use, or a CI runner inside the same network.
- **A key in CI** for way 2. The tracker's API key is a CI secret, scoped to the project where the tracker allows it. Every change the job makes shows that key's user as the actor, so a dedicated bot user reads best.
- **PRs the CI gives no secrets to** (often PRs from forks) can't be synced: move their tickets by hand.
- **What to watch:** a failed sync job means a ticket the PR closes couldn't be updated. Fix the cause and move the ticket by hand, or rerun the job. If a PR forgot its `Closes` line, add it and move the ticket by hand.
