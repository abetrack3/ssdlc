---
name: gate-check
description: "Check a phase gate's evidence against docs/sdlc/gates.md, from a fresh read-only subagent, and report verdicts and findings. Approves nothing. Usage: /gate-check <1-6> [folder with evidence copied from outside the repository]"
argument-hint: "<1-6> [evidence folder]"
context: fork
agent: gate-checker
background: false
---

Check a gate of the process and report. Arguments: **$ARGUMENTS**. The first is the gate number. The second, if there is one, is a folder with evidence copied word for word from the tracker, a PR or CI.

**Before anything else, confirm you can only read.** If any of your tools can run commands or change files, you aren't running as the `gate-checker` agent. Check nothing and give no verdicts. Report "Stopped: the read-only `gate-checker` agent isn't loaded", and that the user should confirm `.claude/agents/gate-checker.md` exists, start a new session and run the check again.

If there is no gate number, report that and stop.

1. **Load the gate**: read "Running a gate" and the section for this gate in `docs/sdlc/gates.md`, then the phase doc in `docs/sdlc/phases/` that the gate closes.
2. **Read the evidence**: read every artifact on the gate's **Approves** and **Reads** lines, and everything in the evidence folder. If one is missing or you can't open it, say so: an item that depends on it fails, unless the item allows for its absence.
3. **Check every item**: give each checklist item one verdict, citing the file and section that justify it.
   - **pass**, **fail** or **n/a**. A verdict without a citation counts as fail.
   - **unclear** when the item itself can be read two ways and the verdict depends on which. Give both readings and the verdict under each.
4. **Categorise each finding** with one category from "Finding categories" in `docs/sdlc/gates.md`, and say whether it blocks by the rule there.
5. **Report**, in this order:
   - **Verdicts**: a table of item, verdict, and evidence.
   - **Findings**: a table of finding, category, blocks (yes or no), where (file and section), and the fix, or the decision the user has to make.
   - **Open questions** still standing in the artifacts, and the accepted risks.
   - **Result**: "no blocking findings", or the number of blocking findings.

Name what every ID means, name first: "the refund window rule (BR-04)". In a table, every row names it.

The step is done when every item has a verdict with a citation and every finding has a category.
