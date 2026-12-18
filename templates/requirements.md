---
status: draft
approved:
---

# Requirements: {product name}

The lightweight SRS: rules and qualities the system must have, independent of how it's built. Capabilities live in the PRD.

## Business rules

| ID | Rule | Applies to |
|---|---|---|
| BR-01 | {a rule the domain imposes, e.g. limits, calculations, ordering} | {every CAP-xx it constrains: each whose criteria or Notes cite it, describe its effect or name its group, and each whose actions it limits, which for a rule that defines a quantity is each whose actions change it; a capability that only presents others' actions, such as a user interface, only where its own criteria or Notes cite or describe it} |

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
