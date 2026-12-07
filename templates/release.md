---
status: draft
approved:
version: {X.Y.Z}
commit: {full commit hash of the release candidate}
---

# Release {X.Y.Z}

## Scope

| PR | Ticket | CAP | Summary |
|---|---|---|---|
| #{n} | {ticket} | CAP-{nn} | {one line} |

## Acceptance on staging

| CAP | Acceptance criterion | Result | Notes |
|---|---|---|---|
| CAP-{nn} | {criterion} | pass / fail | {observation} |

Exploratory testing: {areas covered, time spent, issues found}

## Regression, NFR and security checks

| Check | Result | Evidence |
|---|---|---|
| Regression suite | {passed n / n} | {CI run link} |
| NFR-{nn} {name} | {measured value vs target} | {link or command} |
| Dependency audit | {findings} | {command output} |
| Security review | {done / not needed, why} | {findings} |

## Migrations and data

| Migration | Reversible? | Backup and restore tested |
|---|---|---|
| {name} | yes / no | {date, result, or n/a} |

## Deployment steps

1. {exact command or pipeline to deploy this commit to production}
2. {post-deploy configuration, if any}

## Smoke test

| Check | Expected | Result |
|---|---|---|
| {critical path for CAP-nn} | {expected} | {result} |
| {health endpoint, error rate} | {expected} | {result} |

## Rollback plan

1. {how to redeploy the previous version}
2. {how to reverse or compensate each migration}
3. {feature flags to switch off}

Rehearsed on staging: {date, result}

## Monitoring

{Dashboards and alerts covering the changed areas.}

## Release notes

{For users: what's new, what changed, known issues. In their words, not ticket titles.}

## Known issues accepted at G6

{Open defects shipped knowingly, each with its reason.}
