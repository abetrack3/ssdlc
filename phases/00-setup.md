---
maturity: draft
---

# Phase 0: Setup

## Purpose

Make a repository ready to run this process: version control, a tracker, guardrails, agent instructions and the skills the phases call, all verified to work before Discovery starts.

## Why it matters

Every later phase assumes these pieces exist. A missing tracker means `/to-spec` has nowhere to publish; an unlinked or overwritten skill means a phase step silently does something else; an unprotected `main` means one careless push skips every gate. Setting up once, and checking it, is cheaper than discovering a gap in the middle of a feature.

## Entry criteria

- An empty or new repository folder, and a decision to build a product in it.
- This process folder (`docs/sdlc/`) available to copy, from a previous project or its source repository.

## Roles

| Role | Does |
|---|---|
| You | Decide tracker and hosting; install user-level skills and tools; create the remote and branch protection |
| Release engineer (agent) | Copies the seed, writes config, runs the verification checks, reports what is missing |

## Steps

```mermaid
flowchart TB
    S1["1. Copy the seed:<br/>docs/sdlc, .claude, .github, AGENTS.md"]
    S2["2. Install user-level tools and skills"]
    S3{"3. Skills visible and<br/>from the right source?"}
    S3F["Fix links or reinstall;<br/>resolve name collisions"]
    S4["4. git init, first commit, remote"]
    S5["5. Branch protection on main"]
    S6["6. /setup-matt-pocock-skills:<br/>tracker and labels"]
    S7["7. Fill AGENTS.md for this product"]
    S8["8. Verify guardrails:<br/>hook and permissions fire"]
    S9(["Setup checklist complete:<br/>start Phase 1"])
    S1 --> S2 --> S3
    S3 -->|"No"| S3F --> S3
    S3 -->|"Yes"| S4 --> S5 --> S6 --> S7 --> S8 --> S9
```

### 1. Copy the seed

Copy into the new repository:

- `docs/sdlc/` (this process), unchanged except for its CHANGELOG, which continues from the version you copied.
- `.claude/settings.json`, `.claude/hooks/guard-approved-docs.mjs`, `.claude/skills/gate/`.
- `.github/PULL_REQUEST_TEMPLATE.md`.
- `AGENTS.md`, unchanged: it names no product. It points to `README.md` for the product and holds "Commands" as "none yet" until Gate 3.
- `README.md` is not copied. Write a new one for the product: title, one-line description (filled in Discovery), the "Where to start" links and a status line.
- `.gitignore` (secrets, dependencies, OS noise; stack entries come after the stack ADR).
- Create `docs/README.md` (the artifact map) and empty `docs/product/` and `docs/retros/` folders.

Do **not** copy product artifacts (brief, PRD, ADRs, retros, glossary) from the previous project.

### 2. Install user-level tools and skills

Install everything under [[docs/sdlc/tooling#Required installs|tooling.md › Required installs]]: the Level 1 skills, `git` and `node`. If the remote is GitHub, add the GitHub MCP server; add `gh` only if the tracker will be GitHub Issues (step 6). Don't install tools from later adoption levels yet.

### 3. Verify the skills

Skills are the process's moving parts, so check them, don't assume:

- **Visible to your harness.** For Claude Code, each required skill is in `~/.claude/skills/` (or a plugin) and appears in the `/` menu of a new session. Installers that write to `~/.agents/skills/` link only into the harnesses chosen at install time.
- **From the expected source.** Two skill packs can ship a skill with the same name (for example `tdd`), and installing the second one replaces the first everywhere it is linked. After every install, check the source of each required skill (the installer's lock file, such as `~/.agents/.skill-lock.json`, records it) and reinstall the expected one if it changed.
- **Callable.** Open a new session and confirm `/to-spec`, `/to-tickets`, `/implement` and `/gate` are offered, and that the skills `/implement` calls (`tdd`, `code-review`) are the expected versions.

### 4. Version control and remote

`git init`, commit the seed as the first commit on `main`, create the remote (private by default) and push. Work from here on happens on branches.

### 5. Branch protection

On the remote's `main` branch, from day one:

- No direct pushes; pull requests required.
- No force pushes and no branch deletion.
- Required status checks (CI) before merge, added as soon as the walking skeleton creates CI.
- Conversations resolved before merge.
- Approval by you required for anything touching production (G6).

With GitHub: in the repository's web settings, Settings → Branches (or Rules) → add a rule for `main`. If `gh` is installed, `gh api` against the branch protection endpoint does the same. Local permissions in `.claude/settings.json` already block force pushes and destructive git commands for agents; branch protection is the server-side backstop.

### 6. Tracker

Run `/setup-matt-pocock-skills`. Choose the tracker: GitHub Issues when the remote is GitHub and you want PRs to close issues, or the local tracker (`.scratch/`, committed to git) for a private or offline project. It records the choice in `docs/agents/` and adds an "Agent skills" block to AGENTS.md.

GitHub Issues needs `gh`, installed and authenticated: the tracker instructions this skill writes create, link and close issues with `gh` commands, and the GitHub MCP server doesn't replace them. Without `gh`, choose the local tracker.

### 7. AGENTS.md for this product

Fill in the parts that are known now, and leave the rest marked "decided at G3":

- One line on the product (or "defined by Discovery").
- Pointers to the process and the artifact map.
- The working rules (unchanged from the seed).
- Commands: "none yet; the stack ADR decides them".

### 8. Verify the guardrails

- Ask the agent to edit a test file whose frontmatter says `status: approved`: the approved-docs hook must ask first. Delete the test file afterwards.
- Confirm `git push` asks, and `git push --force` is refused.
- Confirm `/gate 1` loads and finds no brief yet (it should report fail, not crash).

## What AGENTS.md must contain

AGENTS.md is the agent's instruction manual. By the end of Phase 3 it must cover:

| Section | Content | Filled at |
|---|---|---|
| Product context | What the product is, one or two lines, pointing to the brief | Phase 1 |
| Two layers | Process in `docs/sdlc/`, product artifacts elsewhere | Phase 0 |
| Working rules | Phase doc first; approved means locked; spec discrepancy; one planning flow; process lessons; teach as you go | Phase 0 |
| Technology stack | Language, framework, database, hosting, pointing to the stack ADR | G3 |
| Commands | Install, run, test, typecheck, lint, format, build | G3, then the walking skeleton |
| Coding conventions | Pointer to `CODING_STANDARDS.md` (the Phase 5 coding rules plus stack conventions), which `/code-review` also reads | G3 |
| Architectural constraints | Boundaries agents must not cross without an ADR | G3 |
| Testing requirements | Test levels and seams from the test strategy; what must pass before a PR | G3 |
| Git and PR policy | Branch naming, one ticket per PR, PR template, who merges | Phase 0 |
| Prohibited without approval | Changing approved artifacts, auth and security model, destructive migrations, CI and hooks, adding dependencies | Phase 0 |
| Agent skills block | Tracker and labels | `/setup-matt-pocock-skills` |

Keep it short: pointers to docs, not copies of them. The PRD describes what the product must do; architecture and ADRs describe how; AGENTS.md only tells agents where to look and what not to touch.

## Outputs

| Artifact | Path |
|---|---|
| Process seed | `docs/sdlc/`, `.claude/`, `.github/PULL_REQUEST_TEMPLATE.md` |
| Agent instructions | [[AGENTS\|AGENTS.md]] |
| Artifact map | [[docs/README\|docs/README.md]] |
| Tracker config | `docs/agents/` (from `/setup-matt-pocock-skills`) |
| Remote with branch protection | the git host |

## Done when

The setup checklist is complete:

- [ ] Seed copied, first commit on `main`, remote created
- [ ] Every required skill is visible in a new session and comes from the expected source
- [ ] If the host is GitHub: the GitHub MCP server connects in a new session (`/mcp` lists it as connected); and if the tracker is GitHub Issues, `gh` is authenticated
- [ ] Branch protection is on for `main`
- [ ] Tracker chosen and configured
- [ ] AGENTS.md filled for Phase 0
- [ ] Hook and permission checks behave as described in step 8

## Gate

No numbered gate: the setup checklist above is the exit. Phase 1 starts only when every item is ticked.

## Common failure modes

| Failure | Sign | Prevention |
|---|---|---|
| A skill is installed but not visible | `/` menu lacks it; a step "can't find" the skill | Step 3 visibility check after every install |
| A skill was silently replaced | A step behaves differently (for example `/implement` stops writing tests first) | Step 3 source check after every install |
| Product artifacts copied from the last project | Old glossary terms or ADRs appear in the new product | Copy only the seed listed in step 1 |
| No branch protection | A direct push to `main` skips G5 | Branch protection before the first feature |
| Tools installed ahead of their level | Several tools for one job, unclear which one a step uses | Install Level 1 only |

## Lessons

None yet. Add lessons from retros here.
