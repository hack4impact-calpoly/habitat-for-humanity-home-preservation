# From an assigned issue to a pull request

Use this guide with a coding assistant in your local checkout. You can ask for implementation, coaching, or review only.

If your assistant lists the `issue-to-pr` skill, select it and share the assigned issue. You can also copy the starter prompt below directly into any assistant. If it cannot read your checkout, paste this guide, `AGENTS.md`, and the issue text into the chat. Share the relevant diff or check results as the work progresses.

## Starter prompt

```text
Help me work through my assigned issue <GitHub issue link or pasted issue text>.
Read AGENTS.md and docs/issue-to-pr.md. Start by checking the branch, local
changes, and any existing PR, then restate the acceptance criteria.
I want <implementation, coaching, or review only>. Ask me to explain the
change before publishing. Wait for my approval before pushing or opening a PR.
```

## Workflow

1. **Confirm the issue and branch.** Read the assigned issue and restate how you’ll know it’s done. Resolve ambiguities that would change the scope or behavior before editing the affected code. State routine assumptions and proceed. Check the active branch, local changes, and any existing PR. Resume on the issue’s branch if it exists. Otherwise, start a short-lived branch from up-to-date `main` using [Contributing](contributing.md). If unrelated edits are in the way, leave them in place and ask the contributor how to proceed. If the assistant can’t access GitHub, paste the issue text and share the status of any existing PR.
2. **Agree on changes that affect others.** Summarize the approach before editing. Get the contributor’s approval on a short plan before adding a dependency or changing a data model, API contract, or shared component. Flag unrelated bugs or cleanup separately. Ask before expanding scope, including when an unrelated problem blocks an acceptance criterion.
3. **Implement, verify, and explain.** Make the agreed changes locally in implementation mode. In coaching or review mode, leave edits to the contributor. Follow the checks in [AGENTS.md](../AGENTS.md) and match each acceptance criterion to a result or mark it unverified. Walk the contributor through the diff and evidence. Ask them to explain in their own words what changed, why the approach fits, and how they know it works. If any answer is unclear, revisit the relevant diff or check together. Use the [PR template](../.github/pull_request_template.md) to draft the description, then review it together against their explanation.
4. **Publish a draft with approval.** Show the final diff summary, verification results, and PR description. Get one explicit approval to push the branch and open a draft PR against `main`. If a draft already exists, update it after approval. Link the assigned issue and include screenshots for relevant UI changes. If the assistant can’t publish, the contributor can push and open the draft using the prepared description.
5. **Check CI and request review.** Check GitHub Actions after publishing. If the assistant can’t access the results, the contributor can share the check status and any relevant failure output. Diagnose failures and show any issue-related fix and its verification before getting approval to push again. Keep the PR in draft while a required check is failing or blocked, or a criterion is unverified, unless a tech lead agrees on how to proceed. Record any open item and what evidence is missing. The workflow ends when the contributor marks the PR ready and requests human review.

## Example handoff

_Illustrative issue #123 asks for a tappable phone link in the homeowner help section that stays visible on mobile._

- **Change and rationale.** Updated the existing phone number to a `tel:` link so a homeowner can call from the same place they find help.
- **Verification.** At a 375 px viewport, the help text and phone link were visible. The link target matched the displayed number, and tapping it on a phone opened the dialer with that number. `npm run lint` and `npm run build` passed.
- **Review status.** Local acceptance checks are complete. CI is pending until the draft is published. The PR description links issue #123 and includes the mobile screenshot.
