---
maturity: draft
---

# Process glossary

The words this process uses, each with one meaning. Agents and docs in `docs/sdlc/` use these words and not the ones listed under _Avoid_. The product's own domain words go in the project's `GLOSSARY.md`, not here.

When a new word starts recurring in the process, add it here in the same change. A term passes the same test as any process sentence ([[docs/sdlc/decisions/0006-process-names-needs-project-names-vendors|0006]], Decision 2): it must still mean the same thing on another code host, CI and tracker. Vendors appear only as examples.

## The process

**Process**:
How software gets built, written down in `docs/sdlc/`. The same in every **project**.
_Avoid_: methodology, framework (a framework is one candidate workflow, see [[docs/sdlc/operating-model#Agents, skills, tools and workflows|operating-model.md]])

**Project**:
One product's repository, which runs the **process** and holds its own **artifacts**.
_Avoid_: app, repo (when the whole project is meant)

**Process repository**:
The `sdlc` repository, the single source of the **process**. Each **project** holds it at `docs/sdlc/` as a git subtree and sends improvements back to it ([[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]]).
_Avoid_: upstream, template repo

**Seed**:
The files in `docs/sdlc/seed/` that Phase 0 copies into a **project**: the Claude Code config, `AGENTS.md` and the **PR** template.

**Process choice**:
A tool every **project** uses, so the **process** names it: today git and git subtree, Markdown artifacts in the repository, Claude Code, and Matt Pocock's skills. Changing one is a **process decision**.

**Project choice**:
Something each **project** picks for itself: its **code host**, **CI**, **tracker**, **access paths**, deployment target and stack. The **process** states only what each must do.
_Avoid_: naming a vendor as if it were the category

**Project fact**:
One project's own values: hosts, URLs, IDs, **ticket keys**, editions, versions, setting names. Never written in `docs/sdlc/`.

**Process decision**:
A record in `docs/sdlc/decisions/` of why the **process** is the way it is.
_Avoid_: ADR (that is the product's own decision record)

**Process lesson**:
A finding, from a **retro**, a **gate** or friction, that the **process** itself is wrong. One found at a gate waits in the **retro** file. The lessons you approve at the retro become one edit to `docs/sdlc/` with one CHANGELOG entry.

**Maturity**:
How far a process doc has been tried: `draft` (written, not yet used), `tried` (used on one feature) or `proven` (used on three or more without changes).
_Avoid_: status (that is for **artifacts**)

## Lifecycle

**Phase**:
One of the eight stages of the lifecycle, 0 Setup to 7 Operate and learn, each with its own file in `phases/`.
_Avoid_: stage, step

**Step**:
One numbered instruction inside a **phase**.

**Gate**:
The approval point at the end of a **phase**, G1 Business to G6 Release, where **you** check the evidence and approve or send the work back ([[docs/sdlc/gates|gates.md]]). Phase 0 ends at a setup checklist instead, and Phase 7 has none.
_Avoid_: checkpoint, milestone, sign-off

**Gate check**:
A reading of a **gate**'s evidence against its checklist by a fresh, read-only **agent** that knows nothing of the conversation. It gives verdicts and findings, and approves nothing.
_Avoid_: gate run (one round of the gate loop, which may hold two checks), approval

**Blocking finding**:
A **gate check** finding that stops the gate from ending: a checklist item fails, it needs **your** decision, or it is scope creep ([[docs/sdlc/gates#Finding categories|gates.md › Finding categories]]).

**Milestone**:
A group of **phases** for a new product, M0 Discovery to M4 Launch readiness, that closes when its **gates** pass.
_Avoid_: release, phase

**Feature loop**:
**Phases** 4 and 5, run once for every **capability**: **spec**, **tickets**, then build each ticket through a **PR**.

**Walking skeleton**:
The first **ticket** built: the thinnest end-to-end path through the chosen stack, with tests, **CI** and a deploy to staging.

**Change control**:
How something already **approved** is changed: it goes back to the **gate** that approved it ([[docs/sdlc/gates#Change control|gates.md › Change control]]).

**Adoption level**:
One of six levels of tooling, 1 Core discipline to 6 Automation. A **project** moves up only when **retros** show the trigger.

**Weekly review**:
A 30-minute check of priorities, open questions, risks, test and **CI** health, **PRs** whose **tickets** aren't done, and how well the agents worked.

## People and agents

**You**:
The one developer running the **process**: product owner, architect of record and final approver. Agent instructions call you "the user".
_Avoid_: user (in process docs that means the product's users)

**Agent**:
An AI session that does a task, such as a Claude Code session or a subagent it starts.
_Avoid_: bot, assistant

**Skill**:
A packaged set of instructions an **agent** applies to a kind of task, such as `/to-spec` or `/code-review`.
_Avoid_: plugin, command (unless the tool itself is meant)

**Role**:
A responsibility an **agent** plays for a while, such as planner or reviewer ([[docs/sdlc/operating-model#Logical roles|operating-model.md › Logical roles]]). Roles are not separate running agents.

**Planning flow**:
The one chain of **skills** that turns an idea into merged code: `/grill-with-docs` → `/to-spec` → `/to-tickets` → `/implement` → `/code-review` ([[docs/sdlc/decisions/0002-one-planning-spine|0002]]).
_Avoid_: planning spine, pipeline (that word means **CI**)

## Artifacts

**Artifact**:
A document the **process** produces for a product, kept in the repository or the **tracker**, such as the brief, PRD, a **spec** or the **toolchain record** ([[docs/sdlc/artifacts|artifacts.md]]).
_Avoid_: deliverable, doc

**Status**:
Where an **artifact** stands: `draft` → `review` → `approved` (→ `superseded`). ADRs use `proposed` → `accepted`.

**Approved**:
The **status** that makes an **artifact** the source of truth. It changes only with **your** OK, through **change control**.
_Avoid_: final, signed off, locked (as a status)

**Capability**:
Something the product must let its users do, listed in the PRD as `CAP-nn` with **acceptance criteria**.
_Avoid_: epic, feature

**Feature**:
The work that builds one **capability**: one **spec**, its **tickets** and their **PRs**.
_Avoid_: capability (what the product does, not the work)

**Acceptance criteria**:
The testable conditions a **capability** or **ticket** must meet to count as done.

**Spec**:
Short for feature spec: the contract for one **capability**, written in Phase 4 and kept in the **tracker**. It cites the capability, business rules, NFRs and ADRs it depends on.
_Avoid_: PRD (product-wide), plan, design doc

**Ticket**:
One **slice** of a **spec**, with its **acceptance criteria**, kept in the **tracker** and finished by one **PR**.
_Avoid_: issue, task, work item, story (except when naming the tracker's own word, or a **phase work item**)

**Phase work item**:
An entry in the **tracker** that follows a **phase** which has no **tickets** yet: one for the phase, with a child for each functional area. It tracks the work, while the decisions go in the **artifacts**.
_Avoid_: ticket (a **slice** of a **spec**), epic

**Slice**:
A thin piece of a **capability** that runs end to end, through every layer, and can be tested on its own.
_Avoid_: tracer bullet (the skills' word for the same idea), module, layer

**Open question**:
An ambiguity written down in the **artifact** it belongs to, waiting for **your** answer.
_Avoid_: TODO, a question asked only in chat

**Carry-forward note**:
A detail heard before the **phase** that needs it, written close to the speaker's words in `docs/product/carry-forward.md` under the phase that will take it up. Never **approved**: the receiving phase turns it into an **artifact**, or drops it with **your** OK.
_Avoid_: handover (the approved artifacts are the handover), parking lot, backlog

**Spec discrepancy**:
A point where building a **ticket** shows its **spec** is wrong or incomplete. It is recorded and decided, and the spec changes before the code.

**Evidence**:
What proves a **ticket** meets its **acceptance criteria**: tests, check results and review findings, listed in the **PR**.

**Definition of Ready**:
The conditions a **ticket** meets before work on it starts ([[docs/sdlc/gates#Definition of Ready and Done|gates.md]]).

**Definition of Done**:
The conditions a **ticket**, or a release, meets to count as finished, including the ticket being done in the **tracker**.

**Retro**:
The review after G1, G2 and G3, and after the last **ticket** of a feature, recording what to keep and change. The **process lessons** you approve in it go to `docs/sdlc/`.

**Toolchain record**:
The **project**'s `docs/toolchain.md`: which **code host**, **CI** and **tracker** it uses, its **access paths**, how merges close **tickets**, setting names and pinned versions ([[docs/sdlc/templates/toolchain|template]]).
_Avoid_: putting any of this in `docs/sdlc/`

## Platforms

**Code host**:
The service that holds the **project**'s git repository and runs its **PRs** and **branch rules**: for example GitHub, GitLab, Bitbucket or Forgejo. It must meet the requirements in [[docs/sdlc/phases/00-setup|Phase 0]] step 4.
_Avoid_: git host, repo host, a vendor's name

**PR**:
A request to merge a branch into another on the **code host**, reviewed before it merges: a pull request or a merge request, whatever the host calls it.
_Avoid_: MR, merge request (as the process's word)

**Default branch**:
The branch **PRs** merge into and releases are cut from: `main`.
_Avoid_: master, trunk

**Branch rules**:
The **code host**'s settings that stop direct and force pushes to the **default branch**, require **PRs**, allow merge commits and don't require linear history.
_Avoid_: a host's own name for them, such as branch protection or rulesets

**CI**:
The system that runs the **project**'s checks on every **PR** and reports the result back to it. It may run on the **code host** or apart from it. "Pipeline" means the same and may be used, but prefer CI.
_Avoid_: a vendor's name

**Tracker**:
Where the **project**'s **specs** and **tickets** live. It is one of three **tracker kinds**.
_Avoid_: issue tracker, board, project management tool

**Tracker kind**:
Where the **tracker** sits: on the **code host** (the host's own issues), local (ticket files in `.scratch/`, committed to git), or separate (a dedicated tracking tool) ([[docs/sdlc/decisions/0005-tracker-apart-from-code-host|0005]]).

**Tracker contract**:
The operations the **planning flow** needs from any **tracker**, each with a fallback where the tracker lacks it ([[docs/sdlc/tooling#Tracker contract|tooling.md › Tracker contract]]).

**Ticket key**:
The identifier a **tracker** gives a **ticket**: a prefix and a number (`PROJ-12`) or a bare number (`#12`).
_Avoid_: ticket ID, issue number

**Closing keyword**:
A word in a **PR** description that says the PR finishes a **ticket**: `close`, `fix` or `resolve` in any form, followed by one or more **ticket keys**, as in `Closes PROJ-12`.

**Closing ticket**:
A **ticket** a **PR** names after a **closing keyword**. Its merge into the **default branch** moves the ticket to done.

**Mention**:
Any **ticket key** in a **PR** description that doesn't follow a **closing keyword**. It gets a comment, never a move.

**Close on merge**:
Moving a **PR**'s **closing tickets** to done when it merges. On a separate **tracker** it happens by the first of three ways the **project** has: the tracker's own integration with the **code host**, a **sync job**, or an **agent** step after the merge ([[docs/sdlc/decisions/0005-tracker-apart-from-code-host|0005]], Decision 4).

**Sync job**:
A **CI** job, built and tested in the **project**, that moves **tickets** on a separate **tracker** when **PRs** open and merge. It follows the **sync contract**.
_Avoid_: webhook, bot, the project's own name for its job

**Sync contract**:
The behaviour every **sync job** must have, with the examples its tests must cover ([[docs/sdlc/tooling#Moving tickets on merge|tooling.md › Moving tickets on merge]]).

**Access path**:
How **agents** reach a system such as the **code host** or **tracker**: an MCP server, a CLI or an API. Each **project** picks its own; its credential is limited to the project and can't merge.
_Avoid_: connector, integration (that is the tracker's own link to the code host)
