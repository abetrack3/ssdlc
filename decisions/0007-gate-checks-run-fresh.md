---
date: 2026-12-23
status: accepted
---

# 0007: Gate checks run in a fresh, read-only agent, and approval stays apart

One skill used to check a gate and record its approval, so only the user could start it, and it ran in whichever session was open. Three things went wrong. The session that had just fixed an artifact passed it, and a fresh session then failed it. The user turned the loop by hand, starting each check, passing on the fixes and starting the next. And each unclear checklist item was reworded at once, so the checklist changed under the artifacts being checked and earlier passes stopped counting.

The gate is now a **check** that agents may run (`/gate-check`, in the read-only `gate-checker` subagent) and an **approval** only the user can start (`/gate`). One session runs the loop between them, and process lessons wait for a retro that now follows G1, G2 and G3 too ([[docs/sdlc/gates#Running a gate|gates.md › Running a gate]]).

## Considered options

- **Loop until a check finds nothing.** Rejected: two fresh checks of the same text agreed on the verdicts and on what needed a decision, but each also raised small findings the other didn't. That loop would never end. The loop stops on blocking findings instead.
- **One check in every run.** Rejected for the first run: a single check is a sample and can miss a real mismatch. Two checks each time would double the cost of the later runs, which mostly confirm fixes.
- **Give the checker the earlier reports.** Rejected: it would check whether the old findings were fixed rather than read the text.
- **Let the checker fix what it finds.** Rejected: it would become the session that made the fixes.
- **Wait for Level 6, where subagents belong.** Rejected: that rule avoids the coordination cost of several working agents. A reader who didn't do the work is the point of a review, and `/code-review` already uses subagents this way.

## Consequences

- **Docs changed:** gates.md (running a gate, finding categories, Approves and Reads lines), the operating model's gatekeeper role, the gate step of Phases 1–6, a retro step in Phases 1–3, and README › Improving the process. The seed gains the `gate-check` skill and the `gate-checker` agent, and its `gate` skill now only records the approval.
- **The checker reads only files.** Evidence in the tracker, a PR or CI is copied word for word to a temporary folder first.
- **Watch for:** gates that reach the limit of three runs, which means an earlier step isn't doing its job, and small findings the user would have wanted rechecked.
