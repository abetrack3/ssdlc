---
maturity: draft
---

# Decision rights

What an agent may do on its own, and what needs you. The "Enforced by" column says what actually holds the line. A rule enforced only by an instruction is weaker than one enforced by a hook or permission, so promote rules to hooks when one gets broken.

| Decision / action | Agent | You | Enforced by |
|---|---|---|---|
| Research, draft artifacts | does it | approve at gate | gates |
| Propose architecture, write ADR drafts | does it | accept | gate G3 |
| Break work into tickets | does it | approve breakdown | `/to-tickets` quiz, gate G4 |
| Implement an approved ticket | does it | review plan and PR | plan mode, gate G5 |
| Add or change tests | does it | check coverage of acceptance criteria | gate G5 |
| Change an approved artifact | proposes | approve | hook: `guard-approved-docs` |
| Change the spec during build | proposes (spec discrepancy) | decide | [[AGENTS|AGENTS.md]]|[[AGENTS|AGENTS.md]] rule |
| Change auth or the security model | proposes | approve | [[AGENTS|AGENTS.md]]|[[AGENTS|AGENTS.md]] rule, gate G3 |
| Destructive data migration | prepares | approve | gate G5 |
| Commit to a feature branch | does it | — | — |
| `git push` | asks | approve each time | permission `ask` |
| Force push, `reset --hard`, `git clean`, `rm -rf` | not allowed | run it yourself if truly needed | permission `deny` |
| Merge a PR | recommends | merges | you |
| Deploy to production | prepares | approves | gate G6 (later) |
| Change product direction | recommends | decides | gate G1 |
| Change the process (`docs/sdlc/`) | proposes with CHANGELOG entry | approves | [[AGENTS|AGENTS.md]]|[[AGENTS|AGENTS.md]] rule |
