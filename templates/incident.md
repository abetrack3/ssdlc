---
status: draft
date: {YYYY-MM-DD}
severity: {low / medium / high}
---

# Incident: {short title}

Blameless: describe what the system and the process allowed, not who to blame.

## Summary

{Two or three sentences: what broke, for whom, for how long.}

## Impact

{Users affected, functions unavailable, data affected, duration.}

## Timeline

| Time | Event |
|---|---|
| {hh:mm} | {detected by …} |
| {hh:mm} | {mitigated by …} |
| {hh:mm} | {resolved} |

## Root cause

{The first place the system went wrong, and why the gates didn't catch it.}

## Fix

{What restored service (often a rollback), and the permanent fix with its ticket and PR.}

## Prevention

| Action | Type | Ticket |
|---|---|---|
| {e.g. add an alert, a test, a migration check} | product / process | {ticket or docs/sdlc change} |

## Process lessons

{Anything that changes `docs/sdlc/`: a gate item, a phase step, a runbook. Each becomes a CHANGELOG entry.}
