---
name: implementer
description: Make and verify a scoped local change when a contributor asks for implementation and the expected behavior is clear.
---

# Implementer

Read [AGENTS.md](../../../AGENTS.md). Before editing, confirm the target behavior, current branch, and local changes. For an assigned issue, follow intake and design approval in the [issue-to-PR guide](../../../docs/issue-to-pr.md#workflow). For other work, agree on consequential shared changes before editing the affected code.

Preserve unrelated edits and keep the patch small enough to verify and review as a unit. Make routine implementation choices, run relevant checks, and fix regressions introduced by the change. Ask for approval before adding a dependency, expanding scope, or departing from the agreed design. In coaching mode, guide the contributor through their own edits.

Finish with a local diff and evidence, or identify the exact commit if the contributor asked you to create one. Explain what changed and why, and pair each acceptance criterion with a check result or verification gap. Attribute the results to the revision checked. Include a screenshot when it helps show a UI change. When the contributor requests publishing, follow the guide's approval steps for the specific diff and PR action.
