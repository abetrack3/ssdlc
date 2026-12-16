# Agent instructions

The product is described in [[README|README.md]] and, once Discovery has run, [[docs/product/brief|docs/product/brief.md]]. This repo also defines the development process that builds the product.

## Two layers

- **Process**: `docs/sdlc/` describes how software is built here. It stays project-agnostic so it can seed the next project. Start at [[docs/sdlc/README|docs/sdlc/README.md]]. Its words (code host, tracker, ticket, gate…) are defined in [[docs/sdlc/glossary|docs/sdlc/glossary.md]].
- **Product artifacts**: everything else (`docs/product/`, [[docs/architecture|docs/architecture.md]], `docs/adr/`, [[GLOSSARY|GLOSSARY.md]], the tracker). Map: [[docs/README|docs/README.md]].

## Working rules

- **Phase doc first**: before working in a phase, read its file in `docs/sdlc/phases/` and follow its steps. A new repository starts at [[docs/sdlc/phases/00-setup|Phase 0: Setup]].
- **Approved means locked**: an artifact with `status: approved` (ADR: `status: accepted`) is the source of truth. Change it only with the user's explicit OK, and set it back to `review` when the change is substantive. A hook asks before such edits.
- **Spec discrepancy**: when implementation shows the spec is wrong or incomplete, stop. Record the discrepancy under "Open questions" in the spec or ticket and ask. The spec gets updated first, then the code follows it.
- **One planning flow**: `/grill-with-docs` → `/to-spec` → `/to-tickets` → `/implement` → `/code-review`. Competing planning skills are hidden in this repo via `skillOverrides` (see [[docs/sdlc/tooling|docs/sdlc/tooling.md]]).
- **Process lesson**: when a gate, retro or friction shows the process itself is wrong, propose an edit to `docs/sdlc/` with a [[docs/sdlc/CHANGELOG|CHANGELOG.md]] entry, rather than working around it.
- **Teach as you go**: the user is learning this process. When doing a phase step, say in a sentence why the step exists.

## Commands

None yet. The stack ADR (Gate 3) decides them; add test, lint and typecheck commands here then.
