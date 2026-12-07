---
status: draft
approved:
---

# Test strategy: {product name}

Sources: requirements (NFRs), architecture (approved {date}). How the product is tested, at which levels, with which tools, and what must pass before a merge and before a release.

## Test levels

| Level | What it proves | Tool | Where it runs | Owner |
|---|---|---|---|---|
| Unit | {pure logic: business rules, calculations} | {runner} | every commit, CI | developer |
| Integration | {modules with their database or external adapters} | {runner} | CI on every PR | developer |
| End to end | {critical user paths through the real UI or API} | {tool} | CI before merge or nightly; release | QA |
| Acceptance | {each shipped capability's criteria, as a user} | manual or browser automation | staging, per release | you and QA |

## Test seams

{The few, high-level places where tests attach (a service boundary, an HTTP API, a UI component's public behaviour). Feature specs reuse these seams rather than inventing new ones.}

## Business-rule coverage

{Every BR-nn has at least one test at the unit or integration level. List the rules that need special fixtures.}

## NFR checks

| NFR | Check | Tool / method | When |
|---|---|---|---|
| NFR-01 | {e.g. page interactive in < 2 s on a mid-range device} | {tool} | release |

## Test data

{How fixtures and seed data are created, and the rule that tests never use production data.}

## CI gates

- **On every PR:** {unit, integration, typecheck, lint, build}
- **Before a release:** {end to end, NFR checks, dependency audit}

## What we don't test, and why

{Deliberate gaps, each with its risk.}

## Open questions

{Anything unsettled before Gate 3.}
