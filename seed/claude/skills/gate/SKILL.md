---
name: gate
description: "Show the result of a phase gate's check and record your approval. Usage: /gate <1-6>"
disable-model-invocation: true
---

Record the user's decision on gate **$ARGUMENTS**. Agents check; only the user decides. If no gate number was given, ask for one.

1. **Get the check result**: read "Running a gate" in [[docs/sdlc/gates|docs/sdlc/gates.md]]. If the gate loop hasn't ended in this session, or the artifacts changed since its last check in a way the final report doesn't list, run the loop now with `/gate-check $ARGUMENTS`. Never check the items yourself.
2. **Show the final report**: verdicts with their evidence, fixes made since the last check, accepted risks, process lessons saved, and notes moved to a later phase. Name what every ID means. Recommend approve, approve with accepted risks, or revise.
3. **Record the decision**: wait for the user's explicit decision. Starting this skill isn't an approval.
   - **Approve**: make one approval commit. Set `status: approved` and `approved: <today>` in the frontmatter of each artifact on the gate's **Approves** line (ADRs: `status: accepted`), and in nothing on its **Reads** line. For approval with accepted risks, also mark those items as "accepted risk" in the artifact's Open questions. At G1, G2, G3 and G6, update the status in the root `README.md`. Mark each artifact approved for the first time as created in `docs/README.md`.
   - **Revise**: leave statuses unchanged and list the fixes as next steps.
4. **Next**: after G1, G2 or G3, start the phase's retro, where the saved process lessons are decided. Don't change `docs/sdlc/` during the gate.
