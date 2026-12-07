---
maturity: draft
---

# Phase 7: Operate & learn

## Purpose

Watch what the product actually does for its users and its infrastructure, respond to incidents, keep it maintained, and feed what you learn back into priorities and requirements.

## Why it matters

The brief's success metrics are bets. Operations is where you find out whether they paid off, and where defects, incidents and user feedback turn into the next round of work. Without a written path from feedback to the PRD, feedback either gets lost or becomes unplanned code that skips the gates.

## Entry criteria

- At least one release is live (G6 approved).
- The release record lists the monitoring and alerts for the shipped areas.

## Roles

| Role | Played with | Does |
|---|---|---|
| Operator (agent) | runbooks, [[docs/sdlc/templates/incident\|incident template]], monitoring | Watches signals, follows runbooks, drafts incident reports |
| Product manager (agent) | PRD, tracker | Turns feedback into change requests and proposes priorities |
| You | — | Triage decisions, incident decisions, weekly review |

## Steps

```mermaid
flowchart TB
    LIVE["Product live"]
    subgraph SIG["Signals"]
        H["1. Health: errors, latency,<br/>availability, cost"]
        P["2. Product: brief success metrics"]
        F["3. Feedback: users, support, reviews"]
    end
    AL{"Alert or incident?"}
    INC["4. Incident: mitigate first<br/>(rollback), then fix"]
    IR["Incident report within 2 working days"]
    TRI{"Weekly triage:<br/>what kind of change?"}
    DEF["Defect: ticket into the<br/>feature loop (Phase 4-5)"]
    CR["New or changed capability:<br/>change request, Phase 2"]
    DIR["Change of direction:<br/>Phase 1"]
    RUN["5. Runbook for any task<br/>done twice"]
    MNT["6. Maintenance: updates,<br/>backups, certificates, cost"]
    LIVE --> H
    LIVE --> P
    LIVE --> F
    H --> AL
    AL -->|"Yes"| INC --> IR --> TRI
    AL -->|"No"| TRI
    P --> TRI
    F --> TRI
    TRI --> DEF
    TRI --> CR
    TRI --> DIR
    LIVE --> RUN
    LIVE --> MNT
```

1. **Health signals**: for the critical user paths, track availability, error rate and latency (the service level indicators), with targets taken from the NFRs (service level objectives). Track infrastructure cost. Keep a small set of alerts, each one something a person must act on, with a threshold and the runbook to follow.
2. **Product signals**: measure each success metric from the brief from its named source, at least weekly. Record the trend in the weekly review. A metric that can't be measured is a defect in the brief or the instrumentation: fix one of them.
3. **Feedback intake**: route all user feedback, support questions and reviews to one place (a tracker label such as `feedback`, or `docs/ops/feedback.md`). Don't act on feedback outside triage.
4. **Incidents**: when an alert fires or users are affected:
   1. Mitigate first: roll back with the release's rollback plan, switch off the feature, or scale. Restoring service beats finding the cause.
   2. Tell affected users if the impact is visible to them.
   3. Find and fix the cause through the normal loop (ticket → Phase 5 → release), unless the fix is a rollback.
   4. Within two working days, write `docs/ops/incidents/YYYY-MM-DD-<slug>.md` from [[docs/sdlc/templates/incident|../templates/incident.md]]: what happened, impact, timeline, root cause, fix, prevention. Prevention items become tickets; process lessons go to `docs/sdlc/`.
5. **Runbooks**: when an operational task has been done twice (deploy, rollback, restore from backup, rotate a secret, add an admin user), write `docs/ops/runbooks/<task>.md` from [[docs/sdlc/templates/runbook|../templates/runbook.md]]. Agents may follow a runbook, but each production-changing step still needs your approval.
6. **Maintenance**: apply security patches promptly and other dependency updates monthly, each through a ticket and PR. Check monthly that backups restore, certificates and domains aren't about to expire, and costs are in line.
7. **Weekly triage** (part of the weekly review in [[docs/sdlc/README#Working cadence|README › Working cadence]]): classify each new signal, incident follow-up and feedback item, and route it:
   - **Defect** (the product doesn't meet an approved requirement): a ticket under the capability's existing spec, into Phase 4–5.
   - **New or changed capability**: a change request. Add it to the PRD's Open questions or as a new CAP draft, then Phase 2 and G2.
   - **Change of direction** (the problem, users or success metrics are wrong): Phase 1 and G1.
   - **Not now**: recorded with a reason, so it isn't raised again unseen.

## Outputs

| Artifact | Path | Template |
|---|---|---|
| Incident reports | `docs/ops/incidents/YYYY-MM-DD-<slug>.md` | [[docs/sdlc/templates/incident\|incident.md]] |
| Runbooks | `docs/ops/runbooks/<task>.md` | [[docs/sdlc/templates/runbook\|runbook.md]] |
| Change requests | PRD Open questions or new CAP drafts; tracker | [[docs/sdlc/templates/prd\|prd.md]] |
| Defect tickets | tracker | `/to-tickets` format |
| Metrics snapshot | weekly review notes | — |

## Done when

Phase 7 never finishes while the product is live. Each week is done when every new signal, incident follow-up and feedback item has been triaged and routed, incident reports are written, and runbooks exist for every task done twice.

## Gate

No numbered gate. Work leaving Phase 7 re-enters the lifecycle through the gate of the phase it goes to: G1 for direction, G2 for capabilities, G4 for defects. Incident reports are reviewed in the weekly review.

## Common failure modes

| Failure | Sign | Prevention |
|---|---|---|
| Hotfix outside the process | Production edited directly, or a fix merged without a ticket | Mitigate by rollback; fixes go through the loop |
| Alert fatigue | Alerts nobody acts on | Every alert has an owner action and a runbook |
| Feedback as orders | A user comment becomes code the same day | Weekly triage and change requests |
| Unmeasured success | Months live, metrics unknown | Product signals weekly from step 2 |
| Blameful or missing incident reports | Incidents repeat | Report within two working days, focused on prevention |

## Lessons

None yet.
