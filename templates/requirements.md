---
status: draft
approved:
---

# Requirements: {product name}

The lightweight SRS: rules and qualities the system must have, independent of how it's built. Capabilities live in the PRD. A rule is written only here; the PRD cites it by ID with a short name.

## Business rules

| ID | Rule | Applies to |
|---|---|---|
| BR-01 | {a rule the domain imposes, e.g. limits, calculations, ordering; it passes Phase 2's depth test} | {at least one CAP-xx that owns it, never "all": a starting point, not a complete list. Phase 4 matches every rule to each capability} |

## Non-functional requirements

Each one needs a number or a binary check, otherwise it can't be verified.

| ID | Category | Requirement | Target / check |
|---|---|---|---|
| NFR-01 | Performance | {e.g. main screen usable after cold start} | {e.g. < 2 s on a mid-range phone} |
| NFR-02 | Privacy / security | {what data is stored, where, who can see it} | {check} |
| NFR-03 | Availability / offline | {behaviour without network} | {check} |
| NFR-04 | Accessibility | {standard or specific needs} | {check} |
| NFR-05 | Localisation | {languages, scripts, RTL} | {check} |

Delete the categories that don't apply and add any that do.

## Constraints

{Platforms, regulations, integrations, budgets: things that limit the solution space.}

## External interfaces

{Other systems, devices, APIs or data sources the product depends on.}

## Open questions

{Anything unsettled before Gate 2.}
