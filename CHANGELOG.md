# Process changelog

Versioning: while the version is `0.x`, every change bumps the minor or patch number. From `1.0.0`: **major** when a phase or gate changes, **minor** when a step or tool changes, **patch** for wording and clarifications.

## 0.12.0: 2027-01-01

Three lessons from the first run of Gate 3. Its first item asked for an accepted stack ADR, which only the approval of that same gate can give, so no check could pass it as written. A design could contradict the requirements without any item failing. And threats that the design accepted stood only in the threat list, where the person approving could miss them. This adds a checklist item, so the version bumps minor.

- **[[docs/sdlc/gates|gates.md]]**, G3: the stack ADR is *ready to be accepted*: its choice is made, with the options and the reasons recorded.
- **gates.md**, G3: new item. Nothing in the design contradicts a business rule, an NFR or an acceptance criterion. "Finding categories" now says that drift from a source of truth blocks when a checklist item fails because of it.
- **[[docs/sdlc/phases/03-design|Phase 3]]** step 4, and **[[docs/sdlc/templates/architecture|templates/architecture.md]]**: an accepted threat is also listed under the architecture's Open questions. "Done when" in Phase 3 matches all three changes.

**Projects in the middle of Phase 3**: compare the numbers in the design with the rules and targets they serve, and list the accepted threats under Open questions.

## 0.11.2: 2027-01-01

Four lessons from running Gate 2 again after design work had changed the requirements. Two rules of the check could be read two ways, one way for a note to leave Phase 2 was missing, and user actions first drawn in the user flows reached the PRD only when the gate found them. No phase, gate or checklist item is added.

- **[[docs/sdlc/gates|gates.md]]**, The check: an item whose only gap is already an accepted risk passes, and its verdict names the risk.
- **gates.md**, G2: "all" doesn't count as the owner of a business rule. A carry-forward note that is a design choice may move to Phase 3.
- **[[docs/sdlc/phases/02-requirements|Phase 2]]** steps 1 and 3 and "Done when", and **[[docs/sdlc/templates/requirements|templates/requirements.md]]**, say the same about G2.
- **[[docs/sdlc/phases/03-design|Phase 3]]** step 6: an action in a user flow that no story includes goes back to the PRD at once, through change control.

**Projects in the middle of Phase 3**: check the user flows already written for actions without a story.

## 0.11.1: 2026-12-23

Three lessons from the first run of the new gate check. The check ran right after the seed was copied, before the read-only agent was loaded, so it went ahead in an agent that could write files. Two G1 items could also be read two ways. No phase or gate is added.

- **`seed/claude/skills/gate-check/`**: the check stops, with no verdicts, when it isn't running as the read-only `gate-checker` agent. **Copy this file again.**
- **[[docs/sdlc/gates|gates.md]]**: "Running a gate" says what a stopped check means. In G1, a Scope item may add a short clause that explains the capability, and an engineering limit stated by a source may go to the carry-forward notes instead of the brief.
- **[[docs/sdlc/phases/01-discovery|Phase 1]]** step 3 and **[[docs/sdlc/templates/brief|templates/brief.md]]** say the same about G1.
- **[[docs/sdlc/phases/00-setup|Phase 0]]** step 8 and **[[docs/sdlc/README#Sharing changes between projects|README]]**: start a new session after copying the seed, so the agent is loaded.

## 0.11.0: 2026-12-23

Lessons from a Requirements phase that needed far too many gate runs, and from two fresh checks of a Gate 1 that had already passed. The gate was doing work the drafting steps should have done, it was checked by the session that made the fixes, its checklist changed while it was in use, and the user had to turn the loop by hand. Gates, phases and the seed all change, so the version bumps minor. The reasons and the rejected options are in [[docs/sdlc/decisions/0007-gate-checks-run-fresh|0007]] and [[docs/sdlc/decisions/0008-requirements-settle-less|0008]].

**How a gate runs**

- **[[docs/sdlc/gates|gates.md]]**: new "Running a gate". `/gate-check <N>` checks a gate in a fresh read-only subagent, and `/gate <N>` records the approval that only you give. One session runs the loop: two checks in the first run, one in each later run, until no finding blocks, with a limit of three runs that have blocking findings.
- Findings get one of nine categories, which decide who handles them and whether they block. An item that can be read two ways gets the verdict "unclear", and you pick the reading.
- Each gate's evidence splits into **Approves** (its status changes) and **Reads** (needed, never approved there). The carry-forward notes, the brief, the glossary and other artifacts the items already relied on are now listed.
- The approval commit also updates the status in the root `README.md` (G1, G2, G3 and G6) and the Created column in the artifact map.
- **Process lessons wait for the retro**, and the approved ones are promoted together ([[docs/sdlc/README#Improving the process|README › Improving the process]]). There is now a retro after G1, G2 and G3, before the next phase. [[docs/sdlc/templates/retro|templates/retro.md]] covers a phase and records gate runs.

**Checklists**

- **G1**: "headline level", "key terms" and "early" are defined, each with an example. New item: the brief matches the sources it cites, and no warning from them is dropped.
- **G2**: a rule names at least one capability that owns it, and the complete list is no longer checked here.
- **G4**: new item: the spec cites every business rule that applies to its capability.
- **G2, G3 and G4**: new item: terms are used as the glossary defines them, and you decide which side changes when they aren't.

**Phases**

- **[[docs/sdlc/phases/01-discovery|Phase 1]]**: the definitions above, matching the brief to its sources, and a retro step. [[docs/sdlc/templates/brief|templates/brief.md]] says the same.
- **[[docs/sdlc/phases/02-requirements|Phase 2]]**: grilled and drafted one functional area at a time, each with a self-check and a phase work item in the tracker. New depth test: detail inside one capability goes to the carry-forward notes for Phase 4. A rule is written only in the requirements, and the PRD cites it by ID with a short name. The [[docs/sdlc/templates/prd|PRD]] and [[docs/sdlc/templates/requirements|requirements]] templates say the same.
- **[[docs/sdlc/phases/03-design|Phase 3]]**: a retro step, and glossary updates in the same change as the decision.
- **[[docs/sdlc/phases/04-planning|Phase 4]]**: step 1 matches every rule to the capability. The test for when a rule applies, including rules that define a quantity and capabilities that only present others' actions, moves here from Phase 2.
- **Phases [[docs/sdlc/phases/00-setup|0]], [[docs/sdlc/phases/05-build|5]] and [[docs/sdlc/phases/06-verify-release|6]]**: the setup steps and the gate steps match.

**Other docs**

- **[[docs/sdlc/operating-model|operating-model.md]]**, **[[docs/sdlc/decision-rights|decision-rights.md]]**, **[[docs/sdlc/artifacts|artifacts.md]]** and **[[docs/sdlc/tooling|tooling.md]]** (which adds phase work items to the tracker contract) match the above. **[[docs/sdlc/glossary|glossary.md]]** gains gate check, blocking finding and phase work item.

**Seed, copy again** ([[docs/sdlc/README#Sharing changes between projects|how]]):

- `seed/claude/skills/gate/` changed; `seed/claude/skills/gate-check/` and `seed/claude/agents/gate-checker.md` are new.
- `seed/AGENTS.md`: new rules for gates and for naming what an ID means, and the process-lesson rule says a lesson found at a gate waits for the retro.

**Projects in the middle of a phase**: artifacts already approved stay approved. "Applies to" lists that are already complete can stay as they are.

## 0.10.1: 2026-12-19

A clarification to G2. 0.10.0 asks that every action a rule describes appear in the stories and acceptance criteria, but doesn't say what counts as appearing. A criterion that checks only that the action is refused names it but never checks that it works, and a broad story ("manage my orders") could be read as including any action or none. Read loosely, the item passes actions that no spec would build. Read strictly, it fails stories that plainly include the action. Either way, the result depends on who reviews. No step, gate or tool changes.

- **[[docs/sdlc/gates|gates.md]]**, G2: an action is covered only by a criterion that checks it succeeds, and a story covers it only when it names it or plainly includes it.
- **[[docs/sdlc/phases/02-requirements|Phase 2]]**: step 3 says the same.

## 0.10.0: 2026-12-19

A new G2 item. G2 checked that the criteria cover every story, and that every rule lists the capabilities it applies to, but not that every action a rule describes appears in some story. A rule could say a suspended account can be reinstated, or that a setting can be changed later, while no story or criterion included that action. The rule's "Applies to" still named a capability, so the gate passed, but a spec starts from stories and criteria and could leave the action out. This adds a checklist item, so the version bumps minor.

- **[[docs/sdlc/gates|gates.md]]**, G2: new item. Every action a business rule or a permission table describes appears in the stories and acceptance criteria of the capability that owns it.
- **[[docs/sdlc/phases/02-requirements|Phase 2]]**: step 3 says to add a story and a criterion when a rule describes an action no story includes, and why.

## 0.9.1: 2026-12-19

A clarification to G2. 0.8.3 says a rule applies to every capability whose actions it constrains, but a rule that defines a quantity, such as a total or a count, doesn't read as a constraint on the actions that add to it or take from it. Reviewers listed only the capabilities that check or report the quantity, so a later spec for an action that changes it missed the rule, and each gate run found a few more. No step, gate or tool changes.

- **[[docs/sdlc/gates|gates.md]]**, G2: a rule that defines a quantity constrains every action that changes that quantity, not only the actions that check or report it.
- **[[docs/sdlc/phases/02-requirements|Phase 2]]**: step 3 says the same.
- **[[docs/sdlc/templates/requirements|templates/requirements.md]]**: the Applies to placeholder says the same.

## 0.9.0: 2026-12-19

A new G2 item. G2 checked that each acceptance criterion is observable, but not that the criteria cover what the stories promise. A story could promise one thing ("they lose access at once") while its criteria and rules covered only part of it, and the gate passed. The part left uncovered is a rule nobody settled, so the code decides it. This adds a checklist item, so the version bumps minor.

- **[[docs/sdlc/gates|gates.md]]**, G2: new item. Every user story is covered by at least one acceptance criterion that checks what it promises.
- **[[docs/sdlc/phases/02-requirements|Phase 2]]**: step 2 says the same, and why.
- **[[docs/sdlc/templates/prd|templates/prd.md]]**: the Acceptance criteria hint says the same.

## 0.8.4: 2026-12-19

A clarification to G2. 0.8.3 says a rule applies to every capability whose actions it limits, but doesn't say how that works for a capability that only presents actions other capabilities own, such as a user interface. Read literally, such a capability joins nearly every rule, which makes the list long and hides the capabilities that actually enforce each rule. Read loosely, the gate can pass or fail on the reviewer's choice. No step, gate or tool changes.

- **[[docs/sdlc/gates|gates.md]]**, G2: a capability that only presents other capabilities' actions lists a rule only when its own criteria or Notes cite or describe it. It gets the other rules through the capabilities whose actions it presents.
- **[[docs/sdlc/phases/02-requirements|Phase 2]]**: step 3 says the same.
- **[[docs/sdlc/templates/requirements|templates/requirements.md]]**: the Applies to placeholder says the same.
- **[[docs/sdlc/README|README.md]]**: `version` was still 0.8.0. It now matches this entry.

## 0.8.3: 2026-12-19

A clarification to G2. 0.8.2 asked that a business rule cite every capability it applies to, but it gave only one test: a rule cited in a capability's acceptance criteria. That test runs from capability to rule. Rules that applied without being cited stayed unlisted: a criterion that describes a rule's effect, one that brings rules in by naming their group ("the same rules as any upload"), and a rule that limits what a capability's action does. A later spec would miss those rules. No step, gate or tool changes.

- **[[docs/sdlc/gates|gates.md]]**, G2: says when a rule applies to a capability, and asks for a check in both directions.
- **[[docs/sdlc/phases/02-requirements|Phase 2]]**: step 3 says the same, and that only the capability-to-rule direction can be matched mechanically.
- **[[docs/sdlc/templates/requirements|templates/requirements.md]]**: the Applies to placeholder lists the same cases.

## 0.8.2: 2026-12-19

A clarification to G2. It asked that business rules cite "the capabilities they apply to" without saying the list must be complete, so a rule could pass while missing a capability whose acceptance criteria cite it. A later spec finds the rules that bind its capability through that list, so a missing entry hides a rule from it. No step, gate or tool changes.

- **[[docs/sdlc/gates|gates.md]]**, G2: a rule cites every capability it applies to, and a rule cited in a capability's acceptance criteria applies to that capability.
- **[[docs/sdlc/phases/02-requirements|Phase 2]]**: step 3 says the same, and why.
- **[[docs/sdlc/templates/requirements|templates/requirements.md]]**: the Applies to placeholder asks for every capability the rule constrains.

## 0.8.1: 2026-12-17

Two clarifications to G2. It asked for acceptance criteria on every capability, though Won't capabilities exist only so later work isn't forgotten. And it asked that every capability trace to the brief's problem or a success metric, which failed capabilities that come straight from an approved Scope item. What the check guards against is a capability invented outside the brief. No step, gate or tool changes.

- **[[docs/sdlc/gates|gates.md]]**, G2: a Won't capability needs only an ID and a brief link. A capability traces back only to a closed list of brief sections (one or more), and no other: the problem, the users, the vision, a success metric, a Scope item (In or Out (later)) or a risk. "How they cope today" is context for the problem (cite the problem instead), "Constraints and assumptions" become NFRs and constraints, not capabilities, and nothing traces to an Open question. Adding a section to the list is a process change that needs your approval and a CHANGELOG entry.
- **[[docs/sdlc/phases/02-requirements|Phase 2]]**: step 1 uses the same closed list; step 2 writes stories and criteria only for capabilities that aren't Won't.
- **[[docs/sdlc/templates/prd|templates/prd.md]]**: the Brief link and Why placeholders, and a note that a Won't capability needs only its row.

## 0.8.0: 2026-12-16

Two lessons from the first project's Gate 1. People rarely know which detail belongs to which phase, so Discovery hears rules and interface ideas early. With nowhere else to keep them, the first brief's Scope filled with requirement-level detail so it wouldn't be lost. And the glossary had no frontmatter, so its approval couldn't be recorded and the approved-docs hook didn't protect it.

- **New artifact: carry-forward notes** (`docs/product/carry-forward.md`, from the new [[docs/sdlc/templates/carry-forward|templates/carry-forward.md]]). It holds detail heard before the phase that needs it, filed under that phase (2, 3 or 4) and written close to the speaker's words. It is raw input and is never approved. Each note ends up taken up in an artifact or dropped with your OK.
- **[[docs/sdlc/phases/01-discovery|Phase 1]]:** step 1 files early detail into the carry-forward notes and gives the glossary frontmatter when it is created. Step 3 keeps the brief's Scope at headline level. There is a new output row and a new failure mode, "Detail too early".
- **[[docs/sdlc/phases/02-requirements|Phases 2]], [[docs/sdlc/phases/03-design|3]] and [[docs/sdlc/phases/04-planning|4]]:** the notes under each phase are an entry criterion. Step 1 takes them up, and Done when requires each one to be taken up or dropped. Phase 4 handles only the notes that concern the capability being planned.
- **[[docs/sdlc/gates|gates.md]]:**
  - G1: Scope stays at headline level, and the glossary has frontmatter.
  - G2, G3 and G4 each gain one check: every carry-forward note for that phase is taken up or dropped.
  - Proportional approval: adding a term to an approved glossary needs no gate, but changing or removing an approved meaning needs your OK.
- **[[docs/sdlc/templates/brief|templates/brief.md]]:** Scope › In says detail goes to the carry-forward notes.
- **[[docs/sdlc/artifacts|artifacts.md]]:** the notes appear in the document chain, in Always maintain, in Producers and consumers, and in the layout. The glossary row says how it may change after approval.
- **[[docs/sdlc/glossary|glossary.md]]:** new term, **Carry-forward note**.

A project already past Gate 1 gives `GLOSSARY.md` frontmatter at its next approval. It moves requirement-level detail out of an approved brief only through change control.

## 0.7.1: 2026-12-16

- **[[docs/sdlc/seed/AGENTS|seed/AGENTS.md]]** gains two sections, **Git and PR policy** and **Prohibited without approval**. Phase 0's table of what AGENTS.md must contain says both are filled in Phase 0, but step 7 and the seed left them out, so the first project finished setup without them. Copy the two sections into each project's `AGENTS.md`. No step, gate or tool changes.
- **[[docs/sdlc/phases/00-setup|Phase 0]]** step 7 lists them with the working rules.

## 0.7.0: 2026-12-14

Two decisions, both accepted. [[docs/sdlc/decisions/0005-tracker-apart-from-code-host|0005]]: the tracker can live apart from the code host, and a merge closes its tickets either way. [[docs/sdlc/decisions/0006-process-names-needs-project-names-vendors|0006]]: the process names what a project needs, and each project names its own code host, CI and tracker in a toolchain record. Phase 0 had only code-host issues and the local tracker, and several docs assumed one code host and one way for agents to reach it.

- **[[docs/sdlc/phases/00-setup|Phase 0]]:**
  - Step 1 writes `docs/toolchain.md` and copies the PR template to wherever the code host reads it.
  - Step 2 sets up one access path for agents to the code host and one to the tracker (an MCP server, a CLI or an API), with no preference between them.
  - Step 4 checks the code host meets the process's requirements (SHA-256, PRs, branch rules) before choosing it.
  - Step 5 states the branch rules without one host's settings menus.
  - Step 6 chooses between three kinds of tracker by where the team tracks work, then picks a way to close tickets on merge (the tracker's integration, a CI sync job built in the project, or an agent step after the merge) and checks it with a test PR.
  - The checklist, failure modes and outputs changed to match.
- **[[docs/sdlc/tooling|tooling.md]]:**
  - New "Chosen per project" section: the jobs each project fills itself, and what each must do.
  - New "Tracker contract" section, with "Moving tickets on merge": the contract and the test examples for a project's sync job.
  - Code-host and tracker tools are now options, not adopted tools. The `gh` and GitHub MCP rows and the install list no longer depend on a vendor.
  - CI dependencies are pinned to immutable references.
- **[[docs/sdlc/phases/05-build|Phase 5]]:**
  - Step 7 and the Definition of Done in [[docs/sdlc/gates|gates.md]]: the PR says `Closes <ticket>`, and the ticket is done in the tracker once the PR merges.
  - Step 8 checks that, and runs the agent step where the project uses one.
- **[[docs/sdlc/README|README]]:**
  - Says which tools the process names and which it leaves to projects.
  - "PR" covers merge requests, and the README points to the new process glossary.
  - The weekly review checks for merged PRs whose tickets aren't done.
- **[[docs/sdlc/artifacts|artifacts.md]] and [[docs/sdlc/operating-model|operating-model.md]]:** the toolchain record joins the artifacts kept from Phase 0, and the repository layout and operating model no longer name a code host.
- **New [[docs/sdlc/glossary|glossary.md]]:** the process's own words (code host, tracker, ticket, gate, PR and others), one meaning each, with the words to avoid. It is separate from each project's `GLOSSARY.md`, which holds the product's words. Docs now say "tracker" for "issue tracker", "slice" for "tracer bullet", and "branch rules" for "branch protection".
- **New template:** [[docs/sdlc/templates/toolchain|templates/toolchain.md]].
- **Seed file moved:** `seed/github/PULL_REQUEST_TEMPLATE.md` is now `seed/pull-request-template.md` and asks for `Closes <ticket>`. Copy it again after pulling, to where the code host reads PR templates, and remove the old copy if the host doesn't read it there.

## 0.6.1: 2026-12-12

- Decision [[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]] accepted again, with the 0.5.3 fix to the first project's switch. No step, gate or tool changes. This is the first change sent from a project with `git subtree push`.

## 0.6.0: 2026-12-12

The process has its own repository, created from the first project's history ([[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]] › Consequences, step 1). Projects now add it with `git subtree add` instead of copying it.

- **New `seed/` folder:** `seed/claude/` (`settings.json`, `hooks/guard-approved-docs.mjs`, `skills/gate/`), `seed/github/PULL_REQUEST_TEMPLATE.md` and `seed/AGENTS.md`. [[docs/sdlc/phases/00-setup|Phase 0]] step 1 copies them to the project root, restoring the leading dots. They match the files the first project already has, so it needs no copy.
- **The repository uses SHA-256 object IDs.** A project must use the same format to `subtree add`, `pull` or `push`. [[docs/sdlc/phases/00-setup|Phase 0]] step 1 now runs `git init --object-format=sha256 -b main`, and step 4 creates the remote as SHA-256.

## 0.5.3: 2026-12-12

The first project's switch to a subtree is fixed. Decision [[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]] is amended and back in review.

- **0004 › Consequences, step 2:** the first project strips `docs/sdlc/` from its unpushed history, then adds the subtree like any other project. The old method (`git rm -r docs/sdlc`, then `subtree add`) made the next `subtree push` send the project's whole earlier history, product files included. A rehearsal against local bare repositories caught it before anything was published.
- **[[docs/sdlc/phases/00-setup|Phase 0]]:** a new failure mode for removing and re-adding the folder.

## 0.5.2: 2026-12-12

Subtree now works with a protected `main`. Decision [[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]] is amended and accepted again.

- **0004:** new Decision 3. Every subtree add and pull lands through a PR merged with a merge commit, never squashed or rebased, in both the project and `sdlc`. Decision 2 now says why a docs/sdlc commit stays on its own: `subtree split` keeps only the folder's part of a mixed commit but carries its message. The old claim that the push fails on such a commit was wrong. The bootstrap steps protect `sdlc`'s `main` after the first push and run the first project's switch on a branch.
- **[[docs/sdlc/phases/00-setup|Phase 0]]:** step 5 requires merge commits to be allowed and linear history not to be required. The checklist and failure modes changed to match.
- **[[docs/sdlc/README#Sharing changes between projects|README › Sharing changes between projects]]:** pull and push go through branches and PRs, with the merge method stated.
- **Seed file changed:** `.claude/settings.json` asks before `git subtree push`, as it does before `git push`. Projects copy it again after pulling.

## 0.5.1: 2026-12-12

- Decision [[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]] accepted: the process has one source, shared into each project with `git subtree`. Its consequences for Phase 0 and the README shipped in 0.5.0; the `sdlc` repository is still created only when a second project starts. No step, gate or tool changes.

## 0.5.0: 2026-12-12

The process gets one source, shared into each project instead of copied. Decision [[docs/sdlc/decisions/0004-one-process-source-many-projects|0004]] (proposed) compares copying, a parent workspace folder, a git submodule, a git subtree and a plugin, and chooses the subtree.

- **[[docs/sdlc/phases/00-setup|Phase 0]]:** step 1 adds `docs/sdlc/` with `git subtree add` from the `sdlc` repository and copies `.claude/`, `.github/` and `AGENTS.md` from its `seed/` folder. Step 4 now only creates the remote, since step 1 runs `git init`. The entry criteria add `git subtree` and a default of one repository per product. The checklist and failure modes changed to match.
- **[[docs/sdlc/README|README]]:** new section [[docs/sdlc/README#Sharing changes between projects|Sharing changes between projects]], covering how to push an improvement back, how to pull an update between features, and why a project never adapts this folder.
- Nothing moves until a second project starts. Then `sdlc` is created from this folder's history, and the first project switches to a subtree (0004 › Consequences).
- The README `version:` was still 0.4.1 after the 0.4.2 change. Corrected in this release.

## 0.4.2: 2026-12-12

- **Seed is now product-free.** `AGENTS.md` names no product and is copied unchanged; `README.md` holds the product name and is written fresh per project. [[docs/sdlc/phases/00-setup|Phase 0]] step 1 updated to match. Wording only.

## 0.4.1: 2026-12-12

- Decision [[docs/sdlc/decisions/0003-tool-choice-full-comparison|0003]] accepted: the Matt Pocock skills stay the only planning flow, re-argued against BMAD, Spec Kit, gstack and pstack. Its consequence of reinstalling the Pocock `tdd` before the first feature is done. No step, gate or tool changes.

## 0.4.0: 2026-12-12

The GitHub MCP server replaces `gh` as the default GitHub tool. `gh` stays only where a skill depends on it.

- **[[docs/sdlc/tooling|Tooling]]:** new rows for the GitHub MCP server (adopted at Level 1 when the remote is GitHub, with a fine-grained token and its merge tool denied) and `gh` (adopted only with GitHub Issues as the tracker). Required installs now split GitHub tools by remote and by tracker.
- **[[docs/sdlc/phases/00-setup|Phase 0]]:** step 2 installs the MCP server, and `gh` only for a GitHub Issues tracker. Step 5 sets branch protection in the web settings, with `gh api` as an option. Step 6 explains why GitHub Issues needs `gh`: the tracker instructions from `/setup-matt-pocock-skills` call `gh` commands. The checklist checks that the MCP server connects.

## 0.3.0: 2026-12-12

Memory and knowledge tools added to the tool list, after an audit of the installed skill packs found gbrain installed but absent from [[docs/sdlc/tooling|tooling.md]], which claims to list every tool considered.

- **Tooling, every tool considered:** gbrain (not adopted: built for many writers and a long history, and its "brain first" rule, MCP writes and transcript archive would create a second source of truth); qmd and Basic Memory (Level 4 candidates, pick one, for docs search when grep and wikilinks miss decisions or lessons); karpathy-llm-wiki (Level 3 candidate for heavy Discovery research). The tool map and the Level 4 box gain docs search.
- **Tooling, new section [[docs/sdlc/tooling#Memory and knowledge tools|Memory and knowledge tools]]:** docs are canonical, indexes are derived and read-only, answers cite a path, and agent memory holds only what can't live in an artifact.
- No step, gate or adopted tool changes.

## 0.2.0: 2026-12-06

Rewritten so that a fresh project holding only `docs/sdlc/` has complete instructions for every phase. Driven by a review of the full source conversation ("Agentic SDLC Planning", including its eight diagrams) and both research reports, which 0.1.0 had used only in part.

- **Diagrams integrated as Mermaid** into the docs that use them: lifecycle map, feature loop and adoption roadmap (README); document chain and ID chain (artifacts); operating model (operating-model); gate flow (gates); tool map and context retrieval policy (tooling); SDD stages (phase 4); spec discrepancy (phase 5); one step diagram per phase.
- **New docs:** [[docs/sdlc/artifacts|artifacts.md]] (document taxonomy incl. BRD/MRD/PRD/SRS, always-maintain vs create-when-justified, producers and consumers, IDs and traceability, repository layout); [[docs/sdlc/operating-model|operating-model.md]] (agent vs skill vs tool vs workflow, logical roles, RACI, handoffs, sessions, when to add subagents); [[docs/sdlc/phases/00-setup|Phase 0: Setup]] (seed copy, skill verification, branch protection, tracker, AGENTS.md contents, guardrail checks).
- **Phases 6 and 7 completed** (previously stubs), with G6 expanded and new templates: release, runbook, incident. New templates for UX flows and test strategy; architecture template gains C4, ER and STRIDE prompts; PRD template gains functional areas and failure-case criteria; retro template gains the four "is the process working?" questions.
- **Every phase doc** now has entry criteria, roles, a step diagram and common failure modes.
- **Gates:** gate-flow diagram, evidence table, Definition of Ready and Done, change-control table; G3 adds test strategy and interfaces; G4 adds the ticket contract and a cross-artifact consistency check; G5 adds a conditional `/security-review`.
- **Tooling:** status for every tool considered (20), the context retrieval policy (escalation order, what each mechanism saves, how to adopt a code-intelligence tool), tool trust rules, and skill visibility checks. Decision [[docs/sdlc/decisions/0003-tool-choice-full-comparison|0003]] (proposed) re-argues the planning-flow choice against the installed alternatives.
- **README:** principles from the source conversation, milestones M0–M4, working cadence, process success questions, the "two projects" rule, anti-patterns and drift signals; adoption levels with evidence-based triggers.
- **Decision rights:** rows for dependencies, migrations, CI and config changes, direct pushes, staging deploys, tool adoption.
- The "write down what you have done" principle now governs `maturity:` labels, not whether instructions exist. The `stub` maturity level is retired.
- Versioning rule clarified for `0.x`.
- **Checked against the installed skills' sources.** `/code-review` takes its Standards axis from files such as `CODING_STANDARDS.md`, so Phase 3 now writes that file from a new [[docs/sdlc/templates/coding-standards|coding-standards template]], with the Phase 5 coding rules included by reference, and G3 checks it. `/retro` only proposes environment changes and writes no file, so the Phase 5 retro step now has two parts: the retro file from the template, then `/retro`.

## 0.1.0: 2026-11-30

Initial draft, not yet used on a real feature.

- Seven phases (1–5 drafted, 6–7 stubs), six gates, decision rights, tool map
- The Matt Pocock skill flow adopted as the single planning flow ([[docs/sdlc/decisions/0002-one-planning-spine|0002]])
- Two-layer docs: process in `docs/sdlc/`, product artifacts elsewhere ([[docs/sdlc/decisions/0001-two-layer-docs|0001]])
- Approved-docs hook, git guardrails as permissions, `/gate` project skill
- Sources: the "Agentic SDLC Planning" lifecycle (phases, gates, adoption levels, feature task contract), mapped onto the Claude Code skills installed at the time
