# From an assigned issue to a pull request

Use this guide with a coding assistant in your local checkout. You can ask for implementation, coaching, or review only.

If your assistant lists the `issue-to-pr` skill, select it and share the assigned issue. You can also copy the starter prompt below directly into any assistant. If it cannot read your checkout, paste this guide, `AGENTS.md`, and the issue text into the chat. The guide tells the assistant which role to use as the work progresses. Share the relevant diff or check results as needed.

## Starter prompt

```text
Help me work through my assigned issue <GitHub issue link or pasted issue text>.
Read AGENTS.md and docs/issue-to-pr.md. Start by checking the branch, local
changes, and any existing PR, then restate the acceptance criteria.
I want <implementation, coaching, or review only>. Apply the guide's role
routing as you work. For my own change, ask me to explain it before publishing.
Wait for my approval before pushing or opening a PR.
```

## How the assistant uses the roles

Read the linked role file directly when it applies, even when the assistant entered through the starter prompt. Keep the contributor in the same workflow and carry the issue, decisions, diff, and evidence forward. If the assistant only has the pasted guide, use the instructions below to choose the role and carry out its handoff.

- **[Architect](../.agents/skills/architect/SKILL.md)** handles design requests and changes that add a dependency or affect a shared API, data model, component, or staff workflow. Get approval on the proposed approach before editing the affected code. Carry forward the agreed approach, tradeoff, affected interfaces and compatibility, and verification plan. Record each consequential decision's owner and status. Escalate unresolved Habitat decisions through a tech lead and continue any independent work.
- **[Diagnose bug](../.agents/skills/diagnose-bug/SKILL.md)** handles explicit debugging requests and unexplained behavior or failing checks encountered in this workflow. Reproduce the symptom, test plausible explanations, and carry evidence or uncertainty and the next check forward before choosing a fix. Keep the contributor's mode and the existing editing and approval boundaries. If only this guide is available, record expected and actual behavior, steps, environment, revision, attempts and results; distinguish supported causes from hypotheses, identify remaining diagnostic changes, and mark gaps. Label local CI simulations and leave the original CI result unverified until checked there. If the cause remains uncertain or the report cannot be reproduced, hand off the attempts, untested conditions, and the next check or information needed; do not guess at a fix. Remove temporary instrumentation without disturbing existing work, and identify any reproduction test kept for review. Use synthetic homeowner information and keep secrets and personal information out of diagnostic artifacts.
- **[Implementer](../.agents/skills/implementer/SKILL.md)** handles routine issues directly and consequential work once the necessary design choices are approved. In implementation mode, make and verify the change locally. In coaching mode, help the contributor make the edits. Before editing, confirm the target behavior, current branch, and local changes. End this phase with the exact local diff or requested commit, rationale, and evidence or gaps for each acceptance criterion on that revision.
- **[Reviewer](../.agents/skills/reviewer/SKILL.md)** handles review-only requests and substantial diffs, including changes that cross a shared boundary. Give the Reviewer the issue, exact diff or base and head commits, relevant design decisions, and check results. Use fresh, read-only context if the assistant supports it. Otherwise review in the current session and label it a self-review. Keep the checkout, Git state, and external systems unchanged. If a check would change any of those, tell the contributor how to run it. Identify the revision reviewed, lead with findings that affect behavior or readiness, and give a next check for each verification gap. On a review-only request, stop with the findings and keep the checkout and PR as they are.

The same decision, editing, and publishing boundaries apply when the contributor requests a role directly or pastes this guide. A direct request starts that phase. Continue to another phase when the requested workflow calls for it. Apply role changes within the workflow, with the contributor deciding scope, publishing, and when to request human review.

## Workflow

1. **Confirm the issue and branch.** Read the assigned issue and restate how you’ll know it’s done. For review-only requests, use the Reviewer instructions above once you have the issue and diff. For implementation or coaching, resolve ambiguities that would change the scope or behavior before editing the affected code. State routine assumptions and proceed. Check the active branch, local changes, and any existing PR. Resume on the issue’s branch if it exists. Otherwise, start a short-lived branch from up-to-date `main` using [Contributing](contributing.md). If unrelated edits are in the way, leave them in place and ask the contributor how to proceed. If the assistant can’t access GitHub, paste the issue text and share the status of any existing PR.
2. **Agree on changes that affect others.** Summarize the approach before editing. When the Architect criteria apply, get the contributor's approval on the short plan before editing the affected code. Flag unrelated bugs or cleanup separately. Ask before expanding scope, including when an unrelated problem blocks an acceptance criterion.
3. **Implement, verify, and explain.** Make the agreed changes locally in implementation mode. In coaching or review mode, leave edits to the contributor. Follow the checks in [AGENTS.md](../AGENTS.md) and match each acceptance criterion to a result or mark it unverified. Run the Reviewer pass when the role guidance calls for it, and let the contributor triage its findings. Walk the contributor through the diff and evidence. Ask them to explain in their own words what changed, why the approach fits, and how they know it works. If any answer is unclear, revisit the relevant diff or check together. Use the [PR template](../.github/pull_request_template.md) to draft the description, then review it together against their explanation.
4. **Publish a draft with approval.** Show the exact diff or commit, verification results, and PR description. Get explicit approval for that change and the specific PR action before pushing and opening or updating a draft PR against `main`. Link the assigned issue and include screenshots for relevant UI changes. If the assistant can’t publish, the contributor can push and open the draft using the prepared description.
5. **Check CI and request review.** Check GitHub Actions after publishing. If the assistant can’t access the results, the contributor can share the check status and any relevant failure output. Use Diagnose bug for unexplained failures. For an issue-related fix, verify affected acceptance criteria on the revised diff and recheck affected review findings or mark them unverified. If behavior or rationale changed, ask the contributor to revisit their explanation. Show the revised diff, check results, and proposed PR action before asking for approval to push again. Keep the PR in draft while a required check is failing or blocked, or a criterion is unverified, unless a tech lead agrees on how to proceed. Record any open item and what evidence is missing. The workflow ends when the contributor marks the PR ready and requests human review.

## Example handoff

_Illustrative issue #123 asks for a tappable phone link in the homeowner help section that stays visible on mobile._

- **Change and rationale.** Updated the existing phone number to a `tel:` link so a homeowner can call from the same place they find help.
- **Verification.** At a 375 px viewport, the help text and phone link were visible. The link target matched the displayed number, and tapping it on a phone opened the dialer with that number. `npm run lint` and `npm run build` passed.
- **Review status.** Local acceptance checks are complete. CI is pending until the draft is published. The PR description links issue #123 and includes the mobile screenshot.
