---
maturity: draft
---

# Phase 1: Discovery

## Purpose

Decide whether the problem is worth solving, for whom, and what success looks like, before anyone talks about solutions.

## Why it matters

The most expensive defect is building the wrong product. Agents will build whatever they are pointed at, quickly and confidently. Discovery is the one place where you are forced to say *why*. It also produces the vocabulary (the glossary) that every later artifact and every agent prompt reuses, so misunderstandings get caught as words, not as code.

## Entry criteria

- Phase 0 setup checklist complete.
- Your idea, plus any notes, competitor examples or research you already have.

## Roles

| Role | Played with | Does |
|---|---|---|
| Business analyst (agent) | `/grill-with-docs`, `/research` | Interviews you, researches gaps, drafts the brief and glossary |
| You | — | Answer, decide scope, approve at G1 |

## Steps

```mermaid
flowchart TB
    IN["Idea, notes, examples"]
    Q["1. Grill the idea<br/>/grill-with-docs<br/>(discovery questions below)"]
    GL["Glossary terms written<br/>as they settle"]
    CF["Detail for later phases<br/>to carry-forward notes"]
    RS{"2. Facts you can't answer<br/>from experience?"}
    RES["/research: cited notes"]
    BR["3. Draft the brief<br/>from templates/brief.md"]
    OQ["Unsettled items go to<br/>Open questions"]
    G1{"4. /gate 1"}
    OUT(["Approved brief and glossary:<br/>Phase 2"])
    IN --> Q --> GL
    Q --> CF
    Q --> RS
    RS -->|"Yes"| RES --> BR
    RS -->|"No"| BR
    BR --> OQ --> G1
    G1 -->|"Revise"| Q
    G1 -->|"Approve"| OUT
```

1. **Grill the idea**: run `/grill-with-docs`. It interviews you relentlessly and writes resolved terms into [[GLOSSARY|GLOSSARY.md]] as they settle. Give the glossary the same frontmatter as the brief (`status: draft`, `approved:`) when it is first created, so Gate 1 can approve it. Work through the discovery questions below. Answer from what you know; say "don't know" rather than guess.
   People rarely know which detail belongs to which phase, so the grilling will turn up rules, behaviours, interface ideas and technical preferences early. Don't steer the user away from them and don't let them swell the brief: write each one into `docs/product/carry-forward.md` (from [[docs/sdlc/templates/carry-forward|../templates/carry-forward.md]]) under the phase that needs it, close to the user's words.
2. **Research the gaps** (optional): for facts you can't answer from experience (market, domain rules, regulation, competitors), use `/research` and cite the sources in the brief.
3. **Draft the brief**: write [[docs/product/brief|docs/product/brief.md]] from [[docs/sdlc/templates/brief|../templates/brief.md]], using only what the grilling settled. Keep Scope at headline level: detail goes to the carry-forward notes. Anything unsettled goes under "Open questions", not into confident-sounding prose.
4. **Gate**: run `/gate 1` and decide.

## Discovery questions

The questions the grilling must settle. Each answer lands in a brief section.

| # | Question | Brief section |
|---|---|---|
| 1 | What kind of business or product is this? (your own brand or service, a marketplace for others, a reseller of others' goods, an internal tool, not decided yet) | Vision, Scope |
| 2 | Who has the problem? Describe one person specifically | Users |
| 3 | What happens today, and why does it hurt? | Problem, How they cope today |
| 4 | What is the initial market: one region or language, several, or one first and others later? | Constraints and assumptions |
| 5 | What exactly is offered: which product or service types, and which are deliberately excluded? | Scope |
| 6 | What is the initial ambition: a lean MVP to validate the business, a fairly complete first release, or a long-term scalable product? | Vision, Scope |
| 7 | What would make this a success in numbers, and where would the number come from? | Success metrics |
| 8 | What limits the solution: budget, time, platforms, regulation, payment or delivery providers, languages? | Constraints and assumptions |
| 9 | What could make this fail, and how would you notice early? | Risks |
| 10 | How autonomous should the agents be: agents execute and you approve the important decisions, collaborative on each phase, or human-led with agents assisting? | Recorded in AGENTS.md working rules |

A lean MVP is the default ambition unless you have a reason otherwise. For question 10 the default is agent-first: agents execute, you approve at gates.

## Outputs

| Artifact | Path | Template |
|---|---|---|
| Product brief (lean BRD, vision, success metrics) | [[docs/product/brief\|docs/product/brief.md]] | [[docs/sdlc/templates/brief\|brief.md]] |
| Glossary | [[GLOSSARY\|GLOSSARY.md]] (repo root) | written by `/grill-with-docs` |
| Carry-forward notes (when early detail came up) | `docs/product/carry-forward.md` | [[docs/sdlc/templates/carry-forward\|carry-forward.md]] |
| Research notes (optional) | `docs/research/<topic>.md` | written by `/research` |

Next consumer: the product manager role in Phase 2 ([[docs/sdlc/artifacts#Producers and consumers|artifacts.md]]).

## Done when

The Problem, Users and Success metrics sections contain no placeholders, every open question is either answered or accepted as a known risk, the glossary has the key terms, and Gate 1 is approved.

## Gate

[[docs/sdlc/gates#G1 Business|G1 Business]]

## Common failure modes

| Failure | Sign | Prevention |
|---|---|---|
| Solution first | The brief describes screens or features before the problem | Grill the problem and users first; features wait for Phase 2 |
| Everyone is the user | "Users: anyone who…" | Picture one person; add secondary users only after |
| Unmeasurable success | "Users love it" | Each metric has a number and a source |
| Confident guesses | Prose that sounds settled but was never decided | Unsettled items go to Open questions |
| Detail too early | The brief's Scope holds rules, edge cases or interface ideas, kept there so they aren't lost | Move them to the carry-forward notes for the phase that needs them |
| Process before product | Days on tooling while the brief is empty | [[docs/sdlc/README#Two projects, one priority\|Two projects]] rule |

## Lessons

None yet. Add lessons from retros here.
