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
    G1{"4. Gate 1"}
    RT["5. Retro; promote<br/>process lessons"]
    OUT(["Approved brief and glossary:<br/>Phase 2"])
    IN --> Q --> GL
    Q --> CF
    Q --> RS
    RS -->|"Yes"| RES --> BR
    RS -->|"No"| BR
    BR --> OQ --> G1
    G1 -->|"Revise"| Q
    G1 -->|"Approve"| RT --> OUT
```

1. **Grill the idea**: run `/grill-with-docs`. It interviews you relentlessly and writes resolved terms into [[GLOSSARY|GLOSSARY.md]] as they settle. Give the glossary the same frontmatter as the brief (`status: draft`, `approved:`) when it is first created, so Gate 1 can approve it. A key term is a word the brief uses with a product-specific meaning, or one a reader could take two ways. Work through the discovery questions below. Answer from what you know; say "don't know" rather than guess.
   People rarely know which detail belongs to which phase, so the grilling will turn up rules, behaviours, interface ideas and technical preferences early. Don't steer the user away from them and don't let them swell the brief: write each one into `docs/product/carry-forward.md` (from [[docs/sdlc/templates/carry-forward|../templates/carry-forward.md]]) under the phase that needs it, close to the user's words.
2. **Research the gaps** (optional): for facts you can't answer from experience (market, domain rules, regulation, competitors), use `/research` and cite the sources in the brief. Cite the notes file in `docs/research/`, so the gate check can read what the brief relies on.
3. **Draft the brief**: write [[docs/product/brief|docs/product/brief.md]] from [[docs/sdlc/templates/brief|../templates/brief.md]], using only what the grilling settled. Keep Scope at headline level: each item names a capability or an area in one line, with a short clause to explain it if needed, and any condition, number or interface detail goes to the carry-forward notes. Give each risk an early signal: something you could observe before serious harm, while there is still time to act. Its exact threshold may wait for Phase 2 ([[docs/sdlc/gates#G1 Business|G1]] has examples of all three).
   Match the brief to the sources it cites. A source supports every claim attributed to it. Where a sentence mixes a sourced claim with your own knowledge, place the citation so it shows which part it covers; what you know yourself needs no citation. Every risk, constraint or warning a cited source states goes into the brief, or is set aside in it with a reason. An engineering limit (a maximum size, a rate, a speed) may go to the carry-forward notes instead, under the phase that designs around it. Anything unsettled goes under "Open questions", not into confident-sounding prose.
4. **Gate**: run the gate loop for Gate 1 ([[docs/sdlc/gates#Running a gate|gates.md › Running a gate]]). When it ends, you decide with `/gate 1`.
5. **Retro**: before the next phase starts, write `docs/retros/YYYY-MM-DD-phase-1-discovery.md` from [[docs/sdlc/templates/retro|../templates/retro.md]], or finish the file the gate started, and decide its process lessons. The approved ones are promoted together, as one process change ([[docs/sdlc/README#Improving the process|Improving the process]]). `/retro` is optional here. The retro comes now because the next phase should run on the corrected process.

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
| Phase retro | `docs/retros/YYYY-MM-DD-phase-1-discovery.md` | [[docs/sdlc/templates/retro\|retro.md]] |

Next consumer: the product manager role in Phase 2 ([[docs/sdlc/artifacts#Producers and consumers|artifacts.md]]).

## Done when

The Problem, Users and Success metrics sections contain no placeholders, every open question is either answered or accepted as a known risk, the glossary has the key terms, Gate 1 is approved, and the phase's retro is written with its lessons decided.

## Gate

[[docs/sdlc/gates#G1 Business|G1 Business]]

## Common failure modes

| Failure | Sign | Prevention |
|---|---|---|
| Solution first | The brief describes screens or features before the problem | Grill the problem and users first; features wait for Phase 2 |
| Everyone is the user | "Users: anyone who…" | Picture one person; add secondary users only after |
| Unmeasurable success | "Users love it" | Each metric has a number and a source |
| Confident guesses | Prose that sounds settled but was never decided | Unsettled items go to Open questions |
| Dropped warning | A cited source warns about something the brief never mentions | Put it in the brief, or set it aside there with a reason |
| Detail too early | The brief's Scope holds rules, edge cases or interface ideas, kept there so they aren't lost | Move them to the carry-forward notes for the phase that needs them |
| Process before product | Days on tooling while the brief is empty | [[docs/sdlc/README#Two projects, one priority\|Two projects]] rule |

## Lessons

None yet. Add lessons from retros here.
