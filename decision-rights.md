---
maturity: draft
---

# Decision rights

What an agent may do on its own, and what needs you. Don't give every agent the same permissions: a developer agent must not be able to reinterpret an approved requirement because another way is easier to build.

The "Enforced by" column says what actually holds the line. A rule enforced only by an instruction is weaker than one enforced by a hook, permission or the code host's branch rules, so promote a rule to a hook when it gets broken.

| Decision / action | Agent | You | Enforced by |
|---|---|---|---|
| Research, draft artifacts | does it | approve at gate | gates |
| Check a gate, and fix findings that need no decision | does it | answer the rest | `gate-checker` has read-only tools |
| Approve a gate | recommends | approve | `/gate` can only be started by you |
| Propose architecture, write ADR drafts | does it | accept | gate G3 |
| Break work into tickets | does it | approve breakdown and priority | `/to-tickets` quiz, gate G4 |
| Implement an approved ticket | does it | review plan and PR | plan mode, gate G5 |
| Add or change tests | does it | check coverage of acceptance criteria | gate G5 |
| Reversible work inside an approved ticket (edits, local commands, feature-branch commits) | does it without asking | — | — |
| Add a runtime dependency | proposes in the plan | approve | plan mode, gate G5 |
| Non-destructive schema migration | does it inside a ticket | review in the PR | gate G5 |
| Destructive data migration (drop, rewrite, backfill) | prepares, with backup and rollback | approve | gate G5, gate G6 |
| Change an approved artifact | proposes | approve | hook: `guard-approved-docs` |
| Change the spec during build | proposes (spec discrepancy) | decide | [[AGENTS\|AGENTS.md]] rule |
| Change authentication, authorisation or the security model | proposes | approve | [[AGENTS\|AGENTS.md]] rule, gates G3 and G5 |
| Change CI workflows, hooks, permissions or `.claude/` config | proposes | approve | PR review, gate G5 |
| Commit to a feature branch | does it | — | — |
| `git push` | asks | approve each time | permission `ask` |
| Force push, `reset --hard`, `git clean`, `rm -rf` | not allowed | run it yourself if truly needed | permission `deny` |
| Push directly to `main` | not allowed | — | branch rules |
| Merge a PR | recommends | merges | you; branch rules require a PR and green CI |
| Deploy to staging or preview | automated after merge and green CI | set the policy | CI configuration |
| Deploy to production | prepares, may automate after approval | approve each release | gate G6 |
| Change product direction or priorities | recommends | decides | gate G1, PRD approval |
| Change the process (`docs/sdlc/`) | proposes with CHANGELOG entry | approves | [[AGENTS\|AGENTS.md]] rule |
| Install a tool or skill, move up an adoption level | proposes with the trigger evidence | approves | [[docs/sdlc/tooling\|tooling.md]], process decision record |
