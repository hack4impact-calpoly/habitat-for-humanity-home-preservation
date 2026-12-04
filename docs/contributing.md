# Contributing

`main` is the only long-lived branch. Start each change on a short-lived branch from the latest `main`.

1. Run `git switch main` and `git pull --ff-only`.
2. Run `git switch -c <branch-name>` and `npm ci`.
3. Make your changes, then run `npm run lint` and `npm run build`.
4. Review your diff, stage the files you changed, and commit using the team’s commit format.
5. Run `git push -u origin <branch-name>` and open a pull request into `main`.

Fill out the PR template, link the issue if there is one, and describe what you verified. Include a screenshot for UI changes when it helps reviewers. Request a review and merge after approval and passing CI. Delete the feature branch after merge.

## CI and merge protections

The `ci` workflow runs on pull requests to `main` and pushes to `main`. Its `build (24.x)` check installs the locked dependencies, runs lint and a high-severity dependency audit, and builds the app with TypeScript checking. There is no automated test suite yet. Add meaningful tests and a failing-on-empty test command to CI when application behavior is implemented.

An organization owner should verify that the private repository's plan supports the following protections and configure them for `main` using a branch protection rule or ruleset:

- Require a pull request and at least one approving review before merging.
- Require the `build (24.x)` status check from GitHub Actions to pass before merging; choose the expected app as the source if available.
- Restrict bypasses and direct pushes as appropriate for the team's maintainers. Confirm that the policy applies to administrators if that is the intended practice.

The current protection settings could not be verified: the GitHub API returned a plan-related 403 when queried. Until an owner confirms enforcement, contributors and maintainers should manually check for approval and a passing CI result on the latest pull request before merging. A workflow file alone does not enforce merge requirements.

Keep the required check name stable, and avoid path filters that skip the required workflow. If the team enables a merge queue, add the `merge_group` trigger before requiring this check in the queue. See [GitHub's required-check troubleshooting guidance](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks).

The workflow pins actions to commit SHAs. When updating an action, verify the new SHA belongs to its official repository, update the version comment, and review the change. The lockfile and `npm ci` make dependency installation more consistent, but the runner image, Node 24 patch version, and vulnerability advisories can change between runs.

See [Getting started](getting-started.md) for local setup and development commands.
