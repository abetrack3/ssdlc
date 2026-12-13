---
maturity: draft
---

# Phase 0: Setup

## Purpose

Make a repository ready to run this process: version control, a tracker, guardrails, agent instructions and the skills the phases call, all verified to work before Discovery starts.

## Why it matters

Every later phase assumes these pieces exist. A missing tracker means `/to-spec` has nowhere to publish; an unlinked or overwritten skill means a phase step silently does something else; an unprotected `main` means one careless push skips every gate. Setting up once, and checking it, is cheaper than discovering a gap in the middle of a feature.

## Entry criteria

- An empty or new repository folder, and a decision to build a product in it. By default one repository holds the whole product: all its apps and its product docs. Splitting a product across repositories is decided at G3, in an ADR.
- The URL of the process's source repository (`sdlc`), and `git subtree` available (`git subtree -h` prints its usage; Git for Windows includes it). Before a second project exists, the source is the first product's repository: see [[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]] for how it gets its own repository.

## Roles

| Role | Does |
|---|---|
| You | Decide tracker and hosting; install user-level skills and tools; create the remote and branch protection |
| Release engineer (agent) | Adds the process, copies the rest of the seed, writes config, runs the verification checks, reports what is missing |

## Steps

```mermaid
flowchart TB
    S1["1. Add the process (git subtree),<br/>copy .claude, .github, AGENTS.md"]
    S2["2. Install user-level tools and skills"]
    S3{"3. Skills visible and<br/>from the right source?"}
    S3F["Fix links or reinstall;<br/>resolve name collisions"]
    S4["4. Remote and first push"]
    S5["5. Branch protection on main"]
    S6["6. Tracker: /setup-matt-pocock-skills,<br/>then closing tickets on merge"]
    S7["7. Fill AGENTS.md for this product"]
    S8["8. Verify guardrails:<br/>hook and permissions fire"]
    S9(["Setup checklist complete:<br/>start Phase 1"])
    S1 --> S2 --> S3
    S3 -->|"No"| S3F --> S3
    S3 -->|"Yes"| S4 --> S5 --> S6 --> S7 --> S8 --> S9
```

### 1. Add the process and the seed

The process has one source, the `sdlc` repository. Each project holds the process as a git subtree of that repository, not as a copy. The files are ordinary files, so any clone has them, but git remembers where they came from, so updates come in and improvements go back with one command ([[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]]).

```sh
git init --object-format=sha256 -b main
git commit --allow-empty -m "Start repository"
git remote add sdlc <URL of the sdlc repository>
git subtree add --prefix docs/sdlc sdlc main --squash
```

`git subtree add` needs an existing commit, hence the empty one. The `sdlc` repository uses SHA-256 object IDs, and git can't move commits between SHA-1 and SHA-256 repositories, so the project starts as SHA-256 too. Pick a tag or commit instead of `main` to start from an older version on purpose. The version the project runs is the `version:` in `docs/sdlc/README.md`.

Then copy from `docs/sdlc/seed/` to the repository root, restoring the leading dots (they are dropped in the seed so that Claude Code doesn't load a second `.claude/`):

- `seed/claude/` → `.claude/` (`settings.json`, `hooks/guard-approved-docs.mjs`, `skills/gate/`).
- `seed/github/` → `.github/`: `PULL_REQUEST_TEMPLATE.md`, `workflows/tracker-sync.yml` and `scripts/tracker-sync.mjs` (not its `.test.mjs`). The workflow stays off until step 6 configures it.
- `seed/AGENTS.md` → `AGENTS.md`, unchanged: it names no product. It points to `README.md` for the product and holds "Commands" as "none yet" until Gate 3.

If the `sdlc` repository doesn't exist yet, this is the second project: create `sdlc` from the first project's history first, as [[docs/sdlc/decisions/0004-one-process-source-many-projects#Consequences|0004 › Consequences]] describes.

Then create the product's own files:

- `README.md`, written new for the product rather than copied: title, one-line description (filled in Discovery), the "Where to start" links and a status line.
- `.gitignore` (secrets, dependencies, OS noise; stack entries come after the stack ADR).
- Create `docs/README.md` (the artifact map) and empty `docs/product/` and `docs/retros/` folders.

Do **not** copy product artifacts (brief, PRD, ADRs, retros, glossary) from the previous project.

### 2. Install user-level tools and skills

Install everything under [[docs/sdlc/tooling#Required installs|tooling.md › Required installs]]: the Level 1 skills, `git` and `node`. If the remote is GitHub, add the GitHub MCP server; add `gh` only if the tracker will be GitHub Issues, or the tracker's own MCP server if it will be a separate tracker such as Plane (step 6). Don't install tools from later adoption levels yet.

### 3. Verify the skills

Skills are the process's moving parts, so check them, don't assume:

- **Visible to your harness.** For Claude Code, each required skill is in `~/.claude/skills/` (or a plugin) and appears in the `/` menu of a new session. Installers that write to `~/.agents/skills/` link only into the harnesses chosen at install time.
- **From the expected source.** Two skill packs can ship a skill with the same name (for example `tdd`), and installing the second one replaces the first everywhere it is linked. After every install, check the source of each required skill (the installer's lock file, such as `~/.agents/.skill-lock.json`, records it) and reinstall the expected one if it changed.
- **Callable.** Open a new session and confirm `/to-spec`, `/to-tickets`, `/implement` and `/gate` are offered, and that the skills `/implement` calls (`tdd`, `code-review`) are the expected versions.

### 4. Version control and remote

Commit the copied seed and product files on `main`, create the remote (private by default, empty, and with SHA-256 object IDs to match the local repository) and push. Work from here on happens on branches.

Never edit `docs/sdlc/` to fit this product. To improve the process, or take a newer version of it, follow [[docs/sdlc/README#Sharing changes between projects|README › Sharing changes between projects]].

### 5. Branch protection

On the remote's `main` branch, from day one:

- No direct pushes; pull requests required.
- No force pushes and no branch deletion.
- Required status checks (CI) before merge, added as soon as the walking skeleton creates CI.
- Conversations resolved before merge.
- Approval by you required for anything touching production (G6).
- Merge commits allowed, and linear history **not** required. Subtree add and pull PRs must be merged with a merge commit. A squash or rebase merge breaks the link between `docs/sdlc/` and `sdlc` ([[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]], Decision 3). Feature PRs may still be squash-merged.

With GitHub: in the repository's web settings, Settings → Branches (or Rules) → add a rule for `main`. Leave "Require linear history" off. If the rule restricts merge methods, keep "Merge" among them. Under Settings → General → Pull Requests, keep "Allow merge commits" on. If `gh` is installed, `gh api` against the branch protection endpoint does the same. Local permissions in `.claude/settings.json` already block force pushes and destructive git commands for agents; branch protection is the server-side backstop.

### 6. Tracker

Choose the tracker by where you actually track work. There are three kinds ([[docs/sdlc/decisions/0005-tracker-apart-from-code-host|0005]]):

| Kind | Pick it when | Agents need |
|---|---|---|
| On the code host (GitHub Issues, GitLab) | The work is tracked next to the code, and you want merges to close issues with no extra setup | `gh` / `glab`, installed and authenticated. The GitHub MCP server doesn't replace `gh` here: the tracker instructions call `gh` commands |
| Local (`.scratch/`, committed to git) | A private or offline project | Nothing extra |
| Separate (Plane, Linear, Jira) | The team already tracks work in another tool | That tool's MCP server, with a key limited to the project |

Run `/setup-matt-pocock-skills`. For a separate tracker, answer "Other" and describe the tool; the skill writes the instructions from your description. Check that `docs/agents/issue-tracker.md` covers every operation of the [[docs/sdlc/tooling#Tracker contract|tracker contract]], with a fallback for any the tracker lacks. The skill also adds an "Agent skills" block to AGENTS.md.

**Closing tickets on merge.** A separate tracker doesn't see merges, so wire it up now:

1. If the tracker has its own integration with the code host that moves linked tickets on PR events (Plane's GitHub integration is one, on paid plans), use it and leave `tracker-sync` off.
2. Otherwise configure the seed's `tracker-sync` workflow. In the repository's Actions settings, set the variables `TRACKER_KIND` (for example `plane`) and `TRACKER_PROJECTS` (the ticket key prefixes, for example `PSTORE`), plus the adapter's own: for Plane, the variables `PLANE_BASE_URL` and `PLANE_WORKSPACE_SLUG` and the secret `PLANE_API_KEY`. If the tracker sits behind Cloudflare Access, add the secrets `CF_ACCESS_CLIENT_ID` and `CF_ACCESS_CLIENT_SECRET` from a service token (both or neither). PRs from forks get no secrets, so the workflow skips them: move their tickets by hand.
3. Check it: create a test ticket, open a PR whose body says `Closes <ticket>` (it should move to the started state and get a comment), merge it, and confirm the ticket reaches done. Cancel the test ticket afterwards.

With a tracker on the code host or the local tracker, leave `TRACKER_KIND` unset: the workflow then never runs.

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
| Process (subtree of `sdlc`) | `docs/sdlc/` |
| Copied seed | `.claude/`, `.github/PULL_REQUEST_TEMPLATE.md`, `.github/workflows/tracker-sync.yml`, `.github/scripts/tracker-sync.mjs` |
| Agent instructions | [[AGENTS\|AGENTS.md]] |
| Artifact map | [[docs/README\|docs/README.md]] |
| Tracker config | `docs/agents/` (from `/setup-matt-pocock-skills`) |
| Remote with branch protection | the git host |

## Done when

The setup checklist is complete:

- [ ] `docs/sdlc/` added as a subtree of `sdlc` (`git log -1 --grep git-subtree-dir` finds the add commit), rest of the seed copied, remote created
- [ ] Every required skill is visible in a new session and comes from the expected source
- [ ] If the host is GitHub: the GitHub MCP server connects in a new session (`/mcp` lists it as connected); and if the tracker is GitHub Issues, `gh` is authenticated
- [ ] Branch protection is on for `main`, with merge commits allowed and linear history not required
- [ ] Tracker chosen and configured; `docs/agents/issue-tracker.md` covers the tracker contract
- [ ] If the tracker is separate: its MCP server connects in a new session, and a merged test PR moved its test ticket to done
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
| Process copied instead of added as a subtree | `subtree pull` fails with "was never added"; projects' `docs/sdlc/` drift apart | Step 1 uses `git subtree add`; check the add commit is in the log |
| Folder removed and re-added as a subtree in a repository that already held it | `subtree push` sends product commits and files to `sdlc` | Strip the folder from the unpushed history instead ([[docs/sdlc/decisions/0004-one-process-source-many-projects#Consequences\|0004 › Consequences]]) |
| Process edited for one product | A `subtree pull` conflicts, or a process doc mentions the product | Product material lives outside `docs/sdlc/`; process edits are lessons for every project |
| No branch protection | A direct push to `main` skips G5 | Branch protection before the first feature |
| Subtree PR squash- or rebase-merged | The next `subtree pull` conflicts across all of `docs/sdlc/`; `subtree push` gives a branch with no history in common with `sdlc`'s `main`; `sdlc` files appear at the repository root | Merge subtree add and pull PRs with a merge commit; don't require linear history on `main` |
| Tracker chosen by which CLI is installed | Work tracked in one tool, specs and tickets published to another | Step 6: choose by where the team tracks work, then install what that kind needs |
| Separate tracker not told about merges | Merged PRs, tickets still in progress | Step 6 wires `tracker-sync` (or the tracker's own integration) and checks it with a test PR |
| Tracker unreachable from CI | The "Tracker sync" check fails with a redirect or a timeout | Step 6: a service token for the tracker's login, or a self-hosted runner |
| Tools installed ahead of their level | Several tools for one job, unclear which one a step uses | Install Level 1 only |

## Lessons

None yet. Add lessons from retros here.
