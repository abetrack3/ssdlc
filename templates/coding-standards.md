---
status: draft
approved:
---

# Coding standards: {product name}

Copied to `CODING_STANDARDS.md` at the repository root at Gate 3. `/code-review` reads it for its Standards axis, and AGENTS.md points the implementing agent to it. Put a rule here only when it is a judgement call. A mechanical rule (a banned API, an import shape, a file location) becomes a lint rule, hook or CI check instead.

## Universal rules

The coding rules in `docs/sdlc/phases/05-build.md` › Coding rules apply in full and are part of this file: smallest complete change, finish everything the change touches, no speculative code, never cut safety, fix root causes, test behaviour not implementation, prove it works, small verifiable units, comment only the why. A reviewer cites them as "Coding rules N".

## Stack conventions

Decided by the stack ADR ({ADR link}).

| Area | Convention |
|---|---|
| Language and version | {…} |
| Project layout | {where modules, tests and config live} |
| Naming | {files, types, functions, database tables} |
| Errors | {how errors are raised, wrapped, logged and shown to users} |
| Data access | {the one way code reaches the database; migrations tool} |
| Dependencies | {how to add one; which are banned} |
| Formatting and lint | {formatter and linter; their commands are in AGENTS.md} |

## Architectural boundaries

{The boundaries from the architecture doc that code must not cross without an ADR, for example "UI never queries the database directly", "module X talks to module Y only through its public interface".}

## Testing conventions

{Test file location and naming, the seams from the test strategy, fixtures and test data rules, what may and may not be mocked.}

## Security conventions

{Input validation at trust boundaries, secrets handling, authentication and authorisation checks, personal data handling, taken from the architecture's threat list.}
