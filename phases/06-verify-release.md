---
maturity: draft
---

# Phase 6: Verify & release

## Purpose

Confirm that a set of merged features is safe to put in front of users, ship it, and keep a tested way to back out if it isn't.

## Why it matters

Passing tests per ticket doesn't prove the features work together, on real infrastructure, with real data and migrations. A release is the point where mistakes reach users, so it gets its own acceptance check, a rehearsed rollback, and your explicit approval. Rollback plans that were never tried don't work when needed.

## Entry criteria

- One or more PRs merged through G5 since the last release.
- A staging or preview environment exists (created by the walking skeleton) and deploys from `main`.
- The test strategy names the regression suite and NFR checks.

## Roles

| Role | Played with | Does |
|---|---|---|
| Release engineer (agent) | [[docs/sdlc/templates/release\|release template]], CI, deployment scripts | Prepares the release record, deployment and rollback steps |
| QA (agent) | test suite, acceptance list; Level 3: gstack `/qa` for browser acceptance | Runs acceptance, regression and NFR checks, records results |
| Security reviewer (agent) | `/security-review`, dependency audit | Reviews the release diff and dependencies |
| You | — | Exploratory check on staging, approve at G6, approve the production deploy |

## Steps

```mermaid
flowchart TB
    IN["PRs merged through G5"]
    S1["1. Scope and version:<br/>PRs and CAPs in this release"]
    S2["2. Release candidate on staging"]
    S3["3. Acceptance on staging:<br/>each shipped CAP's criteria"]
    S4["4. Regression and NFR checks;<br/>security and dependency review"]
    S5["5. Migrations and data safety"]
    S6["6. Rollback plan, rehearsed"]
    S7["7. Monitoring for changed areas"]
    S8["8. Release notes"]
    G6{"9. Gate 6"}
    FIX["Fix through Phase 5,<br/>or drop the PR from the release"]
    D["10. Deploy to production"]
    SM{"11. Smoke test passes?"}
    RB["Roll back; incident report"]
    TAG(["12. Tag, close record:<br/>Phase 7 watches"])
    IN --> S1 --> S2 --> S3 --> S4 --> S5 --> S6 --> S7 --> S8 --> G6
    G6 -->|"Blocked"| FIX --> S2
    G6 -->|"Approved"| D --> SM
    SM -->|"No"| RB --> FIX
    SM -->|"Yes"| TAG
```

1. **Scope and version**: create `docs/releases/vX.Y.Z.md` from [[docs/sdlc/templates/release|../templates/release.md]]. List every PR and CAP since the last release (`git log` between tags). Pick the version with semantic versioning: major for a breaking change to users or integrations, minor for new capabilities, patch for fixes.
2. **Release candidate**: deploy the exact commit to staging or preview. Record the commit hash; the same commit goes to production.
3. **Acceptance on staging**: for each CAP in the release, walk its Must acceptance criteria end to end as a user would, on staging, and record pass or fail. Then spend 15–30 minutes on exploratory testing of the changed areas. At Level 3, browser acceptance can be driven by gstack `/qa`; you still review its results.
4. **Regression, NFR and security checks**: run the full regression suite and every NFR check the test strategy names (performance budget, accessibility check, load or offline behaviour, whatever applies), and record results with numbers. Run a dependency vulnerability audit. Run `/security-review` on the release diff if any part touches auth, personal data, payments, secrets or an external boundary and was not already reviewed.
5. **Migrations and data safety**: list every schema or data migration. For a destructive or irreversible one, take a backup and prove the restore works on staging before release.
6. **Rollback plan**: write how to undo the release: redeploy the previous version (the exact command or pipeline), reverse or compensate each migration, and switch off any feature flag. Rehearse it on staging once and record the result.
7. **Monitoring**: make sure errors, performance and key product signals for the changed areas are visible (Phase 7) and that an alert exists for anything that would hurt users.
8. **Release notes**: write user-facing notes: what's new, what changed, known issues. Write in the users' terms, not ticket titles.
9. **Gate**: run the gate loop for Gate 6 ([[docs/sdlc/gates#Running a gate|gates.md › Running a gate]]). When it ends, you decide with `/gate 6`. Blockers go back to Phase 5 as tickets, or the PR is dropped from this release and the checks re-run.
10. **Deploy to production**: follow the deployment steps in the release record. You approve this step.
11. **Smoke test**: run the post-deploy smoke checks (the release record lists them: the critical path for each CAP, health endpoints, error rate). If they fail, roll back immediately using the plan, then write an incident report (Phase 7).
12. **Tag and close**: tag the commit `vX.Y.Z`, mark the release record complete, and publish the notes.

**First release only (launch readiness):** also set up the production environment (domain, TLS, secrets store, backups with a tested restore, logging and error tracking), write the first runbooks (deploy, rollback, restore from backup), and confirm the Phase 7 signals work before G6.

## Outputs

| Artifact | Path | Template |
|---|---|---|
| Release record (scope, acceptance results, checks, migrations, rollback plan, notes, smoke results) | `docs/releases/vX.Y.Z.md` | [[docs/sdlc/templates/release\|release.md]] |
| Git tag | `vX.Y.Z` | — |
| Runbooks (first release) | `docs/ops/runbooks/` | [[docs/sdlc/templates/runbook\|runbook.md]] |

Next consumers: users (notes), the operator in Phase 7 (record, runbooks).

## Done when

G6 is approved, production runs the release-candidate commit, the smoke test passed, the tag exists, and the release record is complete. (Definition of Done for a release: [[docs/sdlc/gates#Definition of Ready and Done|gates.md]].)

## Gate

[[docs/sdlc/gates#G6 Release|G6 Release]]

## Common failure modes

| Failure | Sign | Prevention |
|---|---|---|
| Testing a different build | Production runs a commit staging never saw | Same commit hash from step 2 to step 10 |
| Untested rollback | Rollback fails during an incident | Rehearse on staging (step 6) |
| Data loss on migration | A destructive migration without a restore path | Backup and proven restore (step 5) |
| "CI is green, ship it" | No acceptance on staging | Step 3 is mandatory for every shipped CAP |
| Silent release | Users meet changes without notes | Release notes before G6 |
| Blind after deploy | No one notices errors for days | Monitoring (step 7) and smoke test (step 11) |

## Lessons

None yet.
