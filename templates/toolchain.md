---
updated: {YYYY-MM-DD}
---

# Toolchain: {product name}

Copied to `docs/toolchain.md` in Phase 0. It records the platforms this project's work runs on: where the code, tickets and CI live, how agents reach them, and how they are wired together. The process in `docs/sdlc/` states what each one must do; this file says which one the project picked and how it is set up ([[docs/sdlc/decisions/0006-process-names-needs-project-names-vendors|0006]]). Keep it current: change it in the same PR as the change it describes.

It is not the architecture. If rewriting the product in another stack would change a fact, that fact belongs in `docs/architecture.md` or an ADR; otherwise it belongs here. Never write a secret's value here: name it and say where it is set.

## Code host

| | |
|---|---|
| Host and repository | {host, URL} |
| Why this host | {one line} |
| Process requirements met | {SHA-256 repositories; pull or merge requests; branch rules as in Phase 0 step 5. Say how each was checked} |
| Agents reach it with | {MCP server, CLI or API; which one; credential and its scope; how merging is kept from agents} |
| Branch rules | {where and how the Phase 0 step 5 rules are set on this host} |
| PR template | {path the host reads it from} |

## CI

| | |
|---|---|
| System | {the CI system; on the code host or separate} |
| Where pipelines are defined | {path} |
| Runs on PR events | {yes or no; which events} |
| Can reach the tracker | {yes, no, or how: network, login, runner location} |

## Tracker

| | |
|---|---|
| Kind | {on the code host, local or separate (0005)} |
| Tool, edition and version | {…} |
| Location | {URL, workspace, project; ticket key prefix} |
| Agents reach it with | {MCP server, CLI, API or files; credential and its scope} |
| Instructions | `docs/agents/issue-tracker.md` (contract operations and fallbacks) |

## Closing tickets on merge

| | |
|---|---|
| Way (0005, Decision 4) | {the code host itself; the PR sets `Status:`; the tracker's integration; a CI sync job; an agent step after merge} |
| Why this way | {for example: why an earlier way in the order isn't available} |
| Where it lives | {integration settings, or the job's files and tests} |
| Checked | {date and how: test ticket, test PR} |

## Settings and secrets

| Name | Kind (variable or secret) | Set where | Used by |
|---|---|---|---|
| {NAME} | {…} | {…} | {…} |

## Pinned versions

Third-party pieces pinned to a fixed reference, updated on purpose.

| What | Version | Reference | Updated |
|---|---|---|---|
| {…} | {…} | {commit, digest or tag} | {date} |

## Changes

| Date | Change | Why |
|---|---|---|
| {date} | {what changed} | {why} |
