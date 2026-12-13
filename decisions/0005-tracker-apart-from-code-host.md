---
date: 2026-12-13
status: proposed
---

# 0005: The tracker can live apart from the code host, and a merge closes its tickets either way

Phase 0 offered two trackers: GitHub Issues, run with `gh`, or the local tracker in `.scratch/`. The first project tracks its work in Plane, reached through Plane's MCP server, and the process had no place for it. Its setup recorded Plane as an "other" tracker, and one useful thing was lost on the way. With GitHub Issues, merging a PR that says `Closes #12` closes the issue. With a separate tracker, someone has to remember to move the ticket after every merge, and tickets drift away from the code. This record makes the separate tracker a supported kind, defines what any tracker must do for the planning flow, and restores closing tickets on merge with a workflow in the seed.

## Requirements

1. **Choose the tracker by where the team tracks work.** Whether a CLI is installed doesn't decide it.
2. **The planning flow works the same on every tracker.** `/to-spec`, `/to-tickets`, `/implement`, `/triage` and `/wayfinder` each need the same few operations, wherever the tickets live.
3. **A merge finishes its tickets.** A PR merged into the default branch moves the tickets it closes to done, with no manual step, as GitHub Issues already does.
4. **Nothing new to host.** The automation runs where the code already runs CI.

## Considered options

For closing tickets when the tracker is separate:

| Option | How it works | Verdict |
|---|---|---|
| Move tickets by hand after each merge (the status quo) | The person merging updates the tracker | Fails 3: easy to forget, and nothing shows when it was forgotten |
| The tracker's own code-host integration (for example Plane's GitHub integration) | The tracker app reads PR events and moves linked items | **Preferred where available.** Nothing to maintain. Plane offers it on paid plans only, and a self-hosted Community Edition doesn't have it |
| A bridge service between the code host and the tracker | A small server receives webhooks from both sides | Fails 4: another service to run, secure and update |
| **A CI workflow in the seed** (chosen as the default) | On PR events, a script reads the PR's closing keywords and calls the tracker's API | Meets all four. One script with one adapter per tracker; the trigger and parsing are shared |

## Decision

1. **Three kinds of tracker.** Phase 0 picks one:

   | Kind | Example | Agents reach it with | A merge closes tickets by |
   |---|---|---|---|
   | On the code host | GitHub Issues, GitLab Issues | `gh` / `glab` | The host itself (`Closes #12`) |
   | Local | `.scratch/` files committed to git | File edits | The PR itself: it sets the ticket file's `Status:` to done |
   | Separate | Plane, Linear, Jira | The tracker's MCP server | The tracker's own code-host integration if available, otherwise the seed's `tracker-sync` workflow |

2. **The tracker contract.** Whatever the kind, the planning flow uses these operations: create and read a ticket; a spec with its tickets as children; blocking between tickets; the five triage labels; states from backlog to done; comments; and moving a ticket to done when its PR merges. `docs/agents/issue-tracker.md` records how the project does each one, and the fallback where the tracker lacks one (for example a `Blocked by:` line where it has no dependency links).

3. **A PR names the tickets it finishes.** The PR body says `Closes <ticket>` (`Closes PSTORE-12`, `Closes #12`), one line per ticket. `close`, `fix` and `resolve` work in any form. Any other ticket key in the PR is a mention: it gets a comment and doesn't move.

4. **`tracker-sync` moves tickets forward only.** It reads ticket keys from the PR body only, as GitHub does, ignoring HTML comments and code. When a PR is opened for review (not as a draft), its closing tickets move to the first "started" state; when it merges into the default branch, to the first "completed" state. It comments on every other ticket the PR names and never moves a ticket backwards. A PR closed without merging, or merged into another branch, only comments. Trackers differ in their API, so the script has one adapter per tracker kind; Plane is the first, written against the v1 API of Plane Community Edition 1.5.1.

   **A cancelled ticket is left exactly as it is**: no move and no comment. The check's summary shows a warning instead, such as "PSTORE-3 is Cancelled; left alone. Reopen it if this work is back on.", which reaches the person who can act on it. It is a warning, not a failure, because naming a cancelled ticket can be legitimate.

5. **The workflow is off until configured.** It ships in every project's seed, but runs only when the repository variable `TRACKER_KIND` is set, so projects on GitHub Issues or the local tracker never run it.

## Consequences

- **Docs changed:** [[docs/sdlc/phases/00-setup|Phase 0]] steps 1, 2 and 6, its checklist and failure modes; [[docs/sdlc/tooling|tooling.md]] gains the tracker contract and a row for the tracker's MCP server; [[docs/sdlc/phases/05-build|Phase 5]] step 7 and the Definition of Done in [[docs/sdlc/gates|gates.md]] say how a ticket gets closed; the PR template asks for the `Closes` line.
- **New seed files:** `seed/github/workflows/tracker-sync.yml`, `seed/github/scripts/tracker-sync.mjs`, and its tests, `tracker-sync.test.mjs` (`node --test docs/sdlc/seed/github/scripts/`), which stay in the seed and aren't copied.
- **The tracker must be reachable from CI.** GitHub's hosted runners call the tracker's API from the public internet. A self-hosted tracker behind a login (for example Cloudflare Access) needs a service token (configured as in [[docs/sdlc/phases/00-setup|Phase 0]] step 6), or a self-hosted runner.
- **A key in CI.** The tracker's API key is a repository secret, scoped to the project where the tracker allows it. Every change the workflow makes shows that key's user as the actor, so a dedicated bot user reads best.
- **Pinned versions.** The workflow pins `actions/checkout` v7.0.1 (`3d3c42e5aac5ba805825da76410c181273ba90b1`) and `actions/setup-node` v7.2.0 (`8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce`) to their commits, and Node to major version 26, the active LTS; patch releases of Node still arrive. Update them on purpose, recording the new versions here.
- **PRs from forks are skipped,** because GitHub gives them no secrets. Their check shows as skipped, so move their tickets by hand.
- **What to watch:** a red "Tracker sync" check means a ticket the PR closes couldn't be updated, for example a wrong key or an expired secret. Fix the cause and move the ticket by hand; rerunning the job also works. A mentioned ticket that can't be found, or a cancelled ticket, is only a warning in the check's summary. If a PR forgot its `Closes` line, add it and move the ticket by hand: editing the body doesn't trigger the workflow.
