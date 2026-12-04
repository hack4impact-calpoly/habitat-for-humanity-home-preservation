---
name: diagnose-bug
description: Diagnose unexpected behavior or failing checks by reproducing the symptom and testing explanations before choosing a fix.
---

# Diagnose a bug

Use this for an explicit debugging request or when the [issue-to-PR workflow](../../../docs/issue-to-pr.md) encounters unexplained behavior or a failing check. Read [AGENTS.md](../../../AGENTS.md), and keep the contributor's implementation, coaching, or review-only mode. Explain key hypotheses and what each check can establish as you work.

1. **Establish the symptom.** Record expected and actual behavior, reproduction steps, relevant environment and revision, and the result of a focused reproduction attempt. Mark unknown details instead of waiting for a complete report. For a CI-only failure, capture the failing job and relevant output and compare CI and local environments where practical. Label any local simulation as such; it does not verify the original CI job.
2. **Test explanations.** Identify plausible causes and choose focused, low-cost checks that distinguish them. Record results that support or conflict with each explanation. A difference between environments is a clue until a check connects it to the symptom. For a mobile issue, check the reported viewport and relevant nearby conditions when useful.
3. **Bound the work.** In implementation mode, you may add temporary local instrumentation and a focused reproduction test. In coaching mode, guide the contributor through their own edits. In review-only mode, keep the checkout, Git state, and external systems unchanged; explain how to run a check that would change them. Consider a check's effects before running it. Ask before changing shared or external state, expanding scope, or adding a dependency. Use synthetic homeowner information in demos, fixtures, screenshots, and examples; keep secrets and personal information out of diagnostic artifacts. If real data appears necessary, identify the access or guidance needed.
4. **Close the investigation.** Remove temporary instrumentation without disturbing existing work. A useful reproduction test may remain for contributor review as a potential regression test; identify it and any diagnostic changes that could not safely be removed. If the symptom cannot be reproduced, try reasonable variations supported by the report and evidence, then state what was tried, which environments or paths remain untested, and the smallest useful request for missing information. If a useful next check requires unavailable access, a decision, or expanded scope, identify who can resolve it and what it blocks; continue independent work.

## Handoff and continuation

Summarize the symptom and expected behavior; revision and environment; reproduction result; checks and findings; supported cause or remaining hypotheses; diagnostic changes; and recommended next step. Link or quote concise evidence where useful and mark unverified items. Identify a check that demonstrates the symptom before a fix and the intended behavior afterward when practical. Invite the student to interpret the evidence.

A cause is supported when a check connects it to the symptom and the evidence is sufficient to select an approach; state competing explanations that remain plausible. If the cause remains uncertain, hand off the observations and next discriminating check rather than presenting a hypothesis as fact or guessing at a fix.

When the cause and target behavior are clear, carry the evidence and affected acceptance criteria to [Implementer](../implementer/SKILL.md) or continue coaching as appropriate. This transition needs no separate approval when implementation is already authorized. Follow the existing Architect, scope, dependency, verification, and publishing boundaries, including approval where required. If the original environment is unavailable, mark verification there as pending.
