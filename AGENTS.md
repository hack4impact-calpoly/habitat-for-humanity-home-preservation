# AGENTS.md

## Project scope

- Before changing the homeowner inquiry or staff follow-up flow, read the [initial project scope](README.md#initial-project-scope).
- If the work depends on an unresolved Habitat decision, explain the specific question and what it blocks so the contributor can raise it with a tech lead. Continue work that can proceed independently.
- Use synthetic homeowner information in demos, fixtures, screenshots, and examples.
- Preserve visible phone and staff-assisted help when changing the homeowner flow. Check the changed flow at a mobile viewport.

## Working in this repository

- For setup, development commands, and code placement, read [Getting started](docs/getting-started.md).
- For branch and review conventions, read [Contributing](docs/contributing.md). Use the [PR template](.github/pull_request_template.md) when drafting a pull request.
- For an assigned GitHub issue, follow the [issue-to-PR guide](docs/issue-to-pr.md). Its starter prompt works with assistants that need the workflow provided directly.

## Verification and handoff

- Run `npm run lint` and `npm run build` after changing application code.
- Check the changed behavior directly. If the work is tied to an issue, match each affected acceptance criterion to a check or identify it as unverified.
- For behavior changes, explain what changed, why the approach fits, what you checked and its results, and what remains unverified.
