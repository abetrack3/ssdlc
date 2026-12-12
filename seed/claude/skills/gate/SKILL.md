---
name: gate
description: "Check a phase gate's evidence against docs/sdlc/gates.md and record your approval. Usage: /gate <1-6>"
disable-model-invocation: true
---

Run gate **$ARGUMENTS** of the process. The agent checks; the user decides.

1. **Load the gate**: read the `G$ARGUMENTS` section of [[docs/sdlc/gates|docs/sdlc/gates.md]] and the phase doc it belongs to in `docs/sdlc/phases/`. If no gate number was given, ask for one.
2. **Check every item**: for each checklist item, open the evidence artifacts and give a verdict of **pass**, **fail** or **n/a**, citing the file and section that justify it. Base each verdict on the artifact's actual text, not on what was discussed. A verdict without a citation counts as fail.
3. **Report**: show a table (item | verdict | evidence | fix needed), then list the open questions from the artifacts. Recommend approve, approve with accepted risks, or revise. The step is done when every item has a cited verdict.
4. **Record the decision**: wait for the user's explicit decision.
   - **Approve**: set `status: approved` and `approved: <today>` in each evidence artifact's frontmatter (ADRs: `status: accepted`). For approval with accepted risks, also mark those items as "accepted risk" in the artifact's Open questions.
   - **Revise**: leave statuses unchanged and list the fixes as next steps.
5. **Process lesson**: if a checklist item proved useless, missing or ambiguous, propose a change to [[docs/sdlc/gates|docs/sdlc/gates.md]] with a [[docs/sdlc/CHANGELOG|CHANGELOG.md]] entry.
